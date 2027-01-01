import {chromium} from 'playwright-core';import fs from 'fs';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--allow-file-access-from-files']});const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file:///home/claude/reel/post.html');await p.evaluate(()=>window.ready);
fs.writeFileSync('s-a-intamplat-azi-1-ianuarie.png',Buffer.from(await p.evaluate(()=>poster()),'base64'));await b.close();
