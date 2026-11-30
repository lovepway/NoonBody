const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const e=[];p.on('pageerror',x=>e.push(x.message));await p.goto('file://'+process.argv[2]);
console.log(await p.textContent('#cnt'),await p.$$eval('.cut',x=>x.length),await p.$$eval('.ref img',x=>x.filter(i=>!i.complete||i.naturalWidth==0).length),e);await b.close()})();
