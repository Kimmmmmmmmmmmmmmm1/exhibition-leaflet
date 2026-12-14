import artwork7Img from '../assets/artwork-7.png';
import programRelayImg from '../assets/program-relay.jpg';

export const HERO_IMAGE =
  'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Sol_LeWitt_-_Wall_Drawing_1136.jpg/800px-Sol_LeWitt_-_Wall_Drawing_1136.jpg';
export const HERO_FALLBACK =
  'https://s3-eu-west-2.amazonaws.com/ngs-mw-prod-v2/2/04/46402/46402.jpg';

export const artworks = [
  {
    id: 1,
    section: '1',
    sectionTitle: '섹션 1. 붓과 자를 버리다',
    artist: '마르셀 뒤샹',
    shortTitle: '3개의 표준정지장치',
    title: '〈3개의 표준정지장치〉',
    material: '캔버스 위 실, 유리, 나무',
    size: '28.2×129.2×22.7cm',
    year: '1913-1914',
    location: '전시장 2 메인 홀 서쪽 벽면',
    image:
      'https://www.moma.org/media/W1siZiIsIjEzODY0NSJdLFsicCIsImNvbnZlcnQiLCItcXVhbGl0eSA5MCAtcmVzaXplIDIwMDB4MjAwMFx1MDAzZSJdXQ.jpg?sha=bab321cb44f00e2d',
    fallback:
      'https://upload.wikimedia.org/wikipedia/en/2/26/Marcel_Duchamp%2C_1913-14%2C_3_Standard_Stoppages.jpg',
    desc: "작가가 직접 1미터 길이의 실 세 가닥을 1미터 높이에서 캔버스 위로 떨어뜨렸어요. 뉴욕현대미술관(MoMA) 전시에서 '절대적인 측정 기준에 대한 유쾌한 조롱'으로 소개된 것처럼, 뒤샹은 바닥에 닿아 우연히 휘어진 실 모양 그대로 나무 자를 깎아냈어요. 세상이 당연하게 믿는 표준 규격조차 하나의 우연한 약속일 뿐이라는 사실을 꼬집으며, 우연한 결과를 새로운 공식 규칙으로 세웠어요.",
  },
  {
    id: 2,
    section: '1',
    sectionTitle: '섹션 1. 붓과 자를 버리다',
    artist: '잭슨 폴록',
    shortTitle: 'Number 1',
    title: '〈Number 1〉',
    material: '캔버스에 유채, 에나멜',
    size: '221×300cm',
    year: '1950',
    location: '전시장 2 메인 홀 남서쪽 코너',
    image:
      'https://api.nga.gov/iiif/accfaa20-6bb3-4c02-9f35-ffbf1fcd1584/full/!800,800/0/default.jpg',
    fallback:
      'https://upload.wikimedia.org/wikipedia/en/4/4a/No._5%2C_1948.jpg',
    desc: '미국 내셔널 갤러리 해설에서도 강조하듯, 폴록은 바닥에 눕힌 캔버스에 물감을 마구 흩뿌리면서도 "우연은 없다"고 단언했어요. 이젤과 붓질을 버린 덕분에 중력과 속도가 만드는 무작위 얼룩이 화면을 채웠지만, 폴록은 물감의 농도와 몸의 움직임을 계산해 전체 균형을 조율했어요. 아무렇게나 튀긴 물감 자국이 아니라 우연과 통제 사이의 팽팽한 줄다리기가 만들어낸 결과물이에요.',
  },
  {
    id: 3,
    section: '1',
    sectionTitle: '섹션 1. 붓과 자를 버리다',
    artist: '솔 르윗',
    shortTitle: 'Wall Drawing #1136',
    title: '〈Wall Drawing #1136〉',
    material: '벽면에 아크릴 물감',
    size: '가변 크기 (350×500cm)',
    year: '2004',
    location: '전시장 2 메인 홀 남쪽 긴 벽면',
    image:
      'https://s3-eu-west-2.amazonaws.com/ngs-mw-prod-v2/2/04/46402/46402.jpg',
    fallback:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Sol_LeWitt_-_Wall_Drawing_1136.jpg/800px-Sol_LeWitt_-_Wall_Drawing_1136.jpg',
    desc: '스코틀랜드 국립미술관의 전시 설명처럼, 작가는 일곱 가지 색 띠를 어떻게 배열할지 적은 설계 규칙만 남기고 실제 그림은 전시장 조수들에게 맡겼어요. 전체 구도는 작가가 정하지만, 전시장이 바뀔 때마다 벽면 구조와 그리는 사람의 손길에 따라 선의 굵기나 색감이 조금씩 달라져요. 작가가 직접 붓을 들지 않고도 설계와 우연의 차이를 하나의 작품으로 끌어안은 사례예요.',
  },
  {
    id: 4,
    section: '2',
    sectionTitle: '섹션 2. 통제를 포기하다',
    artist: '케이지, 라우션버그',
    shortTitle: '자동차 타이어 프린트',
    title: '〈자동차 타이어 프린트〉',
    material: '종이 20장 위 잉크',
    size: '41.9×671.8cm',
    year: '1953',
    location: '전시장 2 메인 홀 중앙 바닥·좌대',
    image:
      'https://uploads5.wikiart.org/00237/images/robert-rauschenberg/53-e001.jpg',
    fallback:
      'https://www.sfmoma.org/wp-content/uploads/2018/05/98.299_01_H02-1200x300.jpg',
    desc: '샌프란시스코 현대미술관(SFMOMA) 소장품 해설에 따르면, 라우션버그는 길바닥에 검은 페인트를 붓고 작곡가 존 케이지에게 차로 종이 20장 위를 똑바로 달리게 했어요. 붓 대신 자동차 바퀴에 흔적을 맡기면서, 그림은 꼭 작가가 손으로 직접 그려야 한다는 고정관념을 깼어요. 운전자의 미세한 핸들 조작과 도로 바닥의 굴곡이 만들어낸 예측할 수 없는 바퀴 자국을 예술로 끌어들였어요.',
  },
  {
    id: 5,
    section: '2',
    sectionTitle: '섹션 2. 통제를 포기하다',
    artist: '장 팅겔리',
    shortTitle: '뉴욕에 바치는 경의',
    title: '〈뉴욕에 바치는 경의〉',
    material: '폐금속, 피아노, 모터 등 혼합 재료',
    size: '가변 크기 (약 701×823cm)',
    year: '1960',
    location: '전시장 2 메인 홀 북쪽 긴 벽면',
    image:
      'https://smarthistory.org/wp-content/uploads/2020/09/cri_000000355224.jpg',
    fallback:
      'https://upload.wikimedia.org/wikipedia/en/6/6b/Homage_to_New_York_Tinguely.jpg',
    desc: "1960년 뉴욕현대미술관 정원에서 수많은 관객이 지켜보는 가운데 27분 동안 작동하다가 스스로 불타고 부서진 기계 조각이에요. 퐁피두 센터 회고전에서도 '스스로 소멸하는 퍼포먼스의 기념비'로 다뤄진 작업으로, 작가는 기계가 언제 어떻게 망가질지 통제하지 않고 파괴의 우연에 맡겼어요. 미술품은 영원히 보존되어야 한다는 낡은 틀을 깬 실험이에요.",
  },
  {
    id: 6,
    section: '2',
    sectionTitle: '섹션 2. 통제를 포기하다',
    artist: '피슐리, 바이스',
    shortTitle: '사물들이 가는 길',
    title: '〈사물들이 가는 길〉',
    material: '16mm 필름(컬러, 유성, 29분 45초)',
    size: '단채널 영상 (29분 45초)',
    year: '1987',
    location: '전시장 2 북동쪽 독립실 진입 전 통로',
    image:
      'https://www.guggenheim.org/wp-content/uploads/1987/01/2015.18.3_web-1.jpg',
    fallback:
      'https://upload.wikimedia.org/wikipedia/en/9/9e/Der_Lauf_der_Dinge.jpg',
    desc: '구겐하임 미술관 회고전에서 큰 화제를 모은 30분짜리 도미노식 영상으로, 낡은 타이어와 불꽃, 화학 거품이 아슬아슬하게 다음 사물을 건드리며 이어져요. 작가들은 맨 처음 출발 장치만 설계해 두었을 뿐, 그다음부터는 사물들이 무게와 중력에 따라 부딪히는 아슬아슬한 우연에 화면을 맡겼어요. 치밀한 계획과 통제할 수 없는 물리 법칙이 만나 만들어낸 긴장감이 돋보여요.',
  },
  {
    id: 7,
    section: '3',
    sectionTitle: '섹션 3. 인간 너머의 창작자',
    artist: '로버트 모리스',
    shortTitle: '무제',
    title: '〈무제〉',
    material: '산업용 펠트',
    size: '약 365.8×182.9×61cm',
    year: '1967-1968',
    location: '전시장 2 우측 독립실 서쪽 벽면',
    image: artwork7Img,
    fallback: artwork7Img,
    desc: '테이트 모던과 MoMA 소장품 오디오에서 작가가 밝혔듯, 두꺼운 산업용 펠트 천을 자른 뒤 중력이 최종 모양을 결정하도록 맡긴 조각이에요. 작가가 형태를 딱딱하게 고정하지 않았기 때문에 벽에 걸 때마다 천의 무게와 중력이 주름을 새롭게 만들어내요. 조각은 늘 변하지 않는 단단한 형태여야 한다는 오랜 생각을 거부한 실험이에요.',
  },
  {
    id: 8,
    section: '3',
    sectionTitle: '섹션 3. 인간 너머의 창작자',
    artist: '레픽 아나돌',
    shortTitle: '비지도 학습',
    title: '〈비지도 학습〉',
    material: '생성형 AI 알고리즘, 디지털 스크린',
    size: '가변 크기 (350×350cm)',
    year: '2022',
    location: '전시장 2 우측 독립실 남쪽 벽면 (암막 차단)',
    image:
      'https://www.moma.org/media/W1siZiIsIjUzMzYyMyJdLFsicCIsImNvbnZlcnQiLCItcXVhbGl0eSA5MCAtcmVzaXplIDIwMDB4MjAwMFx1MDAzZSJdXQ.jpg?sha=d34b6f05e6e1a382',
    fallback:
      'https://refikanadol.com/wp-content/uploads/2022/11/RefikAnadol_Unsupervised_MoMA_01.jpg',
    desc: 'MoMA 로비 대형 디지털 월 전시에서 소개된 대로, 미술관 소장품 13만 점 이상의 방대한 데이터를 학습한 AI가 실시간으로 추상 이미지를 만들어 내요. 작가는 특정 그림을 직접 그리지 않고 알고리즘 시스템만 설계했을 뿐, 매 순간 달라지는 화면은 기계의 우연한 계산에 맡겼어요. 창작의 주체가 인간의 손에서 데이터로 확장된 동시대 현장을 보여줘요.',
  },
  {
    id: 9,
    section: '3',
    sectionTitle: '섹션 3. 인간 너머의 창작자',
    artist: '마우리치오 카텔란',
    shortTitle: '코미디언',
    title: '〈코미디언〉',
    material: '벽면에 덕트 테이프로 붙인 실제 바나나',
    size: '가변 크기 (약 20×15cm)',
    year: '2019',
    location: '전시장 2 우측 독립실 동쪽 벽면 (높이 150cm)',
    image: 'https://content.ngv.vic.gov.au/col-images/api/EXHI069614/1280',
    fallback:
      'https://upload.wikimedia.org/wikipedia/en/6/63/Comedian_%28artwork%29.jpg',
    desc: '호주 빅토리아 국립미술관(NGV) 전시 안내처럼, 전시 기간 내내 며칠마다 새 바나나로 갈아 끼워야 하는 설치 작품이에요. 마트에서 산 바나나를 공업용 테이프로 벽에 붙이는 최소한의 손길만 남기고, 바나나가 썩어가는 시간과 관람객이 떼어먹는 돌발 상황까지 모두 작품의 일부로 받아들였어요. 고정된 물건이 아니라 끊임없이 변하는 상황 자체를 예술로 만든 사례예요.',
  },
];

export const sectionContents = [
  {
    id: 0,
    tabLabel: '전시 서문·개요',
    title: '전시 서문 및 개괄',
    heading: '전시 서문',
    paragraphs: [
      '무언가를 만들 때 언제나 완벽한 계획을 세워요. 처음부터 끝까지 내 의도대로 통제해야만 제대로 된 결과물이 나온다고 믿기 때문이에요. 하지만 예술의 역사는 그 꽉 막힌 통제의 끈을 일부러 놓아버린 순간마다 가장 크게 달라졌어요.',
      '1미터 높이에서 떨어뜨린 실이 바닥에 닿으며 우연히 휘어진 모양을 자의 기준으로 삼고, 캔버스를 바닥에 눕혀 물감을 흩뿌리며, 스스로 무너지는 기계를 만든 작가들이 있어요. 얼핏 보면 아무렇게나 만든 장난처럼 보이지만 이 작업들의 핵심은 무작위성 그 자체가 아니에요. 우연이 일어날 수 있도록 판을 설계하고 그 결과를 세상에 던진 작가의 명확한 기획력이에요.',
    ],
    highlight:
      '《통제 밖의 창작》은 작가의 손기술을 넘어 중력과 시간, 기계, 인공지능이라는 새로운 변수와 충돌하는 9개의 실험을 모았어요. 통제를 벗어난 우연이 인간의 의도와 만날 때 어떤 새로운 질서가 만들어지는지 직접 확인해 보세요.',
    meta: [
      { label: '전시 기간', value: '2026.12.23 - 2027.02.28 (화-일 10:00-19:00, 월요일 휴관)' },
      { label: '전시 장소', value: '전시장 2 (구 공학관 실험실 개조 복합문화공간)' },
      { label: '전시 부문', value: '회화 3점, 설치 및 키네틱 4점, 판화 1점, 미디어 아트 1점 (총 9점)' },
    ],
  },
  {
    id: 1,
    tabLabel: '1. 붓과 자를 버리다',
    title: '섹션 1. 붓과 자를 버리다',
    heading: '우연을 창작의 규칙으로 초대한 세 가지 실험',
    workIds: [1, 2, 3],
    paragraphs: [
      '정해진 공식대로만 실험하던 옛 공학관 실험실의 넓은 메인 홀에서 시작하는 첫 번째 섹션이에요. 작가가 직접 붓과 자를 내려놓고 우연을 창작의 공식 규칙으로 초대하기 시작한 초기 평면 작업 세 점을 모았어요.',
      '마르셀 뒤샹은 떨어뜨린 실의 우연한 곡선으로 나무 자를 만들었고, 잭슨 폴록은 바닥에 눕힌 캔버스 위에 중력과 속도가 만드는 얼룩을 조율했어요. 솔 르윗은 설계 규칙만 남기고 실제 벽화의 실행을 조수들의 손길에 맡기며 설계와 우연의 차이를 하나의 작품으로 끌어안았어요.',
    ],
  },
  {
    id: 2,
    tabLabel: '2. 통제를 포기하다',
    title: '섹션 2. 통제를 포기하다',
    heading: '사물과 물리 법칙의 자율성에 맡긴 현장',
    workIds: [4, 5, 6],
    paragraphs: [
      '평면을 넘어 물리 법칙과 기계의 움직임에 창작을 맡긴 입체·영상 작업 세 점으로 이어지는 두 번째 섹션이에요.',
      '존 케이지와 로버트 라우션버그는 붓 대신 자동차 바퀴가 종이 위를 지나간 자국을 남겼고, 장 팅겔리는 스스로 불타고 부서지는 기계 조각을 통해 파괴의 우연성을 보여주었어요. 피슐리와 바이스는 사물들이 무게와 중력에 따라 부딪히는 아슬아슬한 연쇄 반응을 기록하며 계획과 우연이 만드는 긴장감을 포착했어요.',
    ],
  },
  {
    id: 3,
    tabLabel: '3. 인간 너머의 창작자',
    title: '섹션 3. 인간 너머의 창작자',
    heading: '중력과 알고리즘, 시간이 개입하는 동시대 작업',
    workIds: [7, 8, 9],
    paragraphs: [
      '메인 홀을 지나 64cm 폭의 좁은 통로를 거쳐 들어가는 우측 독립실 공간이에요. 창작의 주체가 인간의 손을 완전히 떠나 중력과 데이터, 자연의 시간으로 확장되는 동시대 작업 세 점을 배치했어요.',
      '로버트 모리스의 산업용 펠트는 벽에 걸릴 때마다 중력에 의해 주름이 새롭게 결정되고, 레픽 아나돌의 AI는 13만 점의 미술관 데이터를 학습해 매 순간 달라지는 추상 화면을 계산해 내요. 마우리치오 카텔란의 바나나는 썩어가는 시간과 돌발 상황까지 작품의 일부로 받아들이며 변하는 상황 자체를 예술로 만들어요.',
    ],
  },
  {
    id: 4,
    tabLabel: '연계 프로그램 안내',
    title: '연계 프로그램: 〈10인 릴레이 자동기술 체험〉',
    heading: '관객 참여 프로그램 안내',
    image: programRelayImg,
    imageAlt: '10인 릴레이 자동기술 체험 현장',
    paragraphs: [
      '전시를 관람한 뒤 로비 체험존에서 직접 의도와 우연의 충돌을 경험해 볼 수 있는 참여 프로그램이에요.',
    ],
    steps: [
      {
        step: '1단계 (무작위 색 선택)',
        desc: '눈을 감은 채 색연필 한 자루를 고르고 종이 위에 선을 무작위로 긋습니다.',
      },
      {
        step: '2단계 (릴레이 중첩)',
        desc: '다음 사람이 같은 종이 위에 눈을 감고 색연필을 다시 골라 무작위로 선을 긋습니다.',
      },
      {
        step: '3단계 (10회 반복 및 전시)',
        desc: '이 과정을 총 10번 반복해 완성된 그림을 로비 벽면에 작품으로 전시합니다.',
      },
    ],
    footerNote:
      '체험존 한편에 이전 관람객들이 10번의 릴레이로 완성한 누적 작품들을 함께 감상할 수 있습니다.',
  },
];
