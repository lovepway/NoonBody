const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1100,height:1400}});
await p.goto('file://'+process.cwd()+'/compose.html');await p.waitForLoadState('networkidle');await p.waitForSelector('body[data-ready]');await p.waitForTimeout(300);
for(const pair of process.argv.slice(2)){const [id,n]=pair.split(':');await p.locator('#'+id).screenshot({path:`out_${n}.jpg`,type:'jpeg',quality:92});}
await b.close()})();
