const fs=require('fs'),r=p=>fs.readFileSync(p,'utf8');
let h=r('src/landing.html');
h=h.replace('%%FONTS%%',()=>r('src/fonts.css')).replace('%%RIG%%',()=>r('src/rig.js')).replace('%%DATA%%',()=>r('src/data.js'));
fs.writeFileSync('dist/index.html',h);console.log('ok',h.length);
