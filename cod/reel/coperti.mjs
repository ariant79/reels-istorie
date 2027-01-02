// node coperti.mjs [episod...]  -> iesire/coperta-<episod>.jpg (1080x1920), coperta standard a seriei
// Totul important sta intre y=420 si y=1500, ca sa ramana intreg si la decupajul 3:4 sau patrat din grila.
import {chromium} from 'playwright-core';import fs from 'fs';import path from 'path';import {fileURLToPath,pathToFileURL} from 'url';
const D=path.dirname(fileURLToPath(import.meta.url));process.chdir(D);fs.mkdirSync('iesire',{recursive:true});
// randul care se schimba: data zilei; la rezerve, tema
const RAND={radu:'2 ianuarie',tolkien:'3 ianuarie',poni:'4 ianuarie',culianu:'5 ianuarie',heliade:'6 ianuarie',haskil:'7 ianuarie',maniu:'8 ianuarie',manoliu:'9 ianuarie',moisil:'10 ianuarie',nadia:'din sport',brancusi:'din artă'};
const E=JSON.parse(fs.readFileSync('episoade.json')),cer=process.argv.slice(2),L=cer.length?cer:Object.keys(RAND);
const js=['d3-color.min.js','d3-interpolate.min.js','d3-array.min.js','d3-geo.min.js','map8.js','globe.js'];
fs.writeFileSync('_coperti.html','<!doctype html><meta charset=utf-8><link rel=stylesheet href=fonts.css><body><canvas id=c width=1080 height=1920></canvas>'+js.map(x=>`<script src=${x}></script>`).join('')+`<script>window.CFG=${JSON.stringify(E.radu)}</script><script src=solo.js></script>`);
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--allow-file-access-from-files']});const p=await b.newPage();p.on('pageerror',e=>console.log('EROARE',e.message));
await p.goto(pathToFileURL(path.join(D,'_coperti.html')).href);await p.evaluate(()=>window.ready);
await p.addScriptTag({content:`window.coperta=rand=>{sd=7;X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;delete MAP.lab['ROMÂNIA'];
 map([822,-150,1000]);X.drawImage(G.over,0,0);
 X.save();X.font=F(330);X.textAlign='center';X.textBaseline='alphabetic';X.lineJoin='round';X.shadowColor='rgba(20,8,4,.45)';X.shadowBlur=18;X.shadowOffsetY=8;X.strokeStyle=C.dred;X.lineWidth=26;X.strokeText('?',540,1335);X.shadowColor='transparent';X.fillStyle=C.linen;X.fillText('?',540,1335);X.restore();
 const P=patch(900,500),g=P.g,m=P.m,c=m+450;g.drawImage(G.thin,c-283,m+34);
 T(g,'FIRUL ISTORIEI',c,m+130,FS(50),C.red,'center',9);T(g,'Cine e?',c,m+310,F(196),C.ink);T(g,rand,c,m+430,F(92,700,'italic'),C.red);
 put(P,540,690);return cv.toDataURL('image/jpeg',.93).slice(23)}`});
for(const k of L){if(!RAND[k]){console.log('Fara rand pentru',k);continue}fs.writeFileSync(`iesire/coperta-${k}.jpg`,Buffer.from(await p.evaluate(r=>coperta(r),RAND[k]),'base64'));console.log('gata',k)}
await b.close();fs.unlinkSync('_coperti.html');
