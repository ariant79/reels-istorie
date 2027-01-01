import {chromium} from 'playwright-core';import fs from 'fs';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:1080,height:1350}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(new URL('logo.html',import.meta.url).href);await p.evaluate(()=>window.ready);
for(const k of['intrebare','harta','fir'])fs.writeFileSync(`logo-${k}.png`,Buffer.from(await p.evaluate(k=>logo(k),k),'base64'));
await b.close()
