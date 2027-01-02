// node cumera.mjs <episod> coperta | node cumera.mjs <episod> foto <secunda...> | node cumera.mjs <episod> video
import {chromium} from 'playwright-core';import fs from 'fs';import path from 'path';import {spawn,spawnSync} from 'child_process';import {fileURLToPath,pathToFileURL} from 'url';
const D=path.dirname(fileURLToPath(import.meta.url));process.chdir(D);fs.mkdirSync('iesire',{recursive:true});
const [,,K,mod='foto',...rest]=process.argv,Q=JSON.parse(fs.readFileSync('cumera.json'))[K],B=JSON.parse(fs.readFileSync('episoade.json')).moisil;
const html=`_${K}.html`;fs.writeFileSync(html,'<!doctype html><meta charset=utf-8><link rel=stylesheet href=fonts.css><body style="margin:0"><canvas id=c width=1080 height=1920></canvas>'+['d3-color.min.js','d3-interpolate.min.js','d3-array.min.js','d3-geo.min.js','map8.js','globe.js'].map(x=>`<script src=${x}></script>`).join('')+`<script>window.CFG=${JSON.stringify(B)};window.CUMERA=${JSON.stringify(Q)}</script><script src=solo.js></script><script src=cumera.js></script>`);
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--allow-file-access-from-files']}),p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('EROARE',e.message));
await p.goto(pathToFileURL(path.join(D,html)).href);await p.evaluate(()=>window.ready);const cadru=async n=>Buffer.from(await p.evaluate(n=>frame(n),n),'base64');
if(mod=='foto')for(const t of rest)fs.writeFileSync(`iesire/${K}_${t}.jpg`,await cadru(Math.round(t*30)));
else if(mod=='coperta')fs.writeFileSync(`iesire/coperta-${K}.jpg`,Buffer.from(await p.evaluate(a=>coperta(...a),Q.coperta),'base64'));
else{const v=`iesire/tmp_${K}.mp4`,o=`iesire/${K}-${Q.durata}s.mp4`,ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-c:v','libx264','-crf','18','-preset','veryfast','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',v],{stdio:['pipe','inherit','inherit']});
 for(let n=0;n<Q.durata*30;n++)if(!ff.stdin.write(await cadru(n)))await new Promise(r=>ff.stdin.once('drain',r));ff.stdin.end();await new Promise(r=>ff.on('close',r));
 spawnSync('ffmpeg',['-y','-loglevel','error','-i',v,'-i',Q.muzica||'muzica_17s.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',o],{stdio:'inherit'});fs.unlinkSync(v);console.log('gata',o)}
await b.close();fs.unlinkSync(html);
