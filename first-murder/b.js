const STYLE="Korean webtoon style, semi-realistic noir, thin clean lineart, 2-3 tone flat cel shading, muted desaturated palette, ";
const SW=[
 ["먹색 기본","#14151a","모든 장면의 바탕. 밤 장면이 많으므로 검정 대신 약간 푸른 먹색."],
 ["종이색","#e9e6df","피부 하이라이트, 말풍선, 낮 장면의 빛."],
 ["핏빛 레드","#b3262e","살인과 관련된 것에만. 사건 현장, 뉴스 속보 띠, 은재의 립 컬러. 1~4부에서는 한 화에 한 번 이하로 아낍니다. 스타킹 자체는 검정이지만 스타킹이 나오는 컷의 배경이나 테두리에 이 색을 깔아줍니다."],
 ["와인","#6e2a3f","은재의 시그니처. 편지지, 팬카페 프로필, 머플러. 독자가 은재를 알아보는 무의식적 단서."],
 ["나트륨 앰버","#d9a441","가로등과 회상. 한강 둑 가로등, 2년 6개월 전 회상 장면 전체 톤."],
 ["뉴스 블루","#7fa3c9","TV 화면, 경찰서 형광등, 취조실. 차갑고 공적인 세계."],
 ["골드","#c8a45a","정희의 시그니처. 반지, 봉투의 금박, 오피스텔 키카드. 돈과 스폰서의 색."],
 ["스타 화이트","#f6f3ec","5부 펜트하우스. 지나치게 밝고 깨끗해서 오히려 불안한 흰색."]
];
const C=[
 {n:"서진우",m:"32세 · 183cm · 연극배우",role:["r-main","주인공"],h:183,chips:["#2b2a28","#a0805a","#e9e6df"],
  face:"갸름한 얼굴, 짙은 일자 눈썹, 쌍꺼풀 없는 긴 눈, 높은 콧대. 왼쪽 눈 밑에 작은 점 하나. 웃으면 한쪽 입꼬리만 먼저 올라감.",
  hair:"흑발, 앞머리가 눈썹을 살짝 덮는 길이. 1부는 덥수룩, 5부는 정돈된 투블럭.",
  body:"마른 근육형, 어깨가 넓고 목이 김. 무대 배우라 자세가 곧음.",
  face2:"기본 표정은 피곤한 미소. 한강 관련 장면에선 얼굴을 그리지 않음 (손, 뒷모습, 그림자).",
  stages:[["1부 무명","목 늘어난 회색 후드, 낡은 국방색 야상, 닳은 컨버스"],["1부 후반","새 카멜 코트, 검정 터틀넥, 은색 시계 (정희의 선물)"],["3부 용의자","검정 패딩 후드를 깊게, 마스크, 수염 자람"],["5부 스타","실크 가운 / 수트, 시계는 1부 은색 시계 그대로 (못 버림)"]],
  rule:"은색 시계는 정희가 준 물건. 1부 후반부터 끝까지 차고 다니며, 5부 면회 장면에서 진우가 시계를 쥐는 컷으로 의미가 회수됩니다.",
  prompt:"handsome Korean man, 32 years old, 183cm, slim athletic build, long narrow monolid eyes, straight thick eyebrows, high nose bridge, small mole under left eye, black hair with bangs covering eyebrows, tired gentle smile, wearing worn grey hoodie and faded olive field jacket, silver wristwatch, character sheet, front side back views"},
 {n:"이은재",m:"32세 · 178cm · 물류센터 야간직",role:["r-kill","진범"],h:178,chips:["#6e2a3f","#b3262e","#1d1c1f"],
  face:"긴 얼굴, 날렵한 턱선, 가늘게 올라간 눈꼬리, 얇은 입술. 웃을 때 입꼬리가 아주 조금만 올라감 (이 웃음이 3부 술집과 4부 자수 장면의 단서).",
  hair:"어깨까지 오는 검은 생머리, 앞머리 없음. 일할 땐 낮게 묶음.",
  body:"키 크고 마름, 손이 크고 손가락이 김. 걸을 때 소리가 거의 없음.",
  face2:"평소엔 무표정에 가까운 차분함. 진우 앞에서만 소녀처럼 밝아짐. 이 대비가 5부 면회의 섬뜩함.",
  stages:[["1~3부 팬","와인색 머플러, 검정 롱코트, 객석에서는 얼굴 반쯤 그림자"],["3부 술집","검정 원피스, 살이 비치는 검은 스타킹, 와인색 립. 입꼬리만 클로즈업"],["4부 자수","베이지 트렌치코트, 살이 비치는 검은 스타킹, 하이힐 (피해자들과 같은 차림)"],["5부 수감","하늘색 수용복, 화장기 없는 얼굴, 머리 짧게 자름"]],
  rule:"3부 술집 장면 전까지 정면 얼굴을 그리지 않습니다. 대신 와인색 머플러나 와인색 편지지가 매번 같이 나와서, 다시 읽는 독자가 은재를 찾을 수 있게 합니다.",
  prompt:"tall slender Korean trans woman, 32 years old, 178cm, long sharp jawline, narrow upturned eyes, thin lips with faint subtle smile, shoulder-length straight black hair no bangs, long fingers, wine-colored scarf, long black coat, calm unreadable expression, character sheet, front side back views"},
 {n:"마정희",m:"44세 · 165cm · 화장품 회사 대표",role:["r-main","스폰서 · 첫 피해자"],h:165,chips:["#c8a45a","#efe6d6","#3a2b26"],
  face:"96화 전까지 얼굴 공개 금지. 공개 시: 우아한 계란형, 진한 눈매, 붉은 립, 눈가에 잔주름.",
  hair:"짙은 갈색 웨이브 단발, 늘 단정하게 드라이.",
  body:"관리된 몸매. 손이 하얗고 가늘며, 오른손 약지에 골드 반지.",
  face2:"얼굴 대신 손으로 연기: 봉투를 건네는 손, 진우 뺨을 쓰다듬는 손, 진우 팔을 붙잡는 손.",
  stages:[["후원의 밤","아이보리 실크 원피스, 진주 귀걸이, 베이지 에나멜 하이힐"],["한강의 밤","같은 아이보리 원피스 + 카멜 트렌치. 1화 하이힐 한 짝과 같은 구두"]],
  rule:"반지 낀 손, 아이보리 원피스 뒷모습, 베이지 하이힐. 이 셋은 나올 때마다 똑같이 그립니다. 1화 풀숲의 하이힐이 정희의 구두라는 걸 100화에서 알아봐야 하기 때문입니다.",
  prompt:"elegant Korean woman, 44 years old, dark brown wavy bob, ivory silk dress, pearl earrings, gold ring with small ruby on right ring finger, beige patent high heels, shot from behind or hands only, face hidden in shadow, character sheet"},
 {n:"박태식",m:"33세 · 175cm · 극단 동기 → 매니저",role:["r-sub","친구"],h:175,chips:["#3d4a3a","#8a6a4a","#d9d2c5"],
  face:"둥근 얼굴, 짧고 굵은 눈썹, 큰 입. 표정이 크고 감정이 다 드러남.",hair:"짧은 스포츠 머리.",body:"다부지고 약간 통통함.",
  face2:"욕하면서 챙기는 타입. 화날 때 귀가 빨개짐.",
  stages:[["1~4부","카키 작업 점퍼, 비니"],["5부 매니저","검정 정장인데 넥타이는 늘 느슨함"]],
  rule:"진우 옆에 설 때 늘 진우보다 반 박자 늦게, 반 걸음 뒤에 그립니다.",
  prompt:"Korean man, 33 years old, 175cm, stocky build, round face, short buzz cut, thick short eyebrows, expressive big mouth, khaki work jacket and beanie, character sheet"},
 {n:"오세라",m:"30세 · 163cm · 극단 여배우",role:["r-sub","진우 편 · 5부 연인"],h:163,chips:["#5a6b7a","#e0c9b0","#2a2a2a"],
  face:"동그란 눈, 주근깨, 화장기 거의 없음.",hair:"턱선 단발, 앞머리 있음.",body:"작고 단단함.",
  face2:"웃음이 많지만 진우를 볼 때만 걱정스러운 눈.",
  stages:[["1~4부","오버핏 니트, 청바지, 운동화"],["5부","단정한 셔츠 원피스"]],
  rule:"정희, 피해자들과 겹치지 않게 원피스+하이힐 조합은 끝까지 피합니다 (5부에서도 굽 없는 신발).",
  prompt:"Korean woman, 30 years old, 163cm, short chin-length bob with bangs, freckles, round eyes, minimal makeup, oversized knit sweater and jeans, sneakers, character sheet"},
 {n:"윤채린",m:"37세 · 168cm · 쇼호스트 · 전여친",role:["r-kill","네 번째 피해자"],h:168,chips:["#a33a4a","#f0d8c8","#222"],
  face:"화려한 이목구비, 또렷한 립라인, 방송용 미소.",hair:"긴 갈색 웨이브.",body:"늘씬함.",
  face2:"카메라 앞 미소와 혼자 있을 때 지친 얼굴의 대비.",
  stages:[["2부","네이비 랩 원피스, 하이힐"],["회상(연애 시절)","티셔츠에 슬리퍼, 머리 묶음"]],
  rule:"연애 시절 회상은 앰버 톤, 현재는 블루 톤으로 나눠 그립니다.",
  prompt:"glamorous Korean woman, 37 years old, 168cm, long brown wavy hair, defined lips, TV home-shopping host, navy wrap dress and heels, polished smile, character sheet"},
 {n:"강필중",m:"52세 · 172cm · 강력계 반장",role:["r-cop","형사"],h:172,chips:["#4a4a48","#7a6a55","#c8c2b5"],
  face:"각진 얼굴, 깊은 팔자주름, 처진 눈꺼풀, 반백의 수염 자국.",hair:"짧은 반백 머리, 정수리 숱 적음.",body:"배 나온 단단한 체형.",
  face2:"웃지 않음. 담배 대신 막대사탕을 문다 (금연 중).",
  stages:[["전 시기","구겨진 갈색 바바리, 넥타이 없는 와이셔츠"]],
  rule:"막대사탕은 강반장의 상징. 흥분하면 깨물어 부숩니다.",
  prompt:"Korean police detective, 52 years old, square face, deep nasolabial folds, heavy eyelids, salt-and-pepper short hair, stubble, stocky with belly, wrinkled brown trench coat, lollipop in mouth, character sheet"},
 {n:"신하린",m:"34세 · 166cm · 형사 (프로파일러 출신)",role:["r-cop","형사"],h:166,chips:["#2f3d4f","#7fa3c9","#e6e2da"],
  face:"무표정한 얼굴, 안경 (얇은 메탈테), 시선이 늘 상대의 손을 봄.",hair:"낮게 묶은 포니테일.",body:"보통 체형.",
  face2:"생각할 때 펜 뚜껑을 딸깍거림.",
  stages:[["전 시기","네이비 블레이저, 흰 셔츠, 낮은 로퍼"]],
  rule:"은재와 대면하는 장면에서는 둘을 같은 높이, 같은 크기로 그려 대결 구도를 만듭니다.",
  prompt:"Korean female detective, 34 years old, low ponytail, thin metal-frame glasses, expressionless analytical gaze, navy blazer, white shirt, loafers, holding a pen, character sheet"},
 {n:"김민규",m:"31세 · 170cm · 극단 후배",role:["r-sub","배신하는 친구"],h:170,chips:["#4a4250","#bfb6a8","#222"],
  face:"눈이 작고 늘 곁눈질하는 인상.",hair:"가르마 탄 머리.",body:"마름.",face2:"웃을 때 눈은 안 웃음.",
  stages:[["전 시기","체크 셔츠, 백팩"]],rule:"3부 익명 인터뷰 장면은 모자이크 + 음성변조 자막으로 처리.",
  prompt:"Korean man, 31 years old, slim, small eyes, side-parted hair, plaid shirt, backpack, sly sideways glance, character sheet"},
 {n:"조민혁",m:"29세 · 174cm · 렉카 유튜버",role:["r-sub","확성기"],h:174,chips:["#1e1e1e","#d93a3a","#e9e6df"],
  face:"과장된 표정, 하얀 치아.",hair:"탈색한 금발.",body:"보통.",face2:"늘 휴대폰 화면 속 프레임으로 등장.",
  stages:[["전 시기","검정 후드, 헤드셋"]],rule:"직접 등장보다 휴대폰 화면 속 방송 UI로 그리는 비중을 높입니다.",
  prompt:"Korean male YouTuber, 29, bleached blond hair, black hoodie, gaming headset, exaggerated shocked expression, seen through smartphone livestream UI"},
 {n:"진우 부모",m:"60대 · 충북 과수원",role:["r-sub","가족"],h:168,chips:["#6a5a45","#a8946a","#d8cfbf"],
  face:"아버지: 햇볕에 그을린 각진 얼굴, 굳게 다문 입. 어머니: 작고 둥근 얼굴, 진우와 같은 눈.",hair:"아버지 짧은 백발, 어머니 짧은 파마.",body:"둘 다 작고 마름.",
  face2:"아버지는 끝까지 웃지 않다가 100화 근처 한 컷에서만 눈물.",
  stages:[["상경할 때","아버지 등산 점퍼, 어머니 꽃무늬 블라우스와 누빔 조끼"]],rule:"4화 로비 장면과 97화 회수 장면은 같은 앵글로 그립니다.",
  prompt:"elderly Korean rural couple in their 60s, sun-tanned stern father in hiking jacket, small mother with permed short hair in floral blouse and quilted vest, character sheet"}
];
const PL=[
 {n:"바람극장",e:"1–15, 회상",c:"#d9a441",d:"대학로 지하 1층 소극장. 객석 60석, 계단식. 무대 뒤 좁은 분장실, 거울에 전구 테두리.",fix:["객석 맨 뒷줄 출입문은 무대 기준 왼쪽 (부모님과 은재가 앉는 자리)","로비 벽에 공연 포스터, 진우는 맨 끝 작은 이름","분장실 거울 왼쪽 위 전구 하나는 늘 나가 있음"],p:"small underground theater in Daehak-ro Seoul, 60 seats tiered, dim warm stage light, empty seats, exit door at back left"},
 {n:"진우의 오피스텔",e:"10–60",c:"#c8a45a",d:"마포구 12층 원룸 오피스텔. 통창 너머 멀리 한강이 보임.",fix:["창은 침대 오른쪽, 한강은 창의 왼쪽 아래에 작게","3부부터 창이 신문지로 덮임","현관 도어락은 골드 키카드식"],p:"modern studio officetel 12th floor Seoul, large window with distant Han River view at night, bed on left, minimal furniture"},
 {n:"룸 술집",e:"13–14",c:"#b3262e",d:"강남 지하 룸. 붉은 간접조명, 가죽 소파, 대리석 테이블에 양주병.",fix:["진우는 늘 소파 가운데","벽면 거울에 일행 전체가 비침 (거울 속에 은재가 잠깐 비치는 컷 가능)"],p:"private karaoke lounge room Gangnam, red indirect lighting, leather sofa, marble table with whisky bottles, mirror wall"},
 {n:"한강 둑",e:"1, 16, 98–100",c:"#d9a441",d:"망원한강공원 끝 인적 드문 둑. 경사진 풀밭, 아래로 갈대, 위에 가로등 하나. 멀리 다리 불빛.",fix:["가로등은 딱 하나, 둑 위 오른쪽","둑 경사면에 콘크리트 계단 (진우가 도망치는 방향)","왼쪽 위 나무 그늘 (은재가 숨어 보는 자리)","풀숲 하이힐 위치는 1화와 100화가 같아야 함"],p:"lonely Han River embankment at night, single sodium streetlight on top right, grassy slope down to reeds, concrete stairs, dark tree on upper left, distant bridge lights"},
 {n:"포장마차 · 호프집",e:"22, 50",c:"#d9a441",d:"친구들 술자리. 포장마차는 주황 비닐 천막, 호프집은 벽걸이 TV가 있는 시끄러운 가게.",fix:["호프집 TV는 늘 뉴스 채널","50화 은재는 TV 아래 구석 테이블"],p:"Korean pojangmacha street tent bar orange tarp at night / noisy Korean beer pub with wall-mounted TV showing news"},
 {n:"마포서 취조실",e:"36–60",c:"#7fa3c9",d:"회색 벽, 철제 책상, 한쪽 벽 전면 매직미러. 형광등 하나가 깜빡임.",fix:["진우는 늘 매직미러를 등지고 앉음","책상 위 피해자 사진은 뒤집어진 상태로 그림"],p:"Korean police interrogation room, grey walls, steel table, one-way mirror wall, flickering fluorescent light, cold blue tone"},
 {n:"교도소 접견실",e:"90–95",c:"#7fa3c9",d:"유리 칸막이와 수화기. 좁은 부스, 뒤로 교도관.",fix:["진우는 화면 왼쪽, 은재는 오른쪽","유리에 진우 얼굴이 비쳐 은재 얼굴과 겹치는 컷을 95화에 한 번"],p:"prison visitation booth, glass partition with telephone handsets, narrow cubicle, guard in background, cold fluorescent light"},
 {n:"펜트하우스",e:"81–89",c:"#f6f3ec",d:"한남동 고층. 하얀 대리석, 통유리 전면에 한강.",fix:["한강 쪽 창에 늘 블라인드가 반쯤 내려와 있음","거실 벽에 진우 주연 영화 포스터"],p:"luxury white marble penthouse in Seoul, floor-to-ceiling windows overlooking Han River, half-lowered blinds, sterile bright daylight"},
 {n:"은재의 원룸",e:"12, 92 이후",c:"#6e2a3f",d:"오피스텔 건너편 낡은 원룸. 창가에 망원렌즈 카메라.",fix:["벽 한 면 전체가 진우 사진 (92화 이후에만 전체 공개)","책상 위 와인색 편지지 묶음"],p:"cramped old studio apartment at night, telephoto camera by window, wall covered with photos of one man (blurred), wine-colored letter paper on desk"}
];
const PR=[
 {n:"베이지 하이힐 한 짝",e:"1, 4, 98, 100",c:"#c8a45a",d:"정희의 구두. 베이지 에나멜, 굽 9cm, 앞코가 뾰족함. 오른쪽 한 짝만 풀숲에.",fix:["1화와 100화 같은 각도, 같은 풀숲"],p:"single beige patent leather stiletto heel 9cm pointed toe lying in dark grass at night"},
 {n:"살이 비치는 검은 스타킹",e:"사건 장면, 50, 63, 99",c:"#b3262e",d:"범행 도구이자 시그니처. 15데니어 정도의 얇은 검정 스타킹으로, 살결이 은은하게 비침. 결박된 손발은 실루엣과 매듭 클로즈업으로만 표현.",fix:["직접적인 시신 묘사 대신 매듭, 손목, 떨어진 신발로 처리","매듭 모양은 다섯 건 모두 동일 (8자 매듭)","검은 망사결 사이로 피부 톤이 비치게, 진한 불투명 검정과 구분해서 칠하기","은재가 3부 술집(50화)과 자수 장면(63화)에서 신은 스타킹도 같은 것. 다리 클로즈업으로 독자가 연결하게 함","99화 회상에서 은재가 벗는 스타킹도 같은 것"],p:"close-up of a knotted sheer black 15-denier nylon stocking with skin tone faintly showing through, figure-eight knot, dramatic shadow, no gore"},
 {n:"정희의 골드 반지",e:"7, 8, 96–97",c:"#c8a45a",d:"오른손 약지. 얇은 골드 밴드에 작은 루비 하나.",fix:["7화 첫 등장 컷과 96화 얼굴 공개 직전 컷을 같은 구도로"],p:"elegant woman's hand with thin gold ring with small ruby, handing over a thick envelope, warm light"},
 {n:"선생님 연락처 화면",e:"8, 15, 18",c:"#c8a45a",d:"진우 휴대폰. 연락처 이름 '선생님', 프로필 사진 없음.",fix:["15화 부재중 17통 화면","18화 삭제 화면은 이름 부분을 진우 엄지로 가림"],p:"smartphone screen showing missed calls from contact named in Korean, no profile photo, dark mode UI"},
 {n:"돈 봉투",e:"9, 96",c:"#c8a45a",d:"두툼한 미색 봉투, 가장자리에 금박 한 줄.",fix:["금박 한 줄 = 정희의 물건이라는 표시"],p:"thick cream envelope with a single gold foil edge stripe, cash inside"},
 {n:"은색 시계",e:"11 이후 계속",c:"#c8c2b5",d:"정희가 준 시계. 단순한 은색 메탈 밴드, 흰 다이얼.",fix:["진우 왼손목","5부 면회에서 시계를 움켜쥐는 컷"],p:"simple silver metal wristwatch with white dial on a man's left wrist"},
 {n:"은재의 손편지",e:"6, 27, 88",c:"#6e2a3f",d:"와인색 편지지, 둥글고 정성스러운 손글씨, 끝에 작은 별 표시.",fix:["88화 교도소 등기 안의 편지도 같은 편지지, 같은 필체, 같은 별","진우는 못 알아보지만 독자는 알아봄"],p:"handwritten letter on wine-colored stationery, neat rounded Korean handwriting, small star doodle at the end"},
 {n:"꽃다발 카드",e:"27",c:"#6e2a3f",d:"흰 장미 다발에 꽂힌 작은 카드 '제가 지켜줄게요'.",fix:["카드도 와인색"],p:"bouquet of white roses with a small wine-colored card tucked in"},
 {n:"블랙박스",e:"16, 99",c:"#7fa3c9",d:"근처 주차 차량에서 떼어낸 소형 블랙박스. 전선이 끊긴 채.",fix:["99화 은재 손에 들린 모습으로 회수"],p:"small car dashcam with cut wires held in a hand at night"},
 {n:"정희의 휴대폰",e:"65, 99–100",c:"#c8a45a",d:"로즈골드 케이스. 65화 증거물로 나올 땐 초기화된 상태.",fix:["케이스 모서리 흠집 하나 (99화와 65화 동일)"],p:"rose gold smartphone with scratched corner in evidence bag"},
 {n:"Ever_1 프로필",e:"55, 70, 92",c:"#6e2a3f",d:"팬카페 운영자 계정. 프로필 이미지는 와인색 바탕에 별 하나.",fix:["손편지의 별과 같은 모양"],p:"fan club profile icon, single small star on wine-colored background, minimal"},
 {n:"등기 봉투",e:"88",c:"#7fa3c9",d:"교도소 발신 등기우편. 갈색 서류봉투, 빨간 등기 스티커.",fix:["발신지 칸 클로즈업 한 컷"],p:"brown registered mail envelope with red registered sticker, prison return address, on a white marble floor"}
];
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");
let pid=0;
const promptBlock=t=>{pid++;return `<details class="prompt"><summary>AI 이미지 프롬프트</summary><div class="pbox"><pre id="p${pid}">${esc(STYLE+t)}</pre><button class="copy" type="button" data-t="p${pid}">복사</button></div></details>`};
document.getElementById("swatches").innerHTML=SW.map(s=>`<div class="sw"><i style="background:${s[1]}"></i><div><b>${s[0]}</b><code>${s[1]}</code><br>${esc(s[2])}</div></div>`).join("");
document.getElementById("charList").innerHTML=C.map(c=>`<article class="char"><div class="char-head"><div class="chips">${c.chips.map(x=>`<i style="background:${x}"></i>`).join("")}</div><div><h3>${c.n}</h3><div class="meta">${c.m}</div></div><span class="role ${c.role[0]}">${c.role[1]}</span></div>
<div class="char-body"><div><h5>얼굴</h5><p>${esc(c.face)}</p></div><div><h5>머리</h5><p>${esc(c.hair)}</p></div><div><h5>체형</h5><p>${esc(c.body)}</p></div><div><h5>표정 · 연기</h5><p>${esc(c.face2)}</p></div></div>
<div class="stages">${c.stages.map(s=>`<div class="stage"><b>${esc(s[0])}</b>${esc(s[1])}</div>`).join("")}</div>
<div class="rule">${esc(c.rule)}</div>${promptBlock(c.prompt)}</article>`).join("");
const card=x=>`<article class="card"><div class="light" style="background:${x.c}"></div><div class="top"><h3>${x.n}</h3><span class="eps">${x.e}화</span></div><div class="d">${esc(x.d)}</div><div class="fix"><b>고정 디테일</b><ul>${x.fix.map(f=>`<li>${esc(f)}</li>`).join("")}</ul></div>${promptBlock(x.p)}</article>`;
document.getElementById("placeList").innerHTML=PL.map(card).join("");
document.getElementById("propList").innerHTML=PR.map(card).join("");
// 키 비교
(function(){
  const L=C.filter(c=>c.n!=="진우 부모"), base=262, k=1.2, gap=820/(L.length+1);
  let g=`<line x1="20" y1="${base}" x2="800" y2="${base}" stroke="#2e3039"/>`;
  [150,160,170,180].forEach(cm=>{const y=base-cm*k;g+=`<line x1="20" y1="${y}" x2="800" y2="${y}" stroke="#2e3039" stroke-dasharray="2 4"/><text x="22" y="${y-3}" fill="#9a9aa3" font-size="10" font-family="JetBrains Mono,monospace">${cm}</text>`});
  L.forEach((c,i)=>{const x=gap*(i+1),h=c.h*k,r=h*0.065,w=h*0.2,top=base-h,col=c.chips[0];
    g+=`<circle cx="${x}" cy="${top+r}" r="${r}" fill="${col}" stroke="#9a9aa3" stroke-width="1"/><rect x="${x-w/2}" y="${top+r*2+2}" width="${w}" height="${h-r*2-2}" rx="${w*0.35}" fill="${col}" stroke="#9a9aa3" stroke-width="1"/><text x="${x}" y="${base+16}" fill="#e9e6df" font-size="12" text-anchor="middle" font-family="Noto Sans KR,sans-serif">${c.n}</text><text x="${x}" y="${base+30}" fill="#9a9aa3" font-size="10" text-anchor="middle" font-family="JetBrains Mono,monospace">${c.h}</text>`});
  document.getElementById("lineupSvg").innerHTML=g;
})();
// ── 프롬프트 조립기 ──
const B={
 id:{
  "서진우":"Jinwoo: handsome Korean man, 32 years old, 183cm, slim athletic build, long narrow monolid eyes, straight thick eyebrows, high nose bridge, small mole under left eye, black hair with bangs covering eyebrows",
  "이은재":"Eunjae: tall slender Korean trans woman, 32 years old, 178cm, long sharp jawline, narrow upturned eyes, thin lips, shoulder-length straight black hair with no bangs, long fingers",
  "마정희":"Junghee: elegant Korean woman, 44 years old, dark brown wavy bob, pale slender hands, gold ring with small ruby on right ring finger, face always hidden, shown from behind or hands only",
  "박태식":"Taesik: Korean man, 33 years old, 175cm, stocky build, round face, short buzz cut, thick short eyebrows, big expressive mouth",
  "오세라":"Sera: Korean woman, 30 years old, 163cm, chin-length bob with bangs, freckles, round eyes, minimal makeup",
  "윤채린":"Chaerin: glamorous Korean woman, 37 years old, 168cm, long brown wavy hair, defined lips",
  "강필중":"Detective Kang: Korean man, 52 years old, 172cm, square face, deep nasolabial folds, heavy eyelids, salt-and-pepper short hair, stubble, stocky with belly",
  "신하린":"Detective Shin: Korean woman, 34 years old, 166cm, low ponytail, thin metal-frame glasses, expressionless analytical gaze",
  "김민규":"Minkyu: Korean man, 31 years old, 170cm, slim, small eyes, side-parted hair",
  "조민혁":"Minhyuk: Korean male YouTuber, 29 years old, bleached blond hair"
 },
 out:{
  "서진우":[["1부 무명","wearing worn grey hoodie, faded olive field jacket, old canvas sneakers"],["1부 후반","wearing new camel coat, black turtleneck, silver wristwatch with white dial on left wrist"],["3부 용의자","wearing black padded jacket with hood up, black face mask, unshaven stubble, silver wristwatch on left wrist"],["5부 집","wearing white silk robe, wet hair, silver wristwatch on left wrist"],["5부 외출","wearing tailored charcoal suit, silver wristwatch on left wrist"]],
  "이은재":[["1~3부 팬","wearing wine-colored scarf and long black coat, face half in shadow"],["3부 술집","wearing black dress, sheer black stockings, wine-colored lipstick"],["4부 자수","wearing beige trench coat, sheer black stockings, high heels"],["5부 수감","wearing light blue prison uniform, short cropped hair, no makeup"]],
  "마정희":[["후원의 밤","wearing ivory silk dress, pearl earrings, beige patent stiletto heels"],["한강의 밤","wearing ivory silk dress under camel trench coat, beige patent stiletto heels"]],
  "박태식":[["1~4부","wearing khaki work jacket and beanie"],["5부 매니저","wearing black suit with loosened tie"]],
  "오세라":[["1~4부","wearing oversized knit sweater, jeans, sneakers"],["5부","wearing simple shirt dress, flat shoes"]],
  "윤채린":[["2부","wearing navy wrap dress and high heels"],["연애 회상","wearing plain t-shirt and slippers, hair tied up"]],
  "강필중":[["전 시기","wearing wrinkled brown trench coat, shirt without tie, lollipop in mouth"]],
  "신하린":[["전 시기","wearing navy blazer, white shirt, loafers"]],
  "김민규":[["전 시기","wearing plaid shirt and backpack"]],
  "조민혁":[["전 시기","wearing black hoodie and gaming headset"]]
 },
 light:[["밤 · 나트륨 가로등","night, single warm sodium streetlight, deep shadows"],["실내 · 형광등","cold blue fluorescent light, flat harsh shadows"],["무대 조명","warm spotlight from above, dark surroundings"],["붉은 간접조명","dim red indirect lighting"],["회상 · 세피아","sepia amber flashback tone, soft faded edges"],["낮 · 과한 흰빛","bright sterile daylight, overexposed whites"]],
 shot:[["미디엄","medium shot"],["클로즈업","close-up on face"],["익스트림 클로즈업","extreme close-up"],["와이드","wide establishing shot"],["하이앵글","high angle shot looking down"],["로우앵글","low angle shot looking up"],["오버숄더","over-the-shoulder shot"],["손 클로즈업","close-up on hands only, face out of frame"],["뒷모습 실루엣","silhouette from behind, face not visible"]],
 tool:["Midjourney","ChatGPT · Gemini","Stable Diffusion","Google Flow"],
 neg:"photorealistic, 3d render, anime chibi, extra fingers, deformed hands, text, watermark, logo, gore, blood splatter",
 seed:1027
};
const st={tool:0,chars:["서진우"],outfit:{},props:[]};
const $=id=>document.getElementById(id);
const opt=(arr)=>arr.map((x,i)=>`<option value="${i}">${esc(x[0])}</option>`).join("");
$("b-place").innerHTML=PL.map((p,i)=>`<option value="${i}">${esc(p.n)}</option>`).join("");
$("b-light").innerHTML=opt(B.light);$("b-shot").innerHTML=opt(B.shot);
$("b-place").value="2";$("b-light").value="3";
function pills(el,list,isOn,onClick){el.innerHTML=list.map((x,i)=>`<button type="button" data-i="${i}" aria-pressed="${isOn(x,i)}">${esc(x)}</button>`).join("");
  el.onclick=e=>{const b=e.target.closest("button");if(b){onClick(+b.dataset.i);render()}}}
function render(){
  pills($("b-tool"),B.tool,(x,i)=>i===st.tool,i=>st.tool=i);
  const names=Object.keys(B.id);
  pills($("b-chars"),names,x=>st.chars.includes(x),i=>{const n=names[i];if(st.chars.includes(n))st.chars=st.chars.filter(c=>c!==n);else if(st.chars.length<3)st.chars.push(n)});
  pills($("b-props"),PR.map(p=>p.n),(x)=>st.props.includes(x),i=>{const n=PR[i].n;st.props=st.props.includes(n)?st.props.filter(p=>p!==n):[...st.props,n]});
  $("b-outfits").innerHTML=st.chars.map(c=>`<div class="bf"><label for="o-${c}">${c} 의상</label><select id="o-${c}" data-c="${c}">${opt(B.out[c])}</select></div>`).join("");
  st.chars.forEach(c=>{const s=$("o-"+c);s.value=st.outfit[c]||0;s.onchange=()=>{st.outfit[c]=+s.value;build()}});
  build();
}
function build(){
  const chars=st.chars.map(c=>`${B.id[c]}, ${B.out[c][st.outfit[c]||0][1]}`);
  const place=PL[+$("b-place").value], light=B.light[+$("b-light").value][1], shot=B.shot[+$("b-shot").value][1];
  const props=PR.filter(p=>st.props.includes(p.n)).map(p=>p.p);
  const act=$("b-act").value.trim();
  const parts=[STYLE.replace(/, $/,""),...chars,"setting: "+place.p,"lighting: "+light,shot];
  if(props.length)parts.push("props: "+props.join("; "));
  if(act)parts.push("action: "+act);
  const core=parts.join(". ")+".";
  let out,hint;
  if(st.tool===3){
    out=`${core} Vertical portrait composition for a 4:5 webtoon panel. Keep every character exactly as in the provided ingredient images: same face, hair, outfit and art style. Avoid: ${B.neg}.`;
    hint="Flow에서 그림체 기준 재료와 등장인물 재료를 함께 넣고 생성하세요. 재료 이름은 '진우_1부'처럼 인물_시기로 맞춰두면 찾기 쉽습니다.";
  }else if(st.tool===0){
    out=`${core} --ar 4:5 --style raw --seed ${B.seed} --no ${B.neg.replace(/, /g,", ")}\n--cref [${st.chars[0]||"인물"} 기준이미지 URL] --cw 100 --sref [그림체 기준이미지 URL]`;
    hint="기준 이미지 URL 두 개를 넣어야 얼굴과 그림체가 고정됩니다. 인물이 여러 명이면 --cref 뒤에 URL을 이어 붙이세요.";
  }else if(st.tool===1){
    out=`첨부한 캐릭터 시트와 그림체 기준 이미지를 그대로 따라 그려줘. 얼굴, 머리, 의상 디테일은 바꾸지 마. 세로 4:5 비율.\n\n${core}\n\nAvoid: ${B.neg}.`;
    hint="매번 새 대화에서 캐릭터 시트 이미지와 그림체 기준 이미지를 함께 첨부하세요. 같은 대화를 이어 쓰면 더 안정적입니다.";
  }else{
    const lora=st.chars.map(c=>`<lora:${({"서진우":"jinwoo","이은재":"eunjae","마정희":"junghee","박태식":"taesik","오세라":"sera","윤채린":"chaerin","강필중":"kang","신하린":"shin","김민규":"minkyu","조민혁":"minhyuk"})[c]}:0.8>`).join(" ");
    out=`${lora} ${core}\n\nNegative prompt: ${B.neg}\nSeed: ${B.seed}, Steps: 30, CFG: 6, Size: 1080x1350`;
    hint="인물마다 기준 이미지 15~20장으로 LoRA를 학습시키면 가장 확실하게 고정됩니다. 포즈는 ControlNet으로 잡으세요.";
  }
  $("b-out").textContent=out;$("b-hint").textContent=hint;
}
["b-place","b-light","b-shot"].forEach(id=>$(id).addEventListener("change",build));
$("b-act").addEventListener("input",build);
render();
// ── Google Flow 일괄 목록 ──
(function(){
  const S=STYLE.replace(/, $/,"");
  const sheet="character turnaround sheet, full body front view, side view and back view, plus head close-up, plain light grey background, even studio lighting, no text";
  const F=[["그림체 기준","0단계",`${S}. Style reference image: a moody night street in Seoul with a single streetlight, a lone man in a coat seen from behind, muted desaturated colors with one small accent of deep red. No text.`,"이 결과물을 '그림체' 재료로 저장"]];
  Object.keys(B.id).forEach(c=>{
    B.out[c].forEach(o=>{
      const hidden=c==="마정희"?" Face must not be visible: back view and close-up of hands only.":"";
      F.push([`${c} · ${o[0]}`,"인물",`${S}. ${sheet}. ${B.id[c]}, ${o[1]}.${hidden}`,`재료 이름: ${c}_${o[0]}`]);
    });
  });
  F.push(["서진우 · 표정 6종","인물",`${S}. Expression sheet, six head shots in a grid on plain light grey background: tired gentle smile, laughing drunk, frozen shock, crying with tears, cold blank stare, furious shouting. ${B.id["서진우"]}. No text.`,"재료 이름: 진우_표정"]);
  F.push(["이은재 · 표정 6종","인물",`${S}. Expression sheet, six head shots in a grid on plain light grey background: calm neutral, faint subtle smile with only lip corners raised, bright girlish joy, tearful devotion, empty cold stare, serene confession. ${B.id["이은재"]}. No text.`,"재료 이름: 은재_표정"]);
  PL.forEach(p=>F.push([p.n,"장소",`${S}. Background art, empty scene with no people. ${p.p}. Wide shot.`,`재료 이름: 장소_${p.n} · 고정: ${p.fix[0]}`]));
  PR.forEach(p=>F.push([p.n,"소품",`${S}. Prop design on a dark plain background. ${p.p}.`,`재료 이름: 소품_${p.n}`]));
  $("flow-count").textContent=`총 ${F.length}개 프롬프트 · 그림체 1 · 인물 ${F.filter(f=>f[1]==="인물").length} · 장소 ${PL.length} · 소품 ${PR.length}`;
  $("flowList").innerHTML=F.map((f,i)=>`<li><div class="fn">${i}</div><div class="fc"><div class="ft">${esc(f[0])}<span>${f[1]}</span></div><div class="fs">${esc(f[3])}</div><div class="pbox"><pre id="f${i}">${esc(f[2])}</pre><button class="copy" type="button" data-t="f${i}">복사</button></div></div></li>`).join("");
  $("flow-all").textContent=F.map((f,i)=>`[${i}] ${f[0]} (${f[3]})\n${f[2]}`).join("\n\n");
})();
document.addEventListener("click",e=>{const b=e.target.closest("button.copy");if(!b)return;const el=document.getElementById(b.dataset.t);
  const done=()=>{b.textContent="복사됨";setTimeout(()=>b.textContent="복사",1500)};
  const sel=()=>{const r=document.createRange();r.selectNodeContents(el);const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent="선택됨"};
  try{navigator.clipboard.writeText(el.textContent).then(done,sel)}catch(_){sel()}});
