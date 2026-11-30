const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1100,height:1400}});
await p.goto('file://'+process.cwd()+'/compose.html');await p.waitForLoadState('networkidle');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
for(const id of process.argv.slice(2)){await p.locator('#'+id).screenshot({path:`ep01_${id.slice(1).padStart(2,'0')}.jpg`,type:'jpeg',quality:92});}
await b.close()})();
