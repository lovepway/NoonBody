const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.cwd()+'/first-murder-bible.html');await p.waitForTimeout(500);
const t=await p.evaluate(()=>document.getElementById('flow-all').textContent);const c=await p.evaluate(()=>document.getElementById('flow-count').textContent);
const head=`첫번째 살인 · Google Flow 전체 디자인 프롬프트\n${c}\n\n사용 순서\n1. [0] 그림체 기준을 먼저 생성하고, 가장 좋은 1장을 '그림체' 재료(Ingredient)로 저장.\n2. 이후 모든 생성에 그림체 재료를 함께 넣기.\n3. 괄호 안 재료 이름으로 결과물을 저장. 실제 컷을 만들 때 그 재료를 넣으면 얼굴과 의상이 유지됨.\n4. 인물 시트와 장소는 가로(16:9), 컷은 세로로 뽑아 4:5로 자르기.\n\n========================================\n\n`;
require('fs').writeFileSync('first-murder-flow-prompts.txt',head+t+'\n');console.log(c,errs);await b.close()})();
