import {chromium} from 'playwright-core';import fs from 'fs';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--allow-file-access-from-files']});const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(new URL('cover.html',import.meta.url).href);await p.evaluate(()=>window.ready);fs.writeFileSync('firul-istoriei-coperta.png',Buffer.from(await p.evaluate(()=>coperta()),'base64'));await b.close()
