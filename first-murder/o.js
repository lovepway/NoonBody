const STYLE="Modern Korean manhwa webtoon style, clean confident lineart, glossy soft-gradient cel shading with skin highlights, rich colors with moody neon accent lighting, glamorous sensual noir mood, simple uncluttered background with only a few key elements, soft blur or flat color areas.";
const END=" Full-bleed vertical 3:4 illustration that fills the entire frame edge to edge: no borders, no white margins, no panel frame, no letterbox bars. No text, no letters, no signs, no watermark. Keep every character exactly as in the ingredient images: same face, hair, outfit and art style.";
const JW=" Jinwoo has only one small mole directly under his right eye, and absolutely no other moles, spots or marks on his chin, cheeks, jaw or anywhere else on his face.";
const LEGS="In tall grass on the slope of a lonely Han River embankment lies a woman, shown only from the hem of her tight-fitting ivory bodycon dress down to her feet; her face and upper body are out of frame. Her legs wear sheer black 15-denier stockings with skin tone faintly showing through. A beige patent stiletto heel is still on one foot; the other heel has come off and lies nearby in the grass.";
const C=[
 {t:"표지",ingr:["소품_베이지 하이힐","장소_한강 둑"],
  script:[["자막","첫번째 살인 (제목)"],["자막","1화 · 막이 오르기 전"]],
  p:"A single beige patent stiletto heel lying on its side in dark wet grass on a Han River embankment at night. One warm sodium streetlight glows in the upper right. Deep shadows with a faint dark red tint at the edges. The upper third of the frame is dark night sky. Empty scene with no people at all."},
 {t:"달리는 발",ingr:["장소_한강 둑"],
  script:[["효과음","탁탁탁"],["효과음","멈칫."]],
  p:"Low close-up of a male jogger's legs and feet only, in black running tights and worn running shoes, on the wet paved path of the Han River embankment at dawn. Cold blue-grey light. The front foot slams down and skids to an abrupt stop, a small splash of water and grit kicking up, the back heel lifted mid-stride. Motion blur on the back leg. No upper body, no face. Leave dark empty space at the top of the frame."},
 {t:"새벽의 발견",ingr:["장소_한강 둑"],
  script:[["자막","새벽 5시 40분, 한강."],["효과음","헉…"]],
  p:"Wide shot of the lonely Han River embankment at dawn, cold blue-grey light, the streetlight on the upper right switched off. A male jogger in a dark running jacket has stopped on the path at the top of the slope, seen from behind, frozen, staring down at the tall grass below. A distant bridge across the misty river. The jogger is the only person in the scene."},
 {t:"112 신고",ingr:["장소_한강 둑"],
  script:[["효과음","뚜르르…"],["남자 (전화)","여, 여보세요… 여기 한강인데요… 사람이…"]],
  p:"Extreme close-up of a man's trembling hand in a dark running jacket sleeve holding a smartphone to his ear for an emergency call at dawn. Cold blue-grey light, a faint breath of vapor, the grassy embankment and misty river blurred behind. The phone shows a plain dark call screen with no text."},
 {t:"새벽의 다리",ingr:["1화_새벽의 다리(가로판)","마정희_한강의 밤","소품_베이지 하이힐"],
  script:[["","대사 없음. 얇은 핏빛 테두리만 얹음"]],
  p:"Use the horizontal legs ingredient image as the exact reference and recompose it vertically. Dawn, cold blue-grey light, streetlight switched off. "+LEGS+" Her ankles are bound together with a knotted black stocking. Quiet and ominous, no blood, no wounds, not sexualized."},
 {t:"바람극장 입구",ingr:[],
  script:[["자막","그날로부터 14일 전 (위쪽 큰 글씨)"],["자막","대학로, 지하 1층."],["간판","바람극장"]],
  p:"Night street in Daehak-ro, Seoul. Narrow concrete stairs leading down to a small underground theater entrance. A warm lit sign board above the stairs, left completely blank. A small play poster on the wall beside it, blank. Wet pavement, a few soft bokeh lights. Empty street with no people at all, no chairs or furniture."},
 {t:"무대 위의 진우",ingr:["서진우_1부 무명","장소_바람극장"],
  script:[["진우","그래도 나는, 이 무대 위에서만큼은 살아 있었다."]],
  p:"Medium shot from the knees up, camera close to the stage at a slightly low angle. Jinwoo stands alone in a single warm spotlight falling from above, delivering a monologue, one hand slightly raised, eyes glistening with emotion, wearing a plain black shirt as a stage costume. He fills the middle of the frame and his face is clearly visible. Everything around him fades into darkness, and the dark area above his head stays empty."+JW},
 {t:"눈물 한 줄",ingr:["서진우_1부 무명"],
  script:[["","대사 없음"]],
  p:"Extreme close-up of Jinwoo's face on stage in a warm spotlight, a single tear running down his cheek, eyes glistening, lips slightly parted, everything else in darkness."+JW},
 {t:"반쯤 빈 객석",ingr:["장소_바람극장","이은재_1~3부 팬"],
  script:[["자막","오늘 관객, 서른 명."]],
  p:"Theater auditorium seen from the stage, about half of the red seats empty, a few audience members in silhouette facing the stage. In the very back row on the left, next to the green exit door, one tall slender woman sits in deep shadow wearing a wine-colored scarf; her face is hidden in darkness."},
 {t:"쥐어지는 손",ingr:["이은재_1~3부 팬"],
  script:[["","대사 없음"]],
  p:"Close-up in a dark theater seat: a slender woman's long-fingered pale hands resting on her knees, gripping tightly so the knuckles turn white. The end of a wine-colored scarf hangs over her long black coat. Her face is out of frame. Faint warm stage light from the front."},
 {t:"커튼콜",ingr:["서진우_1부 무명","장소_바람극장"],
  script:[["효과음","짝… 짝…"],["자막","박수 소리가 객석보다 작았다."]],
  p:"Curtain call. Jinwoo bows deeply at the center of the small stage under a warm spotlight, red velvet curtains on both sides, the light starting to dim. Seen from the audience, melancholic mood."+JW},
 {t:"먼저 나가는 사람",ingr:["이은재_1~3부 팬","장소_바람극장"],
  script:[["효과음","끼익…"]],
  p:"Back view of a tall slender woman with long straight black hair in a long black coat walking out through the green-lit exit door at the back left of a small dark theater, while silhouetted audience members are still clapping. Her neck is bare, she is not wearing a scarf. Her face is not visible."},
 {t:"분장실",ingr:["서진우_1부 무명","박태식_1~4부"],
  script:[["태식","야 서진우, 오늘 그 대사 쩔었다."],["진우","서른 명 앞에서?"],["태식","서른 명이면 우리 기준 매진이지 ㅋㅋ"]],
  p:"A cramped backstage dressing room. A mirror framed with round light bulbs, the top-left bulb burnt out. Jinwoo sits in front of the mirror wiping off stage makeup with a cotton pad, tired. Behind him in the doorway, Taesik in a beanie leans in, grinning widely with a thumbs-up. Warm yellow light. Keep the lower part of the frame simple and dark."+JW},
 {t:"잔액 12,400원",ingr:["서진우_1부 무명"],
  script:[["화면","입출금 통장 12,400원"],["진우","…오늘도 너네 집, 한 번만 더."]],
  p:"Close-up of a man's hand holding a smartphone at night, drawn with a light comedic webtoon touch to exaggerate how broke he is. His grey hoodie sleeve is comically worn out: big holes, loose dangling threads, a mismatched square patch sewn on crookedly, and a strip of silver duct tape holding the cuff together. The olive field jacket sleeve is faded and frayed. The phone is an old model with a cracked corner and a little tape on the back. The screen is flat and evenly lit, showing only one large plain light-grey rounded rectangle in the center, completely empty, nothing else on the screen. The phone is held up in one hand facing the viewer, almost straight, not tilted. Jinwoo stands behind the phone with a tired resigned face and a small comedic sweat drop. Anatomy must be correct: he has exactly two arms; only ONE arm is visible, his right arm raising the phone; his left arm is down at his side and out of frame. No extra arms, no extra sleeves. Dark blurred city lights behind."+JW},
 {t:"밤거리 투샷",ingr:["서진우_1부 무명","박태식_1~4부"],
  script:[["자막","서른두 살, 서진우. 아직은 무명."]],
  p:"Night alley, a single warm streetlight on the left. Jinwoo in an olive field jacket and Taesik in a beanie walk away side by side, seen from behind, their long shadows stretching on the wet pavement. Quiet, lonely mood, dark empty night sky in the upper part of the frame."},
 {t:"남의 집 소파",ingr:["서진우_1부 무명"],
  script:[["자막","오늘 밤도, 남의 집 소파."]],
  p:"A cramped messy studio apartment at night. Jinwoo, still in his olive field jacket over a grey hoodie, sleeps curled up on a small worn two-seat sofa that is too short for his long legs, his feet hanging off the end. Light comedic touch: one sock has a big hole with a toe poking out, and his hoodie has a crooked patch and loose threads. Dim streetlight through the window."+JW},
 {t:"선생님",ingr:["서진우_1부 무명"],
  script:[["화면","선생님 · 새 메시지 1"]],
  p:"Close-up in the dark: a smartphone lying on a worn sofa cushion lights up with a notification, its glow falling on a sleeping man's hand in an olive jacket sleeve right beside it. The notification is a plain glowing card with no text."},
 {t:"남겨진 머플러",ingr:["장소_바람극장"],
  script:[["자막","맨 뒷줄, 왼쪽 자리."]],
  p:"The same small theater after the show, all lights off except the faint green glow of the exit sign. Rows of empty red seats. On the back-row seat on the left, next to the exit door, a wine-colored scarf has been left draped over the seat back. Lonely, eerie mood. No people at all."},
 {t:"또각",ingr:["마정희_한강의 밤","장소_한강 둑","소품_베이지 하이힐"],
  script:[["효과음","또각"]],
  p:"Night, the Han River embankment path under a single warm sodium streetlight. Low-angle close-up of a woman's foot in a beige patent stiletto heel and sheer black stocking stepping forward onto the path, the hem of a tight ivory dress and the edge of a camel trench coat just visible above. Her face and upper body are out of frame. Quiet, ominous."},
 {t:"움찔",ingr:["4장 결과물(새벽의 다리 세로판)","마정희_한강의 밤"],
  script:[["효과음","움찔"],["자막","그날까지 14일"],["자막","다음 화 · 대사 두 줄"]],
  p:"Same framing and same legs as the dawn legs ingredient image, but at night under a single warm sodium streetlight. "+LEGS+" Her ankles are NOT bound. Her toes give a tiny twitch, shown with two small motion lines. Silent and tense, no blood, no wounds, not sexualized. The upper part of the frame is dark grass and night sky."}
];
const IMG={"장소_바람극장":"ref_theater","서진우_1부 무명":"ref_jinwoo1","이은재_1~3부 팬":"ref_eunjae_fan","박태식_1~4부":"ref_taesik","마정희_한강의 밤":"ref_junghee_river","4장 결과물(새벽의 다리 세로판)":"ref_legs_v","소품_베이지 하이힐":"ref_heel","장소_한강 둑":"ref_river","1화_새벽의 다리(가로판)":"ref_legs_h"};
const DONE=[1,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20];
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
let done={};try{done=JSON.parse(localStorage.getItem("ep01done20")||"{}")}catch(_){}
DONE.forEach(n=>{if(!C[n-1].me)done[n]=true});
const flowN=C.filter(c=>!c.me).length;
document.getElementById("cuts").innerHTML=C.map((c,i)=>{const n=i+1;
  if(c.me)return `<article class="cut done" id="c${n}"><div class="head"><span class="no">${n}</span><h3>${c.t}</h3><span class="tag t-me">Claude 제작</span><span class="tag t-done">완성</span></div><div class="body"><div class="me">${esc(c.me)}</div></div></article>`;
  const full=STYLE+" "+c.p+END;
  return `<article class="cut${done[n]?" done":""}" id="c${n}"><div class="head"><span class="no">${n}</span><h3>${c.t}${c.first?" · 먼저 뽑기":""}</h3>${DONE.includes(n)?'<span class="tag t-done">완성</span>':'<span class="tag t-flow">Flow 3:4</span>'}<label class="done-l"><input type="checkbox" id="d${n}" data-n="${n}" ${done[n]?"checked":""}>완료</label></div>
  <div class="body"><div><div class="lbl">각본 (식자팀이 얹을 글자)</div><div class="script">${c.script.map(s=>`<q data-w="${esc(s[0])}">${esc(s[1])}</q>`).join("")}</div></div>
  <div><div class="lbl">함께 넣을 재료 · 이미지를 길게 눌러(PC는 우클릭) 저장한 뒤 Flow에 올리세요</div><div class="ingr">${c.ingr.length?c.ingr.map(x=>IMG[x]?`<figure class="ref"><img src="${IMG[x]}.jpg" alt="${esc(x)}" loading="lazy"><figcaption>${esc(x)}</figcaption></figure>`:`<span>${esc(x)}</span>`).join(""):"<span>없음 (프롬프트만)</span>"}</div></div>
  <div><div class="lbl">Flow 프롬프트</div><div class="pbox"><pre id="p${n}">${esc(full)}</pre><button class="copy" type="button" data-t="p${n}">복사</button></div></div></div></article>`}).join("");
function upd(){const k=C.filter((c,i)=>!c.me&&done[i+1]).length;document.getElementById("cnt").textContent=`완료 ${k} / ${flowN}`;document.getElementById("fill").style.width=(k/flowN*100)+"%"}
document.addEventListener("change",e=>{const cb=e.target.closest("input[data-n]");if(!cb)return;done[cb.dataset.n]=cb.checked;cb.closest(".cut").classList.toggle("done",cb.checked);try{localStorage.setItem("ep01done20",JSON.stringify(done))}catch(_){}upd()});
document.addEventListener("click",e=>{const b=e.target.closest("button.copy");if(!b)return;const el=document.getElementById(b.dataset.t);
  const ok=()=>{b.textContent="복사됨";setTimeout(()=>b.textContent="복사",1500)};
  const sel=()=>{const r=document.createRange();r.selectNodeContents(el);const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent="선택됨"};
  try{navigator.clipboard.writeText(el.textContent).then(ok,sel)}catch(_){sel()}});
upd();
