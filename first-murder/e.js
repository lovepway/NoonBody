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
 {note:"표지. 오프닝의 하이힐을 미리 보여줘 피드에서 멈추게 한다. 피드에서 정사각형으로 잘려도 하이힐과 제목이 가운데 1080×1080 안에 들어오게 배치.",
  draw:i=>svg(i,sky("a"+i,"#0a0d14","#141008")+glow("g"+i,C.sodium,0.5),
   `<rect width="${W}" height="${H}" fill="url(#a${i})"/>${lamp(860,240,"g"+i)}<path d="M0,820 Q540,700 1080,760 L1080,1350 L0,1350 Z" fill="#0c0d0f"/>${reeds(1350,40,7)}${heel(380,960,1.1,"#c9b48a")}
   <text x="540" y="470" text-anchor="middle" font-family="${FD}" font-size="150" fill="${C.paper}">첫번째</text><text x="540" y="630" text-anchor="middle" font-family="${FD}" font-size="150" fill="${C.blood}">살인</text>
   <text x="540" y="1250" text-anchor="middle" font-family="${FB}" font-size="34" fill="${C.mute}" letter-spacing="8">1화 · 막이 오르기 전</text>`)},
 {note:"새벽 한강 둑 와이드. 가로등은 꺼져 있고 하늘은 푸른 회색. 조깅하던 남자가 멈춰 선다. 둑 아래 풀숲을 내려다보는 시선.",
  draw:i=>svg(i,sky("a"+i,"#3a4656","#151a22"),
   `<rect width="${W}" height="${H}" fill="url(#a${i})"/><rect x="0" y="566" width="${W}" height="6" fill="#2a303a"/>${[...Array(9)].map((_,k)=>`<circle cx="${120+k*110}" cy="${560}" r="4" fill="#8a94a6" opacity=".5"/>`).join("")}
   <rect x="895" y="380" width="10" height="${H}" fill="#0d1015"/><path d="M866,374 L934,374 L922,394 L878,394 Z" fill="#0d1015"/><circle cx="120" cy="520" r="210" fill="#0c0f14"/><rect x="108" y="560" width="26" height="400" fill="#0c0f14"/>
   <path d="M0,700 L1080,640 L1080,1350 L0,1350 Z" fill="#161a21"/>${fig(700,690,330,{fill:"#07090c"})}${reeds(1350,60,3)}
   <text x="790" y="330" font-family="${FP}" font-size="110" fill="${C.paper}" transform="rotate(-5 790 330)">헉…</text>
   ${cap(60,1150,["새벽 5시 40분, 한강."])}`)},
 {note:"핵심 컷. 풀숲에 누운 여자의 다리. 원피스 밑단부터 발끝까지만 보여주고 얼굴, 상처, 피는 그리지 않는다. 살이 비치는 검은 스타킹, 오른발은 하이힐이 벗겨져 옆에 떨어져 있고 왼발엔 그대로. 발목은 스타킹으로 묶여 있다. 선정성보다 정적과 불길함으로 끌고 간다.",
  draw:i=>svg(i,`<linearGradient id="a${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c3644"/><stop offset="1" stop-color="#11151b"/></linearGradient><linearGradient id="hl${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>`,
   `<rect width="${W}" height="${H}" fill="url(#a${i})"/>${reeds(640,50,17)}<rect x="0" y="600" width="${W}" height="750" fill="#151a20"/>
   <g transform="translate(-40 160) scale(1.12)">
   <path id="lgA${i}" d="M40,610 C200,600 330,622 440,662 C540,664 660,676 790,708 C840,706 900,712 940,736 C912,758 850,760 806,754 C660,744 540,734 440,726 C330,716 200,712 40,712 Z" fill="#c4a088"/>
   <path d="M40,610 C200,600 330,622 440,662 C540,664 660,676 790,708 C840,706 900,712 940,736 C912,758 850,760 806,754 C660,744 540,734 440,726 C330,716 200,712 40,712 Z" fill="#0b0b0d" opacity=".62"/>
   <path d="M120,640 C260,640 360,660 440,684 C560,690 680,704 800,724" stroke="#fff" stroke-opacity=".22" stroke-width="10" fill="none"/>
   <path d="M40,740 C190,742 310,770 420,820 C520,790 640,780 760,790 L790,792 C800,800 800,830 790,840 C640,846 520,856 420,872 C300,856 180,836 40,830 Z" fill="#c4a088"/>
   <path d="M40,740 C190,742 310,770 420,820 C520,790 640,780 760,790 L790,792 C800,800 800,830 790,840 C640,846 520,856 420,872 C300,856 180,836 40,830 Z" fill="#0b0b0d" opacity=".62"/>
   <path d="M120,770 C250,780 340,800 420,836 C540,812 660,806 770,806" stroke="#fff" stroke-opacity=".2" stroke-width="9" fill="none"/>
   <g transform="translate(770 760) scale(.55) rotate(10)"><path d="M0,62 Q20,40 70,30 Q120,22 150,40 Q190,20 250,6 L272,0 Q286,26 280,56 L276,60 L262,196 L249,196 L246,74 Q200,84 150,100 Q90,112 40,104 Q8,96 0,62 Z" fill="#cdb68b"/></g>
   <rect x="736" y="690" width="26" height="170" rx="10" fill="#050506" transform="rotate(-8 749 775)"/><rect x="760" y="694" width="20" height="160" rx="9" fill="#050506" transform="rotate(10 770 774)"/><path d="M772,860 Q790,900 760,930 M772,860 Q800,890 820,920" stroke="#050506" stroke-width="9" fill="none" stroke-linecap="round"/>
   <path d="M0,560 Q60,600 30,650 Q90,700 40,760 Q110,800 60,880 L0,900 Z" fill="#ddd3c0"/><path d="M0,560 Q60,600 30,650 Q90,700 40,760 Q110,800 60,880" stroke="#a89c86" stroke-width="4" fill="none"/>
   </g>
   ${heel(860,1030,.62,"#cdb68b")}${reeds(1350,80,29)}
   <rect x="18" y="18" width="${W-36}" height="${H-36}" fill="none" stroke="${C.blood}" stroke-width="6"/>`)},
 {note:"암전 한 장. 오프닝이 미래라는 것만 알려주고, 누구인지는 말하지 않는다. 1부의 모든 화가 이 숫자를 하나씩 줄이며 끝난다.",
  draw:i=>svg(i,"",`<rect width="${W}" height="${H}" fill="#000"/>${lines(["그날로부터"],540,600,52,FS,C.mute)}<text x="540" y="760" text-anchor="middle" font-family="${FD}" font-size="160" fill="${C.blood}">14일 전</text>`)},
 {note:"대학로 극장 입구. 지하로 내려가는 계단, '바람극장' 간판. 포스터 맨 끝의 작은 이름이 진우.",
  draw:i=>svg(i,sky("a"+i,"#121521","#0b0c10")+glow("g"+i,C.sodium,0.4),
   `<rect width="${W}" height="${H}" fill="url(#a${i})"/><rect x="0" y="0" width="${W}" height="760" fill="#0f1118"/>${[...Array(6)].map((_,k)=>`<rect x="${40+k*170}" y="${120+(k%2)*40}" width="120" height="160" fill="${k===3?C.sodium:"#1b1e28"}" opacity="${k===3?.35:1}"/>`).join("")}
   <rect x="300" y="430" width="480" height="120" fill="#1a1612" stroke="${C.sodium}" stroke-width="4"/><text x="540" y="512" text-anchor="middle" font-family="${FD}" font-size="64" fill="${C.sodium}">바람극장</text><circle cx="540" cy="620" r="220" fill="url(#g${i})"/>
   <path d="M330,760 L750,760 L690,1350 L390,1350 Z" fill="#07080a"/>${[...Array(9)].map((_,k)=>`<rect x="${336+k*7}" y="${790+k*62}" width="${408-k*14}" height="8" fill="#1d1a16"/>`).join("")}
   <rect x="830" y="560" width="190" height="270" fill="#1d1f27"/><text x="925" y="610" text-anchor="middle" font-family="${FD}" font-size="30" fill="${C.paper}">겨울의 끝</text>${[0,1,2].map(k=>`<rect x="860" y="${650+k*40}" width="130" height="10" fill="#3a3c46"/>`).join("")}<text x="985" y="800" text-anchor="end" font-family="${FB}" font-size="16" fill="${C.mute}">서진우</text>
   ${cap(60,1140,["대학로. 지하 1층,","객석 60석."])}`)},
 {note:"무대. 위에서 떨어지는 스포트라이트 하나, 진우는 실루엣. 대사는 극 중 대사라 말풍선을 각진 형태로 구분.",
  draw:i=>svg(i,`<linearGradient id="s${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3dfae" stop-opacity=".55"/><stop offset="1" stop-color="#f3dfae" stop-opacity=".05"/></linearGradient>`,
   `<rect width="${W}" height="${H}" fill="#050506"/><path d="M470,0 L610,0 L840,1180 L240,1180 Z" fill="url(#s${i})"/><ellipse cx="540" cy="1180" rx="300" ry="50" fill="#f3dfae" opacity=".25"/><rect x="0" y="1180" width="${W}" height="170" fill="#0c0b0a"/>
   ${fig(540,1180,560,{fill:"#0a0a0c",coat:true})}${bubble(540,250,["그래도 나는,","이 무대 위에서만큼은","살아 있었다."],[560,420],{square:true,fs:42,who:"진우 (극 중 대사)"})}`)},
 {note:"객석. 반쯤 빈 자리. 맨 뒷줄 왼쪽(출입문 옆)에 와인색 머플러를 두른 실루엣 하나. 독자는 아직 신경 쓰지 않는다.",
  draw:i=>svg(i,"",
   `<rect width="${W}" height="${H}" fill="#08090b"/><rect x="0" y="0" width="${W}" height="220" fill="#0d0e12"/><rect x="40" y="250" width="110" height="230" fill="#14161c"/><text x="95" y="240" text-anchor="middle" font-family="${FB}" font-size="22" fill="${C.cold}">EXIT</text>
   ${seats(330,7,7,"#121318",[[0,0,1],[1,3],[1,5],[2,1],[2,2],[3,4],[3,6],[4,0],[4,3],[5,2],[5,5],[6,1]])}${cap(560,1170,["오늘 관객, 서른 명."])}`)},
 {note:"커튼콜. 진우가 깊게 인사. 박수 효과음은 작게, 객석보다 작은 소리라는 느낌.",
  draw:i=>svg(i,`<linearGradient id="s${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3dfae" stop-opacity=".4"/><stop offset="1" stop-color="#f3dfae" stop-opacity=".05"/></linearGradient>`,
   `<rect width="${W}" height="${H}" fill="#050506"/><path d="M0,0 L180,0 L230,1100 L0,1100 Z" fill="#3a0f14"/><path d="M1080,0 L900,0 L850,1100 L1080,1100 Z" fill="#3a0f14"/><path d="M440,0 L640,0 L800,1100 L280,1100 Z" fill="url(#s${i})"/><rect x="0" y="1100" width="${W}" height="250" fill="#0c0b0a"/>
   ${bow(480,1100,560,"#0a0a0c")}
   <text x="140" y="330" font-family="${FP}" font-size="80" fill="${C.paper}" opacity=".7" transform="rotate(-8 140 330)">짝</text><text x="820" y="420" font-family="${FP}" font-size="64" fill="${C.paper}" opacity=".55">짝</text><text x="210" y="620" font-family="${FP}" font-size="56" fill="${C.paper}" opacity=".4">짝…</text>
   ${cap(60,1170,["박수 소리가 객석보다 작았다."])}`)},
 {note:"분장실. 전구 테두리 거울, 왼쪽 위 전구 하나는 늘 나가 있음(설정집 고정). 태식 첫 등장.",
  draw:i=>svg(i,glow("g"+i,"#ffe2a6",0.35),
   `<rect width="${W}" height="${H}" fill="#14110d"/><rect x="140" y="160" width="800" height="600" fill="#1d1a16" stroke="#3a332a" stroke-width="10"/><circle cx="540" cy="460" r="420" fill="url(#g${i})"/>
   ${[...Array(8)].map((_,k)=>`<circle cx="${180+k*103}" cy="140" r="20" fill="${k===0?"#2a2620":"#ffe2a6"}"/>`).join("")}${[...Array(5)].map((_,k)=>`<circle cx="120" cy="${210+k*120}" r="20" fill="#ffe2a6"/><circle cx="960" cy="${210+k*120}" r="20" fill="#ffe2a6"/>`).join("")}
   ${fig(430,980,620,{fill:"#0b0a09"})}${fig(820,1000,560,{fill:"#18150f"})}<rect x="0" y="900" width="${W}" height="450" fill="#0e0c0a"/>
   ${bubble(700,1010,["야 서진우, 오늘 그 대사 쩔었다."],[800,940],{fs:36,who:"태식"})}${bubble(330,1160,["서른 명 앞에서?"],[400,1100],{fs:38,who:"진우"})}${bubble(700,1280,["서른 명이면 우리 기준 매진이지 ㅋㅋ"],[820,1240],{fs:30})}`)},
 {note:"휴대폰 클로즈업. 은행 앱 잔액. 이 숫자가 10화 오피스텔과의 대비가 된다.",
  draw:i=>svg(i,"",
   `<rect width="${W}" height="${H}" fill="#0b0c0f"/><path d="M0,1350 L0,980 Q200,900 330,940 L420,1350 Z" fill="#1a1714"/><rect x="290" y="190" width="500" height="900" rx="56" fill="#050608" stroke="#2e3039" stroke-width="6"/><rect x="316" y="230" width="448" height="820" rx="34" fill="#121620"/>
   <text x="540" y="330" text-anchor="middle" font-family="${FB}" font-size="30" fill="${C.mute}">입출금 통장</text><text x="540" y="440" text-anchor="middle" font-family="${FB}" font-size="76" font-weight="700" fill="${C.paper}">12,400원</text>
   ${[["편의점","-3,800"],["교통","-1,450"],["극단 출연료","+150,000"],["월세(태식)","-100,000"]].map((r,k)=>`<text x="350" y="${560+k*80}" font-family="${FB}" font-size="28" fill="${C.mute}">${r[0]}</text><text x="730" y="${560+k*80}" text-anchor="end" font-family="${FB}" font-size="28" fill="${r[1][0]==="+"?C.cold:C.paper}">${r[1]}</text>`).join("")}
   ${bubble(540,1190,["…오늘도 너네 집, 한 번만 더."],[460,1110],{fs:36,who:"진우"})}`)},
 {note:"밤거리 투샷. 진우와 태식이 걸어간다. 내레이션으로 1화의 주인공 소개를 마무리.",
  draw:i=>svg(i,sky("a"+i,"#0b0e18","#0a0b0e")+glow("g"+i,C.sodium,0.45),
   `<rect width="${W}" height="${H}" fill="url(#a${i})"/>${[...Array(7)].map((_,k)=>`<rect x="${k*160}" y="${200+(k%3)*60}" width="140" height="${800-(k%3)*60}" fill="#0e1017"/>`).join("")}${lamp(200,330,"g"+i)}
   <rect x="0" y="1040" width="${W}" height="310" fill="#0c0d10"/>${fig(560,1060,420,{coat:true})}${fig(720,1066,400,{})}<ellipse cx="640" cy="1066" rx="240" ry="18" fill="#000" opacity=".6"/>
   ${cap(60,90,["서른두 살, 서진우.","아직은 무명."])}`)},
 {note:"불 꺼진 객석, 맨 뒷줄 왼쪽 자리에 누군가 두고 간 와인색 머플러. 와인색은 은재의 색.",
  draw:i=>svg(i,glow("g"+i,C.cold,0.18),
   `<rect width="${W}" height="${H}" fill="#050608"/><circle cx="300" cy="640" r="520" fill="url(#g${i})"/>${seats(420,5,6,"#0d0e12",[[0,0,0,1]])}
   <text x="540" y="260" text-anchor="middle" font-family="${FB}" font-size="30" fill="${C.mute}">맨 뒷줄, 왼쪽 자리.</text>
   `)},
 {note:"엔딩 컷. 3장과 같은 구도, 같은 다리. 하지만 밤이고 가로등 불빛 아래. 발목이 묶여 있지 않다. 발끝이 잠깐 움찔한다. 이 여자는 쓰러진 직후 아직 살아 있었고, 누군가 나중에 묶었다는 걸 다시 읽는 독자만 알아챈다. 회상(98~99화)에서 같은 컷으로 회수.",
  draw:i=>svg(i,`<linearGradient id="a${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0b10"/><stop offset="1" stop-color="#14110b"/></linearGradient><linearGradient id="hl${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>`,
   `<rect width="${W}" height="${H}" fill="url(#a${i})"/><circle cx="900" cy="200" r="520" fill="${C.sodium}" opacity=".16"/>${reeds(640,50,17)}<rect x="0" y="600" width="${W}" height="750" fill="#151a20"/>
   <g transform="translate(-40 160) scale(1.12)">
   <path id="lgA${i}" d="M40,610 C200,600 330,622 440,662 C540,664 660,676 790,708 C840,706 900,712 940,736 C912,758 850,760 806,754 C660,744 540,734 440,726 C330,716 200,712 40,712 Z" fill="#c4a088"/>
   <path d="M40,610 C200,600 330,622 440,662 C540,664 660,676 790,708 C840,706 900,712 940,736 C912,758 850,760 806,754 C660,744 540,734 440,726 C330,716 200,712 40,712 Z" fill="#0b0b0d" opacity=".62"/>
   <path d="M120,640 C260,640 360,660 440,684 C560,690 680,704 800,724" stroke="#fff" stroke-opacity=".22" stroke-width="10" fill="none"/>
   <path d="M40,740 C190,742 310,770 420,820 C520,790 640,780 760,790 L790,792 C800,800 800,830 790,840 C640,846 520,856 420,872 C300,856 180,836 40,830 Z" fill="#c4a088"/>
   <path d="M40,740 C190,742 310,770 420,820 C520,790 640,780 760,790 L790,792 C800,800 800,830 790,840 C640,846 520,856 420,872 C300,856 180,836 40,830 Z" fill="#0b0b0d" opacity=".62"/>
   <path d="M120,770 C250,780 340,800 420,836 C540,812 660,806 770,806" stroke="#fff" stroke-opacity=".2" stroke-width="9" fill="none"/>
   <g transform="translate(770 760) scale(.55) rotate(10)"><path d="M0,62 Q20,40 70,30 Q120,22 150,40 Q190,20 250,6 L272,0 Q286,26 280,56 L276,60 L262,196 L249,196 L246,74 Q200,84 150,100 Q90,112 40,104 Q8,96 0,62 Z" fill="#cdb68b"/></g>
   <path d="M960,690 Q990,720 975,760 M990,670 Q1030,720 1010,780" stroke="${C.paper}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>
   <path d="M0,560 Q60,600 30,650 Q90,700 40,760 Q110,800 60,880 L0,900 Z" fill="#ddd3c0"/><path d="M0,560 Q60,600 30,650 Q90,700 40,760 Q110,800 60,880" stroke="#a89c86" stroke-width="4" fill="none"/>
   </g>
   ${heel(860,1030,.62,"#cdb68b")}${reeds(1350,80,29)}
   <text x="760" y="560" font-family="${FP}" font-size="96" fill="${C.paper}" transform="rotate(-8 760 560)">움찔</text><text x="540" y="1150" text-anchor="middle" font-family="${FD}" font-size="64" fill="${C.blood}">그날까지 14일</text><text x="540" y="1240" text-anchor="middle" font-family="${FB}" font-size="30" fill="${C.mute}" letter-spacing="6">다음 화 · 대사 두 줄</text>`)}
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
