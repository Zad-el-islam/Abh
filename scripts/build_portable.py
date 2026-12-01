#!/usr/bin/env python3
"""Build directly openable pages from readable source modules, using the standard library.

The source templates are in source-pages/. Assets stay editable in assets/.
Only application resources are embedded; PDFs and remote services keep their paths.
"""
from __future__ import annotations

import base64
import hashlib
import html
import json
from html.parser import HTMLParser
import mimetypes
from pathlib import Path
import re
import subprocess

ROOT = Path(__file__).resolve().parents[1]
PAGES = ('index.html', 'admin.html', 'reader.html', 'seerah.html')


def data_url(path: Path) -> str:
    path = path.resolve()
    if not path.is_relative_to(ROOT):
        raise ValueError(f'Asset outside project: {path}')
    mime = 'font/woff2' if path.suffix == '.woff2' else mimetypes.guess_type(path.name)[0]
    if not mime:
        raise ValueError(f'Unknown asset type: {path.name}')
    return f'data:{mime};base64,' + base64.b64encode(path.read_bytes()).decode('ascii')


def inline_css(source: str) -> str:
    path = ROOT / source
    css = path.read_text(encoding='utf-8')

    def resource(match: re.Match) -> str:
        url = match.group(2)
        if re.match(r'^(?:[a-z]+:|//|#)', url, re.I):
            return match.group(0)
        return 'url("' + data_url(path.parent / url) + '")'

    css = re.sub(r'url\(\s*([\'"]?)([^)\'"\s]+)\1\s*\)', resource, css)
    if re.search(r'</style', css, re.I):
        raise ValueError('Unexpected closing style tag in source')
    return css


def inline_js(source: str) -> str:
    text = (ROOT / source).read_text(encoding='utf-8')
    # Dynamic book cards also use this icon; embedding only static <img> tags is insufficient.
    text = text.replace('assets/icons/crescent.svg', data_url(ROOT / 'assets/icons/crescent.svg'))
    return re.sub(r'</script', lambda m: '<\\/' + m.group(0)[2:], text, flags=re.I)


def portable_catalog(template: str, page: str) -> str:
    """Ship the whole SPA catalog; standalone pages only need their literal UI keys.

    Unknown modules or dynamically computed lookup keys keep the full catalog.
    The editable seven-language source remains the authority for every build.
    """
    source = (ROOT / 'assets/js/i18n-catalog.js').read_text(encoding='utf-8')
    prefix = 'window.ZadI18nCatalog = '
    start = source.index(prefix) + len(prefix)
    catalog, end = json.JSONDecoder().raw_decode(source[start:])
    if source[start + end:].strip() != ';':
        return inline_js('assets/js/i18n-catalog.js')
    modules = re.findall(r'<script[^>]*\bsrc="assets/js/([^"/]+)"', template)
    reviewed = {'foundation.js', 'i18n.js', 'appearance.js', 'documents.js', 'document-reader.js',
                'seerah.js', 'admin.js', 'supabase-2.110.8.js', 'i18n-catalog.js'}
    if page != 'index.html' and modules and set(modules) <= reviewed:
        app = template + '\n' + '\n'.join((ROOT/'assets/js'/name).read_text(encoding='utf-8')
                    for name in modules if name not in {'supabase-2.110.8.js', 'i18n-catalog.js', 'i18n.js'})
        dynamic = re.search(r"ZadI18n\.(?:t|html|pack|ui)\(\s*[^\s'\"]", app)
        if not dynamic:
            literals = set(re.findall(r"[a-z][a-z0-9_-]*\.[a-zA-Z0-9_.-]+", app))
            catalog = {key: row for key, row in catalog.items() if key in literals}
    payload = json.dumps(catalog, ensure_ascii=False, separators=(',', ':'))
    return prefix + payload.replace('</', '<\\/') + ';'


def fingerprint(text: str) -> str:
    return "'sha256-" + base64.b64encode(hashlib.sha256(text.encode('utf-8')).digest()).decode('ascii') + "'"


class PortablePage(HTMLParser):
    def __init__(self, source: str, page: str):
        super().__init__(convert_charrefs=False)
        self.output: list[str] = []
        self.styles: list[str] = []
        self.scripts: list[tuple[str, str]] = []
        self.in_external_script = False
        self.csp = ''
        self.catalog = portable_catalog(source, page)
        self.feed(source)
        self.close()

    def tag(self, name, attrs, self_closed=False):
        attrs = list(attrs)
        values = dict(attrs)
        if name == 'meta' and (values.get('name')=='robots'):
            return
        if name == 'head':
            self.output.append('<head>')
            return
        if name == 'html':
            attrs.append(('data-portable-build', '1'))
        if name == 'meta' and values.get('http-equiv', '').lower() == 'content-security-policy':
            self.csp = values.get('content', '')
            self.output.append('<!-- PORTABLE_CSP -->')
            return
        if name == 'link' and values.get('rel') == 'stylesheet':
            source = values['href']
            css = inline_css(source)
            self.styles.append(css)
            self.output.append(f'<style data-source="{html.escape(source, quote=True)}">{css}</style>')
            return
        if name == 'script' and values.get('src'):
            if re.match(r'^[a-z]+:', values['src'], re.I):
                raise ValueError('Remote scripts must be reviewed separately')
            self.scripts.append((values['src'], self.catalog if values['src'] == 'assets/js/i18n-catalog.js' else portable_targets(inline_js(values['src']))))
            self.in_external_script = True
            return
        for i, (key, value) in enumerate(attrs):
            if key in ('src', 'href') and value and value.startswith('assets/icons/'):
                attrs[i] = (key, data_url(ROOT / value))
        attrs = [(k, portable_targets(v) if k in ('href','src') and v and not re.match(r'^(?:[a-z]+:|//|#)',v) else v) for k,v in attrs]
        rendered = ''.join(' ' + key + ('' if value is None else '="' + html.escape(value, quote=True) + '"') for key, value in attrs)
        self.output.append('<' + name + rendered + ('/>' if self_closed else '>'))

    def handle_starttag(self, name, attrs):
        self.tag(name, attrs)

    def handle_startendtag(self, name, attrs):
        self.tag(name, attrs, True)

    def handle_endtag(self, name):
        if name == 'script' and self.in_external_script:
            self.in_external_script = False
            return
        if name == 'body':
            # Inline scripts do not honor defer. Run them after markup in the original dependency order.
            for source, script in self.scripts:
                self.output.append(f'\n<script data-source="{html.escape(source, quote=True)}">{script}</script>\n')
        self.output.append('</' + name + '>')

    def handle_data(self, data):
        if not self.in_external_script:
            self.output.append(data)

    def handle_entityref(self, name):
        if not self.in_external_script:
            self.output.append('&' + name + ';')

    def handle_charref(self, name):
        if not self.in_external_script:
            self.output.append('&#' + name + ';')

    def handle_decl(self, value):
        self.output.append('<!' + value + '>')

    def handle_comment(self, value):
        if not self.in_external_script:
            self.output.append('<!--' + value + '-->')

    def render(self):
        if not self.csp:
            raise ValueError('Missing source CSP')
        directives = {}
        for entry in self.csp.split(';'):
            parts = entry.split()
            if parts:
                directives[parts[0]] = parts[1:]
        for name, texts in [('script-src', [s for _, s in self.scripts]), ('style-src', self.styles)]:
            policy = directives.setdefault(name, ["'self'"])
            if any(x in policy for x in ("'unsafe-inline'", "'unsafe-eval'")):
                raise ValueError(f'Unsafe source policy: {name}')
            policy.extend(fingerprint(text) for text in texts)
        font_policy = directives.setdefault('font-src', ["'self'"])
        if 'data:' not in font_policy:
            font_policy.append('data:')
        policy = '; '.join(name + (' ' + ' '.join(values) if values else '') for name, values in directives.items())
        meta = '<meta http-equiv="Content-Security-Policy" content="' + html.escape(policy, quote=True) + '">'
        document = ''.join(self.output).replace('<!-- PORTABLE_CSP -->', meta).replace('</head>','<meta name="robots" content="noindex,nofollow"></head>')
        return document



def portable_targets(text):
    # Prefix only literal relative documents, leaving the public canonical URL,
    # PDFs, assets and fragment routes alone. All editions share the same PDFs.
    return re.sub(r'(?<![\w/.-])(index|admin|reader|seerah)\.html\b',r'portable-\1.html',text)

def save_bundle(group, contents, suffix):
    digest=hashlib.sha256(contents.encode()).hexdigest()[:16]
    return_file=Path('assets/pages')/f'{group}.{digest}.{suffix}'
    output=ROOT/return_file
    output.parent.mkdir(parents=True,exist_ok=True)
    output.write_text(contents,encoding='utf-8')
    integrity='sha384-'+base64.b64encode(hashlib.sha384(contents.encode()).digest()).decode()
    return return_file.as_posix(),integrity

def hosted(template, name):
    # Keep vendor, the shared stylesheet and cross-page foundations cacheable.
    js_re=re.compile(r'<script\b[^>]*\bsrc="([^"]+)"[^>]*>\s*</script>', re.I)
    css_re=re.compile(r'<link\b(?=[^>]*\brel="stylesheet")(?=[^>]*\bhref="([^"]+)")[^>]*>',re.I)
    labels={'foundation.js':'core','i18n-catalog.js':'locale','i18n.js':'ui','appearance.js':'ui','supabase-2.110.8.js':'vendor'}
    def rewrite(pattern,page,kind):
        found=list(pattern.finditer(page))
        if not found:return page
        groups=[]
        for match in found:
            src=match.group(1);file=Path(src).name
            group=(('design' if file=='design-system.css' else name[:-5]+'-styles') if kind=='css' else labels.get(file,name[:-5]+'-app'))
            if not groups or groups[-1][0]!=group:groups.append((group,[]))
            groups[-1][1].append(src)
        tags=[]
        for group,sources in groups:
            pieces=[]
            for source in sources:
                content=portable_catalog(template,name) if source=='assets/js/i18n-catalog.js' else (ROOT/source).read_text(encoding='utf-8')
                if kind=='css' and Path(source).parent!=Path('assets/css'):raise ValueError('Unexpected CSS asset base')
                pieces.append(content)
            content=('\n;\n' if kind=='js' else '\n').join(pieces)
            f,h=save_bundle(group,content,kind)
            tag=f'<script defer src="{f}" integrity="{h}"></script>' if kind=='js' else f'<link rel="stylesheet" href="{f}" integrity="{h}">'
            tags.append(tag)
        k=iter(['\n'.join(tags)]+['']*(len(found)-1));return pattern.sub(lambda _:next(k),page)
    return rewrite(js_re, rewrite(css_re,template,'css'),'js')

if __name__ == '__main__':
    subprocess.run(['node',str(ROOT/'tests/quran-integrity.cjs')],cwd=ROOT,check=True)
    home=subprocess.check_output(['node',str(ROOT/'scripts/home-markup.cjs')],cwd=ROOT,text=True)
    for stale in (ROOT/'assets/pages').glob('*.*.*'):
        if re.fullmatch(r'[a-z-]+\.[0-9a-f]{16}\.(?:js|css)',stale.name):stale.unlink()
    for name in PAGES:
        text=(ROOT/'source-pages'/name).read_text(encoding='utf-8').replace('<!-- ZAD_HOME -->',home)
        (ROOT/name).write_text(hosted(text,name),encoding='utf-8')
        standalone=PortablePage(text,name).render()
        (ROOT/('portable-'+name)).write_text(standalone,encoding='utf-8')
        print(name, (ROOT/name).stat().st_size,'bytes; portable',len(standalone.encode()),'bytes')
