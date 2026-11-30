const STYLE="Modern Korean manhwa webtoon style, clean confident lineart, glossy soft-gradient cel shading with skin highlights, rich colors with moody neon accent lighting, glamorous sensual noir mood, simple uncluttered background with only a few key elements, soft blur or flat color areas.";
const END=" No brand logos on clothes, shoes or objects. Full-bleed vertical 3:4 illustration that fills the entire frame edge to edge: no borders, no white margins, no panel frame, no letterbox bars. No text, no letters, no signs, no watermark. Keep every character exactly as in the ingredient images: same face, hair, outfit and art style.";
const JW=" Jinwoo has only one small mole directly under his right eye, and absolutely no other moles, spots or marks on his chin, cheeks, jaw or anywhere else on his face.";
const LEGS="In tall grass on the slope of a lonely Han River embankment lies a woman, shown only from the hem of her tight-fitting ivory bodycon dress down to her feet; her face and upper body are out of frame. Her legs wear sheer black 15-denier stockings with skin tone faintly showing through. A beige patent stiletto heel is still on one foot; the other heel has come off and lies nearby in the grass.";
const C=[
 {t:"표지",chk:["뒷줄 통로 쪽에서 앞을 바라보는 시점","모든 좌석이 버스 앞쪽(운전석)을 향함","창문은 화면 오른쪽 옆면에 길게","창밖으로 새벽 시골 풍경(사과 과수원, 낮은 산)","바로 앞줄 창가 좌석 위에 꽃무늬 보자기","사람 없음, 위쪽이 어두워 제목 자리가 있음"],ingr:[],
  script:[["자막","첫번째 살인 (제목)"],["자막","3화 · 객석 맨 뒷줄"]],
  p:"Inside an empty express bus at dawn, viewed from the aisle seat in the row behind, looking forward over the backs of the seats toward the front of the bus. All seats face forward toward the driver, in rows one behind another. The large side window is on the right side of the frame, running along the bus, with misty countryside, apple orchards and low mountains passing by in soft blue and peach dawn light. In the row just ahead, on the window seat, a colorful floral cloth bundle (bojagi) sits on the seat cushion, partly visible over the armrest. No people. The upper part of the frame is the dark bus ceiling."},
 {t:"과수원의 새벽",chk:["사과나무가 있는 시골집 마당, 새벽빛","회색 점퍼의 아버지가 사과 상자를 들고 있음","툇마루에 꽃무늬 보자기 보따리","엄마는 안 나와도 됨"],ingr:["부모님_아버지"],
  script:[["자막","충북 괴산. 새벽 다섯 시."]],
  p:"A small apple orchard farmhouse yard in the Korean countryside at dawn, soft blue and peach sky, apple trees with red apples. The father from the ingredient sheet, in his grey jacket, carries a wooden box of red apples across the yard. On the wooden porch of the house sits a colorful floral cloth bundle. Peaceful, quiet morning."},
 {t:"한 번은 가봐야죠",chk:["엄마가 아버지 등 뒤에서 말을 거는 구도","아버지는 등을 돌린 채","엄마 얼굴이 보임"],ingr:["부모님_아버지","부모님_엄마"],
  script:[["엄마","진우 공연이 이번 주래요. 한 번은 가봐야죠."]],
  p:"Inside a simple rural Korean house in the early morning. The mother, holding the cloth bundle, speaks gently toward the father's back; the father sits on the floor facing away, tying his shoelaces, shoulders stiff. Warm low light. The elderly couple exactly as in the ingredient sheets: the father with short white hair, tanned face, grey jacket over a navy shirt; the mother with short curly greying hair, round gentle face, floral blouse under a quilted navy vest."},
 {t:"배우는 무슨",chk:["아버지 옆얼굴 클로즈업","굳게 다문 입, 눈은 아래","쓸쓸한 아침빛"],ingr:["부모님_아버지"],
  script:[["아버지 (작게)","…배우는 무슨."]],
  p:"Close-up of the elderly father's weathered profile in soft morning window light, eyes lowered, mouth tightly closed, a complicated stubborn expression. The elderly couple exactly as in the ingredient sheets: the father with short white hair, tanned face, grey jacket over a navy shirt; the mother with short curly greying hair, round gentle face, floral blouse under a quilted navy vest."},
 {t:"고속버스",chk:["버스 안 나란히 앉은 노부부","엄마 무릎 위 보자기 보따리","아버지는 창밖을 봄"],ingr:["부모님_아버지","부모님_엄마"],
  script:[["자막","서울행 고속버스."]],
  p:"Inside an express bus during the day. The elderly couple sit side by side; the mother holds the colorful cloth food bundle on her lap and smiles a little, the father looks out the window with arms crossed. The elderly couple exactly as in the ingredient sheets: the father with short white hair, tanned face, grey jacket over a navy shirt; the mother with short curly greying hair, round gentle face, floral blouse under a quilted navy vest."},
 {t:"대학로 미아",chk:["밤의 대학로 골목","엄마가 휴대폰을 팔 길이만큼 멀리 들고 눈을 찌푸림","아버지는 옆에서 두리번","간판 글자 없음"],ingr:["부모님_아버지","부모님_엄마"],
  script:[["엄마","여기가 맞나…"]],
  p:"A busy narrow street in Daehak-ro, Seoul at night, neon bokeh. The elderly mother holds a smartphone at arm's length, squinting at a map on it; the father stands beside her looking around, a little lost and out of place. Light comedic touch. No readable signs. The elderly couple exactly as in the ingredient sheets: the father with short white hair, tanned face, grey jacket over a navy shirt; the mother with short curly greying hair, round gentle face, floral blouse under a quilted navy vest."},
 {t:"아들 이름",chk:["극장 앞 공연 포스터","엄마 손가락이 포스터 아래쪽 작은 글씨를 짚음","엄마의 뿌듯한 옆얼굴","포스터 글자는 비어 있어도 됨(Claude가 넣음)"],ingr:["부모님_아버지","부모님_엄마","장소_바람극장"],
  script:[["엄마","여기 있네, 우리 아들 이름."]],
  p:"In front of a small theater entrance at night, a play poster on the wall with blank areas and no readable text. The elderly mother's finger touches a spot near the bottom of the poster; her profile shows a proud, moved smile. Warm sign light. The elderly couple exactly as in the ingredient sheets: the father with short white hair, tanned face, grey jacket over a navy shirt; the mother with short curly greying hair, round gentle face, floral blouse under a quilted navy vest."},
 {t:"두 장이요",chk:["작은 매표소 창구","아버지 손이 낡은 지갑에서 꼬깃한 지폐를 꺼냄","얼굴은 안 나와도 됨"],ingr:["부모님_아버지"],
  script:[["아버지","두 장이요."]],
  p:"Close-up at a small theater ticket window: an old man's rough, sun-tanned hand takes a crumpled green banknote out of a worn brown leather wallet and slides it toward the window. Warm dim light."},
 {t:"객석 꽤 찼다",chk:["1화와 같은 분장실(전구 거울, 왼쪽 위 전구 하나 꺼짐)","태식이 문가에서 들뜬 얼굴","진우는 거울 앞에서 무대 의상(검은 티셔츠)"],ingr:["서진우_무대 의상(1화 7장)","박태식_1~4부"],
  script:[["태식","야, 오늘 객석 꽤 찼다?"]],
  p:"A cramped backstage dressing room with a mirror framed by round bulbs, the top-left bulb burnt out. Jinwoo in a plain black t-shirt sits at the mirror; Taesik in a beanie leans in the doorway grinning excitedly. Warm yellow light."+JW},
 {t:"공연 시작",chk:["무대 위 스포트라이트","검은 티셔츠의 진우가 혼자 서서 연기","주변은 어두움"],ingr:["서진우_무대 의상(1화 7장)","장소_바람극장"],
  script:[["","대사 없음"]],
  p:"A small theater stage, a single warm spotlight from above. Jinwoo in a plain black t-shirt stands alone in the light, beginning a monologue with one hand raised. Everything else is dark. Medium-wide shot from the audience."+JW},
 {t:"맨 뒷줄",chk:["무대에서 본 객석","맨 뒷줄 초록 비상구 옆에 와인색 머플러의 키 큰 여자(어두움)","그 옆에 나란히 앉은 노부부","다른 관객은 실루엣"],ingr:["장소_바람극장","이은재_1~3부 팬"],
  script:[["","대사 없음"]],
  p:"View from the stage toward a small theater audience, red seats about two-thirds full of dark silhouettes. In the very back row on the left, next to the green exit sign, a tall slender woman with long black hair and a wine-colored scarf sits in shadow; right beside her in the same row sits an elderly couple, the mother leaning forward eagerly."},
 {t:"엄마?",chk:["진우 눈 부분 클로즈업","동공이 커진 놀란 눈","무대 조명 빛"],ingr:["서진우_무대 의상(1화 7장)"],
  script:[["진우","…엄마?"]],
  p:"Extreme close-up of Jinwoo's eyes on stage under a warm spotlight, pupils widening in shock, a bead of sweat at his temple."+JW},
 {t:"정적",chk:["무대 위 굳어버린 진우","입이 반쯤 열린 채 멈춤","조명만 비춤"],ingr:["서진우_무대 의상(1화 7장)","장소_바람극장"],
  script:[["효과음","……"]],
  p:"Wide shot of the small stage: Jinwoo in a plain black t-shirt stands frozen in the spotlight with his mouth half open, his raised hand stopped mid-gesture. Silence and tension. The audience is dark."+JW},
 {t:"쥐어지는 손",chk:["어두운 객석 의자","무릎 위 길고 하얀 손가락이 꽉 쥠","와인색 머플러 끝자락","얼굴은 화면 밖"],ingr:["이은재_1~3부 팬"],
  script:[["","대사 없음"]],
  p:"Close-up in a dark theater seat: a slender woman's long-fingered pale hands resting on her knees, gripping tightly. The end of a wine-colored scarf hangs over her long black coat. Only the hands and lap are in the frame. Faint stage light."},
 {t:"엄마와 아버지",chk:["객석의 엄마: 두 손 모아 기도하듯","옆의 아버지: 팔짱, 굳은 얼굴","무대 빛이 얼굴에 비침"],ingr:["부모님_아버지","부모님_엄마"],
  script:[["","대사 없음"]],
  p:"In the dark theater audience, the elderly mother presses her hands together in front of her mouth as if praying, eyes worried; beside her the father sits with arms crossed and a stiff, unreadable face. Faint warm light from the stage on their faces. The elderly couple exactly as in the ingredient sheets: the father with short white hair, tanned face, grey jacket over a navy shirt; the mother with short curly greying hair, round gentle face, floral blouse under a quilted navy vest."},
 {t:"다시 대사",chk:["숨을 고르고 다시 연기하는 진우","눈에 물기, 단단해진 표정","스포트라이트"],ingr:["서진우_무대 의상(1화 7장)","장소_바람극장"],
  script:[["진우","그래도 나는, 이 무대 위에서만큼은…"]],
  p:"Medium shot of Jinwoo on stage in a plain black t-shirt under the spotlight, taking a deep breath and continuing his monologue, eyes glistening but determined, hand slowly rising again."+JW},
 {t:"아버지의 눈",chk:["아버지 눈 부분 클로즈업","아주 잠깐 흔들리는 눈빛","눈가 주름"],ingr:["부모님_아버지"],
  script:[["","대사 없음"]],
  p:"Extreme close-up of the elderly father's eyes in the dark theater, deep wrinkles, the eyes softening and wavering for a brief moment, reflecting the stage light. The elderly couple exactly as in the ingredient sheets: the father with short white hair, tanned face, grey jacket over a navy shirt; the mother with short curly greying hair, round gentle face, floral blouse under a quilted navy vest."},
 {t:"문이 열린다",chk:["극장 뒤쪽 출입문이 살짝 열림","문틈으로 들어오는 베이지 하이힐과 아이보리 원피스 밑단","문손잡이를 잡은 손에 루비 금반지","얼굴·상체는 화면 밖"],ingr:["정희_반지 손","소품_베이지 하이힐"],
  script:[["","대사 없음"]],
  p:"Low-angle close-up at the back door of a small dark theater: the door opens slightly, letting in a strip of warm lobby light. A woman's foot in a beige patent stiletto heel steps in, with the hem of an ivory dress just visible. Her slender hand with a gold ring and a small ruby rests on the door handle. Only the foot, the hem and the hand are in the frame."},
 {t:"또각",chk:["객석의 아버지가 뒤쪽 출입문 쪽으로 고개를 돌림","의아한 표정","뒤쪽 문틈 빛"],ingr:["부모님_아버지"],
  script:[["효과음","또각."]],
  p:"In the dark theater, the elderly father turns his head over his shoulder toward the back door where a strip of warm light comes in, his expression puzzled and wary. The elderly couple exactly as in the ingredient sheets: the father with short white hair, tanned face, grey jacket over a navy shirt; the mother with short curly greying hair, round gentle face, floral blouse under a quilted navy vest."},
 {t:"그날까지 12일",chk:["밤의 빈 한강 둑, 사람 없음","오른쪽 가로등 하나","갈대, 멀리 다리 불빛","위쪽에 빈 하늘"],ingr:["장소_한강 둑"],
  script:[["자막","그날까지 12일"],["자막","다음 화 · 인사 없는 퇴장"]],
  p:"Night, the lonely Han River embankment, empty, a single warm sodium streetlight on the right, tall silver grass moving in the wind, the dark river and distant city and bridge lights. No people. Lots of dark empty sky in the upper part of the frame."}
];
const IMG={"부모님_아버지":"ref_father","부모님_엄마":"ref_mother","장소_바람극장":"ref_theater","서진우_1부 무명":"ref_jinwoo1","서진우_무대 의상(1화 7장)":"ref_stage","이은재_1~3부 팬":"ref_eunjae_fan","박태식_1~4부":"ref_taesik","장소_한강 둑":"ref_river","소품_베이지 하이힐":"ref_heel","정희_반지 손":"ref_ringhand"};
const DONE=[1];
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
let done={};try{done=JSON.parse(localStorage.getItem("ep03done")||"{}")}catch(_){}
DONE.forEach(n=>{if(!C[n-1].me)done[n]=true});
const flowN=C.filter(c=>!c.me).length;
document.getElementById("cuts").innerHTML=C.map((c,i)=>{const n=i+1;
  if(c.me)return `<article class="cut done" id="c${n}"><div class="head"><span class="no">${n}</span><h3>${c.t}</h3><span class="tag t-me">Claude 제작</span><span class="tag t-done">완성</span></div><div class="body"><div class="me">${esc(c.me)}</div></div></article>`;
  const full=STYLE+" "+c.p+END;
  return `<article class="cut${done[n]?" done":""}" id="c${n}"><div class="head"><span class="no">${n}</span><h3>${c.t}${c.first?" · 먼저 뽑기":""}</h3>${DONE.includes(n)?'<span class="tag t-done">완성</span>':'<span class="tag t-flow">Flow 3:4</span>'}<label class="done-l"><input type="checkbox" id="d${n}" data-n="${n}" ${done[n]?"checked":""}>완료</label></div>
  <div class="body">${c.chk?`<div class="chk"><div class="lbl">그림 확인 · 이게 다 보이면 OK, 하나라도 없으면 다시 뽑기</div><ul>${c.chk.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`:""}<div><div class="lbl">각본 (식자팀이 얹을 글자)</div><div class="script">${c.script.map(s=>`<q data-w="${esc(s[0])}">${esc(s[1])}</q>`).join("")}</div></div>
  <div><div class="lbl">함께 넣을 재료 · 이미지를 길게 눌러(PC는 우클릭) 저장한 뒤 Flow에 올리세요</div><div class="ingr">${c.ingr.length?c.ingr.map(x=>IMG[x]?`<figure class="ref"><img src="${IMG[x]}.jpg" alt="${esc(x)}" loading="lazy"><figcaption>${esc(x)}</figcaption></figure>`:`<span>${esc(x)}</span>`).join(""):"<span>없음 (프롬프트만)</span>"}</div></div>
  <div><div class="lbl">Flow 프롬프트</div><div class="pbox"><pre id="p${n}">${esc(full)}</pre><button class="copy" type="button" data-t="p${n}">복사</button></div></div></div></article>`}).join("");
function upd(){const k=C.filter((c,i)=>!c.me&&done[i+1]).length;document.getElementById("cnt").textContent=`완료 ${k} / ${flowN}`;document.getElementById("fill").style.width=(k/flowN*100)+"%"}
document.addEventListener("change",e=>{const cb=e.target.closest("input[data-n]");if(!cb)return;done[cb.dataset.n]=cb.checked;cb.closest(".cut").classList.toggle("done",cb.checked);try{localStorage.setItem("ep03done",JSON.stringify(done))}catch(_){}upd()});
document.addEventListener("click",e=>{const b=e.target.closest("button.copy");if(!b)return;const el=document.getElementById(b.dataset.t);
  const ok=()=>{b.textContent="복사됨";setTimeout(()=>b.textContent="복사",1500)};
  const sel=()=>{const r=document.createRange();r.selectNodeContents(el);const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent="선택됨"};
  try{navigator.clipboard.writeText(el.textContent).then(ok,sel)}catch(_){sel()}});
upd();
