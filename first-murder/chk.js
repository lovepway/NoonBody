const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('file://'+process.cwd()+'/ep01-order.html');
console.log(await p.textContent('#cnt'), await p.$$eval('.cut.done .no',e=>e.map(x=>x.textContent).join(',')));await b.close()})();
