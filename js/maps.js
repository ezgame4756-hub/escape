// Expanded Bugwang High School World: U-shaped Main Building (1F-5F + Labs + Study Halls), Playground, Annex (1F-3F), & School Gate
const TILE_SIZE = 40;

const ITEMS = {
  student_id: {
    id: 'student_id',
    name: '부광고 학생증',
    icon: '🪪',
    desc: '2학년 1반 20번 학생증. 내 이름이 적혀 있다.'
  },
  art_key: {
    id: 'art_key',
    name: '미술실 열쇠',
    icon: '🔑',
    desc: '2층 미술실 문을 열 수 있는 낡은 황동 열쇠.'
  },
  stairs_key: {
    id: 'stairs_key',
    name: '중앙 계단 열쇠',
    icon: '🗝️',
    desc: '4층에서 아래층(3층/2층/1층)으로 내려가는 계단 방화문 열쇠.'
  },
  lab_key: {
    id: 'lab_key',
    name: '과학동 출입카드',
    icon: '💳',
    desc: '3층 물리지학실·생명화학실 및 2층 정보실·지능형과학실에 출입할 수 있는 카드.'
  },
  office_key: {
    id: 'office_key',
    name: '교무실 열쇠',
    icon: '🔑',
    desc: '1층 교무실 문을 열 수 있는 열쇠.'
  },
  basement_key: {
    id: 'basement_key',
    name: '지하실 열쇠',
    icon: '🗝️',
    desc: '1층 구석 지하 보일러실로 내려가는 녹슨 열쇠.'
  },
  annex_key: {
    id: 'annex_key',
    name: '신관 체육관 열쇠',
    icon: '🔑',
    desc: '운동장 맞은편 신관(강당/체육 비품실) 출입문을 여는 열쇠.'
  },
  auditorium_key: {
    id: 'auditorium_key',
    name: '강당 2층 열쇠',
    icon: '🗝️',
    desc: '신관 1층에서 2층 강당 및 3층 관중석으로 올라가는 계단 열쇠.'
  },
  gate_key: {
    id: 'gate_key',
    name: '정문 교문 마스터키',
    icon: '🔐',
    desc: '신관 옆 부광고 최종 교문을 열 수 있는 마스터키!'
  },
  medkit: {
    id: 'medkit',
    name: '보건실 구급상자',
    icon: '🩹',
    usable: true,
    desc: '[사용 가능] 체력을 1칸 회복한다. (최대 체력일 때는 아껴두자)',
    onUse: (g) => g.useHealItem('medkit', 1, 0, '구급상자로 상처를 치료해 체력을 1칸 회복했다!')
  },
  bandage: {
    id: 'bandage',
    name: '응급 붕대',
    icon: '💊',
    usable: true,
    desc: '[사용 가능] 체력을 1칸 회복한다.',
    onUse: (g) => g.useHealItem('bandage', 1, 0, '응급 붕대를 감아 체력을 1칸 회복했다!')
  },
  choco_bar: {
    id: 'choco_bar',
    name: '매점 초코바',
    icon: '🍫',
    usable: true,
    desc: '[사용 가능] 당분을 보충해 체력을 1칸 회복한다.',
    onUse: (g) => g.useHealItem('choco_bar', 1, 35, '달콤한 초코바를 먹고 체력 1칸과 스태미나를 회복했다!')
  },
  sports_drink: {
    id: 'sports_drink',
    name: '자판기 이온음료',
    icon: '🥤',
    usable: true,
    desc: '[사용 가능] 체력 1칸 + 스태미나를 즉시 100% 회복하고 탈진을 푼다.',
    onUse: (g) => g.useHealItem('sports_drink', 1, 100, '시원한 이온음료를 마셔 체력과 스태미나가 모두 회복되었다!')
  },
  radio: {
    id: 'radio',
    name: '경비원 무전기',
    icon: '📻',
    usable: true,
    desc: '[사용 가능] 김철수 경비아저씨가 건네준 무전기. 현재 층의 괴물 기척을 탐지한다.',
    onUse: (g) => g.useRadio()
  },
  whistle: {
    id: 'whistle',
    name: '아저씨의 낡은 호루라기',
    icon: '📯',
    desc: '운동장에 떨어져 있던 경비아저씨의 유품. 그의 마지막 사명감이 깃들어 있다.'
  },
  night_pass: {
    id: 'night_pass',
    name: '야자 면제권',
    icon: '📜',
    desc: '"오늘 야간자율학습을 면제함 - 교감 직인". 교문 앞에서도 통할까...?'
  },
  truth_evidence: {
    id: 'truth_evidence',
    name: '봉인된 기록 테이프',
    icon: '📼',
    desc: '1998년 부광고의 진실이 담긴 녹음 테이프. 신관 2층 강당 방송실에서 재생할 수 있다.'
  },
  talisman: {
    id: 'talisman',
    name: '오컬트 부적',
    icon: '🧿',
    desc: '[자동 발동] 소지 중 괴물에게 잡히면 1회 피해를 막고 괴물을 3.5초간 경직시킨다. (미소모 시 히든 엔딩 조건!)'
  },
  battery: {
    id: 'battery',
    name: '손전등 예비 배터리',
    icon: '🔦',
    usable: true,
    desc: '[사용 가능] 35초 동안 손전등 시야가 대폭 넓어지고 공포도가 25% 감소한다.',
    onUse: (g) => g.useBattery()
  },
  crowbar: {
    id: 'crowbar',
    name: '녹슨 빠루',
    icon: '🔧',
    desc: '단단히 잠긴 동아리실이나 낡은 자물쇠를 강제로 뜯을 수 있는 공구.'
  },
  club_key: {
    id: 'club_key',
    name: '1-3반 동아리실 열쇠',
    icon: '🗝️',
    desc: '3층 1-3반(방송반·오컬트 동아리실) 문을 여는 열쇠. 김성호 선배에게서 받았다.'
  },
  reagent: {
    id: 'reagent',
    name: '만능 안정 시약',
    icon: '🧪',
    usable: true,
    desc: '[사용 가능] 최도현 선생님이 만든 특제 시약. 체력 1칸 회복 + 공포도를 즉시 0%로 낮춘다.',
    onUse: (g) => g.useHealItem('reagent', 1, 50, '만능 안정 시약을 마셨다! 체력이 1칸 회복되고 공포도가 0%로 가라앉았다.', true)
  }
};

const CLUES = {
  clue_1: {
    id: 'clue_1',
    title: '진실의 쪽지 #1 (4층 2-1반 사물함)',
    text: '"1998년 겨울, 부광고 지하 보일러실에 억울하게 갇힌 외부인의 원혼이 아직 학교를 떠돌고 있다. 그는 검은 패딩 차림이었다..."'
  },
  clue_2: {
    id: 'clue_2',
    title: '진실의 쪽지 #2 (3층 생명화학실)',
    text: '"당시 시위 중이던 그는 학교 관계자들에게 쫓겨 보일러실로 피신했으나, 누군가 밖에서 문을 걸어 잠갔다. 당시 그를 도우려던 젊은 경비원이 있었다."'
  },
  clue_3: {
    id: 'clue_3',
    title: '진실의 쪽지 #3 (2층 지능형과학실)',
    text: '"그 젊은 경비원이 바로 지금의 김철수 아저씨다. 아저씨는 죄책감 때문에 28년째 부광고의 밤을 홀로 지키며 학생들을 보호해 오셨다."'
  },
  clue_4: {
    id: 'clue_4',
    title: '진실의 쪽지 #4 (지하 보일러실 제단)',
    text: '"은폐된 녹음 테이프를 찾았다! 이것을 운동장 맞은편 신관 2층 강당 방송실에서 틀면, 학교 전체에 진실이 울려 퍼져 원혼이 성불할 것이다."'
  },
  clue_5: {
    id: 'clue_5',
    title: '진실의 쪽지 #5 (신관 1층 체육 비품실)',
    text: '"운동장에 계신 경비아저씨마저 저주에 삼켜져 괴물이 되셨다... 하지만 강당 방송으로 원혼의 한을 풀어드리면 아저씨의 영혼도 구할 수 있을지 모른다."'
  },
  clue_6: {
    id: 'clue_6',
    title: '진실의 쪽지 #6 (신관 3층 관중석)',
    text: '"모든 진실이 모였다. 2층 강당 무대 뒤 방송 장치에 테이프를 넣고 가동한 뒤, 신관 옆 교문을 통해 새벽을 맞이하라!"'
  }
};

const MONSTER_LORE = {
  monster1: {
    id: 'monster1',
    title: '👁️ 검은 패딩 괴물 (1998년 보일러실 원혼)',
    text: '1998년 겨울 시위 중 학교 관계자들에게 쫓겨 지하 보일러실에 갇힌 외부인의 원혼. 억울함에 눈이 붉게 충혈되어 있으며, 밤 11시마다 복도를 헤매다 학생을 보면 기형적으로 변해 쫓아온다.'
  },
  blind_giant: {
    id: 'blind_giant',
    title: '👁️ 맹목의 거인 (3층의 거대한 그림자)',
    text: '과거 사고로 시력을 잃은 채 학교 창고에 방치되었던 거구의 체육 특기생 원혼. 앞을 보지 못하지만 발소리와 움직임의 진동에 극도로 민감해, 움직이는 순간 무서운 속도로 덮쳐온다. (대처법: 움직이지 말고 완전히 정지할 것)'
  },
  charger: {
    id: 'charger',
    title: '👁️ 폭주 돌진체 (5층·강당의 붉은 주자)',
    text: '수능과 성적 압박을 견디지 못하고 밤늦게까지 복도를 달리다 쓰러진 3학년 원혼. 먹잇감을 포착하면 웅크린 뒤 앞뒤 가리지 않고 일직선으로 돌진한다. (대처법: 돌진 예고 시 옆으로 피해 벽에 부딪히게 할 것)'
  },
  guard: {
    id: 'guard',
    title: '👁️ 타락한 경비아저씨 (김철수)',
    text: '1998년 그날, 보일러실의 비명을 듣고도 윗선의 압박에 문을 열지 못했던 죄책감으로 28년간 학교를 지켰다. 학생을 내보내기 위해 홀로 셔터를 막아서다 저주에 삼켜지고 말았다.'
  },
  stalker: {
    id: 'stalker',
    title: '👁️ 그림자 스토커 (거울의 속삭임)',
    text: '어둠 속에서 등 뒤로만 스며드는 정체불명의 그림자. 마주 보고 시선을 고정하면 움직임을 멈추지만, 등을 돌리는 순간 순식간에 거리를 좁혀온다. (대처법: 마주 보고 뒷걸음질 칠 것)'
  }
};

// Tile legend:
// '#' = wall/pillar, '.' = floor, 'D' = desk/table/equipment, 'B' = board/mirror, 'L' = locker,
// 'H' = hiding spot, 'S' = special/statue/breaker/valve/console, 'T' = door/stairs, 'E' = exit/gate
const MAPS = {
  classroom_2_1: {
    id: 'classroom_2_1',
    name: '본관 4층 2-1반 교실',
    floorColor: '#3a2d21',
    wallColor: '#1d2230',
    darkness: 0.48,
    hasMonster: false,
    grid: [
      '##################',
      '#L....BBBB.....TH#',
      '#..............P.#',
      '#..D...D...D...D.#',
      '#................#',
      '#..D...D...D...D.#',
      '#................#',
      '#..D...D...D...D.#',
      '#................#',
      '#..D...D...D...D.#',
      '#H...............#',
      '##################'
    ],
    events: [
      {
        x: 3, y: 7,
        label: '내 책상',
        onInteract: (g) => {
          if (!g.flags.gotStudentId) {
            g.flags.gotStudentId = true;
            g.addItem('student_id');
            g.addItem('choco_bar');
            g.showDialogue('나', '내 책상 서랍에서 [부광고 학생증]과 [매점 초코바]를 찾았다!\n"2학년 1반 20번... 혹시 다치면 수첩(I)에서 초코바를 꺼내 먹자."');
          } else {
            g.showDialogue('나', '2학년 1반 20번... 내 책상이다.');
          }
        }
      },
      {
        x: 7, y: 1,
        label: '칠판',
        onInteract: (g) => {
          g.flags.readChalkboard = true;
          g.showDialogue('칠판', '분필로 급하게 쓴 글씨가 보인다.\n"자물쇠 공식:\n앞 2자리 = [몇 반 + 오늘 날짜(일)]\n뒤 2자리 = [내 출석 번호 × 2]\n(예: 3반, 10일, 15번 → 1330)"');
        }
      },
      {
        x: 8, y: 1,
        label: '칠판',
        onInteract: (g) => {
          g.flags.readChalkboard = true;
          g.showDialogue('칠판', '분필로 급하게 쓴 글씨가 보인다.\n"자물쇠 공식:\n앞 2자리 = [몇 반 + 오늘 날짜(일)]\n뒤 2자리 = [내 출석 번호 × 2]\n(예: 3반, 10일, 15번 → 1330)"');
        }
      },
      {
        x: 15, y: 2,
        label: '교탁',
        onInteract: (g) => {
          g.flags.readPodium = true;
          g.showDialogue('교탁 메모', '야간자율학습 일지가 놓여 있다.\n"4층 2학년 1반 / 오늘 날짜: 11월 24일\n비상용 열쇠는 뒤쪽 사물함에 보관함."');
        }
      },
      {
        x: 1, y: 1,
        label: '사물함 (자물쇠)',
        onInteract: (g) => {
          if (g.flags.classroomLockerOpen) {
            g.showDialogue('나', '이미 열어본 사물함이다.');
            return;
          }
          const hints = [];
          if (g.flags.readChalkboard) hints.push('칠판: [몇 반 + 오늘 날짜(일)] / [출석 번호 × 2]');
          if (g.flags.gotStudentId) hints.push('내 책상(학생증): 2학년 1반 20번');
          if (g.flags.readPodium) hints.push('교탁 일지: 11월 24일');
          const hintText = hints.length > 0
            ? '발견한 단서:\n' + hints.join('\n')
            : '아직 단서를 찾지 못했다. 교실 안을 먼저 조사해보자.';
          g.openKeypad('교실 사물함 자물쇠', hintText, '2540', () => {
            g.flags.classroomLockerOpen = true;
            g.addItem('art_key');
            g.addClue('clue_1');
            g.showDialogue('나', '찰칵! 자물쇠가 풀렸다.\n[미술실 열쇠]와 [진실의 쪽지 #1]을 획득했다!\n이제 4층 ㄷ자 복도로 나가보자.');
          });
        }
      },
      { x: 16, y: 1, label: '청소도구함 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 1, y: 10, label: '뒤쪽 사물함 (숨기)', onInteract: (g) => g.toggleHide() },
      {
        x: 15, y: 1,
        label: '4층 복도로 나가는 문',
        onInteract: (g) => g.changeMap('hallway_4f', 7, 2, 'down')
      }
    ]
  },

  // 본관 4층 ㄷ자 복도 (넓은 ㄷ자 구조: 다중 괴물 — 검은 패딩 괴물 + 그림자 스토커!)
  hallway_4f: {
    id: 'hallway_4f',
    name: '본관 4층 ㄷ자 복도 (2학년동)',
    floorColor: '#2c313d',
    wallColor: '#161a24',
    darkness: 0.64,
    hasMonster: true,
    monsters: [
      { type: 'monster1', x: 24, y: 3 },
      { type: 'stalker', x: 20, y: 11 }
    ],
    grid: [
      '################################',
      '#....H.T..T..T..T..T..T..T..T..#',
      '#..............................#',
      '#..............................#',
      '#..............................#',
      '#.......########################',
      '#..H....########################',
      '#T......########################',
      '#.......########################',
      '#..H....########################',
      '#..............................#',
      '#..............................#',
      '#..............................#',
      '#....T......B......H......T....#',
      '################################'
    ],
    events: [
      { x: 7, y: 1, label: '2-1반 교실 문', onInteract: (g) => g.changeMap('classroom_2_1', 14, 2, 'down') },
      { x: 10, y: 1, label: '2-2반 교실 문 (열림)', onInteract: (g) => g.changeMap('classroom_2_2', 3, 7, 'up') },
      { x: 13, y: 1, label: '2-3반 교실 문', onInteract: (g) => { window.soundEngine.playLocked(); g.showDialogue('2-3반', '굳게 잠겨 있다.'); } },
      { x: 16, y: 1, label: '2-4반 교실 문 (열림)', onInteract: (g) => g.changeMap('classroom_2_4', 3, 7, 'up') },
      { x: 19, y: 1, label: '2-5반 교실 문', onInteract: (g) => { window.soundEngine.playLocked(); g.showDialogue('2-5반', '문이 잠겨 있다.'); } },
      { x: 22, y: 1, label: '2-6반 교실 문', onInteract: (g) => { window.soundEngine.playLocked(); g.showDialogue('2-6반', '문이 잠겨 있다. 옆 2-7반으로 가보자.'); } },
      { x: 25, y: 1, label: '2-7반 교실 문', onInteract: (g) => g.changeMap('classroom_2_7', 3, 9, 'up') },
      { x: 28, y: 1, label: '4층 화장실', onInteract: (g) => { g.flags.returnMap = 'hallway_4f'; g.flags.returnPos = [28, 2]; g.changeMap('restroom_2f', 6, 8, 'up'); } },
      { x: 5, y: 1, label: '복도 사물함 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 3, y: 6, label: '세로축 사물함 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 3, y: 9, label: '청소도구함 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 19, y: 13, label: '자판기 뒤 구석 (숨기)', onInteract: (g) => g.toggleHide() },
      {
        x: 1, y: 7,
        label: '4층 자습실 (ㄷ자 세로축)',
        onInteract: (g) => g.changeMap('study_4f', 12, 5, 'left')
      },
      {
        x: 12, y: 13,
        label: '4층 ㄷ자 안내도',
        onInteract: (g) => {
          g.showDialogue('4층 안내도', '부광고 본관은 ㄷ자 구조입니다.\n- 위쪽 복도: 2학년 교실 (2-1반 ~ 2-7반)\n- 왼쪽 세로축: 4층 자습실\n- 아래쪽 복도: 5층(3학년동) / 3층(1학년·과학동) 계단');
        }
      },
      {
        x: 5, y: 13,
        label: '5층 올라가는 계단 (→ 3학년동)',
        onInteract: (g) => g.changeMap('hallway_5f', 5, 12, 'up')
      },
      {
        x: 26, y: 13,
        label: '3층 내려가는 계단 (→ 1학년·과학동)',
        onInteract: (g) => {
          if (g.hasItem('stairs_key')) {
            g.changeMap('hallway_3f', 26, 12, 'up');
          } else {
            window.soundEngine.playLocked();
            g.showDialogue('나', '계단 방화문이 잠겨 있다. [중앙 계단 열쇠]가 필요하다.\n2-7반 교실을 조사해보자.');
          }
        }
      }
    ]
  },

  study_4f: {
    id: 'study_4f',
    name: '본관 4층 자습실',
    floorColor: '#2d2822',
    wallColor: '#171513',
    darkness: 0.56,
    hasMonster: false,
    grid: [
      '##############',
      '#H...........#',
      '#..D..D..D...#',
      '#............#',
      '#..D..D..D...#',
      '#...........T#',
      '#..D..D..D...#',
      '#............#',
      '#H..........S#',
      '##############'
    ],
    events: [
      { x: 12, y: 5, label: '4층 복도로 나가기', onInteract: (g) => g.changeMap('hallway_4f', 2, 7, 'right') },
      { x: 1, y: 1, label: '자습실 사물함 #1 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 1, y: 8, label: '자습실 사물함 #2 (숨기)', onInteract: (g) => g.toggleHide() },
      {
        x: 12, y: 8,
        label: '자습실 자판기',
        onInteract: (g) => {
          if (!g.flags.got4fDrink) {
            g.flags.got4fDrink = true;
            g.addItem('sports_drink');
            g.showDialogue('나', '자판기 배출구에 [자판기 이온음료]가 떨어져 있다!\n(수첩에서 사용하면 체력 1칸과 스태미나가 100% 회복된다)');
          } else {
            g.showDialogue('자판기', '전원이 꺼져 있어 더는 나오지 않는다.');
          }
        }
      },
      {
        x: 7, y: 5,
        label: '4층 자습실 안전 구역',
        onInteract: (g) => {
          if (g.flags.escortYujin && !g.flags.savedYujin) {
            g.flags.escortYujin = false;
            g.flags.savedYujin = true;
            g.addItem('medkit');
            g.addItem('sports_drink');
            g.showDialogue('한유진 (2-2반 반장)', '"와... 드디어 자습실에 무사히 도착했어! 정말 고마워!!\n이건 내가 챙겨뒀던 [구급상자]랑 [이온음료]야. 꼭 살아 나가자!"');
          } else {
            g.showDialogue('자습실', '조용해서 잠시 숨을 돌릴 수 있다.');
          }
        }
      }
    ]
  },

  classroom_2_7: {
    id: 'classroom_2_7',
    name: '본관 4층 2-7반 교실',
    floorColor: '#372b20',
    wallColor: '#1b202e',
    darkness: 0.56,
    hasMonster: false,
    grid: [
      '################',
      '#H....BBBB.....#',
      '#..............#',
      '#..D...D...D...#',
      '#..............#',
      '#..D...D...D...#',
      '#..............#',
      '#..D...D...D...#',
      '#..............#',
      '#..T..........H#',
      '################'
    ],
    events: [
      { x: 3, y: 9, label: '4층 복도 문', onInteract: (g) => g.changeMap('hallway_4f', 25, 2, 'down') },
      { x: 1, y: 1, label: '사물함 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 14, y: 9, label: '청소도구함 (숨기)', onInteract: (g) => g.toggleHide() },
      {
        x: 7, y: 1,
        label: '2-7반 칠판 메모',
        onInteract: (g) => {
          g.showDialogue('칠판', '"열쇠는 반장 책상에 있다.\n반장은 1분단(가장 왼쪽 줄)이 아니고, 맨 앞줄(1열)도 아니다.\n또한 창가(가장 오른쪽 줄)는 눈이 부시다며 절대 앉지 않았다."');
        }
      },
      { x: 3, y: 3, label: '1분단 1열 책상', onInteract: (g) => g.showDialogue('책상 서랍', '빈 공책만 들어 있다.') },
      { x: 7, y: 3, label: '2분단 1열 책상', onInteract: (g) => g.showDialogue('책상 서랍', '구겨진 시험지만 잔뜩 들어 있다.') },
      { x: 11, y: 3, label: '3분단(창가) 1열 책상', onInteract: (g) => g.showDialogue('책상 서랍', '먼지만 쌓여 있다.') },
      { x: 3, y: 5, label: '1분단 2열 책상', onInteract: (g) => g.showDialogue('책상 서랍', '부러진 샤프심만 굴러다닌다.') },
      {
        x: 7, y: 5,
        label: '2분단 2열 책상',
        onInteract: (g) => {
          if (!g.hasItem('stairs_key')) {
            g.addItem('stairs_key');
            g.showDialogue('나', '반장 자리 책상 서랍에서 [중앙 계단 열쇠]를 찾았다!\n이제 4층 아래쪽 계단으로 3층에 내려갈 수 있다.');
          } else {
            g.showDialogue('나', '더 이상 필요한 물건은 없다.');
          }
        }
      },
      { x: 11, y: 5, label: '3분단(창가) 2열 책상', onInteract: (g) => g.showDialogue('책상 서랍', '아무것도 없다.') }
    ]
  },

  // 본관 5층 3학년동 (다중 괴물: 폭주 돌진체 + 맹목의 거인!)
  hallway_5f: {
    id: 'hallway_5f',
    name: '본관 5층 ㄷ자 복도 (3학년동)',
    floorColor: '#282c36',
    wallColor: '#141720',
    darkness: 0.66,
    hasMonster: true,
    monsters: [
      { type: 'charger', x: 18, y: 3 },
      { type: 'blind_giant', x: 12, y: 11 }
    ],
    grid: [
      '########################',
      '#..H..T...T...H...T....#',
      '#......................#',
      '#......................#',
      '#......................#',
      '#.......################',
      '#..T....################',
      '#.......################',
      '#..H....################',
      '#.......################',
      '#......................#',
      '#......................#',
      '#......................#',
      '#....T........B........#',
      '########################'
    ],
    events: [
      { x: 5, y: 13, label: '4층으로 내려가는 계단', onInteract: (g) => g.changeMap('hallway_4f', 5, 12, 'up') },
      { x: 3, y: 1, label: '5층 사물함 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 14, y: 1, label: '5층 사물함 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 3, y: 8, label: '청소도구함 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 6, y: 1, label: '3-1반 교실 문', onInteract: (g) => g.changeMap('classroom_3_1', 3, 7, 'up') },
      { x: 10, y: 1, label: '3-2반 교실 문', onInteract: (g) => { window.soundEngine.playLocked(); g.showDialogue('3-2반', '수능 D-day 문구만 붙어 있고 문은 잠겨 있다.'); } },
      { x: 18, y: 1, label: '3-3반 교실 문 (열림)', onInteract: (g) => g.changeMap('classroom_3_3', 3, 7, 'up') },
      {
        x: 3, y: 6,
        label: '5층 3학년 자습실',
        onInteract: (g) => g.changeMap('study_5f', 12, 5, 'left')
      },
      {
        x: 14, y: 13,
        label: '5층 게시판',
        onInteract: (g) => g.showDialogue('5층 게시판', '"3학년 야간자율학습실 안내 — 과학실 출입카드는 3-1반 사물함에 보관 중."')
      }
    ]
  },

  classroom_3_1: {
    id: 'classroom_3_1',
    name: '본관 5층 3-1반 교실',
    floorColor: '#362920',
    wallColor: '#1a1e2b',
    darkness: 0.55,
    hasMonster: false,
    grid: [
      '##############',
      '#H...BBBB...L#',
      '#............#',
      '#..D..D..D...#',
      '#............#',
      '#..D..D..D...#',
      '#............#',
      '#..T........H#',
      '##############'
    ],
    events: [
      { x: 3, y: 7, label: '5층 복도 문', onInteract: (g) => g.changeMap('hallway_5f', 6, 2, 'down') },
      { x: 1, y: 1, label: '사물함 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 12, y: 7, label: '청소도구함 (숨기)', onInteract: (g) => g.toggleHide() },
      {
        x: 12, y: 1,
        label: '선배의 사물함',
        onInteract: (g) => {
          if (!g.hasItem('lab_key')) {
            g.addItem('lab_key');
            g.showDialogue('나', '3학년 선배 사물함에서 [과학동 출입카드]를 찾았다!\n이제 3층·2층의 과학실들을 열 수 있다!');
          } else {
            g.showDialogue('사물함', '비어 있다.');
          }
        }
      }
    ]
  },

  // 본관 3층 ㄷ자 복도 (다중 괴물: 맹목의 거인 + 검은 패딩 괴물!)
  hallway_3f: {
    id: 'hallway_3f',
    name: '본관 3층 ㄷ자 복도 (1학년·과학동)',
    floorColor: '#29303b',
    wallColor: '#151a24',
    darkness: 0.65,
    hasMonster: true,
    monsters: [
      { type: 'blind_giant', x: 14, y: 11 },
      { type: 'monster1', x: 24, y: 3 }
    ],
    grid: [
      '################################',
      '#....H.T...T...T...H...T.......#',
      '#..............................#',
      '#..............................#',
      '#..............................#',
      '#.......########################',
      '#..H....########################',
      '#T......########################',
      '#.......########################',
      '#..H....########################',
      '#..............................#',
      '#..............................#',
      '#..............................#',
      '#....T......T......T......T....#',
      '################################'
    ],
    events: [
      { x: 26, y: 13, label: '4층 올라가는 계단', onInteract: (g) => g.changeMap('hallway_4f', 26, 12, 'up') },
      { x: 5, y: 13, label: '2층 내려가는 계단', onInteract: (g) => g.changeMap('hallway_2f', 5, 12, 'up') },
      { x: 5, y: 1, label: '사물함 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 19, y: 1, label: '사물함 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 3, y: 6, label: '세로축 사물함 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 3, y: 9, label: '청소도구함 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 7, y: 1, label: '1-1반 교실 문', onInteract: (g) => g.changeMap('classroom_1_1', 3, 7, 'up') },
      { x: 11, y: 1, label: '1-2반 교실 문', onInteract: (g) => { window.soundEngine.playLocked(); g.showDialogue('1-2반', '굳게 잠겨 있다.'); } },
      {
        x: 15, y: 1,
        label: '1-3반 동아리실 문',
        onInteract: (g) => {
          if (g.hasItem('club_key') || g.hasItem('crowbar')) {
            g.changeMap('classroom_1_3', 3, 7, 'up');
          } else {
            window.soundEngine.playLocked();
            g.showDialogue('1-3반 동아리실', '잠겨 있다. [1-3반 동아리실 열쇠]가 필요하다. (5층 3-3반 확인)');
          }
        }
      },
      { x: 23, y: 1, label: '3층 화장실', onInteract: (g) => { g.flags.returnMap = 'hallway_3f'; g.flags.returnPos = [23, 2]; g.changeMap('restroom_2f', 6, 8, 'up'); } },
      {
        x: 1, y: 7,
        label: '3층 자습실 (ㄷ자 세로축)',
        onInteract: (g) => g.changeMap('study_3f', 12, 5, 'left')
      },
      {
        x: 12, y: 13,
        label: '물리지학실 (과학동)',
        onInteract: (g) => {
          if (g.hasItem('lab_key')) g.changeMap('physics_lab', 3, 8, 'up');
          else { window.soundEngine.playLocked(); g.showDialogue('물리지학실', '전자잠금 장치가 걸려 있다. [과학동 출입카드]가 필요하다. (5층 3-1반 확인)'); }
        }
      },
      {
        x: 19, y: 13,
        label: '생명화학실 (과학동)',
        onInteract: (g) => {
          if (g.hasItem('lab_key')) g.changeMap('chem_lab', 3, 8, 'up');
          else { window.soundEngine.playLocked(); g.showDialogue('생명화학실', '[과학동 출입카드]가 필요하다.'); }
        }
      }
    ]
  },

  classroom_1_1: {
    id: 'classroom_1_1',
    name: '본관 3층 1-1반 교실',
    floorColor: '#382c22',
    wallColor: '#1c212e',
    darkness: 0.54,
    hasMonster: false,
    grid: [
      '##############',
      '#H...BBBB....#',
      '#............#',
      '#..D..D..D...#',
      '#............#',
      '#..D..D..D...#',
      '#............#',
      '#..T........H#',
      '##############'
    ],
    events: [
      { x: 3, y: 7, label: '3층 복도 문', onInteract: (g) => g.changeMap('hallway_3f', 7, 2, 'down') },
      { x: 1, y: 1, label: '사물함 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 12, y: 7, label: '청소도구함 (숨기)', onInteract: (g) => g.toggleHide() },
      {
        x: 7, y: 3,
        label: '1학년 학생의 수첩',
        onInteract: (g) => {
          if (!g.flags.got1fKit) {
            g.flags.got1fKit = true;
            g.addItem('bandage');
            g.showDialogue('1학년 수첩', '"오늘 물리지학실 실험 중에 옴의 법칙(V=I×R) 문제 풀다가 죽는 줄... 전압 12V, 저항 3Ω이면 전류는..."\n옆에서 [응급 붕대]도 함께 주웠다!');
          } else {
            g.showDialogue('1학년 수첩', '물리지학실 실험 노트가 펼쳐져 있다.');
          }
        }
      }
    ]
  },

  physics_lab: {
    id: 'physics_lab',
    name: '3층 물리지학실',
    floorColor: '#242b38',
    wallColor: '#121620',
    darkness: 0.55,
    hasMonster: false,
    grid: [
      '################',
      '#H.....B......S#',
      '#..............#',
      '#..D...D...D...#',
      '#..............#',
      '#..D...D...D...#',
      '#..............#',
      '#..............#',
      '#..T..........H#',
      '################'
    ],
    events: [
      { x: 3, y: 8, label: '3층 복도 문', onInteract: (g) => g.changeMap('hallway_3f', 12, 12, 'up') },
      { x: 1, y: 1, label: '실험 기구함 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 14, y: 8, label: '천체망원경 뒤 (숨기)', onInteract: (g) => g.toggleHide() },
      {
        x: 7, y: 1,
        label: '물리지학실 칠판',
        onInteract: (g) => {
          g.flags.readPhysicsBoard = true;
          g.showDialogue('칠판', '"금일 실험 공식: V = I × R\n목표 전압 V = 24V, 저항 R = 4Ω 일 때 전류 I(A)는?\n그리고 지구의 자전 주기(시간) 2자리와 결합해 4자리 코드를 입력하라." (예: 0624)');
        }
      },
      {
        x: 14, y: 1,
        label: '실험 장비 보관함',
        onInteract: (g) => {
          if (g.flags.physicsSolved) {
            g.showDialogue('보관함', '이미 열려 있다.');
            return;
          }
          const hint = g.flags.readPhysicsBoard
            ? '칠판: [전류 I (2자리)] + [지구 자전 주기 (시간 2자리)]'
            : '단서를 아직 찾지 못했다. 물리지학실 칠판을 확인하자.';
          g.openKeypad('물리지학실 장비 보관함', hint, '0624', () => {
            g.flags.physicsSolved = true;
            g.addItem('sports_drink');
            g.showDialogue('나', '장비 보관함이 열렸다!\n[자판기 이온음료]와 함께 시약실 메모를 얻었다:\n"생명화학실 중화 적정: 강산(빨강) + 강염기(파랑)을 섞으면 초록빛 중성이 된다."');
          });
        }
      }
    ]
  },

  chem_lab: {
    id: 'chem_lab',
    name: '3층 생명화학실',
    floorColor: '#25332d',
    wallColor: '#131d19',
    darkness: 0.56,
    hasMonster: false,
    grid: [
      '################',
      '#H.....S......H#',
      '#..............#',
      '#..D...D...D...#',
      '#..............#',
      '#..D...D...D...#',
      '#..............#',
      '#..............#',
      '#..T...........#',
      '################'
    ],
    events: [
      { x: 3, y: 8, label: '3층 복도 문', onInteract: (g) => g.changeMap('hallway_3f', 19, 12, 'up') },
      { x: 1, y: 1, label: '시약장 뒤 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 14, y: 1, label: '후드 캐비닛 (숨기)', onInteract: (g) => g.toggleHide() },
      {
        x: 10, y: 5,
        label: '최도현 선생님 (과학교사)',
        npcType: 'teacher',
        onInteract: (g) => {
          if (!g.flags.metTeacher) {
            g.flags.metTeacher = true;
            g.addItem('reagent');
            g.showDialogue('최도현 선생님', '"학생!! 살아 있었구나! 난 교무실에 비치된 비상 열쇠를 찾으러 먼저 내려가 볼 테니,\n이 [만능 안정 시약]을 챙겨서 조심히 따라와!"');
          } else {
            g.showDialogue('생명화학실', '최도현 선생님은 방금 전 1층 교무실 쪽으로 급히 내려가셨다...');
          }
        }
      },
      {
        x: 7, y: 1,
        label: '화학 실험대 (중화 반응 퍼즐)',
        onInteract: (g) => {
          if (g.flags.chemSolved) {
            g.showDialogue('실험대', '중성 용액(초록색)이 안정적으로 담겨 있다.');
            return;
          }
          g.showDialogue('화학 실험대', 'pH 시험지가 놓여 있다. 정확히 pH 7.0(중성)을 맞춰 숨겨진 서랍을 열어야 한다.\n현재 비커는 pH 2(강산) 상태다. 어떤 시약을 넣을까?', [
            {
              label: '염산 (pH -1) 을 추가한다',
              action: () => { window.soundEngine.playBeep(false); g.showDialogue('나', '연기가 피어올랐다! 산성이 너무 강해졌다...'); }
            },
            {
              label: '수산화나트륨 수용액 (pH +5) 을 정량 적정한다',
              action: () => {
                g.flags.chemSolved = true;
                g.addClue('clue_2');
                g.addItem('medkit');
                g.showDialogue('나', '용액이 맑은 초록색(pH 7.0)으로 변하며 서랍이 열렸다!\n[진실의 쪽지 #2]와 [보건실 구급상자]를 획득했다!');
              }
            },
            {
              label: '증류수 (변화 없음) 를 넣는다',
              action: () => { window.soundEngine.playBeep(false); g.showDialogue('나', '아무 변화도 일어나지 않았다.'); }
            }
          ]);
        }
      }
    ]
  },

  // 본관 2층 ㄷ자 복도 (다중 괴물: 검은 패딩 괴물 + 폭주 돌진체!)
  hallway_2f: {
    id: 'hallway_2f',
    name: '본관 2층 ㄷ자 복도 (예체능·과학동)',
    floorColor: '#2b303c',
    wallColor: '#161a24',
    darkness: 0.66,
    hasMonster: true,
    monsters: [
      { type: 'monster1', x: 20, y: 3 },
      { type: 'charger', x: 14, y: 11 }
    ],
    grid: [
      '################################',
      '#....H..T...T....B...H...T.....#',
      '#..............................#',
      '#..............................#',
      '#..............................#',
      '#.......########################',
      '#..H....########################',
      '#.......########################',
      '#..H....########################',
      '#.......########################',
      '#..............................#',
      '#..............................#',
      '#..............................#',
      '#....T......T.....T.....T.....T#',
      '################################'
    ],
    events: [
      { x: 5, y: 13, label: '3층 올라가는 계단', onInteract: (g) => g.changeMap('hallway_3f', 5, 12, 'up') },
      { x: 30, y: 13, label: '1층 현관 내려가는 계단', onInteract: (g) => g.changeMap('hallway_1f', 27, 6, 'left') },
      { x: 5, y: 1, label: '복도 사물함 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 21, y: 1, label: '복도 사물함 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 3, y: 6, label: '세로축 사물함 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 3, y: 8, label: '청소도구함 (숨기)', onInteract: (g) => g.toggleHide() },
      {
        x: 17, y: 1,
        label: '2층 ㄷ자 안내도',
        onInteract: (g) => g.showDialogue('2층 안내도', '- 위쪽 복도: 미술실 / 보건실 / 화장실\n- 아래쪽 과학동: 디지털사이언스랩 / 정보실 / 지능형과학실\n- 동쪽 끝 계단: 본관 1층 현관 로비')
      },
      {
        x: 8, y: 1,
        label: '미술실 문',
        onInteract: (g) => {
          if (g.hasItem('art_key')) g.changeMap('art_room', 3, 10, 'up');
          else { window.soundEngine.playLocked(); g.showDialogue('나', '잠겨 있다. [미술실 열쇠]가 필요하다.'); }
        }
      },
      { x: 12, y: 1, label: '2층 보건실 문', onInteract: (g) => g.changeMap('infirmary', 6, 8, 'up') },
      { x: 25, y: 1, label: '2층 화장실', onInteract: (g) => { g.flags.returnMap = 'hallway_2f'; g.flags.returnPos = [25, 2]; g.changeMap('restroom_2f', 6, 8, 'up'); } },
      {
        x: 12, y: 13,
        label: '디지털사이언스랩',
        onInteract: (g) => {
          if (g.hasItem('lab_key')) g.changeMap('digital_lab', 3, 7, 'up');
          else { window.soundEngine.playLocked(); g.showDialogue('디지털사이언스랩', '[과학동 출입카드]가 필요하다.'); }
        }
      },
      {
        x: 18, y: 13,
        label: '정보실',
        onInteract: (g) => {
          if (g.hasItem('lab_key')) g.changeMap('info_lab', 3, 7, 'up');
          else { window.soundEngine.playLocked(); g.showDialogue('정보실', '[과학동 출입카드]가 필요하다.'); }
        }
      },
      {
        x: 24, y: 13,
        label: '지능형과학실',
        onInteract: (g) => {
          if (g.hasItem('lab_key')) g.changeMap('smart_lab', 3, 7, 'up');
          else { window.soundEngine.playLocked(); g.showDialogue('지능형과학실', '[과학동 출입카드]가 필요하다.'); }
        }
      }
    ]
  },

  digital_lab: {
    id: 'digital_lab',
    name: '2층 디지털사이언스랩',
    floorColor: '#1e2836',
    wallColor: '#0f141c',
    darkness: 0.54,
    hasMonster: false,
    grid: [
      '################',
      '#H.....S......H#',
      '#..............#',
      '#..D...D...D...#',
      '#..............#',
      '#..D...D...D...#',
      '#..............#',
      '#..T...........#',
      '################'
    ],
    events: [
      { x: 3, y: 7, label: '2층 복도 문', onInteract: (g) => g.changeMap('hallway_2f', 12, 12, 'up') },
      { x: 1, y: 1, label: '3D프린터 뒤 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 14, y: 1, label: '서버랙 뒤 (숨기)', onInteract: (g) => g.toggleHide() },
      {
        x: 7, y: 1,
        label: '오실로스코프 화면',
        onInteract: (g) => {
          g.flags.readDigitalHint = true;
          g.showDialogue('모니터', '정보실 로그인 힌트가 떠 있다:\n"2진수 `0101` 은 10진수로 얼마인가? `1010` 은 얼마인가? 두 숫자를 붙여 4자리로 입력하라."');
        }
      }
    ]
  },

  info_lab: {
    id: 'info_lab',
    name: '2층 정보실',
    floorColor: '#1d2433',
    wallColor: '#0e121b',
    darkness: 0.52,
    hasMonster: false,
    grid: [
      '################',
      '#H.....S......H#',
      '#..............#',
      '#..D...D...D...#',
      '#..............#',
      '#..D...D...D...#',
      '#..............#',
      '#..T...........#',
      '################'
    ],
    events: [
      { x: 3, y: 7, label: '2층 복도 문', onInteract: (g) => g.changeMap('hallway_2f', 18, 12, 'up') },
      { x: 1, y: 1, label: '교사 PC 뒤 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 14, y: 1, label: '캐비닛 (숨기)', onInteract: (g) => g.toggleHide() },
      {
        x: 7, y: 1,
        label: '정보실 메인 서버 PC',
        onInteract: (g) => {
          if (g.flags.infoSolved) {
            g.showDialogue('서버 PC', '이미 보안이 해제되었다.');
            return;
          }
          const hint = g.flags.readDigitalHint
            ? '디지털사이언스랩 모니터: 2진수 0101(2자리) + 1010(2자리)'
            : '단서를 아직 찾지 못했다. 옆 디지털사이언스랩을 확인하자.';
          g.openKeypad('정보실 관리자 로그인', hint, '0510', () => {
            g.flags.infoSolved = true;
            g.addItem('sports_drink');
            g.showDialogue('서버 PC', '로그인 성공! 1층 교무실 보안 로그가 열람되었다.\n또한 서버함에서 [자판기 이온음료]를 획득했다!');
          });
        }
      }
    ]
  },

  smart_lab: {
    id: 'smart_lab',
    name: '2층 지능형과학실',
    floorColor: '#222b36',
    wallColor: '#10161e',
    darkness: 0.54,
    hasMonster: false,
    grid: [
      '################',
      '#H.....S......H#',
      '#..............#',
      '#..D...D...D...#',
      '#..............#',
      '#..D...D...D...#',
      '#..............#',
      '#..T...........#',
      '################'
    ],
    events: [
      { x: 3, y: 7, label: '2층 복도 문', onInteract: (g) => g.changeMap('hallway_2f', 24, 12, 'up') },
      { x: 1, y: 1, label: '스마트 보드 뒤 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 14, y: 1, label: '로봇 보관함 (숨기)', onInteract: (g) => g.toggleHide() },
      {
        x: 7, y: 1,
        label: '스마트 센서 기록 단말기',
        onInteract: (g) => {
          if (!g.flags.gotSmartClue) {
            g.flags.gotSmartClue = true;
            g.addClue('clue_3');
            g.addItem('choco_bar');
            g.showDialogue('나', '단말기에서 [진실의 쪽지 #3]과 [매점 초코바]를 찾았다!\n"김철수 경비아저씨가 28년째 부광고의 밤을 지키고 계셨구나..."');
          } else {
            g.showDialogue('단말기', '더 이상 새로운 기록은 없다.');
          }
        }
      }
    ]
  },

  infirmary: {
    id: 'infirmary',
    name: '2층 보건실',
    floorColor: '#2d3b3e',
    wallColor: '#162024',
    darkness: 0.48,
    hasMonster: false,
    grid: [
      '##############',
      '#H..H....S...#',
      '#............#',
      '#..D......D..#',
      '#............#',
      '#..D......D..#',
      '#............#',
      '#............#',
      '#.....T......#',
      '##############'
    ],
    events: [
      { x: 6, y: 8, label: '2층 복도 문', onInteract: (g) => g.changeMap('hallway_2f', 12, 2, 'down') },
      { x: 1, y: 1, label: '침대 커튼 #1 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 4, y: 1, label: '침대 커튼 #2 (숨기)', onInteract: (g) => g.toggleHide() },
      {
        x: 3, y: 3,
        label: '보건실 진료 기록부',
        onInteract: (g) => {
          g.flags.readInfirmaryLog = true;
          g.showDialogue('진료 기록부', '1998년 사건 당일 기록이 남아 있다.\n"밤 23시경 지하 보일러실 쪽에서 비명이 들려 확인차 이동함."');
        }
      },
      {
        x: 9, y: 1,
        label: '보건실 약품장',
        onInteract: (g) => {
          if (!g.flags.gotInfirmaryKit) {
            g.flags.gotInfirmaryKit = true;
            g.addItem('bandage');
            g.showDialogue('나', '약품장에서 [응급 붕대]를 챙겼다! (수첩에서 필요할 때 사용할 수 있다)');
          } else {
            g.showDialogue('약품장', '비어 있다.');
          }
        }
      }
    ]
  },

  restroom_2f: {
    id: 'restroom_2f',
    name: '화장실',
    floorColor: '#253237',
    wallColor: '#131b1f',
    darkness: 0.58,
    hasMonster: false,
    grid: [
      '##############',
      '#..B....B....#',
      '#............#',
      '#H.#H.#H.#H..#',
      '#..#..#..#...#',
      '#............#',
      '#............#',
      '#............#',
      '#.....T......#',
      '##############'
    ],
    events: [
      {
        x: 6, y: 8,
        label: '복도로 나가기',
        onInteract: (g) => {
          const rm = g.flags.returnMap || 'hallway_2f';
          const rp = g.flags.returnPos || [25, 2];
          g.changeMap(rm, rp[0], rp[1], 'down');
        }
      },
      {
        x: 3, y: 1,
        label: '깨진 거울 & 세면대',
        onInteract: (g) => {
          if (!g.flags.gotMedkit) {
            g.flags.gotMedkit = true;
            g.addItem('medkit');
            g.showDialogue('나', '세면대 아래에서 [보건실 구급상자]를 찾아 가방에 넣었다!');
          } else {
            g.showDialogue('거울', '거울에 금이 가 있다...');
          }
        }
      },
      { x: 1, y: 3, label: '화장실 칸 #1 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 4, y: 3, label: '화장실 칸 #2 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 7, y: 3, label: '화장실 칸 #3 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 10, y: 3, label: '화장실 칸 #4 (숨기)', onInteract: (g) => g.toggleHide() }
    ]
  },

  art_room: {
    id: 'art_room',
    name: '2층 미술실',
    floorColor: '#352a38',
    wallColor: '#1b1521',
    darkness: 0.56,
    hasMonster: false,
    grid: [
      '####################',
      '#H................H#',
      '#...S...S...S...S..#',
      '#..................#',
      '#..D.....D.....D...#',
      '#..................#',
      '#..D.....D.....D...#',
      '#..................#',
      '#L.................#',
      '#..................#',
      '#..T...............#',
      '####################'
    ],
    events: [
      { x: 3, y: 10, label: '2층 복도 문', onInteract: (g) => g.changeMap('hallway_2f', 8, 2, 'down') },
      { x: 1, y: 1, label: '준비실 커튼 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 18, y: 1, label: '화구 보관함 (숨기)', onInteract: (g) => g.toggleHide() },
      {
        x: 1, y: 8,
        label: '미술실 메모',
        onInteract: (g) => g.showDialogue('찢어진 메모', '네 개의 석고상을 순서대로 만져야 서랍이 열린다.\n"밤하늘(파랑)은 첫 번째가 아니다.\n새벽(하양)은 언제나 칠흑(검정) 바로 다음이다."')
      },
      { x: 4, y: 2, label: '파란 석고상', color: '#3b82f6', onInteract: (g) => g.checkArtPuzzle('blue') },
      { x: 8, y: 2, label: '빨간 석고상', color: '#ef4444', onInteract: (g) => g.checkArtPuzzle('red') },
      { x: 12, y: 2, label: '검은 석고상', color: '#334155', onInteract: (g) => g.checkArtPuzzle('black') },
      { x: 16, y: 2, label: '하얀 석고상', color: '#f8fafc', onInteract: (g) => g.checkArtPuzzle('white') },
      {
        x: 9, y: 4,
        label: '괴물의 초상화',
        onInteract: (g) => {
          g.flags.readArtPortrait = true;
          g.showDialogue('이젤', '검은 패딩을 입은 남자의 초상화가 그려져 있다.\n"가장 먼저 만져야 할 것은 피(빨강)이며, 파랑은 두 번째가 아니다.\n- 1998년 겨울"');
        }
      }
    ]
  },

  hallway_1f: {
    id: 'hallway_1f',
    name: '본관 1층 현관 로비',
    floorColor: '#262b38',
    wallColor: '#12151f',
    darkness: 0.62,
    hasMonster: true,
    monsterStart: { x: 7, y: 5 },
    grid: [
      '#############################',
      '#...T...H....S....H....T....#',
      '#...........................#',
      '#....#........#........#....#',
      '#....#........#........#....#',
      '#...........................#',
      '#..........................T#',
      '#...........................#',
      '#....#........#........#....#',
      '#...........................#',
      '#H......S....EEE...........H#',
      '#############################'
    ],
    events: [
      { x: 27, y: 6, label: '2층 중앙 계단', onInteract: (g) => g.changeMap('hallway_2f', 29, 12, 'up') },
      { x: 8, y: 1, label: '1층 사물함 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 18, y: 1, label: '1층 사물함 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 1, y: 10, label: '경비실 캐비닛 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 27, y: 10, label: '신발장 뒤 (숨기)', onInteract: (g) => g.toggleHide() },
      {
        x: 8, y: 10,
        label: '김철수 경비아저씨',
        isGuardNpc: true,
        onInteract: (g) => {
          if (g.flags.guardSacrificed) {
            g.showDialogue('나', '아저씨가 지키던 자리다... 반드시 살아 나가야 해.');
            return;
          }
          if (!g.flags.metGuard) {
            g.flags.metGuard = true;
            g.addItem('radio');
            g.addItem('medkit');
            g.showDialogue(
              '김철수 경비아저씨',
              '학생! 아직 학교에 남아 있었구나! 위험하니 얼른 이 [경비원 무전기]와 [구급상자]를 받아.\n중앙 배전반 전력을 복구하고 교무실에서 카드를 챙기면,\n내가 본관 정문을 열어줄 테니 운동장 건너편 신관 옆 교문으로 탈출해!',
              null,
              'assets/guard_portrait.png'
            );
          } else {
            g.showDialogue(
              '김철수 경비아저씨',
              '배전반 전력을 복구하면 바로 본관 정문 셔터 앞으로 와!\n내가 뒤를 막아줄게.',
              null,
              'assets/guard_portrait.png'
            );
          }
        }
      },
      {
        x: 13, y: 1,
        label: '중앙 배전반',
        onInteract: (g) => {
          if (g.flags.powerRestored) g.showDialogue('배전반', '모든 차단기가 ON 상태다. 정문 셔터에 전력이 공급되고 있다.');
          else g.openBreakerPuzzle();
        }
      },
      {
        x: 4, y: 1,
        label: '교무실 문',
        onInteract: (g) => {
          if (g.flags.metTeacher && !g.flags.sawTeacherDead) {
            g.flags.sawTeacherDead = true;
            g.addItem('choco_bar');
            g.showDialogue('교무실 문 앞', '교무실 문 앞에 최도현 선생님의 안경이 깨진 채 핏자국과 함께 떨어져 있다...\n미처 문을 열지 못하고 괴물에게 당하신 모양이다. 떨어져 있던 [매점 초코바]를 챙겼다.');
            return;
          }
          if (g.hasItem('office_key')) g.changeMap('teachers_office', 8, 10, 'up');
          else { window.soundEngine.playLocked(); g.showDialogue('나', '잠겨 있다. [교무실 열쇠]가 필요하다. (2층 미술실 확인)'); }
        }
      },
      {
        x: 23, y: 1,
        label: '지하 보일러실 문',
        onInteract: (g) => {
          if (g.hasItem('basement_key')) g.changeMap('basement', 3, 10, 'up');
          else { window.soundEngine.playLocked(); g.showDialogue('나', '녹슨 철문이 잠겨 있다. [지하실 열쇠]가 필요하다. (교무실 금고 확인)'); }
        }
      },
      { x: 13, y: 10, label: '본관 정문 (→ 운동장)', onInteract: (g) => g.tryMainBuildingExit() },
      { x: 14, y: 10, label: '본관 정문 (→ 운동장)', onInteract: (g) => g.tryMainBuildingExit() },
      { x: 15, y: 10, label: '본관 정문 (→ 운동장)', onInteract: (g) => g.tryMainBuildingExit() }
    ]
  },

  teachers_office: {
    id: 'teachers_office',
    name: '1층 교무실',
    floorColor: '#2d2926',
    wallColor: '#191716',
    darkness: 0.48,
    hasMonster: false,
    grid: [
      '##################',
      '#H..D..........SH#',
      '#................#',
      '#..D....D....D...#',
      '#................#',
      '#..D....D....D...#',
      '#................#',
      '#..D....D....D...#',
      '#................#',
      '#................#',
      '#.......T........#',
      '##################'
    ],
    events: [
      { x: 8, y: 10, label: '1층 복도 문', onInteract: (g) => g.changeMap('hallway_1f', 4, 2, 'down') },
      { x: 1, y: 1, label: '서류 캐비닛 #1 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 16, y: 1, label: '서류 캐비닛 #2 (숨기)', onInteract: (g) => g.toggleHide() },
      {
        x: 4, y: 1,
        label: '교감 선생님 책상',
        onInteract: (g) => {
          g.flags.readOfficeDocs = true;
          g.showDialogue('서류철', '교감의 비밀 메모가 적혀 있다.\n"금고 번호: [사건 발생 연도 뒤 2자리] + [보건실 진료 기록에 적힌 발생 시각(시) 2자리]"');
        }
      },
      {
        x: 15, y: 1,
        label: '교무실 금고',
        onInteract: (g) => {
          if (g.flags.officeSafeOpen) { g.showDialogue('금고', '금고 문이 열려 있다.'); return; }
          const hints = [];
          if (g.flags.readOfficeDocs) hints.push('교감 메모: [연도 뒤 2자리] + [발생 시각(시) 2자리]');
          if (g.flags.readArtPortrait) hints.push('미술실 초상화: 1998년 겨울');
          if (g.flags.readInfirmaryLog) hints.push('보건실 기록: 밤 23시경');
          const hintText = hints.length > 0 ? '발견한 단서:\n' + hints.join('\n') : '비밀번호에 대한 단서가 없다. 주변 서류를 먼저 조사해보자.';
          g.openKeypad('교무실 철제 금고', hintText, '9823', () => {
            g.flags.officeSafeOpen = true;
            g.addItem('annex_key');
            g.addItem('basement_key');
            g.showDialogue('나', '금고가 열렸다!\n[신관 체육관 열쇠]와 [지하실 열쇠]를 얻었다!');
          });
        }
      },
      {
        x: 8, y: 7,
        label: '야자 감독 책상',
        onInteract: (g) => {
          if (!g.hasItem('night_pass')) {
            g.addItem('night_pass');
            g.showDialogue('나', '책상 위에 [야자 면제권]이 놓여 있다!\n혹시 이걸 가지고 교문에서 쓰면 어떻게 될까...?');
          } else {
            g.showDialogue('야자 감독 책상', '빈 커피잔만 놓여 있다.');
          }
        }
      }
    ]
  },

  basement: {
    id: 'basement',
    name: '본관 지하 보일러실',
    floorColor: '#1c1d21',
    wallColor: '#0c0d10',
    darkness: 0.76,
    hasMonster: false,
    grid: [
      '##################',
      '#H..............H#',
      '#.......S........#',
      '#................#',
      '#..S....#.....D..#',
      '#.......#........#',
      '#..D..........D..#',
      '#................#',
      '#................#',
      '#................#',
      '#..T.............#',
      '##################'
    ],
    events: [
      { x: 3, y: 10, label: '1층으로 올라가는 문', onInteract: (g) => g.changeMap('hallway_1f', 23, 2, 'down') },
      { x: 1, y: 1, label: '보일러 탱크 뒤 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 16, y: 1, label: '배관 뒤 구석 (숨기)', onInteract: (g) => g.toggleHide() },
      {
        x: 3, y: 4,
        label: '보일러 압력 밸브 장치',
        onInteract: (g) => {
          if (g.flags.valveSolved) g.showDialogue('밸브 장치', '압력이 23 bar로 안정되어 있다.');
          else g.openValvePuzzle();
        }
      },
      {
        x: 8, y: 2,
        label: '낡은 제단 & 녹음기',
        onInteract: (g) => {
          if (!g.flags.valveSolved) {
            window.soundEngine.playLocked();
            g.showDialogue('제단', '증기 배관 잠금장치가 걸려 있어 열리지 않는다.\n보일러 압력 밸브 장치를 먼저 조작해 23 bar로 맞추자.');
            return;
          }
          if (!g.flags.gotTruthEvidence) {
            g.flags.gotTruthEvidence = true;
            g.addClue('clue_4');
            g.addItem('truth_evidence');
            g.showDialogue('나', '제단 아래 숨겨져 있던 [봉인된 기록 테이프]와 [진실의 쪽지 #4]를 찾았다!\n이제 본관 정문을 통해 운동장 맞은편 [신관 2층 강당]으로 가자!');
          } else {
            g.showDialogue('제단', '이제 운동장 건너편 신관 2층 강당으로 가야 한다.');
          }
        }
      }
    ]
  },

  // 운동장 (다중 괴물: 타락한 경비아저씨 + 그림자 스토커!)
  playground: {
    id: 'playground',
    name: '부광고 운동장',
    floorColor: '#3b3328',
    wallColor: '#141a18',
    darkness: 0.68,
    hasMonster: true,
    monsters: [
      { type: 'guard', x: 15, y: 7 },
      { type: 'stalker', x: 25, y: 11 }
    ],
    grid: [
      '################################',
      '#.............TTT..............#',
      '#..............................#',
      '#..H...........B............H..#',
      '#..............................#',
      '#......#..............#........#',
      '#......#..............#........#',
      '#..............................#',
      '#..H.......................H...#',
      '#..............................#',
      '#............S.................#',
      '#..............................#',
      '#......#..............#........#',
      '#......#..............#........#',
      '#..............................#',
      '#...........TTT......EEE.......#',
      '################################'
    ],
    events: [
      {
        x: 15, y: 1,
        label: '본관 정문 (잠김)',
        onInteract: (g) => g.showDialogue('본관 정문', '경비아저씨가 안쪽에서 잠근 문이다... 아저씨의 그림자가 더 이상 보이지 않는다.')
      },
      { x: 3, y: 3, label: '운동장 나무 뒤 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 28, y: 3, label: '축구 골대 수풀 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 3, y: 8, label: '조회대 뒤 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 27, y: 8, label: '스탠드 그늘 (숨기)', onInteract: (g) => g.toggleHide() },
      {
        x: 15, y: 3,
        label: '운동장 조회대',
        onInteract: (g) => g.showDialogue('조회대', '앞쪽(남쪽) 맞은편에 어두운 **신관(강당)** 건물이 보이고, 그 오른쪽 옆으로 **학교 교문**이 보인다.')
      },
      {
        x: 13, y: 10,
        label: '떨어져 있는 물건',
        onInteract: (g) => {
          if (!g.hasItem('whistle')) {
            g.addItem('whistle');
            g.showDialogue('나', '흙바닥에 [아저씨의 낡은 호루라기]가 떨어져 있다...\n어둠 속에서 들려오는 거친 발소리... 아저씨가 저주에 삼켜져 괴물이 되어버린 건가?!', null, 'assets/guard_portrait.png');
          } else {
            g.showDialogue('나', '아저씨의 호루라기를 꼭 쥐었다.');
          }
        }
      },
      {
        x: 13, y: 15,
        label: '신관 1층 입구 (체육 비품실)',
        onInteract: (g) => {
          if (g.hasItem('annex_key')) g.changeMap('annex_1f', 8, 2, 'down');
          else { window.soundEngine.playLocked(); g.showDialogue('신관 입구', '잠겨 있다. 본관 교무실 금고에서 [신관 체육관 열쇠]를 찾아야 한다.'); }
        }
      },
      { x: 22, y: 15, label: '부광고 교문 (최종 탈출구)', onInteract: (g) => g.trySchoolGate() },
      { x: 23, y: 15, label: '부광고 교문 (최종 탈출구)', onInteract: (g) => g.trySchoolGate() }
    ]
  },

  // 신관 1층 체육 비품실
  annex_1f: {
    id: 'annex_1f',
    name: '신관 1층 체육 비품실',
    floorColor: '#2c2723',
    wallColor: '#161414',
    darkness: 0.56,
    hasMonster: false,
    grid: [
      '##################',
      '#H......T.......H#',
      '#................#',
      '#..D....D....D...#',
      '#................#',
      '#..S....D....S...#',
      '#................#',
      '#................#',
      '#...............T#',
      '##################'
    ],
    events: [
      { x: 8, y: 1, label: '운동장으로 나가기', onInteract: (g) => g.changeMap('playground', 13, 14, 'up') },
      { x: 1, y: 1, label: '매트 뒤 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 16, y: 1, label: '체육 락커 (숨기)', onInteract: (g) => g.toggleHide() },
      {
        x: 3, y: 5,
        label: '체육 용품 바구니',
        onInteract: (g) => {
          if (!g.flags.gotAnnexDrink) {
            g.flags.gotAnnexDrink = true;
            g.addItem('sports_drink');
            g.addClue('clue_5');
            g.showDialogue('체육 비품실', '바구니에서 [자판기 이온음료]와 [진실의 쪽지 #5]를 발견했다!');
          } else {
            g.showDialogue('바구니', '농구공과 줄넘기만 들어 있다.');
          }
        }
      },
      {
        x: 13, y: 5,
        label: '체육교사 보관함 (자물쇠)',
        onInteract: (g) => {
          if (g.flags.annexLockerOpen) { g.showDialogue('보관함', '열려 있다.'); return; }
          g.showDialogue('체육교사 메모', '농구공(5개) × 배구공(4개) + 셔틀콕(12개)을 4자리로 입력해야 강당 열쇠가 열린다.');
          g.openKeypad('체육교사 보관함', '힌트: 농구공(5) × 배구공(4) + 셔틀콕(12) → 4자리(00XX)', '0032', () => {
            g.flags.annexLockerOpen = true;
            g.addItem('auditorium_key');
            g.showDialogue('나', '보관함이 열리며 [강당 2층 열쇠]를 획득했다!');
          });
        }
      },
      {
        x: 16, y: 8,
        label: '2층 강당 올라가는 계단',
        onInteract: (g) => {
          if (g.hasItem('auditorium_key')) g.changeMap('annex_2f', 16, 10, 'up');
          else { window.soundEngine.playLocked(); g.showDialogue('계단', '[강당 2층 열쇠]가 필요하다. 체육 비품실 보관함을 열어보자.'); }
        }
      }
    ]
  },

  // 신관 2층 강당 (다중 괴물: 폭주 돌진체 + 검은 패딩 괴물!)
  annex_2f: {
    id: 'annex_2f',
    name: '신관 2층 강당',
    floorColor: '#362620',
    wallColor: '#191311',
    darkness: 0.58,
    hasMonster: true,
    monsters: [
      { type: 'charger', x: 4, y: 6 },
      { type: 'monster1', x: 15, y: 4 }
    ],
    grid: [
      '####################',
      '#H.......S........H#',
      '#....##########....#',
      '#..................#',
      '#..D....D....D..D..#',
      '#..................#',
      '#..D....D....D..D..#',
      '#..................#',
      '#..D....D....D..D..#',
      '#..................#',
      '#T................T#',
      '####################'
    ],
    events: [
      { x: 18, y: 10, label: '1층 비품실 계단', onInteract: (g) => g.changeMap('annex_1f', 15, 8, 'left') },
      { x: 1, y: 10, label: '3층 관중석 계단', onInteract: (g) => g.changeMap('annex_3f', 2, 8, 'up') },
      { x: 1, y: 1, label: '무대 암막 커튼 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 18, y: 1, label: '음향 부스 뒤 (숨기)', onInteract: (g) => g.toggleHide() },
      {
        x: 9, y: 1,
        label: '강당 중앙 방송 장치',
        onInteract: (g) => {
          if (g.flags.truthBroadcast) {
            g.showDialogue('방송 장치', '1998년의 진실이 학교 전체에 울려 퍼졌다. 이제 교문으로 나가자!');
            return;
          }
          if (g.hasItem('truth_evidence')) {
            g.flags.truthBroadcast = true;
            g.state.monsters = [];
            g.setChaseMode(false);
            window.soundEngine.playPickup();
            g.showDialogue(
              '강당 방송 장치',
              '[봉인된 기록 테이프]를 방송 장치에 넣고 스위치를 올렸다!\n스피커를 통해 1998년 그날의 진실과 억울한 목소리가 부광고 전체에 울려 퍼진다...\n강당을 배회하던 괴물의 발소리가 멈추고, 어둠이 조금씩 걷히기 시작했다!'
            );
          } else {
            g.showDialogue('방송 장치', '마이크와 테이프 데크가 있다. 본관 지하 보일러실에서 [봉인된 기록 테이프]를 찾으면 여기서 방송할 수 있을 것 같다.');
          }
        }
      }
    ]
  },

  // 신관 3층 관중석
  annex_3f: {
    id: 'annex_3f',
    name: '신관 3층 관중석',
    floorColor: '#292226',
    wallColor: '#131012',
    darkness: 0.52,
    hasMonster: false,
    grid: [
      '################',
      '#H....S.......H#',
      '#..............#',
      '#..D...D...D...#',
      '#..............#',
      '#..D...D...D...#',
      '#..............#',
      '#..............#',
      '#..T...........#',
      '################'
    ],
    events: [
      { x: 2, y: 8, label: '2층 강당 계단', onInteract: (g) => g.changeMap('annex_2f', 2, 10, 'right') },
      { x: 1, y: 1, label: '관중석 구석 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 14, y: 1, label: '영사기 뒤 (숨기)', onInteract: (g) => g.toggleHide() },
      {
        x: 6, y: 1,
        label: '관중석 VIP 함',
        onInteract: (g) => {
          if (!g.hasItem('gate_key')) {
            g.addItem('gate_key');
            g.addClue('clue_6');
            g.addItem('medkit');
            g.showDialogue('나', '관중석 보관함에서 [정문 교문 마스터키], [진실의 쪽지 #6], 그리고 [보건실 구급상자]를 찾았다!\n이제 운동장으로 내려가 교문으로 탈출하자!');
          } else {
            g.showDialogue('VIP 함', '비어 있다.');
          }
        }
      }
    ]
  },

  classroom_2_2: {
    id: 'classroom_2_2',
    name: '본관 4층 2-2반 교실',
    floorColor: '#352c24',
    wallColor: '#1a1e2a',
    darkness: 0.56,
    hasMonster: false,
    grid: [
      '##############',
      '#H...BBBB...H#',
      '#............#',
      '#..D..D..D...#',
      '#............#',
      '#..D..S..D...#',
      '#............#',
      '#..T.........#',
      '##############'
    ],
    events: [
      { x: 3, y: 7, label: '4층 복도 문', onInteract: (g) => g.changeMap('hallway_4f', 10, 2, 'down') },
      { x: 1, y: 1, label: '사물함 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 12, y: 1, label: '청소도구함 (숨기)', onInteract: (g) => g.toggleHide() },
      {
        x: 6, y: 5,
        label: '한유진 (2-2반 반장)',
        npcType: 'yujin',
        onInteract: (g) => {
          if (g.flags.yujinDead) {
            g.showDialogue('2-2반', '유진이가 있던 빈자리만 쓸쓸히 남아 있다...');
            return;
          }
          if (g.flags.savedYujin) {
            g.showDialogue('2-2반', '유진이는 4층 자습실 안전 구역에서 무사히 쉬고 있다.');
            return;
          }
          if (g.flags.escortYujin) {
            g.showDialogue('한유진', '"지금 바로 복도 왼쪽 끝 [4층 자습실]로 데려다줘! 괴물에게 들키면 안 돼!"');
            return;
          }
          g.showDialogue(
            '한유진 (2-2반 반장)',
            '"아, 1반 학생! 나 혼자서는 복도에 있는 괴물들 때문에 못 나가겠어...\n혹시 복도 왼쪽 끝에 있는 [4층 자습실]까지만 같이 가줄 수 있어?"',
            [
              {
                label: '같이 4층 자습실로 데려다준다 (호위 시작)',
                action: () => {
                  g.flags.escortYujin = true;
                  g.showToast('🤝 한유진 호위 시작! (4층 자습실로 이동)');
                }
              },
              { label: '위험하니 여기에 숨어 있으라고 한다', action: () => {} }
            ]
          );
        }
      }
    ]
  },

  // ===== 신규 개방 교실 및 자습실 =====
  classroom_2_4: {
    id: 'classroom_2_4',
    name: '본관 4층 2-4반 (괴담의 교실)',
    floorColor: '#2a2228',
    wallColor: '#161118',
    darkness: 0.72,
    hasMonster: false,
    grid: [
      '##############',
      '#H...BBBB...L#',
      '#............#',
      '#..D..D..D...#',
      '#............#',
      '#..D..S..D...#',
      '#............#',
      '#..T........H#',
      '##############'
    ],
    events: [
      { x: 3, y: 7, label: '4층 복도 문', onInteract: (g) => g.changeMap('hallway_4f', 16, 2, 'down') },
      { x: 1, y: 1, label: '사물함 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 12, y: 7, label: '청소도구함 (숨기)', onInteract: (g) => g.toggleHide() },
      {
        x: 12, y: 1,
        label: '2-4반 출석부 (반전 단서)',
        onInteract: (g) => {
          g.flags.read24Roster = true;
          g.showDialogue('2-4반 출석부', '한 페이지가 붉게 얼룩져 있다...\n"2학년 4반 13번 — 공석(1998년 이후 영구 결번)"\n잠깐... 게다가 부광고는 **남고**잖아!! 그런데 왜 교실 한가운데에 **여학생**이 앉아 있는 거지?!');
        }
      },
      {
        x: 6, y: 5,
        label: '교실 한가운데 여학생?',
        npcType: 'ghost_girl',
        onInteract: (g) => {
          if (g.flags.gotTalisman) {
            g.showDialogue('어둠 속의 속삭임', '"...남고에 여자가 있을 리 없잖아? 후훗... 뒤돌아보지 마."');
            return;
          }
          g.showDialogue(
            '정체불명의 여학생',
            '남고인 부광고 한복판에서, 동복 치마를 입은 여학생이 고개를 푹 숙인 채 중얼거린다.\n"저기... 내 옆자리에 누가 계속 앉아 있는 거 보이지? 1998년부터 거기 있었대...\n어머, 너는 왜 그렇게 놀라? 내가 여기 있으면 안 되는 이유라도 있어?"',
            [
              {
                label: '소름이 돋아 무시하고 책상 밑 부적만 챙긴다',
                action: () => {
                  g.flags.gotTalisman = true;
                  g.addItem('talisman');
                  g.showDialogue('나', '부광고는 남고다... 저건 사람이 아니야!\n급히 [오컬트 부적]만 챙겨 물러났다!');
                }
              },
              {
                label: '호기심에 얼굴과 옆자리를 자세히 들여다본다 (위험)',
                action: () => g.triggerEnding('bad_ghost_2_4')
              }
            ]
          );
        }
      }
    ]
  },

  classroom_3_3: {
    id: 'classroom_3_3',
    name: '본관 5층 3-3반 교실',
    floorColor: '#322922',
    wallColor: '#181924',
    darkness: 0.58,
    hasMonster: false,
    grid: [
      '##############',
      '#H...BBBB...L#',
      '#............#',
      '#..D..D..D...#',
      '#............#',
      '#..D..D..S...#',
      '#............#',
      '#..T........H#',
      '##############'
    ],
    events: [
      { x: 3, y: 7, label: '5층 복도 문', onInteract: (g) => g.changeMap('hallway_5f', 18, 2, 'down') },
      { x: 1, y: 1, label: '사물함 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 12, y: 7, label: '청소도구함 (숨기)', onInteract: (g) => g.toggleHide() },
      {
        x: 12, y: 1,
        label: '1998년 졸업앨범·출석부',
        onInteract: (g) => {
          g.flags.readSeniorTwist = true;
          g.showDialogue('낡은 졸업앨범', '1998년도 3학년 3반 명단을 펼쳤다...\n"...김성호 (실종 - 1998년 11월 24일 야자 중 행방불명)"\n소름이 끼쳤다. 방금 전까지 내게 말을 걸던 김성호 선배가... 28년 전 사람이라고?!');
        }
      },
      {
        x: 9, y: 5,
        label: '김성호 선배 (3학년)',
        npcType: 'senior',
        onInteract: (g) => {
          if (g.flags.savedSenior) {
            g.showDialogue('김성호 선배', '"난 여기서 조금만 더 버티다가 교문 쪽으로 갈게. 3층 1-3반에 민수가 있을 거야, 꼭 구해줘!"');
            return;
          }
          const hasDrinkOrChoco = g.hasItem('sports_drink') || g.hasItem('choco_bar');
          if (!hasDrinkOrChoco) {
            g.showDialogue('김성호 선배', '구석에 웅크린 선배가 거친 숨을 몰아쉰다.\n"후배야... 목이 너무 말라... [이온음료]나 [초코바] 같은 마실 것 좀 있으면 나한테 줄 수 있을까?"');
          } else {
            g.showDialogue(
              '김성호 선배',
              '"아, 그거 나한테 줄 수 있어? 정말 고마워...!"',
              [
                {
                  label: '회복 아이템을 건네주고 선배를 돕는다',
                  action: () => {
                    const used = g.hasItem('sports_drink') ? 'sports_drink' : 'choco_bar';
                    const idx = g.state.items.indexOf(used);
                    if (idx !== -1) g.state.items.splice(idx, 1);
                    g.flags.savedSenior = true;
                    g.addItem('club_key');
                    g.showDialogue('김성호 선배', '"살 것 같아... 고마워! 이건 3층 [1-3반 동아리실 열쇠]야.\n거기 방송반 후배 박민수가 갇혀 있을 거야. 그리고... 교문에서 꼭 다시 만나자."');
                  }
                },
                { label: '지금은 여유가 없어 나중에 준다', action: () => {} }
              ]
            );
          }
        }
      }
    ]
  },

  classroom_1_3: {
    id: 'classroom_1_3',
    name: '본관 3층 1-3반 (방송반·오컬트실)',
    floorColor: '#252633',
    wallColor: '#12131c',
    darkness: 0.62,
    hasMonster: false,
    grid: [
      '##############',
      '#H...BBBB...H#',
      '#............#',
      '#..D..D..D...#',
      '#............#',
      '#..D..S..D...#',
      '#............#',
      '#..T.........#',
      '##############'
    ],
    events: [
      { x: 3, y: 7, label: '3층 복도 문', onInteract: (g) => g.changeMap('hallway_3f', 15, 2, 'down') },
      { x: 1, y: 1, label: '방송 장비함 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 12, y: 1, label: '암막 커튼 (숨기)', onInteract: (g) => g.toggleHide() },
      {
        x: 6, y: 5,
        label: '박민수 (1학년 방송반)',
        npcType: 'junior',
        onInteract: (g) => {
          if (!g.flags.savedJunior) {
            g.flags.savedJunior = true;
            g.addItem('battery');
            g.addItem('crowbar');
            g.showDialogue('박민수 (1학년)', '"헉... 선배님! 저를 구하러 와주셨군요!!\n김성호 선배님이 보내셨죠? 이거 [손전등 예비 배터리]랑 [녹슨 빠루] 챙기세요!\n신관 2층 강당 방송실로 가시면 학교 전체에 진실을 틀 수 있을 거예요!"');
          } else {
            g.showDialogue('박민수 (1학년)', '"선배님, 꼭 강당 방송실에서 진실을 알려주세요! 저도 뒤따라갈게요!"');
          }
        }
      }
    ]
  },

  study_5f: {
    id: 'study_5f',
    name: '본관 5층 3학년 자습실',
    floorColor: '#2b2622',
    wallColor: '#151312',
    darkness: 0.58,
    hasMonster: false,
    grid: [
      '##############',
      '#H...........#',
      '#..D..D..D...#',
      '#............#',
      '#..D..D..D...#',
      '#...........T#',
      '#..D..D..D...#',
      '#............#',
      '#H..........S#',
      '##############'
    ],
    events: [
      { x: 12, y: 5, label: '5층 복도로 나가기', onInteract: (g) => g.changeMap('hallway_5f', 4, 6, 'right') },
      { x: 1, y: 1, label: '사물함 #1 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 1, y: 8, label: '사물함 #2 (숨기)', onInteract: (g) => g.toggleHide() },
      {
        x: 12, y: 8,
        label: '선배의 책상 위 물건',
        onInteract: (g) => {
          if (!g.flags.got5fItem) {
            g.flags.got5fItem = true;
            g.addItem('bandage');
            g.showDialogue('5층 자습실', '[응급 붕대]를 주웠다!\n메모: "3층 물리지학실·생명화학실 출입카드는 3-1반 사물함에, 3-3반엔 김성호 선배가..."');
          } else {
            g.showDialogue('5층 자습실', '수능 기출문제집만 놓여 있다.');
          }
        }
      }
    ]
  },

  study_3f: {
    id: 'study_3f',
    name: '본관 3층 1학년 자습실',
    floorColor: '#2a2824',
    wallColor: '#141416',
    darkness: 0.6,
    hasMonster: false,
    grid: [
      '##############',
      '#H...........#',
      '#..D..D..D...#',
      '#............#',
      '#..D..D..D...#',
      '#...........T#',
      '#..D..D..D...#',
      '#............#',
      '#H..........S#',
      '##############'
    ],
    events: [
      { x: 12, y: 5, label: '3층 복도로 나가기', onInteract: (g) => g.changeMap('hallway_3f', 2, 7, 'right') },
      { x: 1, y: 1, label: '사물함 #1 (숨기)', onInteract: (g) => g.toggleHide() },
      { x: 1, y: 8, label: '사물함 #2 (숨기)', onInteract: (g) => g.toggleHide() },
      {
        x: 12, y: 8,
        label: '자습실 사물함 위',
        onInteract: (g) => {
          if (!g.flags.got3fStudy) {
            g.flags.got3fStudy = true;
            g.addItem('choco_bar');
            g.addItem('battery');
            g.showDialogue('3층 자습실', '[매점 초코바]와 [손전등 예비 배터리]를 발견했다!\n칠판: "과학동 출입카드는 5층 3-1반에 있다."');
          } else {
            g.showDialogue('3층 자습실', '빈 책상들만 놓여 있다.');
          }
        }
      }
    ]
  }
};
