// node render.mjs <episod> foto <secunda...>     -> imagini de proba in iesire/
// node render.mjs <episod> video [14|11]         -> iesire/<episod>-<durata>s.mp4, cu muzica (implicit 11)
// node render.mjs <episod> foto11 <secunda...>   -> probe in ritmul rapid
import {chromium} from 'playwright-core';import fs from 'fs';import path from 'path';import {spawn,spawnSync} from 'child_process';import {fileURLToPath,pathToFileURL} from 'url';
const D=path.dirname(fileURLToPath(import.meta.url));process.chdir(D);fs.mkdirSync('iesire',{recursive:true});
const [,,K,mod='foto',...rest]=process.argv;const E=JSON.parse(fs.readFileSync('episoade.json'));if(!E[K]){console.log('Episoade:',Object.keys(E).join(', '));process.exit(1)}
const js=['d3-color.min.js','d3-interpolate.min.js','d3-array.min.js','d3-geo.min.js','map8.js','globe.js'];
const html=`_${K}.html`;fs.writeFileSync(html,'<!doctype html><meta charset=utf-8><link rel=stylesheet href=fonts.css><body style="margin:0;background:#000"><canvas id=c width=1080 height=1920></canvas>'+js.map(x=>`<script src=${x}></script>`).join('')+`<script>window.CFG=${JSON.stringify({...E[K],sfarsit:(mod=='foto11'||(mod=='video'&&rest[0]!='14'))?13.1:14})}</script><script src=solo.js></script>`);
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('EROARE',e.message));
await p.goto(pathToFileURL(path.join(D,html)).href);await p.evaluate(()=>window.ready);
// ritmul rapid: primele 5,1 s ale scenei intra in 3 s, restul la viteza normala
const rapid=n=>{const t=n/30;return 30*(t<3?t*1.7:t+2.1)};const cadru=async n=>Buffer.from(await p.evaluate(n=>frame(n),n),'base64');
if(mod.startsWith('foto')){for(const t of rest)fs.writeFileSync(`iesire/${K}_${t}.jpg`,await cadru(mod=='foto11'?rapid(t*30):Math.round(t*30)))}
else{const s=rest[0]=='14'?14:11,v=`iesire/tmp_${K}.mp4`,o=`iesire/${K}-${s}s.mp4`;
 const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-c:v','libx264','-crf','20','-maxrate','6800k','-bufsize','9000k','-preset','slow','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',v],{stdio:['pipe','inherit','inherit']});
 for(let n=0;n<s*30;n++){if(!ff.stdin.write(await cadru(s==11?rapid(n):n)))await new Promise(r=>ff.stdin.once('drain',r))}
 ff.stdin.end();if(await new Promise(r=>ff.on('close',r)))process.exit(1);
 spawnSync('ffmpeg',['-y','-loglevel','error','-i',v,'-i',`muzica_${s}s.wav`,'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',o],{stdio:'inherit'});fs.unlinkSync(v);console.log('gata',o)}
await b.close();fs.unlinkSync(html);
