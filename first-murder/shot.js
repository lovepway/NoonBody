const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:1000}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.cwd()+'/ep01.html');await p.waitForTimeout(800);
await p.click('#m-ver');await p.waitForTimeout(300);
await p.setViewportSize({width:1300,height:1000});
// grid of all slides
await p.evaluate(()=>{document.querySelector('.wrap').style.maxWidth='1280px';const t=document.getElementById('track');t.style.display='grid';t.style.gridTemplateColumns='repeat(4,1fr)';document.querySelectorAll('.note').forEach(n=>n.remove())});
await p.screenshot({path:'ep01-grid.png',fullPage:true});
console.log('errors',errs);await b.close()})();
