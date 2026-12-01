/* Render the default Arabic homepage once, using its real renderer and catalog. */
const fs=require('node:fs'),path=require('node:path'),{JSDOM}=require('jsdom');
const dom=new JSDOM('<html lang="ar" dir="rtl"><body></body></html>',{runScripts:'outside-only',url:'https://zad-el-islam.github.io/Abh/'});
for(const file of ['foundation','i18n-catalog','i18n','home'])
  dom.window.eval(fs.readFileSync(path.join(__dirname,'..','assets','js',file+'.js'),'utf8'));
process.stdout.write(dom.window.ZadHome.render());dom.window.close();
