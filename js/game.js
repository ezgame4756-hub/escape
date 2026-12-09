(() => {
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');

  // Assets
  const monsterSheet = new Image();
  monsterSheet.src = 'assets/monster_sheet.png';
  let monsterSheetReady = false;
  monsterSheet.onload = () => { monsterSheetReady = true; };

  const guardSheet = new Image();
  guardSheet.src = 'assets/guard_sheet.png';
  let guardSheetReady = false;
  guardSheet.onload = () => { guardSheetReady = true; };

  const giantImg = new Image();
  giantImg.src = 'assets/giant_sheet.png';
  let giantImgReady = false;
  giantImg.onload = () => { giantImgReady = true; };

  const chargerImg = new Image();
  chargerImg.src = 'assets/charger_sheet.png';
  let chargerImgReady = false;
  chargerImg.onload = () => { chargerImgReady = true; };

  const stalkerImg = new Image();
  stalkerImg.src = 'assets/stalker_sheet.png';
  let stalkerImgReady = false;
  stalkerImg.onload = () => { stalkerImgReady = true; };

  // Ending definitions
  const ENDINGS = {
    bad_caught_m1: {
      id: 'bad_caught_m1',
      type: 'bad',
      badge: 'BAD ENDING 1',
      title: '엔딩 1: 영원한 야간자율학습',
      showImg: true,
      imgSrc: 'assets/monster_portrait.png',
      text: '검은 패딩 괴물의 손아귀에서 벗어나지 못했다.\n차디찬 본관 복도 바닥에 쓰러진 채, 어둠 속으로 끌려간다...\n\n다음 날 아침, 부광고 2학년 1반 출석부에서\n내 이름은 조용히 지워졌다.'
    },
    bad_caught_m2: {
      id: 'bad_caught_m2',
      type: 'bad',
      badge: 'BAD ENDING 2',
      title: '엔딩 2: 운동장의 망령',
      showImg: true,
      imgSrc: 'assets/guard_portrait.png',
      text: '저주에 삼켜져 버린 김철수 경비아저씨에게 붙잡혔다.\n"학...생... 집에... 가면 안 돼..."\n\n아저씨의 차가운 손에 이끌려 어두운 운동장 한가운데로 끌려갔다.'
    },
    normal_escape: {
      id: 'normal_escape',
      type: 'normal',
      badge: 'NORMAL ENDING',
      title: '엔딩 3: 나 혼자만의 도주',
      showImg: true,
      shakeImg: true,
      imgSrc: 'assets/ending_gate.jpg',
      text: '교문 마스터키로 쇠창살을 열고 부광고를 빠져나왔다!\n그 순간, 등 뒤에서 철창이 부서질 듯이 흔들리는 굉음이 울렸다.\n\n"가지 마... 내 억울함은... 아직 아무도 모르잖아!!"\n피눈물이 서린 눈으로 철창을 붙잡고 절규하는 그를 뒤로한 채 달아났다.\n(...1998년의 진실을 밝혀 강당 방송실에 알렸다면, 무언가 달라졌을까?)'
    },
    secret_pass: {
      id: 'secret_pass',
      type: 'normal',
      badge: 'SECRET ENDING',
      title: '엔딩 4: 선생님, 저 집에 갈래요',
      showImg: true,
      imgSrc: 'assets/monster_portrait.png',
      text: '교문 앞에서 [야자 면제권]을 높이 치켜들었다!\n그 순간, 뒤에서 달려오던 괴물들이 일제히 우뚝 멈춰 섰다.\n\n괴물은 안경을 고쳐 쓰며 교감 직인을 한참 들여다보더니,\n조용히 고개를 끄덕이고 교문 자물쇠를 직접 풀어주었다.\n"다음엔 일찍 가라." ...어쨌든 무사히 귀가했다!'
    },
    guard_ending: {
      id: 'guard_ending',
      type: 'normal',
      badge: 'BITTERSWEET ENDING',
      title: '엔딩 5: 아저씨의 마지막 경비',
      showImg: true,
      imgSrc: 'assets/guard_portrait.png',
      text: '운동장에 떨어져 있던 [아저씨의 낡은 호루라기]를 품에 안고 교문을 나섰다.\n완전한 진실까지는 밝혀내지 못했지만, 경찰과 세상에\n학생들을 지키려다 희생되신 김철수 경비아저씨의 이야기를 전했다.\n\n아저씨의 마지막 순찰은 영원히 기억될 것이다.'
    },
    true_truth: {
      id: 'true_truth',
      type: 'true',
      badge: 'TRUE ENDING',
      title: '엔딩 6: 부광고의 진실, 그리고 새벽',
      showImg: false,
      text: '6개의 진실의 쪽지와 [봉인된 기록 테이프]를 모아\n신관 2층 강당 방송실에 1998년의 진실을 울려 퍼뜨렸다!\n\n교문을 나서는 순간, 동이 터오는 새벽 하늘 아래\n본관 창가의 검은 패딩 남자도, 운동장의 김철수 경비아저씨도\n서로를 향해 조용히 고개를 숙인 뒤 아침 햇살 속으로 평온히 사라져 갔다.'
    },
    senior_twist: {
      id: 'senior_twist',
      type: 'true',
      badge: 'TWIST ENDING',
      title: '엔딩 7: 김성호 선배와 맞이한 새벽... 그런데?',
      showImg: false,
      text: '교문을 나서며 뒤를 돌아보니, 김성호 선배가 새벽 햇살 아래 조용히 웃고 있었다.\n"고마워, 후배야. 덕분에 28년 만에 드디어 졸업할 수 있겠네."\n그 순간 깨달았다. 선배의 발밑엔 그림자도, 흙바닥 위의 발자국도 없었다...\n\n1998년 실종자 명단에 있던 그 이름처럼, 선배는 웃으며 아침 빛 속으로 흩어졌다.'
    },
    hidden_exorcism: {
      id: 'hidden_exorcism',
      type: 'true',
      badge: 'HIDDEN ENDING',
      title: '엔딩 8: 동아리 부장의 퇴마',
      showImg: false,
      text: '[오컬트 부적]을 온전히 지켜낸 채 1학년 후배 박민수, 김성호 선배, 그리고 진실 방송까지 모두 완수했다!\n교문 앞에서 부적이 찬란한 금빛을 발하며 부광고 전체를 뒤덮었던 1998년의 저주를 완전히 정화했다.\n\n동이 터오는 교정 위, 이제 다시는 밤 11시에 문이 잠기는 일은 없을 것이다.'
    },
    bad_ghost_2_4: {
      id: 'bad_ghost_2_4',
      type: 'bad',
      badge: 'BAD ENDING 3',
      title: '엔딩 9: 2-4반의 빈 자리',
      showImg: false,
      text: '남고인 부광고에 여학생이 있을 리 없다는 걸 깨달았을 땐 이미 늦었다.\n13번 빈자리를 들여다본 순간, 찢어질 듯 웃는 목소리와 함께 싸늘한 손목이 내 어깨를 꽉 붙잡았다.\n\n"어머... 이제야 눈치챘네? 여기 남고 맞는데... 나랑 영원히 자습할래?"\n다음 날 아침, 2-4반의 공석이 하나 더 늘어났다.'
    }
  };

  // Game State
  let state = null;
  const keys = {};
  const tapKeys = {};
  let lastTime = 0;
  let dialogueQueue = [];
  let currentDialogue = null;
  let typingTimer = null;
  let fullText = '';
  let typedIdx = 0;
  let keypadCallback = null;
  let keypadCode = '';
  let keypadInput = '';
  let breakerState = [false, true, false, false];
  let artProgress = [];

  function createInitialState() {
    return {
      running: true,
      mapId: 'classroom_2_1',
      player: {
        x: 8 * TILE_SIZE + TILE_SIZE / 2,
        y: 6 * TILE_SIZE + TILE_SIZE / 2,
        dir: 'down',
        walkFrame: 0,
        walkTimer: 0,
        hp: 3,
        maxHp: 3,
        stamina: 100,
        exhausted: false,
        fear: 0,
        flashlightBoost: 0,
        invulnTimer: 0
      },
      monsters: [],
      pendingFollow: null,
      hiding: false,
      items: [],
      clues: [],
      flags: {
        gotStudentId: false,
        readChalkboard: false,
        readPodium: false,
        classroomLockerOpen: false,
        gotMedkit: false,
        gotInfirmaryKit: false,
        artPuzzleSolved: false,
        powerRestored: false,
        readOfficeDocs: false,
        readArtPortrait: false,
        readInfirmaryLog: false,
        officeSafeOpen: false,
        valveSolved: false,
        gotTruthEvidence: false,
        gotTalisman: false,
        read24Roster: false,
        readSeniorTwist: false,
        savedSenior: false,
        savedJunior: false,
        seenMonsters: [],
        lastFloor: '4f'
      }
    };
  }

  // Persistence (localStorage + Cookie sync for browser-level save & ending unlocks)
  function setCookie(name, value, days = 365) {
    try {
      const expires = new Date(Date.now() + days * 864e5).toUTCString();
      document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
    } catch {}
  }

  function getCookie(name) {
    try {
      const match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
      return match ? decodeURIComponent(match[1]) : null;
    } catch { return null; }
  }

  function getUnlockedEndings() {
    try {
      const raw = localStorage.getItem('bugwang_endings') || getCookie('bugwang_endings') || '[]';
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter(id => !!ENDINGS[id]) : [];
    } catch { return []; }
  }

  function clearAllRecords() {
    try {
      localStorage.removeItem('bugwang_endings');
      localStorage.removeItem('bugwang_slots');
      localStorage.removeItem('bugwang_save');
      setCookie('bugwang_endings', '[]', -1);
      setCookie('bugwang_has_save', '', -1);
    } catch {}
    updateTitleGalleryCount();
  }

  function unlockEnding(id) {
    const list = getUnlockedEndings();
    if (!list.includes(id)) {
      list.push(id);
      const json = JSON.stringify(list);
      try { localStorage.setItem('bugwang_endings', json); } catch {}
      setCookie('bugwang_endings', json);
    }
    updateTitleGalleryCount();
  }

  const SAVE_VERSION = 3;

  function getSaveSlots() {
    try {
      const raw = localStorage.getItem('bugwang_slots') || '{}';
      const parsed = JSON.parse(raw);
      // Cut off incompatible legacy saves automatically
      const valid = {};
      let changed = false;
      for (const [k, v] of Object.entries(parsed)) {
        if (v && v.version === SAVE_VERSION && v.data && Array.isArray(v.data.monsters)) {
          valid[k] = v;
        } else {
          changed = true;
        }
      }
      if (changed) {
        try {
          localStorage.setItem('bugwang_slots', JSON.stringify(valid));
          localStorage.removeItem('bugwang_save');
        } catch {}
      }
      return valid;
    } catch { return {}; }
  }

  function saveToSlot(slotNum) {
    if (!state || !state.running) return;
    const slots = getSaveSlots();
    const map = MAPS[state.mapId];
    slots[slotNum] = {
      version: SAVE_VERSION,
      savedAt: new Date().toLocaleString('ko-KR', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }),
      location: map ? map.name : state.mapId,
      hp: state.player.hp,
      maxHp: state.player.maxHp,
      clues: state.clues.length,
      data: JSON.parse(JSON.stringify(state))
    };
    try { localStorage.setItem('bugwang_slots', JSON.stringify(slots)); } catch {}
    setCookie('bugwang_has_save', '1');
    window.soundEngine.playPickup();
    document.getElementById('save-modal').classList.add('hidden');
    updateTitleGalleryCount();
    showDialogue('시스템', `슬롯 ${slotNum}에 진행 상황이 저장되었습니다.`);
  }

  function loadFromSlot(slotNum) {
    const slots = getSaveSlots();
    const entry = slots[slotNum];
    if (!entry || !entry.data) return false;
    state = entry.data;
    state.running = true;
    state.hiding = false;
    state.respawning = false;
    document.getElementById('save-modal').classList.add('hidden');
    window.soundEngine.init();
    window.soundEngine.startBgm(false);
    setChaseMode(false);
    document.getElementById('chase-vignette').classList.add('hidden');
    document.getElementById('hiding-overlay').classList.add('hidden');
    document.getElementById('cutin-overlay').classList.add('hidden');
    document.getElementById('blackout-overlay').classList.add('hidden');
    document.getElementById('guard-cutscene').classList.add('hidden');
    document.getElementById('goal-banner').classList.add('hidden');
    document.getElementById('title-screen').classList.add('hidden');
    updateHud();
    return true;
  }

  function deleteSlot(slotNum) {
    const slots = getSaveSlots();
    delete slots[slotNum];
    try { localStorage.setItem('bugwang_slots', JSON.stringify(slots)); } catch {}
    if (Object.keys(slots).length === 0) setCookie('bugwang_has_save', '', -1);
    updateTitleGalleryCount();
  }

  function openSaveModal(mode = 'save') {
    const modal = document.getElementById('save-modal');
    const title = document.getElementById('save-modal-title');
    const list = document.getElementById('save-slots-list');
    title.textContent = mode === 'save' ? '💾 저장할 슬롯 선택' : '⏯ 불러올 슬롯 선택';

    const slots = getSaveSlots();
    list.innerHTML = '';
    [1, 2, 3].forEach((num) => {
      const entry = slots[num];
      const div = document.createElement('div');
      div.className = 'gallery-item' + (entry ? ' unlocked' : '');
      div.style.display = 'flex';
      div.style.justifyContent = 'space-between';
      div.style.alignItems = 'center';
      div.style.gap = '10px';

      const info = document.createElement('div');
      if (entry) {
        info.innerHTML = `<h4>슬롯 ${num} — ${entry.location}</h4><p>HP: ${entry.hp}/${entry.maxHp} · 단서: ${entry.clues}/6 · ${entry.savedAt}</p>`;
      } else {
        info.innerHTML = `<h4>슬롯 ${num} — (비어 있음)</h4><p>저장된 데이터가 없습니다.</p>`;
      }

      const btns = document.createElement('div');
      btns.style.display = 'flex';
      btns.style.gap = '6px';

      const actionBtn = document.createElement('button');
      actionBtn.className = 'hud-btn';
      if (mode === 'save') {
        actionBtn.textContent = entry ? '덮어쓰기' : '저장';
        actionBtn.onclick = () => saveToSlot(num);
      } else {
        actionBtn.textContent = '불러오기';
        actionBtn.disabled = !entry;
        actionBtn.onclick = () => loadFromSlot(num);
      }
      btns.appendChild(actionBtn);

      if (entry) {
        const delBtn = document.createElement('button');
        delBtn.className = 'hud-btn';
        delBtn.textContent = '삭제';
        delBtn.style.borderColor = '#991b1b';
        delBtn.onclick = () => {
          deleteSlot(num);
          openSaveModal(mode);
        };
        btns.appendChild(delBtn);
      }

      div.appendChild(info);
      div.appendChild(btns);
      list.appendChild(div);
    });

    modal.classList.remove('hidden');
  }

  function updateTitleGalleryCount() {
    const count = getUnlockedEndings().length;
    document.getElementById('ending-gallery-count').textContent = count;
    const slots = getSaveSlots();
    const hasSave = Object.keys(slots).length > 0;
    document.getElementById('btn-continue').disabled = !hasSave;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast-msg');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  // Inventory & Clues
  function addItem(id) {
    if (!state.items.includes(id)) {
      state.items.push(id);
      window.soundEngine.playPickup();
      if (ITEMS[id]) showToast(`+ ${ITEMS[id].icon} ${ITEMS[id].name} 획득!`);
    }
  }

  function hasItem(id) {
    return state.items.includes(id);
  }

  function addClue(id) {
    if (!state.clues.includes(id)) {
      state.clues.push(id);
      if (CLUES[id]) showToast(`📝 ${CLUES[id].title} 기록됨`);
      updateHud();
    }
  }

  function useBattery() {
    const idx = state.items.indexOf('battery');
    if (idx !== -1) state.items.splice(idx, 1);
    state.player.flashlightBoost = 35;
    state.player.fear = Math.max(0, (state.player.fear || 0) - 25);
    window.soundEngine.playPickup();
    updateHud();
    showDialogue('나', '예비 배터리를 끼웠다! 35초 동안 손전등이 훨씬 밝아지고 마음이 진정된다.');
  }

  function heal(amount) {
    state.player.hp = Math.min(state.player.maxHp, state.player.hp + amount);
    updateHud();
  }

  function useHealItem(itemId, hpGain, stmGain, msg, resetFear = false) {
    const p = state.player;
    const needsHp = hpGain > 0 && p.hp < p.maxHp;
    const needsStm = stmGain > 0 && (p.stamina < 100 || p.exhausted);
    const needsFear = resetFear && (p.fear || 0) > 0;
    if (!needsHp && !needsStm && !needsFear) {
      showDialogue('나', '체력과 스태미나가 이미 가득 차 있다. 아껴두었다가 필요할 때 사용하자.');
      return false;
    }
    const idx = state.items.indexOf(itemId);
    if (idx !== -1) state.items.splice(idx, 1);
    if (hpGain > 0) p.hp = Math.min(p.maxHp, p.hp + hpGain);
    if (stmGain > 0) {
      p.stamina = Math.min(100, p.stamina + stmGain);
      if (stmGain >= 100) p.exhausted = false;
    }
    p.fear = resetFear ? 0 : Math.max(0, (p.fear || 0) - 20);
    window.soundEngine.playPickup();
    updateHud();
    showDialogue('나', msg);
    return true;
  }

  function useRadio() {
    window.soundEngine.playBeep(true);
    if (!state.monsters || state.monsters.length === 0) {
      showDialogue('경비원 무전기', '치직— ...현재 구역에는 괴물의 기척이 느껴지지 않는다.');
      return;
    }
    const names = {
      guard: '타락한 경비아저씨',
      blind_giant: '맹목의 거인 (가만히 있으면 지나감)',
      charger: '폭주 돌진체 (직진 돌진! 옆으로 회피)',
      stalker: '그림자 스토커 (마주보면 멈춤! 등 돌리지 말 것)',
      monster1: '검은 패딩 괴물'
    };
    const lines = state.monsters.map((m) => {
      const dist = Math.hypot(state.player.x - m.x, state.player.y - m.y);
      const tiles = Math.round(dist / TILE_SIZE);
      return `• ${names[m.type] || '괴물'} (거리: 약 ${tiles}칸)`;
    });
    showDialogue('경비원 무전기', `치직— 경고! 현재 구역에 ${state.monsters.length}체의 괴물이 배회 중:\n` + lines.join('\n'));
  }

  function updateHud() {
    if (!state) return;
    const map = MAPS[state.mapId];
    document.getElementById('location-name').textContent = map.name;
    let hearts = '';
    for (let i = 0; i < state.player.maxHp; i++) {
      hearts += i < state.player.hp ? '❤️' : '🖤';
    }
    document.getElementById('hp-hearts').textContent = hearts;
    const stmBar = document.getElementById('stamina-bar');
    stmBar.style.width = `${Math.max(0, state.player.stamina)}%`;
    stmBar.classList.toggle('exhausted', !!state.player.exhausted);
    document.getElementById('clue-count').textContent = `${state.clues.length} / 6`;

    const fearEl = document.getElementById('fear-badge');
    if (fearEl) {
      const f = Math.round(state.player.fear || 0);
      fearEl.textContent = f >= 80 ? `${f}% (패닉)` : f >= 50 ? `${f}% (불안)` : `${f}%`;
      fearEl.style.color = f >= 80 ? '#ef4444' : f >= 50 ? '#fb923c' : '#94a3b8';
    }
    const boostEl = document.getElementById('boost-badge');
    if (boostEl) {
      const b = Math.ceil(state.player.flashlightBoost || 0);
      boostEl.classList.toggle('hidden', b <= 0);
      boostEl.textContent = `🔦 ${b}s`;
    }
    updateGoalBanner();
  }

  function updateGoalBanner() {
    const banner = document.getElementById('goal-banner');
    const txt = document.getElementById('goal-text');
    if (!banner || !txt || !state || !state.running) return;
    banner.classList.remove('hidden');

    if (!state.flags.classroomLockerOpen) txt.textContent = '2-1반 책상·칠판·교탁을 조사해 사물함 열기';
    else if (!hasItem('stairs_key')) txt.textContent = '4층 2-7반 교실에서 [중앙 계단 열쇠] 찾기';
    else if (!hasItem('office_key')) txt.textContent = '2층 미술실 석고상 퍼즐 풀어 [교무실 열쇠] 얻기';
    else if (!state.flags.powerRestored) txt.textContent = '1층 중앙 배전반 전력 복구하기';
    else if (!state.flags.guardSacrificed) txt.textContent = '교무실·지하실 조사 후 본관 1층 정문으로 나가기';
    else if (!hasItem('gate_key')) txt.textContent = '운동장 건너편 신관(1F→2F→3F 관중석)에서 [교문 마스터키] 찾기';
    else if (hasItem('truth_evidence') && !state.flags.truthBroadcast) txt.textContent = '신관 2층 강당 방송실에서 기록 테이프 재생하기';
    else txt.textContent = '신관 옆 부광고 교문으로 탈출하기!';
  }

  function makeMonsterInstance(type, x, y) {
    return {
      type: type || 'monster1',
      x,
      y,
      dir: 'left',
      walkFrame: 0,
      walkTimer: 0,
      chasing: false,
      loseSightTimer: 0,
      stunTimer: 0,
      chargeState: 'idle',
      chargeTimer: 0,
      chargeDx: 0,
      chargeDy: 0,
      patrolTarget: null,
      pauseTimer: 0
    };
  }

  // Map Transitions
  function changeMap(mapId, tileX, tileY, dir = 'down') {
    const chaser = (state.monsters || []).find(m => m.chasing);
    const wasChasing = !!chaser;
    if (state.mapId === 'hallway_4f') state.flags.lastFloor = '4f';
    if (state.mapId === 'hallway_2f') state.flags.lastFloor = '2f';

    window.soundEngine.playDoor();
    state.mapId = mapId;
    state.player.x = tileX * TILE_SIZE + TILE_SIZE / 2;
    state.player.y = tileY * TILE_SIZE + TILE_SIZE / 2;
    state.player.dir = dir;
    state.hiding = false;
    document.getElementById('hiding-overlay').classList.add('hidden');

    const map = MAPS[mapId];
    state.monsters = [];
    state.pendingFollow = null;

    if (map.hasMonster && !state.flags.truthBroadcast) {
      const spawns = map.monsters || (map.monsterStart ? [{ type: map.monsterType || 'monster1', x: map.monsterStart.x, y: map.monsterStart.y }] : []);
      if (!state.flags.seenMonsters) state.flags.seenMonsters = [];

      spawns.forEach((sp, idx) => {
        let mx = sp.x * TILE_SIZE + TILE_SIZE / 2;
        let my = sp.y * TILE_SIZE + TILE_SIZE / 2;
        if (Math.hypot(mx - state.player.x, my - state.player.y) < 220) {
          let bestTile = null;
          let bestDist = -1;
          for (let ty = 1; ty < map.grid.length - 1; ty++) {
            for (let tx = 1; tx < map.grid[ty].length - 1; tx++) {
              if (!isSolidTile(map, tx, ty)) {
                const wx = tx * TILE_SIZE + TILE_SIZE / 2;
                const wy = ty * TILE_SIZE + TILE_SIZE / 2;
                const d = Math.hypot(wx - state.player.x, wy - state.player.y) - idx * 35;
                if (d > bestDist) { bestDist = d; bestTile = { wx, wy }; }
              }
            }
          }
          if (bestTile) { mx = bestTile.wx; my = bestTile.wy; }
        }
        const inst = makeMonsterInstance(sp.type, mx, my);
        state.monsters.push(inst);
        if (!state.flags.seenMonsters.includes(inst.type)) {
          state.flags.seenMonsters.push(inst.type);
        }
      });
      state.player.invulnTimer = Math.max(state.player.invulnTimer || 0, 1.5);
    } else if (wasChasing && !state.flags.truthBroadcast) {
      state.pendingFollow = {
        mapId,
        type: chaser.type || 'monster1',
        x: tileX * TILE_SIZE + TILE_SIZE / 2,
        y: tileY * TILE_SIZE + TILE_SIZE / 2,
        delay: 1.9
      };
    }
    setChaseMode(false);
    updateHud();

    // Auto-complete 한유진 escort immediately upon entering 4층 자습실!
    if (mapId === 'study_4f' && state.flags.escortYujin && !state.flags.savedYujin && !state.flags.yujinDead) {
      state.flags.escortYujin = false;
      state.flags.savedYujin = true;
      addItem('medkit');
      addItem('sports_drink');
      showDialogue(
        '한유진 (2-2반 반장)',
        '"와... 드디어 자습실에 무사히 도착했어! 정말 고마워!!\n이건 내가 챙겨뒀던 [보건실 구급상자]랑 [자판기 이온음료]야. 꼭 살아 나가자!"'
      );
    }
  }

  function setChaseMode(chasing) {
    const vig = document.getElementById('chase-vignette');
    if (chasing) {
      vig.classList.remove('hidden');
      if (!window.soundEngine.chaseMode) {
        window.soundEngine.playAlert();
        window.soundEngine.startBgm(true);
      }
    } else {
      vig.classList.add('hidden');
      if (window.soundEngine.chaseMode) {
        window.soundEngine.startBgm(false);
      }
    }
  }

  function toggleHide() {
    state.hiding = !state.hiding;
    const ov = document.getElementById('hiding-overlay');
    if (state.hiding) {
      ov.classList.remove('hidden');
      window.soundEngine.playDoor();
    } else {
      ov.classList.add('hidden');
      window.soundEngine.playDoor();
    }
  }

  // Dialogue System
  function showDialogue(speaker, text, choices = null, portrait = null) {
    currentDialogue = { speaker, text, choices, portrait };
    const box = document.getElementById('dialogue-box');
    const spEl = document.getElementById('dialogue-speaker');
    const txtEl = document.getElementById('dialogue-text');
    const chEl = document.getElementById('dialogue-choices');
    const pWrap = document.getElementById('dialogue-portrait-wrap');
    const pImg = document.getElementById('dialogue-portrait');
    const hint = document.getElementById('dialogue-next-hint');

    box.classList.remove('hidden');
    spEl.textContent = speaker;
    chEl.innerHTML = '';
    chEl.classList.add('hidden');
    hint.classList.remove('hidden');

    if (portrait) {
      pImg.src = portrait;
      pWrap.classList.remove('hidden');
    } else {
      pWrap.classList.add('hidden');
    }

    fullText = text;
    typedIdx = 0;
    txtEl.textContent = '';
    if (typingTimer) clearInterval(typingTimer);
    typingTimer = setInterval(() => {
      if (typedIdx < fullText.length) {
        txtEl.textContent += fullText[typedIdx];
        if (typedIdx % 3 === 0) window.soundEngine.playTextBlip();
        typedIdx++;
      } else {
        clearInterval(typingTimer);
        typingTimer = null;
        if (choices && choices.length > 0) {
          hint.classList.add('hidden');
          chEl.classList.remove('hidden');
          choices.forEach((c) => {
            const btn = document.createElement('button');
            btn.className = 'choice-btn';
            btn.textContent = `▶ ${c.label}`;
            btn.onclick = (e) => {
              e.stopPropagation();
              closeDialogue();
              c.action();
            };
            chEl.appendChild(btn);
          });
        }
      }
    }, 18);
  }

  function advanceDialogue() {
    if (!currentDialogue) return;
    if (typingTimer) {
      clearInterval(typingTimer);
      typingTimer = null;
      document.getElementById('dialogue-text').textContent = fullText;
      if (currentDialogue.choices && currentDialogue.choices.length > 0) {
        document.getElementById('dialogue-next-hint').classList.add('hidden');
        const chEl = document.getElementById('dialogue-choices');
        chEl.classList.remove('hidden');
        currentDialogue.choices.forEach((c) => {
          const btn = document.createElement('button');
          btn.className = 'choice-btn';
          btn.textContent = `▶ ${c.label}`;
          btn.onclick = (e) => {
            e.stopPropagation();
            closeDialogue();
            c.action();
          };
          chEl.appendChild(btn);
        });
      }
      return;
    }
    if (!currentDialogue.choices || currentDialogue.choices.length === 0) {
      closeDialogue();
    }
  }

  function closeDialogue() {
    currentDialogue = null;
    document.getElementById('dialogue-box').classList.add('hidden');
  }

  // Puzzles
  function openKeypad(title, hint, targetCode, onSuccess) {
    keypadCode = targetCode;
    keypadInput = '';
    keypadCallback = onSuccess;
    document.getElementById('keypad-title').textContent = `🔒 ${title}`;
    document.getElementById('keypad-hint').textContent = hint;
    updateKeypadDisplay();
    document.getElementById('keypad-modal').classList.remove('hidden');
  }

  function updateKeypadDisplay() {
    let str = '';
    for (let i = 0; i < 4; i++) {
      str += (keypadInput[i] !== undefined ? keypadInput[i] : '_') + ' ';
    }
    document.getElementById('keypad-display').textContent = str.trim();
  }

  function checkArtPuzzle(color) {
    if (state.flags.artPuzzleSolved) {
      showDialogue('석고상', '이미 비밀 서랍이 열려 있다.');
      return;
    }
    const order = ['red', 'black', 'white', 'blue'];
    const names = { blue: '파란', red: '빨간', black: '검은', white: '하얀' };
    const expected = order[artProgress.length];
    if (color === expected) {
      artProgress.push(color);
      window.soundEngine.playBeep(true);
      if (artProgress.length === 4) {
        state.flags.artPuzzleSolved = true;
        addItem('office_key');
        addClue('clue_2');
        showDialogue('나', '네 번째 석고상을 만지자 숨겨진 서랍이 열렸다!\n[교무실 열쇠]와 [진실의 쪽지 #2]를 획득했다!');
      } else {
        showDialogue('석고상', `${names[color]} 석고상에서 작은 딸깍 소리가 났다. (${artProgress.length}/4)`);
      }
    } else {
      artProgress = [];
      window.soundEngine.playBeep(false);
      showDialogue('석고상', '아무 일도 일어나지 않았다... 순서가 틀린 것 같다. 처음부터 다시 해보자.');
    }
  }

  function openValvePuzzle() {
    let pressure = 0;
    const vals = [4, 7, 10, 12];
    const active = [false, false, false, false];
    const disp = document.getElementById('valve-display');
    const grid = document.getElementById('valve-controls');
    const status = document.getElementById('valve-status');

    function renderValves() {
      pressure = active.reduce((sum, on, i) => sum + (on ? vals[i] : 0), 0);
      disp.textContent = `${pressure} bar`;
      grid.innerHTML = '';
      vals.forEach((v, idx) => {
        const btn = document.createElement('button');
        btn.className = 'breaker-switch' + (active[idx] ? ' on' : '');
        btn.innerHTML = `<span>밸브 ${String.fromCharCode(65 + idx)}</span><span>+${v} bar</span>`;
        btn.onclick = () => {
          active[idx] = !active[idx];
          window.soundEngine.playBeep(true);
          renderValves();
          if (pressure === 23) {
            state.flags.valveSolved = true;
            status.textContent = '압력 안정화! 제단 잠금 해제!';
            status.style.color = '#34d399';
            setTimeout(() => {
              document.getElementById('valve-modal').classList.add('hidden');
              window.soundEngine.playPickup();
              showDialogue('나', '치이익— 하는 증기 소리와 함께 제단 아래 잠금장치가 열렸다!\n이제 제단을 조사해보자.');
            }, 500);
          }
        };
        grid.appendChild(btn);
      });
    }

    status.textContent = '목표: 23 bar';
    status.style.color = '#f87171';
    renderValves();
    document.getElementById('valve-modal').classList.remove('hidden');
  }

  function openBreakerPuzzle() {
    breakerState = [false, true, true, true, false];
    renderBreaker();
    document.getElementById('breaker-modal').classList.remove('hidden');
  }

  function renderBreaker() {
    const grid = document.getElementById('breaker-switches');
    grid.innerHTML = '';
    breakerState.forEach((on, idx) => {
      const btn = document.createElement('button');
      btn.className = 'breaker-switch' + (on ? ' on' : '');
      btn.innerHTML = `<span>#${idx + 1}</span><span>${on ? 'ON' : 'OFF'}</span>`;
      btn.onclick = () => {
        breakerState[idx] = !breakerState[idx];
        if (idx > 0) breakerState[idx - 1] = !breakerState[idx - 1];
        if (idx < breakerState.length - 1) breakerState[idx + 1] = !breakerState[idx + 1];
        window.soundEngine.playBeep(true);
        renderBreaker();
        if (breakerState.every(Boolean)) {
          state.flags.powerRestored = true;
          document.getElementById('breaker-status').textContent = '전력 복구 완료!';
          document.getElementById('breaker-status').style.color = '#34d399';
          setTimeout(() => {
            document.getElementById('breaker-modal').classList.add('hidden');
            window.soundEngine.playPickup();
            showDialogue('나', '징— 하는 소리와 함께 1층 정문 셔터에 전력이 들어왔다!');
          }, 500);
        }
      };
      grid.appendChild(btn);
    });
  }

  function playGuardSacrificeCutscene() {
    state.respawning = true;
    setChaseMode(false);
    const cs = document.getElementById('guard-cutscene');
    const gImg = document.getElementById('cs-guard-img');
    const mImg = document.getElementById('cs-monster-img');
    const cap = document.getElementById('cs-caption');

    cs.classList.remove('hidden', 'infected');
    mImg.classList.add('hidden');
    gImg.style.opacity = '1';
    window.soundEngine.playAlert();
    cap.textContent = '김철수 경비아저씨:\n"학생!! 뒤를 봐! 저 녀석이 쫓아왔어! 어서 운동장으로 나가!!"';

    setTimeout(() => {
      if (!state || !state.running) return;
      window.soundEngine.playDoor();
      mImg.classList.remove('hidden');
      cap.textContent = '셔터가 내려가는 순간, 검은 그림자가 경비아저씨를 덮쳤다!\n"크억...!! 내 걱정은 말고 어서 교문으로 뛰어...!!"';
    }, 1800);

    setTimeout(() => {
      if (!state || !state.running) return;
      cs.classList.add('infected');
      window.soundEngine.playInfection();
      cap.textContent = '어두운 저주가 경비아저씨의 온몸을 휘감는다...\n"으아아악...!! 내 정신이... 안 돼... 학생... 도망... 쳐... 크아아악!!"';
    }, 3600);

    setTimeout(() => {
      if (!state || !state.running) return;
      cs.classList.add('hidden');
      cs.classList.remove('infected');
      state.respawning = false;
      changeMap('playground', 15, 2, 'down');
      showDialogue(
        '나',
        '정문 셔터 너머로 경비아저씨의 비명이 멎었다...\n운동장 맞은편 신관과 교문이 보인다. 아저씨의 희생을 헛되이 하지 말자!'
      );
    }, 5800);
  }

  function tryMainBuildingExit() {
    if (!state.flags.powerRestored) {
      window.soundEngine.playLocked();
      showDialogue('본관 정문', '전력이 차단되어 셔터가 꿈쩍도 하지 않는다.\n1층 복도 중앙의 배전반을 먼저 복구해야 한다.');
      return;
    }
    if (!state.flags.guardSacrificed) {
      state.flags.guardSacrificed = true;
      playGuardSacrificeCutscene();
      return;
    }
    changeMap('playground', 15, 2, 'down');
  }

  function trySchoolGate() {
    if (!hasItem('gate_key') && !hasItem('night_pass')) {
      window.soundEngine.playLocked();
      showDialogue('부광고 교문', '커다란 철제 교문이 굳게 잠겨 있다.\n운동장 맞은편 신관(강당/관중석)에서 [정문 교문 마스터키]를 찾아야 한다!');
      return;
    }

    const choices = [];
    if (hasItem('gate_key')) {
      const canHidden = hasItem('talisman') && state.flags.truthBroadcast && state.flags.savedJunior && state.clues.length >= 6;
      if (canHidden) {
        choices.push({
          label: '부적과 진실 방송, 동료들과 함께 저주를 완전히 봉인한다 (히든 엔딩)',
          action: () => triggerEnding('hidden_exorcism')
        });
      }
      if (state.flags.savedSenior) {
        choices.push({
          label: '김성호 선배와 함께 교문을 나선다 (반전 엔딩)',
          action: () => triggerEnding('senior_twist')
        });
      }

      let label = '교문 마스터키로 문을 열고 탈출한다 (노멀 엔딩)';
      if (state.flags.truthBroadcast && state.clues.length >= 6) {
        label = '교문 마스터키로 문을 열고 새벽을 맞이한다 (트루 엔딩)';
      } else if (hasItem('whistle')) {
        label = '아저씨의 호루라기를 쥐고 교문을 나선다 (엔딩 5)';
      }
      choices.push({
        label,
        action: () => {
          if (state.flags.truthBroadcast && state.clues.length >= 6) {
            triggerEnding('true_truth');
          } else if (hasItem('whistle')) {
            triggerEnding('guard_ending');
          } else {
            triggerEnding('normal_escape');
          }
        }
      });
    }
    if (hasItem('night_pass')) {
      choices.push({
        label: '당당하게 [야자 면제권]을 꺼내 든다',
        action: () => triggerEnding('secret_pass')
      });
    }
    choices.push({ label: '아직 학교를 더 조사한다', action: () => {} });

    showDialogue('부광고 교문', '드디어 학교 밖으로 나가는 교문 앞이다. 어떻게 할까?', choices);
  }

  function triggerEnding(endingId) {
    state.running = false;
    state.hiding = false;
    setChaseMode(false);
    document.getElementById('chase-vignette').classList.add('hidden');
    document.getElementById('hiding-overlay').classList.add('hidden');
    document.getElementById('cutin-overlay').classList.add('hidden');
    document.getElementById('blackout-overlay').classList.add('hidden');
    document.getElementById('guard-cutscene').classList.add('hidden');
    document.getElementById('goal-banner').classList.add('hidden');
    closeDialogue();
    window.soundEngine.stopBgm();
    if (ENDINGS[endingId].type === 'true') window.soundEngine.playEndingChime(true);
    else if (ENDINGS[endingId].type === 'bad') window.soundEngine.playEndingChime(false);
    if (ENDINGS[endingId].shakeImg) window.soundEngine.playGateRattle();
    unlockEnding(endingId);

    const ed = ENDINGS[endingId];
    const screen = document.getElementById('ending-screen');
    const badge = document.getElementById('ending-badge');
    const title = document.getElementById('ending-title');
    const img = document.getElementById('ending-img');
    const txt = document.getElementById('ending-text');

    badge.textContent = ed.badge;
    badge.className = 'ending-badge ' + ed.type;
    title.textContent = ed.title;
    txt.textContent = ed.text;
    img.className = 'ending-img' + (ed.shakeImg ? ' gate-shake' : '');
    if (ed.showImg) {
      img.src = ed.imgSrc || 'assets/monster_portrait.png';
      img.classList.remove('hidden');
    } else img.classList.add('hidden');

    screen.classList.remove('hidden');
  }

  // Collision & Tile helpers
  function isSolidTile(map, tx, ty) {
    if (ty < 0 || ty >= map.grid.length || tx < 0 || tx >= map.grid[0].length) return true;
    const ch = map.grid[ty][tx];
    return ch === '#' || ch === 'D' || ch === 'P' || ch === 'B' || ch === 'L' || ch === 'S' || ch === 'H';
  }

  function canMoveTo(map, cx, cy, radius = 12) {
    const pts = [
      [cx - radius, cy - radius + 6],
      [cx + radius, cy - radius + 6],
      [cx - radius, cy + radius],
      [cx + radius, cy + radius]
    ];
    for (const [px, py] of pts) {
      const tx = Math.floor(px / TILE_SIZE);
      const ty = Math.floor(py / TILE_SIZE);
      if (isSolidTile(map, tx, ty)) return false;
    }
    return true;
  }

  function getNearbyEvent() {
    const map = MAPS[state.mapId];
    const px = state.player.x;
    const py = state.player.y;
    let best = null;
    let bestDist = 52;
    for (const ev of map.events) {
      const ex = ev.x * TILE_SIZE + TILE_SIZE / 2;
      const ey = ev.y * TILE_SIZE + TILE_SIZE / 2;
      const d = Math.hypot(px - ex, py - ey);
      if (d < bestDist) {
        bestDist = d;
        best = ev;
      }
    }
    return best;
  }

  function isModalOpen() {
    return !document.getElementById('inventory-modal').classList.contains('hidden') ||
           !document.getElementById('keypad-modal').classList.contains('hidden') ||
           !document.getElementById('breaker-modal').classList.contains('hidden') ||
           !document.getElementById('valve-modal').classList.contains('hidden') ||
           !document.getElementById('gallery-modal').classList.contains('hidden') ||
           !document.getElementById('save-modal').classList.contains('hidden') ||
           !document.getElementById('map-modal').classList.contains('hidden') ||
           !document.getElementById('settings-modal').classList.contains('hidden') ||
           !document.getElementById('title-screen').classList.contains('hidden') ||
           !document.getElementById('ending-screen').classList.contains('hidden');
  }

  function hasLineOfSight(map, x1, y1, x2, y2) {
    const dist = Math.hypot(x2 - x1, y2 - y1);
    const steps = Math.ceil(dist / 12);
    if (steps <= 1) return true;
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      const sx = x1 + (x2 - x1) * t;
      const sy = y1 + (y2 - y1) * t;
      const tx = Math.floor(sx / TILE_SIZE);
      const ty = Math.floor(sy / TILE_SIZE);
      const ch = map.grid[ty] && map.grid[ty][tx];
      if (ch === '#' || ch === 'H' || ch === 'L') return false;
    }
    return true;
  }

  function pickRandomWalkableTile(map) {
    const candidates = [];
    for (let y = 1; y < map.grid.length - 1; y++) {
      for (let x = 1; x < map.grid[y].length - 1; x++) {
        if (!isSolidTile(map, x, y)) candidates.push({ x, y });
      }
    }
    if (candidates.length === 0) return null;
    return candidates[Math.floor(Math.random() * candidates.length)];
  }

  function findBfsDirection(map, mx, my, gx, gy) {
    const sx = Math.floor(mx / TILE_SIZE);
    const sy = Math.floor(my / TILE_SIZE);
    const tx = Math.floor(gx / TILE_SIZE);
    const ty = Math.floor(gy / TILE_SIZE);
    if (sx === tx && sy === ty) {
      const ang = Math.atan2(gy - my, gx - mx);
      return { dx: Math.cos(ang), dy: Math.sin(ang) };
    }

    const rows = map.grid.length;
    const cols = map.grid[0].length;
    const visited = Array.from({ length: rows }, () => new Uint8Array(cols));
    const parent = Array.from({ length: rows }, () => new Array(cols).fill(null));
    const q = [[sx, sy]];
    visited[sy][sx] = 1;

    let found = false;
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    let head = 0;
    while (head < q.length) {
      const [cx, cy] = q[head++];
      if (cx === tx && cy === ty) {
        found = true;
        break;
      }
      for (const [ox, oy] of dirs) {
        const nx = cx + ox;
        const ny = cy + oy;
        if (nx >= 0 && nx < cols && ny >= 0 && ny < rows && !visited[ny][nx] && !isSolidTile(map, nx, ny)) {
          visited[ny][nx] = 1;
          parent[ny][nx] = [cx, cy];
          q.push([nx, ny]);
        }
      }
    }

    if (!found) {
      const ang = Math.atan2(gy - my, gx - mx);
      return { dx: Math.cos(ang), dy: Math.sin(ang) };
    }

    let stepX = tx, stepY = ty;
    while (parent[stepY][stepX]) {
      const [px, py] = parent[stepY][stepX];
      if (px === sx && py === sy) break;
      stepX = px;
      stepY = py;
    }

    const targetPx = stepX * TILE_SIZE + TILE_SIZE / 2;
    const targetPy = stepY * TILE_SIZE + TILE_SIZE / 2;
    const ang = Math.atan2(targetPy - my, targetPx - mx);
    return { dx: Math.cos(ang), dy: Math.sin(ang) };
  }

  // Update Loop
  function update(dt) {
    if (!state || !state.running || state.respawning || isModalOpen() || currentDialogue) return;

    const map = MAPS[state.mapId];
    const p = state.player;
    if (p.invulnTimer > 0) p.invulnTimer -= dt;
    if (p.flashlightBoost > 0) p.flashlightBoost = Math.max(0, p.flashlightBoost - dt);

    // Fear level update
    const anyChasingNow = (state.monsters || []).some(m => m.chasing);
    if (anyChasingNow) {
      p.fear = Math.min(100, (p.fear || 0) + 12 * dt);
    } else if (map.darkness >= 0.7 && !state.hiding && p.flashlightBoost <= 0) {
      p.fear = Math.min(100, (p.fear || 0) + 2.2 * dt);
    } else {
      p.fear = Math.max(0, (p.fear || 0) - 5.5 * dt);
    }

    let playerSprinting = false;
    let playerMoving = false;
    if (!state.hiding) {
      let dx = 0, dy = 0;
      const up = keys['ArrowUp'] || keys['KeyW'] || keys['w'] || keys['arrowup'];
      const down = keys['ArrowDown'] || keys['KeyS'] || keys['s'] || keys['arrowdown'];
      const left = keys['ArrowLeft'] || keys['KeyA'] || keys['a'] || keys['arrowleft'];
      const right = keys['ArrowRight'] || keys['KeyD'] || keys['d'] || keys['arrowright'];

      const tapUp = tapKeys['ArrowUp'] || tapKeys['KeyW'] || tapKeys['w'] || tapKeys['arrowup'];
      const tapDown = tapKeys['ArrowDown'] || tapKeys['KeyS'] || tapKeys['s'] || tapKeys['arrowdown'];
      const tapLeft = tapKeys['ArrowLeft'] || tapKeys['KeyA'] || tapKeys['a'] || tapKeys['arrowleft'];
      const tapRight = tapKeys['ArrowRight'] || tapKeys['KeyD'] || tapKeys['d'] || tapKeys['arrowright'];

      if (up || tapUp) dy -= 1;
      if (down || tapDown) dy += 1;
      if (left || tapLeft) dx -= 1;
      if (right || tapRight) dx += 1;
      const wasTapOnly = !(up || down || left || right) && (tapUp || tapDown || tapLeft || tapRight);
      for (const k in tapKeys) delete tapKeys[k];

      const moving = dx !== 0 || dy !== 0;
      playerMoving = moving;
      playerSprinting = moving && !p.exhausted && (keys['ShiftLeft'] || keys['ShiftRight'] || keys['shift']) && p.stamina > 0;
      const fearVal = p.fear || 0;
      const speedMult = fearVal >= 80 ? 0.88 : 1.0;
      const stmRegenMult = fearVal >= 50 ? 0.72 : 1.0;
      const speed = (playerSprinting ? 185 : 145) * speedMult;

      if (playerSprinting) {
        p.stamina = Math.max(0, p.stamina - 36 * dt);
        if (p.stamina <= 0) {
          p.stamina = 0;
          p.exhausted = true;
        }
      } else {
        p.stamina = Math.min(100, p.stamina + 24 * stmRegenMult * dt);
        if (p.exhausted && p.stamina >= 100) {
          p.exhausted = false;
        }
      }

      if (moving) {
        const len = Math.hypot(dx, dy);
        dx /= len;
        dy /= len;
        if (Math.abs(dx) > Math.abs(dy)) p.dir = dx > 0 ? 'right' : 'left';
        else p.dir = dy > 0 ? 'down' : 'up';

        const stepDist = wasTapOnly ? Math.max(12, speed * dt) : speed * dt;
        const nx = p.x + dx * stepDist;
        const ny = p.y + dy * stepDist;
        if (canMoveTo(map, nx, p.y)) p.x = nx;
        if (canMoveTo(map, p.x, ny)) p.y = ny;

        p.walkTimer += dt * (playerSprinting ? 12 : 8);
        if (p.walkTimer >= 1) {
          p.walkTimer = 0;
          p.walkFrame = (p.walkFrame + 1) % 4;
          window.soundEngine.playStep(playerSprinting);
        }
      } else {
        p.walkFrame = 0;
      }
    } else {
      p.stamina = Math.min(100, p.stamina + 30 * dt);
      if (p.exhausted && p.stamina >= 100) p.exhausted = false;
    }

    // Monster Stalking / Cross-room Follow
    if (state.pendingFollow && state.pendingFollow.mapId === state.mapId) {
      state.pendingFollow.delay -= dt;
      if (state.pendingFollow.delay <= 0) {
        const inst = makeMonsterInstance(state.pendingFollow.type, state.pendingFollow.x, state.pendingFollow.y);
        inst.chasing = !state.hiding;
        inst.loseSightTimer = 3.0;
        inst.isFollower = true;
        inst.leaveTimer = 7.5;
        if (!state.monsters) state.monsters = [];
        state.monsters.push(inst);
        state.pendingFollow = null;
        window.soundEngine.playDoor();
        window.soundEngine.playAlert();
      }
    }

    // Multiple Monsters AI
    const mList = state.monsters || [];
    for (let i = mList.length - 1; i >= 0; i--) {
      const m = mList[i];
      if (m.isFollower && !map.hasMonster) {
        if (!m.chasing) {
          m.leaveTimer = (m.leaveTimer || 0) - dt;
          if (m.leaveTimer <= 0) {
            mList.splice(i, 1);
            window.soundEngine.playDoor();
            showToast('🚪 괴물이 방 안을 둘러보다 밖으로 나갔다!');
            continue;
          }
        } else {
          m.leaveTimer = Math.max(m.leaveTimer || 0, 5.5);
        }
      }
      if (m.stunTimer > 0) {
        m.stunTimer = Math.max(0, m.stunTimer - dt);
        m.chasing = false;
        continue;
      }

      const dist = Math.hypot(p.x - m.x, p.y - m.y);
      const canSee = !state.hiding && hasLineOfSight(map, m.x, m.y, p.x, p.y);
      let mdx = 0, mdy = 0;
      let mSpeed = 85;

      if (m.type === 'blind_giant') {
        mSpeed = m.chasing ? 205 : 148;
        if (canSee && playerMoving && dist < 290) {
          m.chasing = true;
          m.loseSightTimer = 1.4;
        } else if (m.chasing) {
          if (!playerMoving || state.hiding) m.loseSightTimer -= dt * 3.0;
          else m.loseSightTimer -= dt;
          if (m.loseSightTimer <= 0) m.chasing = false;
        }

        if (m.chasing && !state.hiding && playerMoving) {
          const step = findBfsDirection(map, m.x, m.y, p.x, p.y);
          mdx = step.dx; mdy = step.dy;
        } else {
          if (m.pauseTimer > 0) m.pauseTimer -= dt;
          else {
            if (!m.patrolTarget) m.patrolTarget = pickRandomWalkableTile(map);
            if (m.patrolTarget) {
              const gx = m.patrolTarget.x * TILE_SIZE + TILE_SIZE / 2;
              const gy = m.patrolTarget.y * TILE_SIZE + TILE_SIZE / 2;
              if (Math.hypot(gx - m.x, gy - m.y) < 16) { m.patrolTarget = null; m.pauseTimer = 0.35; }
              else { const step = findBfsDirection(map, m.x, m.y, gx, gy); mdx = step.dx; mdy = step.dy; }
            }
          }
        }
      } else if (m.type === 'stalker') {
        // Gimmick 3: Weeping Angel! Freezes when player looks at it, creeps fast when player looks away!
        const dirVec = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[p.dir] || [0, 1];
        const toMonsterLen = Math.max(1, dist);
        const dot = ((m.x - p.x) / toMonsterLen) * dirVec[0] + ((m.y - p.y) / toMonsterLen) * dirVec[1];
        const playerLooking = !state.hiding && canSee && dot > 0.45 && dist < 320;
        m.frozenByGaze = playerLooking;

        if (playerLooking) {
          m.chasing = false;
        } else if (canSee && dist < 340 && !state.hiding) {
          m.chasing = true;
          mSpeed = 175;
          const step = findBfsDirection(map, m.x, m.y, p.x, p.y);
          mdx = step.dx; mdy = step.dy;
        } else {
          m.chasing = false;
          mSpeed = 95;
          if (m.pauseTimer > 0) m.pauseTimer -= dt;
          else {
            if (!m.patrolTarget) m.patrolTarget = pickRandomWalkableTile(map);
            if (m.patrolTarget) {
              const gx = m.patrolTarget.x * TILE_SIZE + TILE_SIZE / 2;
              const gy = m.patrolTarget.y * TILE_SIZE + TILE_SIZE / 2;
              if (Math.hypot(gx - m.x, gy - m.y) < 16) { m.patrolTarget = null; m.pauseTimer = 0.5; }
              else { const step = findBfsDirection(map, m.x, m.y, gx, gy); mdx = step.dx; mdy = step.dy; }
            }
          }
        }
      } else if (m.type === 'charger') {
        if (m.chargeState === 'stunned') {
          m.chasing = false;
          m.chargeTimer -= dt;
          if (m.chargeTimer <= 0) m.chargeState = 'idle';
        } else if (m.chargeState === 'windup') {
          m.chasing = true;
          m.chargeTimer -= dt;
          if (m.chargeTimer <= 0) { m.chargeState = 'dashing'; m.chargeTimer = 1.6; }
        } else if (m.chargeState === 'dashing') {
          m.chasing = true;
          mSpeed = 370;
          mdx = m.chargeDx; mdy = m.chargeDy;
          m.chargeTimer -= dt;
          const nx = m.x + mdx * mSpeed * dt;
          const ny = m.y + mdy * mSpeed * dt;
          if (!canMoveTo(map, nx, ny, 13) || m.chargeTimer <= 0) {
            m.chargeState = 'stunned'; m.chargeTimer = 1.8; m.chasing = false;
            window.soundEngine.playDoor();
          } else { m.x = nx; m.y = ny; }
          mdx = 0; mdy = 0;
        } else {
          mSpeed = 85;
          if (canSee && dist < 300) {
            const ang = Math.atan2(p.y - m.y, p.x - m.x);
            m.chargeDx = Math.cos(ang); m.chargeDy = Math.sin(ang);
            m.chargeState = 'windup'; m.chargeTimer = 0.55; m.chasing = true;
            window.soundEngine.playAlert();
          } else {
            if (m.pauseTimer > 0) m.pauseTimer -= dt;
            else {
              if (!m.patrolTarget) m.patrolTarget = pickRandomWalkableTile(map);
              if (m.patrolTarget) {
                const gx = m.patrolTarget.x * TILE_SIZE + TILE_SIZE / 2;
                const gy = m.patrolTarget.y * TILE_SIZE + TILE_SIZE / 2;
                if (Math.hypot(gx - m.x, gy - m.y) < 16) { m.patrolTarget = null; m.pauseTimer = 0.6; }
                else { const step = findBfsDirection(map, m.x, m.y, gx, gy); mdx = step.dx; mdy = step.dy; }
              }
            }
          }
        }
      } else {
        const detectRadius = playerSprinting ? 310 : 230;
        if (canSee && dist < detectRadius) {
          m.chasing = true; m.loseSightTimer = 3.0;
        } else if (m.chasing) {
          m.loseSightTimer -= dt * (state.hiding ? 2.2 : 1.0);
          if (m.loseSightTimer <= 0) m.chasing = false;
        }
        mSpeed = m.chasing ? 156 : 85;
        if (m.chasing && !state.hiding) {
          const step = findBfsDirection(map, m.x, m.y, p.x, p.y);
          mdx = step.dx; mdy = step.dy;
        } else {
          if (m.pauseTimer > 0) m.pauseTimer -= dt;
          else {
            if (!m.patrolTarget) m.patrolTarget = pickRandomWalkableTile(map);
            if (m.patrolTarget) {
              const gx = m.patrolTarget.x * TILE_SIZE + TILE_SIZE / 2;
              const gy = m.patrolTarget.y * TILE_SIZE + TILE_SIZE / 2;
              if (Math.hypot(gx - m.x, gy - m.y) < 16) { m.patrolTarget = null; m.pauseTimer = 0.6 + Math.random() * 0.8; }
              else { const step = findBfsDirection(map, m.x, m.y, gx, gy); mdx = step.dx; mdy = step.dy; }
            }
          }
        }
      }

      if (mdx !== 0 || mdy !== 0) {
        if (Math.abs(mdx) > Math.abs(mdy)) m.dir = mdx >= 0 ? 'right' : 'left';
        else m.dir = mdy >= 0 ? 'down' : 'up';

        const mnx = m.x + mdx * mSpeed * dt;
        const mny = m.y + mdy * mSpeed * dt;
        if (canMoveTo(map, mnx, m.y, 12)) m.x = mnx;
        if (canMoveTo(map, m.x, mny, 12)) m.y = mny;

        m.walkTimer += dt * (m.chasing ? 11 : 6);
        if (m.walkTimer >= 1) { m.walkTimer = 0; m.walkFrame = (m.walkFrame + 1) % 5; }
      }

      const canCatch = m.type === 'blind_giant' ? (playerMoving && dist < 38) : (dist < 30);
      if (!state.hiding && p.invulnTimer <= 0 && m.chargeState !== 'stunned' && !m.frozenByGaze && canCatch) {
        handleMonsterHit(m);
        break;
      }
    }

    setChaseMode(mList.some(m => m.chasing));
    updateHud();
  }

  function handleMonsterHit(m) {
    if (state.respawning) return;
    const p = state.player;
    const attacker = m || { type: 'monster1' };

    // NPC vs Monster Interaction: Escorting 한유진!
    if (state.flags.escortYujin && !state.flags.yujinDead) {
      state.flags.escortYujin = false;
      state.flags.yujinDead = true;
      p.invulnTimer = 3.2;
      attacker.stunTimer = 2.5;
      attacker.chasing = false;
      setChaseMode(false);
      window.soundEngine.playDamage();
      showDialogue(
        '한유진 (2-2반 반장)',
        '"으아아악!! 뒤... 뒤에 괴물이...!! 어서 도망쳐...!!"\n괴물이 내 대신 유진이를 낚아채 어둠 속으로 끌고 갔다...'
      );
      return;
    }

    // Talisman auto-defense!
    if (hasItem('talisman')) {
      const idx = state.items.indexOf('talisman');
      if (idx !== -1) state.items.splice(idx, 1);
      p.invulnTimer = 3.2;
      attacker.stunTimer = 3.5;
      attacker.chasing = false;
      setChaseMode(false);
      window.soundEngine.playTalisman();
      const flash = document.getElementById('talisman-flash');
      if (flash) {
        flash.classList.remove('hidden');
        setTimeout(() => flash.classList.add('hidden'), 700);
      }
      showToast('🧿 오컬트 부적이 발동해 괴물을 경직시켰다!');
      updateHud();
      return;
    }

    p.hp -= 1;
    p.invulnTimer = 3.0;
    window.soundEngine.playDamage();
    updateHud();

    const cutin = document.getElementById('cutin-overlay');
    const cText = document.getElementById('cutin-text');
    const blackout = document.getElementById('blackout-overlay');
    const cutinImg = document.getElementById('cutin-img');
    cutinImg.src = attacker.type === 'guard' ? 'assets/guard_portrait.png' : 'assets/monster_portrait.png';
    cText.textContent = p.hp <= 0 ? '잡혔다...!' : '크아악!!';
    cutin.classList.remove('hidden');
    state.respawning = true;

    setTimeout(() => {
      cutin.classList.add('hidden');
      if (p.hp <= 0) {
        state.respawning = false;
        triggerEnding(attacker.type === 'guard' ? 'bad_caught_m2' : 'bad_caught_m1');
      } else {
        setChaseMode(false);
        blackout.classList.remove('hidden');
        setTimeout(() => {
          changeMap('classroom_2_1', 8, 6, 'down');
          state.pendingFollow = null;
          p.stamina = 100;
          p.exhausted = false;
          blackout.classList.add('hidden');
          state.respawning = false;
          showDialogue('나', '눈앞이 캄캄해졌었다...\n정신을 차려보니 다시 2-1반 교실이다. 체력이 줄어들었으니 조심하자.');
        }, 900);
      }
    }, 650);
  }

  // Rendering
  function render() {
    ctx.fillStyle = '#05060a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (!state) return;

    const map = MAPS[state.mapId];
    const mapW = map.grid[0].length * TILE_SIZE;
    const mapH = map.grid.length * TILE_SIZE;

    const camX = mapW <= canvas.width
      ? Math.floor((canvas.width - mapW) / 2)
      : Math.max(canvas.width - mapW, Math.min(0, Math.floor(canvas.width / 2 - state.player.x)));
    const camY = mapH <= canvas.height
      ? Math.floor((canvas.height - mapH) / 2)
      : Math.max(canvas.height - mapH, Math.min(0, Math.floor(canvas.height / 2 - state.player.y)));

    ctx.save();
    ctx.translate(camX, camY);

    // Draw Tiles
    for (let y = 0; y < map.grid.length; y++) {
      for (let x = 0; x < map.grid[y].length; x++) {
        const ch = map.grid[y][x];
        const px = x * TILE_SIZE;
        const py = y * TILE_SIZE;

        // Floor
        ctx.fillStyle = map.floorColor;
        ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
        ctx.strokeStyle = 'rgba(0,0,0,0.18)';
        ctx.strokeRect(px, py, TILE_SIZE, TILE_SIZE);

        if (ch === '#') {
          ctx.fillStyle = map.wallColor;
          ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
          ctx.fillStyle = 'rgba(255,255,255,0.06)';
          ctx.fillRect(px, py, TILE_SIZE, 6);
        } else if (ch === 'D') {
          ctx.fillStyle = '#784b2a';
          ctx.fillRect(px + 4, py + 6, TILE_SIZE - 8, TILE_SIZE - 10);
          ctx.fillStyle = '#9c663b';
          ctx.fillRect(px + 6, py + 8, TILE_SIZE - 12, TILE_SIZE - 16);
        } else if (ch === 'P') {
          // Teacher's podium: wider dark mahogany + open attendance book on top
          ctx.fillStyle = '#4a1c14';
          ctx.fillRect(px + 1, py + 3, TILE_SIZE - 2, TILE_SIZE - 5);
          ctx.fillStyle = '#6e2c20';
          ctx.fillRect(px + 3, py + 5, TILE_SIZE - 6, TILE_SIZE - 12);
          ctx.fillStyle = '#f1f5f9';
          ctx.fillRect(px + 10, py + 9, 12, 9);
          ctx.fillStyle = '#dc2626';
          ctx.fillRect(px + 25, py + 11, 5, 5);
        } else if (ch === 'B') {
          ctx.fillStyle = '#1b4332';
          ctx.fillRect(px + 2, py + 4, TILE_SIZE - 4, TILE_SIZE - 10);
          ctx.strokeStyle = '#a47148';
          ctx.lineWidth = 2;
          ctx.strokeRect(px + 2, py + 4, TILE_SIZE - 4, TILE_SIZE - 10);
          ctx.lineWidth = 1;
        } else if (ch === 'L' || ch === 'H') {
          ctx.fillStyle = ch === 'H' ? '#334155' : '#475569';
          ctx.fillRect(px + 4, py + 2, TILE_SIZE - 8, TILE_SIZE - 4);
          ctx.fillStyle = '#1e293b';
          ctx.fillRect(px + 8, py + 8, TILE_SIZE - 16, 4);
          if (ch === 'H') {
            ctx.fillStyle = '#38bdf8';
            ctx.font = '10px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('숨기', px + TILE_SIZE / 2, py + 28);
          }
        } else if (ch === 'T') {
          ctx.fillStyle = '#5c3d2e';
          ctx.fillRect(px + 4, py + 2, TILE_SIZE - 8, TILE_SIZE - 4);
          ctx.fillStyle = '#fbbf24';
          ctx.beginPath();
          ctx.arc(px + TILE_SIZE - 10, py + TILE_SIZE / 2, 3, 0, Math.PI * 2);
          ctx.fill();
        } else if (ch === 'E') {
          ctx.fillStyle = state.flags.powerRestored ? '#166534' : '#7f1d1d';
          ctx.fillRect(px + 2, py + 4, TILE_SIZE - 4, TILE_SIZE - 6);
          ctx.fillStyle = '#fff';
          ctx.font = 'bold 11px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('EXIT', px + TILE_SIZE / 2, py + 24);
        } else if (ch === 'S') {
          const ev = map.events.find(e => e.x === x && e.y === y);
          ctx.fillStyle = (ev && ev.color) ? ev.color : '#64748b';
          ctx.beginPath();
          ctx.arc(px + TILE_SIZE / 2, py + TILE_SIZE / 2, 13, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#cbd5e1';
          ctx.stroke();
        }
      }
    }

    // Draw Guard NPC if present in 1F (with subtle radio idle animation)
    if (state.mapId === 'hallway_1f' && !state.flags.guardSacrificed && guardSheetReady) {
      const gx = 8 * TILE_SIZE + TILE_SIZE / 2;
      const gy = 10 * TILE_SIZE + TILE_SIZE / 2;
      const gCol = Math.floor(performance.now() / 700) % 2;
      ctx.drawImage(guardSheet, gCol * 128, 5 * 160, 128, 160, gx - 24, gy - 44, 48, 60);
    }

    // Draw other story NPCs
    const idleFrame = Math.floor(performance.now() / 450) % 2;
    if (state.mapId === 'classroom_2_4') {
      drawNpcCharacter(6 * TILE_SIZE + 20, 5 * TILE_SIZE + 20, '#6b21a8', '#e9d5ff', '여학생?', 'down', idleFrame);
    } else if (state.mapId === 'classroom_3_3') {
      drawNpcCharacter(9 * TILE_SIZE + 20, 5 * TILE_SIZE + 20, '#1e40af', '#fde68a', '김성호', 'down', idleFrame);
    } else if (state.mapId === 'classroom_1_3') {
      drawNpcCharacter(6 * TILE_SIZE + 20, 5 * TILE_SIZE + 20, '#0f766e', '#fef08a', '박민수', 'down', idleFrame);
    } else if (state.mapId === 'classroom_2_2' && !state.flags.escortYujin && !state.flags.yujinDead && !state.flags.savedYujin) {
      drawNpcCharacter(6 * TILE_SIZE + 20, 5 * TILE_SIZE + 20, '#0369a1', '#fde68a', '한유진', 'down', idleFrame);
    } else if (state.mapId === 'study_4f' && state.flags.savedYujin) {
      drawNpcCharacter(7 * TILE_SIZE + 20, 5 * TILE_SIZE + 20, '#0369a1', '#fde68a', '한유진', 'down', idleFrame);
    } else if (state.mapId === 'chem_lab' && !state.flags.metTeacher) {
      drawNpcCharacter(10 * TILE_SIZE + 20, 5 * TILE_SIZE + 20, '#f8fafc', '#fde68a', '최도현T', 'down', idleFrame);
    }

    // Draw Escorted NPC (한유진) walking naturally behind player!
    if (state.flags.escortYujin && !state.flags.yujinDead && !state.hiding) {
      const off = { up: [0, 26], down: [0, -26], left: [26, 0], right: [-26, 0] }[state.player.dir] || [0, 26];
      drawNpcCharacter(state.player.x + off[0], state.player.y + off[1], '#0369a1', '#fde68a', '한유진', state.player.dir, state.player.walkFrame);
    }

    // Draw Player (if not hiding)
    if (!state.hiding) {
      drawPlayer(state.player);
    }

    // Draw Multiple Monsters (only if line-of-sight is clear)
    for (const m of (state.monsters || [])) {
      if (hasLineOfSight(map, state.player.x, state.player.y, m.x, m.y)) {
        drawMonster(m);
      }
    }

    // Nearby interaction prompt
    const nearEv = getNearbyEvent();
    if (nearEv && !currentDialogue && !isModalOpen()) {
      const ex = nearEv.x * TILE_SIZE + TILE_SIZE / 2;
      const ey = nearEv.y * TILE_SIZE - 6;
      const label = `[Space] ${nearEv.label}`;
      ctx.font = 'bold 12px "Noto Sans KR", sans-serif';
      const tw = ctx.measureText(label).width + 14;
      ctx.fillStyle = 'rgba(10, 14, 28, 0.9)';
      ctx.fillRect(ex - tw / 2, ey - 20, tw, 22);
      ctx.strokeStyle = '#ffb703';
      ctx.strokeRect(ex - tw / 2, ey - 20, tw, 22);
      ctx.fillStyle = '#ffb703';
      ctx.textAlign = 'center';
      ctx.fillText(label, ex, ey - 5);
    }

    ctx.restore();

    // Darkness & Flashlight vignette
    const pScreenX = state.player.x + camX;
    const pScreenY = state.player.y + camY;
    const boosted = (state.player.flashlightBoost || 0) > 0;
    const panicFlicker = (state.player.fear || 0) >= 80 ? (Math.sin(performance.now() * 0.025) * 22) : 0;
    const lightRadius = state.hiding ? 95 : ((boosted ? 400 : 260) + panicFlicker);
    const darkFactor = boosted ? map.darkness * 0.45 : map.darkness;
    const grad = ctx.createRadialGradient(pScreenX, pScreenY, boosted ? 110 : 55, pScreenX, pScreenY, lightRadius);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0)');
    grad.addColorStop(0.65, `rgba(4, 6, 12, ${darkFactor * 0.5})`);
    grad.addColorStop(1, `rgba(2, 3, 8, ${darkFactor * 0.85})`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  function drawNpcCharacter(x, y, coatColor, skinColor, nameTag, dir = 'down', walkFrame = 0) {
    const bob = (walkFrame % 2 === 1) ? -2 : 0;
    const legOffset = walkFrame === 1 ? 3 : walkFrame === 3 ? -3 : 0;

    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.beginPath();
    ctx.ellipse(x, y + 14, 10, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Legs
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(x - 6, y + 4 + legOffset, 5, 10);
    ctx.fillRect(x + 1, y + 4 - legOffset, 5, 10);

    // Coat
    ctx.fillStyle = coatColor;
    ctx.fillRect(x - 9, y - 10 + bob, 18, 16);

    // Head
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.arc(x, y - 16 + bob, 9, 0, Math.PI * 2);
    ctx.fill();

    // Hair
    ctx.fillStyle = '#09090b';
    ctx.beginPath();
    ctx.arc(x, y - 19 + bob, 9, Math.PI, Math.PI * 2);
    ctx.fill();

    // Eyes based on dir
    ctx.fillStyle = '#09090b';
    if (dir === 'down') {
      ctx.fillRect(x - 4, y - 16 + bob, 2, 3);
      ctx.fillRect(x + 2, y - 16 + bob, 2, 3);
    } else if (dir === 'left') {
      ctx.fillRect(x - 6, y - 16 + bob, 2, 3);
    } else if (dir === 'right') {
      ctx.fillRect(x + 4, y - 16 + bob, 2, 3);
    }

    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 10px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(nameTag, x, y - 30 + bob);
  }

  function drawPlayer(p) {
    if (p.invulnTimer > 0 && Math.floor(p.invulnTimer * 10) % 2 === 0) return;
    const x = p.x;
    const y = p.y;
    const bob = (p.walkFrame % 2 === 1) ? -2 : 0;

    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.beginPath();
    ctx.ellipse(x, y + 14, 10, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Legs
    ctx.fillStyle = '#1e293b';
    const legOffset = p.walkFrame === 1 ? 3 : p.walkFrame === 3 ? -3 : 0;
    ctx.fillRect(x - 6, y + 4 + legOffset, 5, 10);
    ctx.fillRect(x + 1, y + 4 - legOffset, 5, 10);

    // School uniform blazer
    ctx.fillStyle = '#1e3a5f';
    ctx.fillRect(x - 9, y - 10 + bob, 18, 16);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(x - 3, y - 10 + bob, 6, 6);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(x - 1, y - 8 + bob, 2, 7);

    // Head
    ctx.fillStyle = '#fde68a';
    ctx.beginPath();
    ctx.arc(x, y - 16 + bob, 9, 0, Math.PI * 2);
    ctx.fill();

    // Hair
    ctx.fillStyle = '#18181b';
    ctx.beginPath();
    ctx.arc(x, y - 19 + bob, 9, Math.PI, Math.PI * 2);
    ctx.fill();

    // Eyes based on dir
    ctx.fillStyle = '#09090b';
    if (p.dir === 'down') {
      ctx.fillRect(x - 4, y - 16 + bob, 2, 3);
      ctx.fillRect(x + 2, y - 16 + bob, 2, 3);
    } else if (p.dir === 'left') {
      ctx.fillRect(x - 6, y - 16 + bob, 2, 3);
    } else if (p.dir === 'right') {
      ctx.fillRect(x + 4, y - 16 + bob, 2, 3);
    }
  }

  function drawMonster(m) {
    const x = m.x;
    const y = m.y;
    const isGiant = m.type === 'blind_giant';
    const isCharger = m.type === 'charger';
    const isStalker = m.type === 'stalker';
    const mutated = m.chasing || m.chargeState === 'dashing' || m.chargeState === 'windup';
    const nowSec = performance.now() / 1000;

    // Shadow
    ctx.fillStyle = mutated ? 'rgba(120,0,10,0.65)' : 'rgba(0,0,0,0.55)';
    ctx.beginPath();
    ctx.ellipse(x, y + 16, isGiant ? 24 : 14, isGiant ? 9 : 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Grotesque dark tendrils & aura when mutated/chasing
    if (mutated) {
      ctx.save();
      ctx.strokeStyle = isCharger ? 'rgba(249, 115, 22, 0.78)' : isStalker ? 'rgba(192, 132, 252, 0.75)' : 'rgba(220, 38, 38, 0.78)';
      ctx.lineWidth = 2.5;
      for (let i = 0; i < 6; i++) {
        const ang = (Math.PI * 2 * i) / 6 + nowSec * 5;
        const r = (isGiant ? 36 : 24) + Math.sin(nowSec * 14 + i) * 7;
        ctx.beginPath();
        ctx.moveTo(x, y - 16);
        ctx.lineTo(x + Math.cos(ang) * r, y - 16 + Math.sin(ang) * r);
        ctx.stroke();
      }
      ctx.restore();
    }

    const baseW = isGiant ? 74 : 50;
    const baseH = isGiant ? 94 : 62;

    if ((isGiant && giantImgReady) || (isStalker && stalkerImgReady) || (isCharger && chargerImgReady)) {
      const sheet4 = isGiant ? giantImg : (isStalker ? stalkerImg : chargerImg);
      const dirRow = { down: 0, left: 1, right: 2, up: 3 }[m.dir] || 0;
      const col = m.walkFrame % 4;
      const dwBase = isGiant ? 74 : 52;
      const dhBase = isGiant ? 94 : 64;

      if (isStalker) ctx.globalAlpha = m.frozenByGaze ? 0.72 : 0.96;

      if (mutated) {
        const stretchX = 1.14 + Math.sin(nowSec * 22) * 0.12;
        const stretchY = 0.92 + Math.cos(nowSec * 18) * 0.1;
        const dw = dwBase * stretchX;
        const dh = dhBase * stretchY;
        const slices = 5;
        for (let s = 0; s < slices; s++) {
          const sy = s * (160 / slices);
          const sh = 160 / slices;
          const dy = (y - dh + 16) + s * (dh / slices);
          const dsh = dh / slices;
          const jitter = Math.sin(nowSec * 36 + s * 2.1) * 4.2;
          ctx.drawImage(sheet4, col * 128, dirRow * 160 + sy, 128, sh, x - dw / 2 + jitter, dy, dw, dsh);
        }
        ctx.fillStyle = '#ff0033';
        ctx.shadowColor = '#ff0033';
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(x - 5, y - dh + 26, 2.5, 0, Math.PI * 2);
        ctx.arc(x + 5, y - dh + 26, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      } else {
        ctx.drawImage(sheet4, col * 128, dirRow * 160, 128, 160, x - dwBase / 2, y - dhBase + 16, dwBase, dhBase);
      }
      ctx.globalAlpha = 1;
    } else {
      const useGuard = m.type === 'guard';
      const sheet = useGuard ? guardSheet : monsterSheet;
      const ready = useGuard ? guardSheetReady : monsterSheetReady;

      if (ready) {
        let row = 1;
        let col = m.walkFrame % 2;
        if (isCharger && m.chargeState === 'windup') {
          row = 6; col = 3;
        } else if (mutated) {
          row = 4; col = m.dir === 'right' ? 3 : (m.walkFrame % 3);
        } else if (m.dir === 'down') {
          row = 1; col = m.walkFrame % 2;
        } else if (m.dir === 'right') {
          row = 1; col = 2 + (m.walkFrame % 3);
        } else if (m.dir === 'left') {
          row = 2; col = m.walkFrame % 5;
        } else if (m.dir === 'up') {
          row = 3; col = m.walkFrame % 5;
        }

        if (mutated) {
          const stretchX = 1.15 + Math.sin(nowSec * 22) * 0.14;
          const stretchY = 0.9 + Math.cos(nowSec * 18) * 0.12;
          const dw = baseW * stretchX;
          const dh = baseH * stretchY;
          const slices = 5;
          for (let s = 0; s < slices; s++) {
            const sy = s * (160 / slices);
            const sh = 160 / slices;
            const dy = (y - dh + 16) + s * (dh / slices);
            const dsh = dh / slices;
            const jitter = Math.sin(nowSec * 36 + s * 2.1) * 4.5;
            ctx.drawImage(sheet, col * 128, row * 160 + sy, 128, sh, x - dw / 2 + jitter, dy, dw, dsh);
          }
          ctx.fillStyle = '#ff0033';
          ctx.shadowColor = '#ff0033';
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(x - 5, y - dh + 28, 2.5, 0, Math.PI * 2);
          ctx.arc(x + 5, y - dh + 28, 2.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        } else {
          ctx.drawImage(sheet, col * 128, row * 160, 128, 160, x - baseW / 2, y - baseH + 16, baseW, baseH);
        }
      } else {
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(x - 14, y - 28, 28, 42);
      }
    }

    if (m.stunTimer > 0 || m.chargeState === 'stunned') {
      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(m.chargeState === 'stunned' ? '💫 벽 충돌 기절!' : '⚡ 경직!', x, y - baseH + 4);
    } else if (isStalker && m.frozenByGaze) {
      ctx.fillStyle = '#93c5fd';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('👁️ 응시 중 (정지)', x, y - baseH + 4);
    } else if (isCharger && m.chargeState === 'windup') {
      ctx.fillStyle = '#fb923c';
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('! 돌진 준비 !', x, y - baseH + 4);
    } else if (isGiant && !m.chasing && Math.hypot(state.player.x - x, state.player.y - y) < 220) {
      ctx.fillStyle = '#c084fc';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🤫 움직이지 마!', x, y - baseH + 4);
    } else if (m.chasing) {
      ctx.fillStyle = '#ef4444';
      ctx.font = 'bold 20px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('!', x, y - baseH + 4);
    }
  }

  function loop(ts) {
    const dt = Math.min(0.05, Math.max(0.001, (ts - lastTime) / 1000));
    lastTime = ts;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  // UI Event Bindings
  function openInventory() {
    const modal = document.getElementById('inventory-modal');
    const itemsGrid = document.getElementById('items-grid');
    const cluesList = document.getElementById('clues-list');
    const descBox = document.getElementById('item-desc-box');

    const useBtn = document.getElementById('btn-use-item');
    useBtn.classList.add('hidden');
    descBox.textContent = '아이템을 선택하면 설명을 볼 수 있습니다.';

    itemsGrid.innerHTML = '';
    if (state.items.length === 0) {
      itemsGrid.innerHTML = '<div style="grid-column:1/-1;color:#64748b;font-size:13px;">소지품이 없습니다.</div>';
    } else {
      state.items.forEach((id) => {
        const it = ITEMS[id];
        if (!it) return;
        const card = document.createElement('div');
        card.className = 'item-card';
        card.innerHTML = `<span class="item-icon">${it.icon}</span><span>${it.name}</span>`;
        card.onclick = () => {
          document.querySelectorAll('.item-card').forEach(el => el.classList.remove('selected'));
          card.classList.add('selected');
          descBox.textContent = it.desc;
          if (it.usable && it.onUse) {
            useBtn.classList.remove('hidden');
            useBtn.onclick = () => {
              modal.classList.add('hidden');
              it.onUse({ useHealItem, useRadio, useBattery });
            };
          } else {
            useBtn.classList.add('hidden');
          }
        };
        itemsGrid.appendChild(card);
      });
    }

    cluesList.innerHTML = '';
    const seenM = state.flags.seenMonsters || [];
    if (state.clues.length === 0 && seenM.length === 0) {
      cluesList.innerHTML = '<div style="color:#64748b;font-size:13px;">아직 수집한 진실의 쪽지나 목격 기록이 없습니다.</div>';
    } else {
      state.clues.forEach((id) => {
        const cl = CLUES[id];
        if (!cl) return;
        const div = document.createElement('div');
        div.className = 'clue-entry';
        div.innerHTML = `<h4>${cl.title}</h4><p>${cl.text}</p>`;
        cluesList.appendChild(div);
      });
      seenM.forEach((mType) => {
        const lore = typeof MONSTER_LORE !== 'undefined' && MONSTER_LORE[mType];
        if (!lore) return;
        const div = document.createElement('div');
        div.className = 'clue-entry';
        div.style.borderLeftColor = '#f87171';
        div.innerHTML = `<h4 style="color:#f87171;">${lore.title}</h4><p>${lore.text}</p>`;
        cluesList.appendChild(div);
      });
    }

    modal.classList.remove('hidden');
  }

  function openMapModal() {
    if (!state || !state.running) return;
    const modal = document.getElementById('map-modal');
    const map = MAPS[state.mapId];
    document.getElementById('map-modal-title').textContent = `🗺️ 현재 위치: ${map.name}`;

    // Render crisp minimap of current map
    const mCanvas = document.getElementById('minimap-canvas');
    const mCtx = mCanvas.getContext('2d');
    const rows = map.grid.length;
    const cols = map.grid[0].length;
    const cell = Math.floor(Math.min(mCanvas.width / cols, mCanvas.height / rows));
    const ox = Math.floor((mCanvas.width - cols * cell) / 2);
    const oy = Math.floor((mCanvas.height - rows * cell) / 2);

    mCtx.fillStyle = '#070a12';
    mCtx.fillRect(0, 0, mCanvas.width, mCanvas.height);

    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const ch = map.grid[y][x];
        if (ch === '#') mCtx.fillStyle = '#1e293b';
        else if (ch === 'T') mCtx.fillStyle = '#a16207';
        else if (ch === 'H') mCtx.fillStyle = '#0284c7';
        else if (ch === 'E') mCtx.fillStyle = '#16a34a';
        else if (ch === 'D' || ch === 'P' || ch === 'B' || ch === 'L' || ch === 'S') mCtx.fillStyle = '#64748b';
        else mCtx.fillStyle = '#334155';
        mCtx.fillRect(ox + x * cell, oy + y * cell, cell - 1, cell - 1);
      }
    }

    // Player marker
    const ptx = Math.floor(state.player.x / TILE_SIZE);
    const pty = Math.floor(state.player.y / TILE_SIZE);
    mCtx.fillStyle = '#ffb703';
    mCtx.beginPath();
    mCtx.arc(ox + ptx * cell + cell / 2, oy + pty * cell + cell / 2, Math.max(3, cell * 0.42), 0, Math.PI * 2);
    mCtx.fill();

    // School overview zones
    const zones = [
      { title: '본관 5층 (3학년동)', ids: ['hallway_5f', 'classroom_3_1', 'classroom_3_3', 'study_5f'], desc: '3-1반, 3-3반(김성호 선배), 5층 자습실' },
      { title: '본관 4층 (2학년동)', ids: ['classroom_2_1', 'hallway_4f', 'classroom_2_2', 'classroom_2_4', 'classroom_2_7', 'study_4f'], desc: '2-1반~2-7반, 2-2반(한유진), 2-4반(괴담), 4층 자습실' },
      { title: '본관 3층 (1학년·과학동)', ids: ['hallway_3f', 'classroom_1_1', 'classroom_1_3', 'study_3f', 'physics_lab', 'chem_lab'], desc: '1-1반, 1-3반(박민수), 3층 자습실, 물리지학·생명화학실' },
      { title: '본관 2층 (예체능·과학동)', ids: ['hallway_2f', 'art_room', 'infirmary', 'restroom_2f', 'digital_lab', 'info_lab', 'smart_lab'], desc: '미술실, 보건실, 디지털/정보/지능형과학실' },
      { title: '본관 1층 & 지하', ids: ['hallway_1f', 'teachers_office', 'basement'], desc: '현관 로비(경비아저씨), 교무실, 지하 보일러실' },
      { title: '야외 운동장 · 신관 · 교문', ids: ['playground', 'annex_1f', 'annex_2f', 'annex_3f'], desc: '운동장, 신관(체육비품실·강당·관중석), 교문' }
    ];

    const tree = document.getElementById('school-map-tree');
    tree.innerHTML = '';
    zones.forEach((z) => {
      const card = document.createElement('div');
      card.className = 'map-zone-card' + (z.ids.includes(state.mapId) ? ' current' : '');
      card.innerHTML = `<strong>${z.ids.includes(state.mapId) ? '📍 ' : ''}${z.title}</strong><span>${z.desc}</span>`;
      tree.appendChild(card);
    });

    modal.classList.remove('hidden');
  }

  let galleryIdx = 0;

  function renderGallerySlide() {
    const unlocked = getUnlockedEndings();
    const all = Object.values(ENDINGS);
    if (galleryIdx < 0) galleryIdx = all.length - 1;
    if (galleryIdx >= all.length) galleryIdx = 0;

    const ed = all[galleryIdx];
    const isUnl = unlocked.includes(ed.id);
    const list = document.getElementById('gallery-list');
    const dots = document.getElementById('gallery-dots');
    const pageLbl = document.getElementById('gallery-page-label');

    if (pageLbl) pageLbl.textContent = `${galleryIdx + 1} / ${all.length}`;

    list.innerHTML = '';
    const div = document.createElement('div');
    div.className = 'gallery-item' + (isUnl ? ' unlocked' : '');
    if (isUnl) {
      div.innerHTML = `<h4>${ed.title}</h4><p style="color:#ffb703;font-weight:700;">${ed.badge} — 달성 완료!</p><p>${ed.text}</p>`;
    } else {
      div.innerHTML = `<h4>엔딩 ${galleryIdx + 1}: ??? (미해금 엔딩)</h4><p>아직 도달하지 못한 결말입니다.\n학교 곳곳을 탐험하고 다양한 선택을 시도해 보세요.</p>`;
    }
    list.appendChild(div);

    if (dots) {
      dots.innerHTML = '';
      all.forEach((item, i) => {
        const b = document.createElement('button');
        b.className = 'gallery-dot' + (unlocked.includes(item.id) ? ' unlocked' : '') + (i === galleryIdx ? ' active' : '');
        b.textContent = String(i + 1);
        b.onclick = () => { galleryIdx = i; renderGallerySlide(); };
        dots.appendChild(b);
      });
    }
  }

  function openGallery() {
    galleryIdx = 0;
    renderGallerySlide();
    document.getElementById('gallery-modal').classList.remove('hidden');
  }

  document.getElementById('gallery-prev').onclick = () => { galleryIdx--; renderGallerySlide(); };
  document.getElementById('gallery-next').onclick = () => { galleryIdx++; renderGallerySlide(); };

  // Keypad buttons
  document.querySelectorAll('.kp-btn').forEach((btn) => {
    btn.onclick = () => {
      const val = btn.dataset.num;
      if (val === 'C') {
        keypadInput = '';
        window.soundEngine.playBeep(false);
      } else if (val === 'OK') {
        if (keypadInput === keypadCode) {
          window.soundEngine.playPickup();
          document.getElementById('keypad-modal').classList.add('hidden');
          if (keypadCallback) keypadCallback();
        } else {
          window.soundEngine.playBeep(false);
          keypadInput = '';
        }
      } else if (keypadInput.length < 4) {
        keypadInput += val;
        window.soundEngine.playBeep(true);
      }
      updateKeypadDisplay();
    };
  });

  // Tabs & Close buttons
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.onclick = () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
    };
  });

  document.querySelectorAll('.close-btn').forEach((btn) => {
    btn.onclick = () => {
      document.getElementById(btn.dataset.close).classList.add('hidden');
    };
  });

  document.getElementById('dialogue-box').onclick = advanceDialogue;
  document.getElementById('btn-map').onclick = () => { if (state && state.running) openMapModal(); };
  document.getElementById('btn-inventory').onclick = () => { if (state && state.running) openInventory(); };
  document.getElementById('btn-save').onclick = () => { if (state && state.running) openSaveModal('save'); };
  document.getElementById('btn-mute').onclick = () => {
    const muted = window.soundEngine.toggleMute();
    document.getElementById('btn-mute').textContent = muted ? '🔇' : '🔊';
  };

  document.getElementById('btn-start-new').onclick = () => {
    window.soundEngine.init();
    window.soundEngine.startBgm(false);
    state = createInitialState();
    setChaseMode(false);
    document.getElementById('chase-vignette').classList.add('hidden');
    document.getElementById('hiding-overlay').classList.add('hidden');
    document.getElementById('cutin-overlay').classList.add('hidden');
    document.getElementById('blackout-overlay').classList.add('hidden');
    document.getElementById('guard-cutscene').classList.add('hidden');
    document.getElementById('goal-banner').classList.add('hidden');
    document.getElementById('title-screen').classList.add('hidden');
    updateHud();
    showDialogue('나', '으음... 야자 시간에 잠깐 졸았나?\n시계는 밤 11시... 아무도 없고 교실 문도 잠겨 있다.\n일단 내 책상과 칠판, 사물함을 조사해서 밖으로 나가자.');
  };

  document.getElementById('btn-continue').onclick = () => {
    openSaveModal('load');
  };

  document.getElementById('btn-endings').onclick = openGallery;
  document.getElementById('btn-reset-records').onclick = () => {
    clearAllRecords();
    openGallery();
  };

  document.getElementById('btn-ending-retry').onclick = () => {
    setChaseMode(false);
    document.getElementById('chase-vignette').classList.add('hidden');
    document.getElementById('hiding-overlay').classList.add('hidden');
    document.getElementById('cutin-overlay').classList.add('hidden');
    document.getElementById('blackout-overlay').classList.add('hidden');
    document.getElementById('guard-cutscene').classList.add('hidden');
    document.getElementById('goal-banner').classList.add('hidden');
    document.getElementById('ending-screen').classList.add('hidden');
    document.getElementById('title-screen').classList.remove('hidden');
    updateTitleGalleryCount();
  };

  function triggerAction() {
    if (!state || !state.running) return;
    if (currentDialogue) {
      advanceDialogue();
      return;
    }
    if (isModalOpen()) return;
    if (state.hiding) {
      toggleHide();
      return;
    }
    const ev = getNearbyEvent();
    if (ev) {
      ev.onInteract({
        state,
        flags: state.flags,
        addItem,
        hasItem,
        addClue,
        heal,
        showDialogue,
        changeMap,
        openKeypad,
        checkArtPuzzle,
        openBreakerPuzzle,
        openValvePuzzle,
        setChaseMode,
        tryMainBuildingExit,
        trySchoolGate,
        triggerEnding,
        toggleHide
      });
    }
  }

  // Block browser right-click context menu, image dragging, & iPad double-tap/pinch zoom
  document.addEventListener('contextmenu', (e) => e.preventDefault());
  document.addEventListener('dragstart', (e) => e.preventDefault());
  document.addEventListener('gesturestart', (e) => e.preventDefault());
  let lastTouchEnd = 0;
  document.addEventListener('touchend', (e) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
      e.preventDefault();
    }
    lastTouchEnd = now;
  }, { passive: false });

  // Control Layout & Audio Settings (persisted in localStorage)
  const DEFAULT_CTRL_CFG = { swapSides: false, swapActions: false, scale: 1, vAlign: 'bottom', forceShow: 'auto', volume: 100 };
  let ctrlCfg = { ...DEFAULT_CTRL_CFG };
  try {
    const rawCfg = localStorage.getItem('bugwang_ctrl_cfg');
    if (rawCfg) ctrlCfg = { ...DEFAULT_CTRL_CFG, ...JSON.parse(rawCfg) };
  } catch {}

  const volSlider = document.getElementById('volume-slider');
  const volVal = document.getElementById('volume-val');
  if (volSlider) {
    volSlider.oninput = () => {
      ctrlCfg.volume = Number(volSlider.value);
      volVal.textContent = `${ctrlCfg.volume}%`;
      window.soundEngine.setVolume(ctrlCfg.volume / 100);
      try { localStorage.setItem('bugwang_ctrl_cfg', JSON.stringify(ctrlCfg)); } catch {}
    };
  }

  const touchControls = document.getElementById('touch-controls');
  const touchActionsEl = document.querySelector('#touch-controls .touch-actions');

  function applyCtrlCfg() {
    if (volSlider && volVal) {
      const v = ctrlCfg.volume !== undefined ? Number(ctrlCfg.volume) : 100;
      volSlider.value = v;
      volVal.textContent = `${v}%`;
      window.soundEngine.setVolume(v / 100);
    }
    touchControls.classList.toggle('swap-sides', !!ctrlCfg.swapSides);
    touchActionsEl.classList.toggle('swap-actions', !!ctrlCfg.swapActions);
    touchControls.classList.toggle('overlay-mode', ctrlCfg.vAlign === 'overlay');
    const sc = Number(ctrlCfg.scale) || 1;
    touchControls.style.transform = sc === 1 ? '' : `scale(${sc})`;
    touchControls.style.transformOrigin = 'center top';

    const isMobile = window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 860;
    if (ctrlCfg.forceShow === 'on' || (ctrlCfg.forceShow === 'auto' && isMobile)) {
      touchControls.classList.remove('hidden');
    } else if (ctrlCfg.forceShow === 'auto' && !isMobile) {
      touchControls.classList.add('hidden');
    }

    document.querySelectorAll('.cfg-btn').forEach((btn) => {
      const k = btn.dataset.cfg;
      const v = btn.dataset.val;
      const cur = String(ctrlCfg[k]);
      btn.classList.toggle('active', cur === v);
    });
  }

  document.querySelectorAll('.cfg-btn').forEach((btn) => {
    btn.onclick = () => {
      const k = btn.dataset.cfg;
      let v = btn.dataset.val;
      if (v === 'true') v = true;
      else if (v === 'false') v = false;
      else if (k === 'scale') v = parseFloat(v);
      ctrlCfg[k] = v;
      try { localStorage.setItem('bugwang_ctrl_cfg', JSON.stringify(ctrlCfg)); } catch {}
      applyCtrlCfg();
    };
  });

  document.getElementById('btn-settings').onclick = () => {
    applyCtrlCfg();
    document.getElementById('settings-modal').classList.remove('hidden');
  };

  document.getElementById('btn-reset-ctrl').onclick = () => {
    ctrlCfg = { ...DEFAULT_CTRL_CFG };
    try { localStorage.removeItem('bugwang_ctrl_cfg'); } catch {}
    applyCtrlCfg();
  };

  applyCtrlCfg();
  document.getElementById('btn-pad-toggle').onclick = () => {
    touchControls.classList.toggle('hidden');
  };

  const joyBase = document.getElementById('joystick-base');
  const joyKnob = document.getElementById('joystick-knob');
  let joyPointerId = null;

  function updateJoystick(clientX, clientY) {
    const rect = joyBase.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxDist = rect.width / 2 - 18;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxDist) {
      dx = (dx / dist) * maxDist;
      dy = (dy / dist) * maxDist;
    }
    joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;

    const dead = 10;
    keys['ArrowLeft'] = dx < -dead;
    keys['ArrowRight'] = dx > dead;
    keys['ArrowUp'] = dy < -dead;
    keys['ArrowDown'] = dy > dead;
  }

  function resetJoystick() {
    joyPointerId = null;
    joyKnob.style.transform = 'translate(0px, 0px)';
    keys['ArrowLeft'] = false;
    keys['ArrowRight'] = false;
    keys['ArrowUp'] = false;
    keys['ArrowDown'] = false;
  }

  joyBase.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    joyPointerId = e.pointerId;
    if (joyBase.setPointerCapture) joyBase.setPointerCapture(e.pointerId);
    updateJoystick(e.clientX, e.clientY);
  });

  joyBase.addEventListener('pointermove', (e) => {
    if (joyPointerId !== e.pointerId) return;
    e.preventDefault();
    updateJoystick(e.clientX, e.clientY);
  });

  joyBase.addEventListener('pointerup', (e) => {
    if (joyPointerId === e.pointerId) resetJoystick();
  });
  joyBase.addEventListener('pointercancel', resetJoystick);

  const touchSprintBtn = document.getElementById('touch-sprint');
  touchSprintBtn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    keys['ShiftLeft'] = !keys['ShiftLeft'];
    touchSprintBtn.classList.toggle('active', !!keys['ShiftLeft']);
  });

  document.getElementById('touch-action').addEventListener('pointerdown', (e) => {
    e.preventDefault();
    triggerAction();
  });

  // Keyboard controls
  window.addEventListener('keydown', (e) => {
    keys[e.code] = true;
    tapKeys[e.code] = true;
    if (e.key) {
      const k = e.key.toLowerCase();
      keys[k] = true;
      tapKeys[k] = true;
    }

    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'Tab'].includes(e.code)) {
      e.preventDefault();
    }

    if (e.code === 'KeyM') {
      const muted = window.soundEngine.toggleMute();
      document.getElementById('btn-mute').textContent = muted ? '🔇' : '🔊';
      return;
    }

    if (!state || !state.running) return;

    if (e.code === 'KeyG') {
      const m = document.getElementById('map-modal');
      if (m.classList.contains('hidden')) openMapModal();
      else m.classList.add('hidden');
      return;
    }

    if (e.code === 'KeyI' || e.code === 'Tab') {
      const inv = document.getElementById('inventory-modal');
      if (inv.classList.contains('hidden')) openInventory();
      else inv.classList.add('hidden');
      return;
    }

    if (e.code === 'Escape') {
      ['inventory-modal', 'keypad-modal', 'breaker-modal', 'valve-modal', 'gallery-modal', 'save-modal', 'map-modal', 'settings-modal'].forEach(id => {
        document.getElementById(id).classList.add('hidden');
      });
      return;
    }

    if (e.code === 'Space' || e.code === 'KeyZ' || e.code === 'Enter') {
      triggerAction();
    }
  });

  window.addEventListener('keyup', (e) => {
    keys[e.code] = false;
    if (e.key) keys[e.key.toLowerCase()] = false;
  });

  // Init
  updateTitleGalleryCount();
  requestAnimationFrame((ts) => {
    lastTime = ts;
    requestAnimationFrame(loop);
  });
})();
