const W=1080,H=1350,C={ink:"#0b0c0f",paper:"#e9e6df",mute:"#6f7079",blood:"#b3262e",sodium:"#d9a441",wine:"#6e2a3f",gold:"#c8a45a",cold:"#7fa3c9",sil:"#050608"};
const FB="'Noto Sans KR',sans-serif",FD="'Black Han Sans',sans-serif",FS="'Nanum Myeongjo',serif",FP="'Nanum Pen Script',cursive";
// 인물 실루엣
function fig(x,base,h,o={}){
  const f=o.fill||C.sil,r=h*0.068,sw=h*0.13,neck=base-h+2*r,hip=base-h*0.47,coat=o.coat;
  const head=`<circle cx="${x}" cy="${base-h+r}" r="${r}" fill="${f}"/>`;
  const hair=o.long?`<path d="M${x-r},${base-h+r} Q${x-r*1.2},${neck+h*0.06} ${x-r*0.6},${neck+h*0.08} L${x+r*0.6},${neck+h*0.08} Q${x+r*1.2},${neck+h*0.06} ${x+r},${base-h+r} Z" fill="${f}"/>`:"";
  const body=coat
   ?`<path d="M${x-sw},${neck+h*0.05} Q${x-sw},${neck} ${x-sw*0.4},${neck} L${x+sw*0.4},${neck} Q${x+sw},${neck} ${x+sw},${neck+h*0.05} L${x+sw*1.05},${base-h*0.16} L${x+sw*0.45},${base-h*0.16} L${x+sw*0.4},${base} L${x+sw*0.1},${base} L${x},${base-h*0.18} L${x-sw*0.1},${base} L${x-sw*0.4},${base} L${x-sw*0.45},${base-h*0.16} L${x-sw*1.05},${base-h*0.16} Z" fill="${f}"/>`
   :`<path d="M${x-sw},${neck+h*0.05} Q${x-sw},${neck} ${x-sw*0.4},${neck} L${x+sw*0.4},${neck} Q${x+sw},${neck} ${x+sw},${neck+h*0.05} L${x+sw*0.8},${hip} L${x+sw*0.7},${base} L${x+sw*0.12},${base} L${x},${base-h*0.42} L${x-sw*0.12},${base} L${x-sw*0.7},${base} L${x-sw*0.8},${hip} Z" fill="${f}"/>`;
  const g=head+hair+body+(o.scarf?`<rect x="${x-sw*0.55}" y="${neck-2}" width="${sw*1.1}" height="${h*0.05}" rx="6" fill="${C.wine}"/>`:"");
  return o.rot?`<g transform="rotate(${o.rot} ${x} ${base})">${g}</g>`:g;
}
function lines(arr,x,y,fs,fam,fill,anchor="middle",lh=1.35){return `<text x="${x}" y="${y}" font-family="${fam}" font-size="${fs}" fill="${fill}" text-anchor="${anchor}">${arr.map((t,i)=>`<tspan x="${x}" dy="${i?fs*lh:0}">${t}</tspan>`).join("")}</text>`}
function bubble(cx,cy,arr,tail,o={}){
  const fs=o.fs||40,w=Math.max(...arr.map(s=>s.length))*fs*0.98+80,h=arr.length*fs*1.35+50,x=cx-w/2,y=cy-h/2;
  const t=tail?`<path d="M${cx-24},${y+h-2} L${tail[0]},${tail[1]} L${cx+24},${y+h-2} Z" fill="${C.paper}"/>`:"";
  const who=o.who?`<text x="${x+18}" y="${y-12}" font-family="${FB}" font-size="26" fill="${C.mute}">${o.who}</text>`:"";
  return `${who}<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.square?8:h/2.4}" fill="${C.paper}"/>${t}${lines(arr,cx,y+50+fs*0.35,fs,FB,C.ink)}`;
}
function cap(x,y,arr,o={}){const fs=o.fs||38,w=Math.max(...arr.map(s=>s.length))*fs*0.98+64,h=arr.length*fs*1.4+40;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#000" stroke="#2e3039" stroke-width="2"/>${lines(arr,x+32,y+28+fs*0.85,fs,FS,C.paper,"start",1.4)}`}
function svg(i,defs,body){return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${i+1}장"><defs>${defs}</defs>${body}</svg>`}
// 배경 조각
const sky=(id,a,b)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const glow=(id,c,op=0.55)=>`<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${op}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
function lamp(x,y,id){return `<circle cx="${x}" cy="${y}" r="330" fill="url(#${id})"/><rect x="${x-5}" y="${y}" width="10" height="${H}" fill="#08090b"/><path d="M${x-34},${y-6} L${x+34},${y-6} L${x+22},${y+14} L${x-22},${y+14} Z" fill="#08090b"/><ellipse cx="${x}" cy="${y+16}" rx="18" ry="6" fill="${C.sodium}"/>`}
function reeds(y0,n,seed){let s="",r=seed;for(let i=0;i<n;i++){r=(r*9301+49297)%233280;const x=(r/233280)*W;const h=80+((r*7)%120);s+=`<path d="M${x},${y0} Q${x+((r%30)-15)},${y0-h/2} ${x+((r%50)-25)},${y0-h}" stroke="#07080a" stroke-width="5" fill="none"/>`}return s}
function heel(x,y,sc,fill){return `<g transform="translate(${x} ${y}) scale(${sc}) rotate(-8)"><path d="M0,62 Q20,40 70,30 Q120,22 150,40 Q190,20 250,6 L272,0 Q286,26 280,56 L276,60 L262,196 L249,196 L246,74 Q200,84 150,100 Q90,112 40,104 Q8,96 0,62 Z" fill="${fill}"/><path d="M150,40 Q200,30 262,14 Q250,40 238,50 Q190,48 150,40 Z" fill="#000" opacity=".55"/><path d="M30,52 Q80,30 140,34" stroke="#fff" stroke-opacity=".35" stroke-width="5" fill="none"/></g>`}
function seats(y,rows,cols,dark,people=[]){let s="";for(let r=0;r<rows;r++){const yy=y+r*92,sz=70+r*8,cw=W/(cols-r*0.6);
  for(let c=0;c<cols;c++){const x=c*cw+cw*0.1+r*12,cx=x+cw*0.4,pp=people.find(p=>p[0]===r&&p[1]===c);
   if(pp&&!pp[3]){const hr=22+r*3;s+=`<path d="M${cx-hr*2},${yy+10} Q${cx-hr*2},${yy-hr*0.8} ${cx-hr*0.8},${yy-hr*0.9} L${cx+hr*0.8},${yy-hr*0.9} Q${cx+hr*2},${yy-hr*0.8} ${cx+hr*2},${yy+10} Z" fill="#030304"/><circle cx="${cx}" cy="${yy-hr*2}" r="${hr}" fill="#030304"/>`;
    if(pp[2])s+=`<path d="M${cx-hr*1.1},${yy-hr*1.15} L${cx+hr*1.1},${yy-hr*1.15} L${cx+hr*0.9},${yy-hr*0.55} L${cx-hr*0.9},${yy-hr*0.55} Z" fill="${C.wine}"/><path d="M${cx-hr*1.2},${yy-hr*2.6} Q${cx},${yy-hr*3.3} ${cx+hr*1.2},${yy-hr*2.6} L${cx+hr*1.4},${yy-hr*0.9} L${cx-hr*1.4},${yy-hr*0.9} Z" fill="#030304"/>`}
   s+=`<rect x="${x}" y="${yy}" width="${cw*0.8}" height="${sz}" rx="14" fill="${dark}"/>`;
   if(people.some(p=>p[0]===r&&p[1]===c&&p[3]))s+=`<path d="M${x+cw*0.15},${yy-4} L${x+cw*0.6},${yy-4} L${x+cw*0.62},${yy+sz*0.9} L${x+cw*0.52},${yy+sz*0.75} L${x+cw*0.47},${yy+sz*0.92} L${x+cw*0.4},${yy+12} L${x+cw*0.28},${yy+12} L${x+cw*0.26},${yy+sz*0.8} L${x+cw*0.18},${yy+sz*0.65} Z" fill="${C.wine}"/>`}}return s}
function bow(x,base,h,f){const leg=h*0.48;return `<rect x="${x-h*0.07}" y="${base-leg}" width="${h*0.14}" height="${leg}" fill="${f}"/><path d="M${x-h*0.1},${base-leg+10} L${x+h*0.1},${base-leg-10} L${x+h*0.38},${base-leg-h*0.25} L${x+h*0.26},${base-leg-h*0.38} Z" fill="${f}"/><circle cx="${x+h*0.38}" cy="${base-leg-h*0.38}" r="${h*0.068}" fill="${f}"/><path d="M${x+h*0.2},${base-leg-h*0.25} L${x+h*0.22},${base-leg+h*0.05} L${x+h*0.28},${base-leg+h*0.05} L${x+h*0.3},${base-leg-h*0.22} Z" fill="${f}"/>`}
const S=[
 {note:"표지. 고속버스 창에 비친 노부부의 실루엣, 창밖은 새벽 시골 풍경이 흐름.",
  draw:i=>svg(i,sky("a"+i,"#1a2233","#3a4a5a"),`<rect width="${W}" height="${H}" fill="url(#a${i})"/><rect x="80" y="300" width="920" height="640" rx="40" fill="#0c1118" stroke="#2a3340" stroke-width="14"/><path d="M90,760 Q300,640 520,720 T1000,680 L1000,930 L90,930 Z" fill="#1b2a22"/>${[...Array(6)].map((_,k)=>`<circle cx="${180+k*150}" cy="${700+(k%2)*30}" r="40" fill="#13201a"/>`).join("")}${fig(380,940,420,{fill:"#05070a"})}${fig(640,940,380,{fill:"#05070a",long:true})}
   <text x="540" y="170" text-anchor="middle" font-family="${FD}" font-size="120" fill="${C.paper}">첫번째 <tspan fill="${C.blood}">살인</tspan></text><text x="540" y="1210" text-anchor="middle" font-family="${FB}" font-size="34" fill="${C.mute}" letter-spacing="8">3화 · 객석 맨 뒷줄</text>`)},
 {note:"충북 괴산 과수원의 새벽. 아버지는 사과 상자를 나르고, 엄마는 보자기에 반찬을 쌈.",
  draw:i=>svg(i,sky("a"+i,"#2b3a52","#8a7a6a"),`<rect width="${W}" height="${H}" fill="url(#a${i})"/><rect y="760" width="${W}" height="590" fill="#1f2a1c"/>${[...Array(5)].map((_,k)=>`<rect x="${60+k*220}" y="520" width="20" height="260" fill="#120f0c"/><circle cx="${70+k*220}" cy="500" r="110" fill="#17221a"/>`).join("")}${fig(300,1060,460,{fill:"#0a0c0a"})}<rect x="230" y="760" width="150" height="100" fill="#3a2a1c"/>${fig(760,1060,380,{fill:"#0a0c0a"})}<rect x="700" y="900" width="120" height="90" rx="20" fill="#6a3a4a"/>${cap(60,1160,["충북 괴산. 새벽 다섯 시."])}`)},
 {note:"엄마가 아버지 등에 대고 말함. 아버지는 돌아보지 않음.",
  draw:i=>svg(i,sky("a"+i,"#3a3a3a","#1a1a1a"),`<rect width="${W}" height="${H}" fill="url(#a${i})"/>${fig(330,1300,820,{fill:"#08090a"})}${fig(820,1300,720,{fill:"#0f1012"})}${bubble(560,250,["진우 공연이 이번 주래요.","한 번은 가봐야죠."],[760,420],{fs:40,who:"엄마"})}`)},
 {note:"아버지 옆얼굴 클로즈업, 입술만 움직임. 아주 작은 글씨.",
  draw:i=>svg(i,sky("a"+i,"#2a2a2a","#111"),`<rect width="${W}" height="${H}" fill="url(#a${i})"/><circle cx="560" cy="620" r="300" fill="#0a0b0c"/><rect x="430" y="880" width="260" height="470" fill="#0a0b0c"/>${bubble(300,300,["…배우는 무슨."],[470,520],{fs:32,who:"아버지"})}`)},
 {note:"고속버스 안. 엄마 무릎 위 반찬 보따리, 아버지는 창밖만 봄.",
  draw:i=>svg(i,sky("a"+i,"#3a4656","#1b222c"),`<rect width="${W}" height="${H}" fill="url(#a${i})"/><rect x="0" y="200" width="${W}" height="420" fill="#8a9aaa" opacity=".35"/>${fig(330,1200,700,{fill:"#07090c"})}${fig(740,1200,620,{fill:"#07090c"})}<rect x="660" y="880" width="170" height="130" rx="30" fill="#7a3a4a"/>${cap(60,1180,["서울행 고속버스."])}`)},
 {note:"대학로에서 길을 헤매는 부모님. 엄마가 휴대폰 지도를 멀리 들고 눈을 찌푸림.",
  draw:i=>svg(i,sky("a"+i,"#121521","#0b0c10")+glow("g"+i,C.sodium,.4),`<rect width="${W}" height="${H}" fill="url(#a${i})"/>${[...Array(6)].map((_,k)=>`<rect x="${k*180}" y="${150+(k%3)*80}" width="160" height="900" fill="#151824"/>`).join("")}${lamp(900,300,"g"+i)}${fig(420,1150,560,{fill:"#05060a"})}${fig(640,1150,500,{fill:"#05060a",long:true})}<rect x="700" y="640" width="60" height="100" rx="8" fill="#9ab"/>${bubble(560,220,["여기가 맞나…"],[640,520],{fs:38,who:"엄마"})}`)},
 {note:"바람극장 포스터 맨 끝 '서진우' 이름을 엄마 손가락이 짚음.",
  draw:i=>svg(i,"",`<rect width="${W}" height="${H}" fill="#1d1f27"/><rect x="200" y="200" width="680" height="900" fill="#2a2d38" stroke="#4a4d58" stroke-width="6"/><text x="540" y="380" text-anchor="middle" font-family="${FD}" font-size="80" fill="${C.paper}">겨울의 끝</text>${[0,1,2,3].map(k=>`<rect x="300" y="${520+k*80}" width="480" height="20" fill="#454856"/>`).join("")}<text x="760" y="960" text-anchor="end" font-family="${FB}" font-size="34" fill="${C.sodium}">서진우</text><path d="M900,1350 L780,980 Q770,950 790,945 L820,940 L960,1350 Z" fill="#c9a98a"/>${bubble(400,1180,["여기 있네, 우리 아들 이름."],[700,1000],{fs:34,who:"엄마"})}`)},
 {note:"매표소. 아버지가 지갑에서 꼬깃꼬깃한 만 원짜리를 꺼냄.",
  draw:i=>svg(i,"",`<rect width="${W}" height="${H}" fill="#14110d"/><rect x="0" y="700" width="${W}" height="650" fill="#2a2016"/><rect x="380" y="420" width="320" height="200" fill="#d9a441" opacity=".25"/><path d="M200,1350 L320,800 L520,780 L560,1350 Z" fill="#c9a98a"/><rect x="330" y="760" width="230" height="110" rx="6" fill="#7aa36a" transform="rotate(-8 440 815)"/>${bubble(700,260,["두 장이요."],[560,520],{fs:40,who:"아버지"})}`)},
 {note:"분장실. 태식이 들뜬 얼굴로. 진우는 거울 앞에서 모름.",
  draw:i=>svg(i,glow("g"+i,"#ffe2a6",.35),`<rect width="${W}" height="${H}" fill="#14110d"/><rect x="140" y="160" width="800" height="600" fill="#1d1a16" stroke="#3a332a" stroke-width="10"/><circle cx="540" cy="460" r="420" fill="url(#g${i})"/>${fig(430,980,620,{fill:"#0b0a09"})}${fig(820,1000,560,{fill:"#18150f"})}<rect x="0" y="900" width="${W}" height="450" fill="#0e0c0a"/>${bubble(700,1050,["야, 오늘 객석 꽤 찼다?"],[800,950],{fs:36,who:"태식"})}`)},
 {note:"공연 시작. 스포트라이트 아래 진우.",
  draw:i=>svg(i,`<linearGradient id="s${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3dfae" stop-opacity=".55"/><stop offset="1" stop-color="#f3dfae" stop-opacity=".05"/></linearGradient>`,`<rect width="${W}" height="${H}" fill="#050506"/><path d="M470,0 L610,0 L840,1180 L240,1180 Z" fill="url(#s${i})"/><rect x="0" y="1180" width="${W}" height="170" fill="#0c0b0a"/>${fig(540,1180,560,{fill:"#0a0a0c",coat:true})}`)},
 {note:"진우 시점. 객석 맨 뒷줄 비상구 옆 와인색 머플러, 그 옆 줄에 부모님 두 실루엣.",
  draw:i=>svg(i,"",`<rect width="${W}" height="${H}" fill="#08090b"/><rect x="40" y="250" width="110" height="230" fill="#14161c"/><text x="95" y="240" text-anchor="middle" font-family="${FB}" font-size="22" fill="${C.cold}">EXIT</text>${seats(330,7,7,"#121318",[[0,0,1],[0,2],[0,3],[2,4],[4,1],[5,5]])}<circle cx="410" cy="300" r="70" fill="none" stroke="${C.sodium}" stroke-width="4" stroke-dasharray="10 8"/>`)},
 {note:"진우 눈 클로즈업. 동공이 커짐.",
  draw:i=>svg(i,"",`<rect width="${W}" height="${H}" fill="#0b0a09"/><ellipse cx="540" cy="620" rx="380" ry="170" fill="#e9e6df"/><circle cx="540" cy="620" r="150" fill="#2a1f18"/><circle cx="540" cy="620" r="70" fill="#000"/><circle cx="590" cy="570" r="24" fill="#fff"/>${bubble(540,1080,["…엄마?"],null,{fs:56})}`)},
 {note:"대사가 막힌 정적. 무대 위 진우가 굳어 있음.",
  draw:i=>svg(i,"",`<rect width="${W}" height="${H}" fill="#050506"/><path d="M470,0 L610,0 L840,1180 L240,1180 Z" fill="#f3dfae" opacity=".18"/>${fig(540,1180,560,{fill:"#0a0a0c",coat:true})}<text x="540" y="300" text-anchor="middle" font-family="${FD}" font-size="140" fill="${C.paper}">……</text>`)},
 {note:"은재의 손이 무릎을 꽉 쥠(1화와 같은 모티프). 와인색 머플러 끝.",
  draw:i=>svg(i,"",`<rect width="${W}" height="${H}" fill="#0a0a10"/><rect x="0" y="0" width="${W}" height="${H}" fill="#14141c"/><path d="M380,0 L470,0 L520,700 L420,720 Z" fill="${C.wine}"/><path d="M200,900 Q540,820 880,900 L880,1350 L200,1350 Z" fill="#050508"/><ellipse cx="400" cy="900" rx="110" ry="60" fill="#d8d2cc"/><ellipse cx="680" cy="900" rx="110" ry="60" fill="#d8d2cc"/>`)},
 {note:"엄마는 두 손 모아 기도, 아버지는 팔짱 낀 굳은 얼굴.",
  draw:i=>svg(i,"",`<rect width="${W}" height="${H}" fill="#08090b"/>${fig(360,1400,900,{fill:"#121318",long:true})}${fig(760,1400,960,{fill:"#0e0f12"})}<ellipse cx="360" cy="760" rx="70" ry="90" fill="#c9a98a"/><rect x="600" y="700" width="320" height="80" rx="40" fill="#1b1c22"/>`)},
 {note:"진우가 숨을 고르고 다시 대사를 이어감.",
  draw:i=>svg(i,`<linearGradient id="s${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3dfae" stop-opacity=".55"/><stop offset="1" stop-color="#f3dfae" stop-opacity=".05"/></linearGradient>`,`<rect width="${W}" height="${H}" fill="#050506"/><path d="M470,0 L610,0 L840,1180 L240,1180 Z" fill="url(#s${i})"/>${fig(540,1180,560,{fill:"#0a0a0c",coat:true})}${bubble(540,250,["그래도 나는,","이 무대 위에서만큼은…"],[560,420],{fs:40})}`)},
 {note:"아버지 눈 클로즈업. 아주 잠깐 흔들림.",
  draw:i=>svg(i,"",`<rect width="${W}" height="${H}" fill="#0b0a09"/><ellipse cx="540" cy="620" rx="360" ry="140" fill="#d8cfc2"/><circle cx="540" cy="620" r="120" fill="#2a1f18"/><circle cx="540" cy="620" r="55" fill="#000"/><path d="M200,500 Q540,420 880,500" stroke="#000" stroke-width="30" fill="none"/><path d="M700,760 q10,40 0,80" stroke="#9ab" stroke-width="10" fill="none" opacity=".8"/>`)},
 {note:"로비 쪽 극장 문이 조용히 열리고, 베이지 하이힐과 아이보리 원피스 자락이 들어옴. 반지 낀 손이 문손잡이를 잡음. 정희, 얼굴 없음.",
  draw:i=>svg(i,"",`<rect width="${W}" height="${H}" fill="#0b0b0e"/><rect x="300" y="100" width="480" height="1100" fill="#d9a441" opacity=".25"/><rect x="300" y="100" width="480" height="1100" fill="none" stroke="#2a2a2e" stroke-width="20"/><path d="M430,700 L650,700 L700,1100 L380,1100 Z" fill="#efe6d6"/>${heel(400,1140,.9,C.gold)}<circle cx="760" cy="640" r="26" fill="${C.gold}"/><rect x="740" y="610" width="90" height="40" rx="18" fill="#e9dccb"/><circle cx="790" cy="618" r="8" fill="${C.blood}"/>`)},
 {note:"하이힐 소리에 아버지가 뒤쪽 출입구로 고개를 돌림.",
  draw:i=>svg(i,"",`<rect width="${W}" height="${H}" fill="#08090b"/>${fig(560,1400,980,{fill:"#0e0f12"})}<text x="200" y="300" font-family="${FP}" font-size="110" fill="${C.paper}" transform="rotate(-8 200 300)">또각.</text>`)},
 {note:"빈 한강 둑, 가로등. 카운트다운과 다음 화 제목.",
  draw:i=>svg(i,sky("a"+i,"#070910","#11131a")+glow("g"+i,C.sodium,.45),`<rect width="${W}" height="${H}" fill="url(#a${i})"/>${lamp(880,520,"g"+i)}<path d="M0,820 L1080,760 L1080,1350 L0,1350 Z" fill="#0d0e11"/>${reeds(1350,60,3)}<text x="540" y="260" text-anchor="middle" font-family="${FD}" font-size="64" fill="${C.paper}">그날까지</text><text x="540" y="420" text-anchor="middle" font-family="${FD}" font-size="150" fill="${C.blood}">12일</text><text x="540" y="1270" text-anchor="middle" font-family="${FB}" font-size="30" fill="${C.mute}" letter-spacing="6">다음 화 · 인사 없는 퇴장</text>`)}
];
const track=document.getElementById("track"),dots=document.getElementById("dots");
track.innerHTML=S.map((s,i)=>`<div class="slide">${s.draw(i)}<div class="note">${i+1}/${S.length} · ${s.note}</div></div>`).join("");
dots.innerHTML=S.map(()=>`<i></i>`).join("");
let cur=0;
function setDot(){[...dots.children].forEach((d,i)=>d.classList.toggle("on",i===cur))}
function go(n){cur=Math.max(0,Math.min(S.length-1,n));track.scrollTo({left:cur*track.clientWidth,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});setDot()}
track.addEventListener("scroll",()=>{if(app.classList.contains("vertical"))return;const n=Math.round(track.scrollLeft/track.clientWidth);if(n!==cur){cur=n;setDot()}},{passive:true});
document.getElementById("prev").onclick=()=>go(cur-1);document.getElementById("next").onclick=()=>go(cur+1);
document.addEventListener("keydown",e=>{if(e.key==="ArrowRight")go(cur+1);if(e.key==="ArrowLeft")go(cur-1)});
const app=document.getElementById("app"),mc=document.getElementById("m-car"),mv=document.getElementById("m-ver");
mc.onclick=()=>{app.classList.remove("vertical");mc.setAttribute("aria-pressed","true");mv.setAttribute("aria-pressed","false");go(cur)};
mv.onclick=()=>{app.classList.add("vertical");mv.setAttribute("aria-pressed","true");mc.setAttribute("aria-pressed","false")};
const mb=document.getElementById("memo");mb.onclick=()=>{const off=app.classList.toggle("memo-off");mb.textContent=off?"연출 메모 보기":"연출 메모 숨기기"};
setDot();
