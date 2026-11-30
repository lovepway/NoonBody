const STYLE="Modern Korean manhwa webtoon style, clean confident lineart, glossy soft-gradient cel shading with skin highlights, rich colors with moody neon accent lighting, glamorous sensual noir mood, simple uncluttered background with only a few key elements, soft blur or flat color areas.";
const END=" No brand logos on clothes, shoes or objects. Full-bleed vertical 3:4 illustration that fills the entire frame edge to edge: no borders, no white margins, no panel frame, no letterbox bars. No text, no letters, no signs, no watermark. Keep every character exactly as in the ingredient images: same face, hair, outfit and art style.";
const JW=" Jinwoo has only one small mole directly under his right eye, and absolutely no other moles, spots or marks on his chin, cheeks, jaw or anywhere else on his face.";
const LEGS="In tall grass on the slope of a lonely Han River embankment lies a woman, shown only from the hem of her tight-fitting ivory bodycon dress down to her feet; her face and upper body are out of frame. Her legs wear sheer black 15-denier stockings with skin tone faintly showing through. A beige patent stiletto heel is still on one foot; the other heel has come off and lies nearby in the grass.";
const C=[
 {t:"표지",chk:["슬레이트(글자 없음)가 앞쪽에 크게","뒤쪽 조명 아래 형사 의상의 진우가 작게 서 있음","화면 위쪽이 어둡게 비어 있음(제목 자리)"],ingr:["서진우_형사 의상(2화 13장)","서진우_1부 무명"],
  script:[["자막","첫번째 살인 (제목)"],["자막","2화 · 대사 두 줄"]],
  p:"A film set at night seen from behind the camera: a black film clapperboard in the foreground, slightly out of focus, held up in front of the lens. Beyond it, under hard white set lights, Jinwoo stands small and alone in a beige trench coat over a plain black t-shirt, looking at the camera with a nervous face. Lots of dark empty space at the top of the frame. The clapperboard is completely blank, no writing."+JW},
 {t:"오전 5시",chk:["1화와 같은 지저분한 자취방","소파에 웅크린 진우가 한 손으로 휴대폰 알람을 끔","구멍 난 양말","새벽의 푸른 빛"],ingr:["서진우_1부 무명","태식 자취방(1화 소파)"],
  script:[["효과음","삐리리리—"],["자막","오전 5시. 촬영장 집합 6시."]],
  p:"Dim blue dawn light in the same cramped messy studio apartment as the ingredient image. Jinwoo, curled up on the too-short worn sofa, slaps a buzzing old phone alarm with one hand, eyes barely open, hair a mess, one sock with a hole and a toe poking out. Light comedic touch."+JW},
 {t:"첫차",chk:["거의 빈 새벽 지하철","야상+회색 후드 차림의 진우 혼자","대본 두 장을 얼굴 가까이 들고 있음","점은 오른쪽 눈 밑 하나만"],ingr:["서진우_1부 무명"],
  script:[["진우 (중얼)","여기… 지문 나왔습니다. 여기 지문… 나왔습니다."]],
  p:"Inside a nearly empty early-morning subway car, cold fluorescent light, blue dawn outside the windows. Jinwoo in his worn olive field jacket and grey hoodie sits alone, holding two stapled script pages close to his face, lips moving as he silently practices his line, dark circles under his eyes. The script pages show only blank lines, no readable text."+JW},
 {t:"대본 두 장",chk:["대본을 든 두 손만 (얼굴 없음)","후드 소매에 늘어진 실밥","종이에 형광펜 두 줄, 나머지는 빈 종이"],ingr:[],
  script:[["대본","형사 2 — \"여기 지문 나왔습니다.\""],["대본","형사 2 — \"반장님, 이쪽입니다.\""],["자막","대사, 두 줄."]],
  p:"Close-up of a man's hands holding two thin stapled script pages, worn grey hoodie sleeves with loose threads. The pages are mostly blank white with only two short lines highlighted in yellow marker; the rest of the page is plain empty white. Dim subway light, shallow depth of field."},
 {t:"촬영장",chk:["새벽 골목의 촬영 현장 전경","조명 스탠드, 크레인 카메라, 모니터 텐트","검은 패딩의 스태프들","읽히는 간판 글자 없음"],ingr:[],
  script:[["자막","영화 〈사냥의 밤〉 촬영 현장."]],
  p:"Wide shot of a busy outdoor film set at dawn in a Seoul back alley: tall light stands, a crane camera, cables on the wet ground, crew members in black padded jackets carrying equipment, folding chairs, monitors under a pop-up tent. Blue-grey dawn mixed with hard white film lights. No readable signs."},
 {t:"주연과 단역",chk:["뒤쪽에 큰 흰색 배우 트레일러(문에서 따뜻한 빛)","트레일러 옆 감독 의자","앞쪽 빨간 플라스틱 의자에 웅크린 진우가 삼각김밥을 먹음","입김"],ingr:["서진우_1부 무명"],
  script:[["자막","주연은 트레일러. 단역은 플라스틱 의자."]],
  p:"Split composition in one frame: in the background a large shiny white actor trailer with warm light glowing from its door and a director's canvas chair beside it; in the foreground Jinwoo sits hunched on a cheap red plastic stool in the cold, eating a triangle gimbap from its wrapper, steam of his breath visible. Light comedic contrast."+JW},
 {t:"분장 스태프",chk:["전구 거울이 있는 분장 텐트","트렌치코트 차림으로 의자에 앉은 진우가 쑥스럽게 뒷머리를 긁음","포니테일 스태프가 브러시를 들고 놀란 듯 웃음"],ingr:["서진우_형사 의상(2화 13장)","서진우_1부 무명"],
  script:[["분장 스태프","어? 단역 맞아요? 얼굴은 주연인데."],["진우","하하… 네, 형사 2요."]],
  p:"Inside a small makeup tent at a film set, warm bulb lights around a mirror. Jinwoo sits in a makeup chair wearing a beige trench coat over a plain black t-shirt. A friendly makeup artist with a ponytail and a black apron holds a powder brush near his cheek and looks at him with a surprised, amused smile. Jinwoo smiles shyly and scratches the back of his head. Cozy, light-hearted mood."+JW},
 {t:"사건 현장 세트",chk:["밤 골목의 가짜 사건 현장","노란 폴리스라인, 번호표","트렌치코트+검은 티셔츠+장갑 차림의 진우가 쪼그려 앉음","으스스한 분위기"],ingr:["서진우_형사 의상(2화 13장)","서진우_1부 무명"],
  script:[["","대사 없음"]],
  p:"A fake crime scene set in a dark alley: yellow police tape stretched across, evidence number markers on the wet ground, a chalk-like outline area left vague and out of focus, harsh white film lights. Jinwoo in a beige trench coat over a plain black t-shirt and latex gloves stands behind the tape, crouching slightly toward the ground, serious face. Eerie mood. The police tape has no readable words."+JW},
 {t:"슬레이트",chk:["슬레이트가 닫히는 순간의 클로즈업","들고 있는 스태프의 손","슬레이트에 글자 없음"],ingr:[],
  script:[["조감독","씬 37, 컷 4, 테이크 1!"],["효과음","탁!"]],
  p:"Extreme close-up of a black film clapperboard snapping shut right in front of the camera lens, motion blur on the top stick, hard white set light, the clapperboard surface completely blank with no writing, a crew member's hand holding it."},
 {t:"첫 대사",chk:["트렌치코트+장갑 차림의 진우가 증거 카드를 들어 보임","진지한 표정","앞쪽에 흐린 폴리스라인","점은 오른쪽 눈 밑 하나만"],ingr:["서진우_형사 의상(2화 13장)","서진우_1부 무명"],
  script:[["진우","여기, 지문 나왔습니다."]],
  p:"Close-up of Jinwoo crouching at the fake crime scene in a beige trench coat over a plain black t-shirt and latex gloves, holding up a small evidence card toward an off-screen senior detective, delivering a line with an intense serious face, hard white film light from the side, yellow police tape blurred in the foreground."+JW},
 {t:"컷!",chk:["12장과 같은 감독 얼굴(수염, 검은 야구모자 정방향, 검은 패딩)","모니터 뒤에서 확성기로 '컷'을 외침","화난 표정, 모니터 빛이 얼굴 아래에서"],ingr:["감독(2화 12장)"],
  script:[["감독","컷!"]],
  p:"Behind a video monitor under a film tent: a Korean film director in his late forties with a short beard, black baseball cap and black padded jacket, shouting into a megaphone with an annoyed face, the monitor glow lighting his face from below. The monitor screen shows only a blurry silhouette, no readable text."},
 {t:"잘생기기만 했지",chk:["같은 감독이 의자에서 일어나 말린 대본으로 가리킴","비웃는 표정","뒤에서 눈치 보는 스태프들"],ingr:["감독(2화 12장)"],
  script:[["감독","잘생기기만 했지, 눈에 아무것도 없잖아."]],
  p:"Medium shot of the same bearded film director in a black baseball cap standing up from his folding chair, pointing at the set with a rolled-up script, sneering and impatient, crew members behind him looking away awkwardly. Hard film lights, dawn sky."},
 {t:"굳은 얼굴",chk:["트렌치코트+검은 티셔츠 차림 진우의 얼굴 클로즈업","얼어붙은 표정, 식은땀","뒤쪽 흐린 스태프들","점은 오른쪽 눈 밑 하나만(반대쪽이면 Claude가 지움)"],ingr:["서진우_형사 의상(2화 13장)","서진우_1부 무명"],
  script:[["진우","…다시 가겠습니다."]],
  p:"Close-up of Jinwoo standing at the fake crime scene in a beige trench coat over a plain black t-shirt, face frozen and pale, jaw clenched, forcing a polite expression, while blurred crew members in the background glance at him. Cold harsh light."+JW},
 {t:"테이크 9",chk:["세로 세 칸에 같은 슬레이트","칸마다 점점 낡고 지친 느낌","슬레이트에 글자 없음"],ingr:[],
  script:[["효과음","탁! 탁! 탁!"],["자막","테이크 7. 테이크 8. 테이크 9."]],
  p:"Three thin vertical strips side by side in one frame showing the same black film clapperboard snapping shut three times, each a little more worn and tired-looking, crew hands holding it, hard white set light. The clapperboards are completely blank with no writing. Feeling of exhausting repetition."},
 {t:"한 줄 빼",chk:["같은 감독이 의자에 앉아 쳐다보지도 않고 손을 내저음","종이컵 커피","스태프들은 이미 다음 준비"],ingr:["감독(2화 12장)"],
  script:[["감독","됐어. 대사 하나 빼. 그냥 서 있어."]],
  p:"The bearded film director in a black baseball cap waves a hand dismissively without even looking up, slumped in his folding chair behind the monitor, drinking from a paper coffee cup. Crew members already moving on. Dawn light."},
 {t:"구겨지는 대본",chk:["장갑 낀 손이 대본을 구김(얼굴 없음)","뒤쪽 트렌치코트 자락","앞쪽에 흐린 폴리스라인"],ingr:["서진우_1부 무명"],
  script:[["자막","대사 두 줄은, 한 줄이 되었다."]],
  p:"Close-up of Jinwoo's hand in a latex glove slowly crumpling the two-page script into a ball at his side, behind yellow police tape, his beige trench coat in the background. The script pages are blank with no readable text. Cold light, quiet humiliation."},
 {t:"펜스 너머",chk:["밤의 빈 인도, 앞쪽에 철제 펜스","펜스 너머 멀리 안개 속 촬영장 불빛","펜스에 걸린 와인색 머플러가 바람에 날림","사람 없음"],ingr:[],
  script:[["","대사 없음"]],
  p:"Night, an empty sidewalk. A metal crowd barrier in the foreground. Far away behind it, bright movie set lights glow in the fog. A soft wine-colored scarf is caught on the top of the barrier, fluttering in the wind. Lonely, eerie mood. No people."},
 {t:"찰칵",chk:["휴대폰을 든 가늘고 긴 손가락의 손","손목에 와인색 머플러 끝자락","휴대폰 화면은 밝은 빈 화면(사진은 Claude가 넣음)","배경은 어둡고 흐림"],ingr:[],
  script:[["효과음","찰칵."],["화면","폴리스라인 뒤에 홀로 선 진우 사진 (Claude가 넣음)"]],
  p:"Close-up of a smartphone held upright in a slender pale hand with long fingers, a wine-colored scarf end hanging near the wrist. The phone screen is a plain bright empty white area with no content and no text. Dark night background with soft bokeh lights. The phone faces the viewer almost straight."},
 {t:"반지 낀 손",chk:["밤, 고급 차 안","오른손 약지에 작은 루비 금반지","누드톤 손톱으로 휴대폰에 문자를 치는 손","얼굴은 절대 안 보임","화면에 글자 없음(Claude가 넣음)"],ingr:["마정희_후원의 밤"],
  script:[["화면","받는 사람: 진우 씨 — 오늘 촬영은 잘 했어요? 수고했어요."]],
  p:"Night, inside a luxurious dark car interior. Close-up of an elegant woman's slender hand with a gold ring with a small ruby on her right ring finger, holding a smartphone and typing a message, the screen glow lighting her nude-polished nails. Her face is not visible. The phone screen shows only a plain chat bubble area with no readable text."},
 {t:"그날까지 13일",chk:["밤의 빈 한강 둑, 사람 없음","오른쪽 위 가로등 하나","바람에 흔들리는 풀, 멀리 다리 불빛","위쪽에 어두운 빈 하늘(자막 자리)"],ingr:["장소_한강 둑"],
  script:[["자막","그날까지 13일"],["자막","다음 화 · 객석 맨 뒷줄"]],
  p:"Night, the lonely Han River embankment, empty, a single warm sodium streetlight on the upper right flickering, tall grass moving in the wind, the dark river and distant bridge lights. No people. Quiet and ominous. Lots of dark empty sky at the top of the frame."}
];
const IMG={"서진우_형사 의상(2화 13장)":"ref_costume","감독(2화 12장)":"ref_director","태식 자취방(1화 소파)":"ref_room","마정희_후원의 밤":"ref_junghee_party","장소_바람극장":"ref_theater","서진우_1부 무명":"ref_jinwoo1","이은재_1~3부 팬":"ref_eunjae_fan","박태식_1~4부":"ref_taesik","마정희_한강의 밤":"ref_junghee_river","4장 결과물(새벽의 다리 세로판)":"ref_legs_v","소품_베이지 하이힐":"ref_heel","장소_한강 둑":"ref_river","1화_새벽의 다리(가로판)":"ref_legs_h"};
const DONE=[1,2,3,4,5,6,7,8,9,10,12,13,14,15,16];
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
let done={};try{done=JSON.parse(localStorage.getItem("ep02done")||"{}")}catch(_){}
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
document.addEventListener("change",e=>{const cb=e.target.closest("input[data-n]");if(!cb)return;done[cb.dataset.n]=cb.checked;cb.closest(".cut").classList.toggle("done",cb.checked);try{localStorage.setItem("ep02done",JSON.stringify(done))}catch(_){}upd()});
document.addEventListener("click",e=>{const b=e.target.closest("button.copy");if(!b)return;const el=document.getElementById(b.dataset.t);
  const ok=()=>{b.textContent="복사됨";setTimeout(()=>b.textContent="복사",1500)};
  const sel=()=>{const r=document.createRange();r.selectNodeContents(el);const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent="선택됨"};
  try{navigator.clipboard.writeText(el.textContent).then(ok,sel)}catch(_){sel()}});
upd();
