/* ============================================================================
 * BLACKOUT EXTRACTION — Tactical Loot & Escape
 * Standalone 16:9 Desktop + Mobile Adaptive HTML5 Game
 * Pre-wired for CrazyGames SDK v3, itch.io, GitHub Pages & GameDistribution
 * ============================================================================ */
(function () {
  'use strict';

  const SAVE_KEY = 'blackout_extraction_save_v1';

  // ---------------- RELIC CATALOG (15 STUDIO ASSETS) ----------------
  const RELICS = [
    { id: 'wafer',    name: 'EUV Master Wafer',      tier: 'MYTHIC', sector: 'TECH',  w: 2, h: 2, base: 1500000, img: 'assets/img/item_wafer.webp' },
    { id: 'jade',     name: 'Imperial Jade Dragon',  tier: 'MYTHIC', sector: 'RELIC', w: 2, h: 2, base: 1350000, img: 'assets/img/item_jade_dragon.webp' },
    { id: 'quantum',  name: 'Quantum Core Unit',     tier: 'MYTHIC', sector: 'TECH',  w: 2, h: 2, base: 1200000, img: 'assets/img/item_quantum_core.webp' },
    { id: 'diamond',  name: 'Bloodfire Diamond',     tier: 'MYTHIC', sector: 'GOLD',  w: 1, h: 1, base: 980000,  img: 'assets/img/item_crimson_diamond.webp' },
    { id: 'crown',    name: 'Sovereign Sapphire Crown', tier: 'EPIC', sector: 'RELIC', w: 2, h: 2, base: 420000, img: 'assets/img/item_sapphire_crown.webp' },
    { id: 'bullion',  name: '24K Swiss Bullion',     tier: 'EPIC',   sector: 'GOLD',  w: 2, h: 1, base: 260000,  img: 'assets/img/item_gold_bullion.webp' },
    { id: 'chalice',  name: 'Ming Imperial Chalice', tier: 'EPIC',   sector: 'RELIC', w: 1, h: 2, base: 240000,  img: 'assets/img/item_porcelain_chalice.webp' },
    { id: 'tourb',    name: 'Skeleton Tourbillon',   tier: 'EPIC',   sector: 'GOLD',  w: 1, h: 1, base: 185000,  img: 'assets/img/item_tourbillon.webp' },
    { id: 'neural',   name: 'Black-Site Neural Chip',tier: 'EPIC',   sector: 'TECH',  w: 1, h: 1, base: 210000,  img: 'assets/img/item_neural_chip.webp' },
    { id: 'cryo',     name: 'Cryo-Cell Bio Vial',    tier: 'RARE',   sector: 'TECH',  w: 1, h: 2, base: 72000,   img: 'assets/img/item_cryo_vial.webp' },
    { id: 'meteor',   name: 'Meteorite Chrono',      tier: 'RARE',   sector: 'GOLD',  w: 1, h: 1, base: 64000,   img: 'assets/img/item_meteor_watch.webp' },
    { id: 'amber',    name: 'Prehistoric Amber',     tier: 'RARE',   sector: 'RELIC', w: 1, h: 1, base: 48000,   img: 'assets/img/item_amber_fossil.webp' },
    { id: 'snack',    name: '24K Gold Spicy Strip',  tier: 'MEME',   sector: 'GOLD',  w: 2, h: 1, base: 688888,  img: 'assets/img/item_meme_snack.webp' },
    { id: 'wig',      name: 'Diamond CEO Toupee',    tier: 'MEME',   sector: 'RELIC', w: 2, h: 1, base: 777777,  img: 'assets/img/item_meme_wig.webp' },
    { id: 'morpher',  name: 'Gold Mecha Morpher',    tier: 'MEME',   sector: 'TECH',  w: 1, h: 1, base: 520000,  img: 'assets/img/item_meme_morpher.webp' },
  ];
  const RELIC_MAP = Object.fromEntries(RELICS.map(r => [r.id, r]));

  // ---------------- RAID ZONES ----------------
  const ZONES = [
    {
      id: 'docks', name: 'Freeport Cargo Docks', badge: 'TIER I · ENTRY',
      unlockCost: 0, mult: 1.0, time: 115, drones: 3, droneSpeed: 76, crates: 9, mythicBoost: 0.04,
      desc: 'Rain-slicked shipping containers with light patrol drones. Ideal for mastering stealth routes & spatial packing.'
    },
    {
      id: 'lab', name: 'Black-Site Bio Lab', badge: 'TIER II · HIGH RISK',
      unlockCost: 160000, mult: 2.1, time: 110, drones: 5, droneSpeed: 98, crates: 11, mythicBoost: 0.14,
      desc: 'Tight security corridors packed with high-density Tech Wafers & Imperial Relics. Faster optical patrol cones.'
    },
    {
      id: 'bunker', name: 'Red Vault Bunker', badge: 'TIER III · EXTREME',
      unlockCost: 750000, mult: 4.5, time: 105, drones: 7, droneSpeed: 116, crates: 13, mythicBoost: 0.30,
      desc: 'Deep underground reserve vault. Guaranteed Crimson High-Value Crate containing Mythic & Secret Meme drops!'
    }
  ];

  const PACK_TIERS = [
    { cols: 4, rows: 4, cost: 0 },
    { cols: 5, rows: 4, cost: 85000 },
    { cols: 5, rows: 5, cost: 320000 },
    { cols: 6, rows: 5, cost: 1100000 }
  ];
  const SAFE_TIERS = [
    { cols: 2, rows: 2, cost: 0 },
    { cols: 3, rows: 2, cost: 450000 },
    { cols: 3, rows: 3, cost: 1800000 }
  ];
  const RADAR_TIERS = [
    { lv: 1, speed: 175, stamMax: 100, revealMythic: false, cost: 0, label: 'Standard Boots + Basic NVG' },
    { lv: 2, speed: 200, stamMax: 130, revealMythic: true,  cost: 95000, label: 'Quiet Treads + Mythic Crate Ping' },
    { lv: 3, speed: 225, stamMax: 165, revealMythic: true,  cost: 380000, label: 'Ghost Ops Rig + Deep Radar' },
    { lv: 4, speed: 250, stamMax: 210, revealMythic: true,  cost: 1250000, label: 'Apex Phantom Exosuit' }
  ];
  const EMP_TIERS = [
    { lv: 1, charges: 1, prySpeed: 1.0, stunSec: 3.5, cost: 0, label: '1 EMP Flash · Standard Crowbar' },
    { lv: 2, charges: 2, prySpeed: 1.35, stunSec: 4.5, cost: 110000, label: '2 EMP Flashes · Hydraulic Cutter' },
    { lv: 3, charges: 3, prySpeed: 1.75, stunSec: 5.5, cost: 440000, label: '3 EMP Flashes · Plasma Torch' },
    { lv: 4, charges: 4, prySpeed: 2.25, stunSec: 6.5, cost: 1450000, label: '4 EMP Flashes · Instant Laser Breacher' }
  ];

  // ---------------- CRAZYGAMES SDK v3 WRAPPER ----------------
  const CG = {
    sdk: null,
    init() {
      try {
        if (window.CrazyGames && window.CrazyGames.SDK) {
          this.sdk = window.CrazyGames.SDK;
          if (typeof this.sdk.init === 'function') this.sdk.init().catch(() => {});
        }
      } catch (_) {}
    },
    start() { try { this.sdk && this.sdk.game && this.sdk.game.gameplayStart(); } catch (_) {} },
    stop()  { try { this.sdk && this.sdk.game && this.sdk.game.gameplayStop(); } catch (_) {} },
    happy() { try { this.sdk && this.sdk.game && this.sdk.game.happytime(); } catch (_) {} },
    rewarded(onSuccess) {
      if (this.sdk && this.sdk.ad && typeof this.sdk.ad.requestAd === 'function') {
        try {
          this.sdk.ad.requestAd('rewarded', {
            adFinished: () => onSuccess(),
            adError: () => onSuccess(),
            adStarted: () => {}
          });
          return;
        } catch (_) {}
      }
      // Clean non-blocking fallback on itch.io / GitHub Pages / local
      onSuccess();
    }
  };

  // ---------------- AUDIO ENGINE ----------------
  const SFX = {
    muted: false,
    cache: {},
    files: {
      jackpot: 'assets/audio/sfx_jackpot_drop.mp3',
      grind:   'assets/audio/sfx_laser_grind.mp3',
      cash:    'assets/audio/sfx_cash_gavel.mp3',
      tick:    'assets/audio/sfx_geiger_tick.mp3',
      heart:   'assets/audio/sfx_heartbeat.mp3',
      slam:    'assets/audio/sfx_shutter_slam.mp3'
    },
    play(key, vol = 0.65) {
      if (this.muted || !this.files[key]) return;
      try {
        const a = new Audio(this.files[key]);
        a.volume = vol;
        a.play().catch(() => {});
      } catch (_) {}
    }
  };

  // ---------------- PERSISTENT STATE ----------------
  function defaultState() {
    return {
      cash: 25000,
      raidsDone: 0,
      dryStreak: 0,
      packLv: 0,
      safeLv: 0,
      radarLv: 0,
      empLv: 0,
      unlockedZones: ['docks'],
      market: { TECH: 1.35, RELIC: 0.90, GOLD: 1.65 },
      stash: [],        // [{ uid, relicId }]
      vault: [],        // max 6 [{ uid, relicId }]
      codex: [],        // relicIds discovered
      lastDailyDate: '',
      dailyStreak: 0
    };
  }
  let S = loadState();
  function loadState() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) return Object.assign(defaultState(), JSON.parse(raw));
    } catch (_) {}
    return defaultState();
  }
  function saveState() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (_) {}
  }

  // ---------------- RUNTIME RAID STATE ----------------
  let mode = 'HIDEOUT'; // 'HIDEOUT' | 'RAID'
  let uidSeq = 1;
  let activeZone = ZONES[0];
  let tempDuffelActive = false;

  // Spatial containers: items = [{ uid, relicId, x, y, w, h, rot }]
  let safeContainer = { cols: 2, rows: 2, items: [] };
  let packContainer = { cols: 4, rows: 4, items: [] };
  let selectedItem = null; // { source: 'safe'|'pack'|'crate', uid, relicId, w, h, rot }
  let openCrate = null;

  // Canvas raid entities
  const WORLD_W = 1480, WORLD_H = 980;
  let raid = null;
  const keys = {};
  const touchVec = { x: 0, y: 0, active: false };
  let lastFrameTs = 0;

  // ---------------- DOM SHORTCUTS ----------------
  const $ = id => document.getElementById(id);
  const canvas = $('raidCanvas');
  const ctx = canvas.getContext('2d');

  // ---------------- FORMATTING & VALUE ----------------
  function fmtMoney(n) {
    if (n >= 1000000) return '$' + (n / 1000000).toFixed(2) + 'M';
    if (n >= 1000) return '$' + Math.round(n).toLocaleString('en-US');
    return '$' + Math.round(n);
  }
  function itemMarketVal(relicId, mult = 1.0) {
    const r = RELIC_MAP[relicId];
    if (!r) return 0;
    const mk = S.market[r.sector] || 1.0;
    return Math.round(r.base * mk * mult);
  }
  function rollMarket() {
    const sectors = ['TECH', 'RELIC', 'GOLD'];
    const hot = sectors[Math.floor(Math.random() * sectors.length)];
    sectors.forEach(sec => {
      if (sec === hot) {
        S.market[sec] = +(1.85 + Math.random() * 1.15).toFixed(2); // +185% to +300% BOOM!
      } else {
        S.market[sec] = +(0.65 + Math.random() * 0.85).toFixed(2);
      }
    });
  }

  // ---------------- SPATIAL GRID LOGIC ----------------
  function makeOccupancy(cont, ignoreUid = null) {
    const grid = Array.from({ length: cont.rows }, () => Array(cont.cols).fill(false));
    for (const it of cont.items) {
      if (it.uid === ignoreUid) continue;
      for (let dy = 0; dy < it.h; dy++) {
        for (let dx = 0; dx < it.w; dx++) {
          if (it.y + dy < cont.rows && it.x + dx < cont.cols) {
            grid[it.y + dy][it.x + dx] = true;
          }
        }
      }
    }
    return grid;
  }
  function canPlace(cont, x, y, w, h, ignoreUid = null) {
    if (x < 0 || y < 0 || x + w > cont.cols || y + h > cont.rows) return false;
    const occ = makeOccupancy(cont, ignoreUid);
    for (let dy = 0; dy < h; dy++) {
      for (let dx = 0; dx < w; dx++) {
        if (occ[y + dy][x + dx]) return false;
      }
    }
    return true;
  }
  function findFirstFit(cont, w, h) {
    for (const [tw, th, rot] of (w === h ? [[w, h, false]] : [[w, h, false], [h, w, true]])) {
      for (let y = 0; y <= cont.rows - th; y++) {
        for (let x = 0; x <= cont.cols - tw; x++) {
          if (canPlace(cont, x, y, tw, th)) return { x, y, w: tw, h: th, rot };
        }
      }
    }
    return null;
  }
  function autoPackRelic(relicId, preferSafe = false) {
    const r = RELIC_MAP[relicId];
    const order = preferSafe ? [safeContainer, packContainer] : [packContainer, safeContainer];
    for (const cont of order) {
      const fit = findFirstFit(cont, r.w, r.h);
      if (fit) {
        const item = { uid: 'it_' + (uidSeq++), relicId, ...fit };
        cont.items.push(item);
        registerCodex(relicId);
        return { container: cont === safeContainer ? 'safe' : 'pack', item };
      }
    }
    return null;
  }
  function registerCodex(relicId) {
    if (!S.codex.includes(relicId)) {
      S.codex.push(relicId);
      saveState();
    }
  }
  function removeFromContainer(cont, uid) {
    const idx = cont.items.findIndex(i => i.uid === uid);
    if (idx >= 0) return cont.items.splice(idx, 1)[0];
    return null;
  }
  function computeRaidPackValue() {
    let total = 0;
    for (const it of [...safeContainer.items, ...packContainer.items]) {
      total += itemMarketVal(it.relicId);
    }
    return total;
  }

  // ---------------- RENDER SPATIAL GRIDS ----------------
  function renderGrid(elId, cont, sourceName) {
    const el = $(elId);
    el.innerHTML = '';
    el.style.gridTemplateColumns = `repeat(${cont.cols}, 1fr)`;
    const totalCells = cont.cols * cont.rows;
    for (let idx = 0; idx < totalCells; idx++) {
      const cx = idx % cont.cols;
      const cy = Math.floor(idx / cont.cols);
      const cell = document.createElement('div');
      cell.className = 'inv-cell';
      cell.dataset.x = cx;
      cell.dataset.y = cy;
      cell.addEventListener('click', () => onCellClick(sourceName, cx, cy));
      el.appendChild(cell);
    }

    // Position items over cells via percentage coordinates
    const pad = 6;
    const gap = 4;
    for (const it of cont.items) {
      const r = RELIC_MAP[it.relicId];
      const box = document.createElement('div');
      box.className = `inv-item tier-${r.tier}` + (selectedItem && selectedItem.uid === it.uid ? ' selected' : '');
      box.style.left = `calc(${pad}px + (100% - ${pad * 2}px + ${gap}px) * ${it.x / cont.cols})`;
      box.style.top  = `calc(${pad}px + (100% - ${pad * 2}px + ${gap}px) * ${it.y / cont.rows})`;
      box.style.width  = `calc((100% - ${pad * 2}px + ${gap}px) * ${it.w / cont.cols} - ${gap}px)`;
      box.style.height = `calc((100% - ${pad * 2}px + ${gap}px) * ${it.h / cont.rows} - ${gap}px)`;
      box.innerHTML = `<img src="${r.img}" alt="${r.name}" /><span class="inv-item-tag">${fmtMoney(itemMarketVal(it.relicId))}</span>`;
      box.addEventListener('click', (e) => {
        e.stopPropagation();
        selectedItem = { source: sourceName, uid: it.uid, relicId: it.relicId, w: it.w, h: it.h, rot: it.rot };
        SFX.play('tick', 0.45);
        renderContainers();
      });
      el.appendChild(box);
    }
  }

  function renderContainers() {
    $('safeDim').textContent = `${safeContainer.cols}×${safeContainer.rows}`;
    $('packDim').textContent = `${packContainer.cols}×${packContainer.rows}` + (tempDuffelActive ? ' (+DUFFEL)' : '');
    renderGrid('safeGrid', safeContainer, 'safe');
    renderGrid('packGrid', packContainer, 'pack');
    $('raidPackVal').textContent = fmtMoney(computeRaidPackValue());
    renderInspector();
  }

  function renderInspector() {
    if (!selectedItem) {
      $('inspEmpty').classList.remove('hidden');
      $('inspDetail').classList.add('hidden');
      return;
    }
    const r = RELIC_MAP[selectedItem.relicId];
    $('inspEmpty').classList.add('hidden');
    $('inspDetail').classList.remove('hidden');
    $('inspImg').src = r.img;
    $('inspName').textContent = r.name;
    $('inspTier').textContent = r.tier;
    $('inspStats').textContent = `${selectedItem.w}×${selectedItem.h} · ${r.sector} · Base ${fmtMoney(r.base)} · Now ${fmtMoney(itemMarketVal(r.id))}`;
    $('btnMoveSafe').classList.toggle('hidden', selectedItem.source === 'safe');
    $('btnMovePack').classList.toggle('hidden', selectedItem.source === 'pack');
  }

  function onCellClick(targetSource, cx, cy) {
    if (!selectedItem) return;
    const targetCont = targetSource === 'safe' ? safeContainer : packContainer;
    const ignoreUid = selectedItem.source === targetSource ? selectedItem.uid : null;
    if (!canPlace(targetCont, cx, cy, selectedItem.w, selectedItem.h, ignoreUid)) {
      SFX.play('slam', 0.35);
      return;
    }
    if (selectedItem.source === 'crate' && openCrate) {
      const idx = openCrate.items.findIndex(ci => ci.uid === selectedItem.uid);
      if (idx >= 0) {
        const ci = openCrate.items.splice(idx, 1)[0];
        targetCont.items.push({ uid: ci.uid, relicId: ci.relicId, x: cx, y: cy, w: selectedItem.w, h: selectedItem.h, rot: selectedItem.rot });
        registerCodex(ci.relicId);
        selectedItem = null;
        SFX.play('tick', 0.6);
        renderCrateDrawer();
        renderContainers();
      }
      return;
    }
    const srcCont = selectedItem.source === 'safe' ? safeContainer : packContainer;
    const moved = removeFromContainer(srcCont, selectedItem.uid);
    if (moved) {
      moved.x = cx; moved.y = cy; moved.w = selectedItem.w; moved.h = selectedItem.h; moved.rot = selectedItem.rot;
      targetCont.items.push(moved);
      selectedItem.source = targetSource;
      SFX.play('tick', 0.55);
      renderContainers();
    }
  }

  function rotateSelected() {
    if (!selectedItem) return;
    const nw = selectedItem.h, nh = selectedItem.w;
    if (selectedItem.source === 'crate') {
      selectedItem.w = nw; selectedItem.h = nh; selectedItem.rot = !selectedItem.rot;
      renderInspector();
      return;
    }
    const cont = selectedItem.source === 'safe' ? safeContainer : packContainer;
    const item = cont.items.find(i => i.uid === selectedItem.uid);
    if (!item) return;
    if (canPlace(cont, item.x, item.y, nw, nh, item.uid)) {
      item.w = nw; item.h = nh; item.rot = !item.rot;
      selectedItem.w = nw; selectedItem.h = nh; selectedItem.rot = item.rot;
      SFX.play('tick', 0.5);
      renderContainers();
    } else {
      const fit = findFirstFit(cont, nw, nh);
      if (fit) {
        item.x = fit.x; item.y = fit.y; item.w = nw; item.h = nh; item.rot = !item.rot;
        selectedItem.w = nw; selectedItem.h = nh; selectedItem.rot = item.rot;
        SFX.play('tick', 0.5);
        renderContainers();
      } else {
        SFX.play('slam', 0.35);
      }
    }
  }

  function dropSelected() {
    if (!selectedItem) return;
    if (selectedItem.source === 'crate') { selectedItem = null; renderInspector(); return; }
    const cont = selectedItem.source === 'safe' ? safeContainer : packContainer;
    removeFromContainer(cont, selectedItem.uid);
    selectedItem = null;
    SFX.play('slam', 0.4);
    renderContainers();
  }

  function quickMoveSelected(dest) {
    if (!selectedItem) return;
    const targetCont = dest === 'safe' ? safeContainer : packContainer;
    const fit = findFirstFit(targetCont, selectedItem.w, selectedItem.h);
    if (!fit) { SFX.play('slam', 0.4); return; }
    if (selectedItem.source === 'crate' && openCrate) {
      const idx = openCrate.items.findIndex(ci => ci.uid === selectedItem.uid);
      if (idx >= 0) {
        const ci = openCrate.items.splice(idx, 1)[0];
        targetCont.items.push({ uid: ci.uid, relicId: ci.relicId, ...fit });
        registerCodex(ci.relicId);
        selectedItem = null;
        SFX.play('tick', 0.6);
        renderCrateDrawer();
        renderContainers();
      }
      return;
    }
    const srcCont = selectedItem.source === 'safe' ? safeContainer : packContainer;
    const moved = removeFromContainer(srcCont, selectedItem.uid);
    if (moved) {
      Object.assign(moved, fit);
      targetCont.items.push(moved);
      selectedItem.source = dest;
      selectedItem.w = fit.w; selectedItem.h = fit.h;
      SFX.play('tick', 0.6);
      renderContainers();
    }
  }

  // ---------------- HIDEOUT UI ----------------
  function updateTopBar() {
    $('hudCash').textContent = fmtMoney(S.cash);
    $('hudRaids').textContent = `RAIDS ${S.raidsDone}`;
    $('hudCodex').textContent = `CODEX ${S.codex.length}/${RELICS.length}`;
    $('stashTabCount').textContent = S.stash.length;
    $('vaultTabCount').textContent = `${S.vault.length}/6`;
    $('codexTabCount').textContent = `${S.codex.length}/${RELICS.length}`;

    const setChip = (id, label, val) => {
      const el = $(id);
      el.textContent = `${label} ${val.toFixed(2)}×`;
      el.className = 'mk-chip ' + (val >= 1.75 ? 'hot' : val < 0.9 ? 'cold' : '');
    };
    setChip('mkTech', 'TECH', S.market.TECH);
    setChip('mkRelic', 'RELIC', S.market.RELIC);
    setChip('mkGold', 'BULLION', S.market.GOLD);
  }

  function renderHideout() {
    updateTopBar();
    $('hudZone').textContent = 'HIDEOUT · READY';

    // Daily bonus
    const today = new Date().toISOString().slice(0, 10);
    const claimed = S.lastDailyDate === today;
    const reward = 35000 + S.dailyStreak * 25000;
    $('streakSub').textContent = claimed
      ? `Day ${S.dailyStreak} claimed! Return tomorrow for ${fmtMoney(35000 + S.dailyStreak * 25000)}.`
      : `Day ${S.dailyStreak + 1} Ready: +${fmtMoney(reward)} tactical cash stipend!`;
    $('btnClaimDaily').disabled = claimed;
    $('btnClaimDaily').textContent = claimed ? '✓ CLAIMED TODAY' : `CLAIM +${fmtMoney(reward)}`;

    // Zones
    const zg = $('zonesGrid');
    zg.innerHTML = '';
    ZONES.forEach((z, idx) => {
      const unlocked = S.unlockedZones.includes(z.id);
      const card = document.createElement('div');
      card.className = 'zone-card' + (idx === 2 ? ' tier3' : '');
      card.innerHTML = `
        <div class="zc-head">
          <span class="zc-badge">${z.badge}</span>
          <span class="zc-mult">LOOT ${z.mult.toFixed(1)}×</span>
        </div>
        <h3>${z.name}</h3>
        <div class="zc-desc">${z.desc}</div>
        <div class="zc-specs">⏱ Window: <b>${z.time}s</b> · 🤖 Drones: <b>${z.drones}</b> · 📦 Crates: <b>${z.crates}</b></div>
        <button class="btn-primary ${unlocked ? (idx === 2 ? 'red' : '') : 'gold'}">
          ${unlocked ? '▶ DEPLOY INTO ZONE' : `🔓 UNLOCK (${fmtMoney(z.unlockCost)})`}
        </button>`;
      card.querySelector('button').addEventListener('click', () => {
        if (!unlocked) {
          if (S.cash < z.unlockCost) { SFX.play('slam', 0.4); return; }
          S.cash -= z.unlockCost;
          S.unlockedZones.push(z.id);
          saveState();
          SFX.play('cash', 0.7);
          renderHideout();
          return;
        }
        startRaid(z);
      });
      zg.appendChild(card);
    });

    // Black Market
    const mc = $('marketCards');
    mc.innerHTML = '';
    [['TECH', 'TECH WAFERS'], ['RELIC', 'ROYAL RELICS'], ['GOLD', 'PRECIOUS BULLION']].forEach(([sec, label]) => {
      const rate = S.market[sec];
      const cls = rate >= 1.75 ? 'boom' : rate < 0.9 ? 'dip' : '';
      const tag = rate >= 1.75 ? '🔥 BOOM! SELL NOW' : rate < 0.9 ? '📉 DIP (HOLD)' : 'STEADY';
      const el = document.createElement('div');
      el.className = 'mk-card';
      el.innerHTML = `<div class="mk-card-name">${label}</div><div class="mk-card-rate ${cls}">${Math.round(rate * 100)}%</div><div style="font-size:10.5px;color:#94a3b8;margin-top:3px;">${tag}</div>`;
      mc.appendChild(el);
    });

    const sg = $('stashGrid');
    sg.innerHTML = '';
    if (!S.stash.length) {
      sg.innerHTML = `<div class="stash-card" style="grid-column:1/-1;color:#94a3b8;font-size:12.5px;">Your hideout stash is empty. Deploy into a Raid Zone to extract contraband!</div>`;
    } else {
      S.stash.forEach(st => {
        const r = RELIC_MAP[st.relicId];
        const val = itemMarketVal(r.id);
        const card = document.createElement('div');
        card.className = 'stash-card';
        card.innerHTML = `
          <div class="stash-top">
            <img src="${r.img}" alt="${r.name}" />
            <div>
              <div style="font-weight:900;font-size:12.5px;">${r.name}</div>
              <div style="font-size:11px;color:#94a3b8;">${r.tier} · ${r.sector} · ${r.w}×${r.h}</div>
              <div style="font-family:monospace;font-weight:900;color:#fcd34d;">${fmtMoney(val)}</div>
            </div>
          </div>
          <div style="display:flex;gap:6px;">
            <button class="btn-sm gold" style="flex:1;" data-act="sell">SELL ${fmtMoney(val)}</button>
            <button class="btn-sm cyan" data-act="vault" ${S.vault.length >= 6 ? 'disabled' : ''}>🏆 MOUNT</button>
          </div>`;
        card.querySelector('[data-act="sell"]').addEventListener('click', () => {
          S.stash = S.stash.filter(x => x.uid !== st.uid);
          S.cash += val;
          saveState();
          SFX.play('cash', 0.65);
          renderHideout();
        });
        card.querySelector('[data-act="vault"]').addEventListener('click', () => {
          if (S.vault.length >= 6) return;
          S.stash = S.stash.filter(x => x.uid !== st.uid);
          S.vault.push(st);
          saveState();
          SFX.play('jackpot', 0.55);
          renderHideout();
        });
        sg.appendChild(card);
      });
    }

    // Upgrades
    const ug = $('upgradesGrid');
    ug.innerHTML = '';
    const upgs = [
      {
        title: '🎒 Tactical Backpack',
        lv: S.packLv, max: PACK_TIERS.length - 1,
        cur: `${PACK_TIERS[S.packLv].cols}×${PACK_TIERS[S.packLv].rows} Grid`,
        next: S.packLv < PACK_TIERS.length - 1 ? `${PACK_TIERS[S.packLv + 1].cols}×${PACK_TIERS[S.packLv + 1].rows} Grid` : 'MAXED',
        cost: S.packLv < PACK_TIERS.length - 1 ? PACK_TIERS[S.packLv + 1].cost : 0,
        buy: () => { S.packLv++; syncContainerDims(); }
      },
      {
        title: '🔒 Titanium Secure Safe',
        lv: S.safeLv, max: SAFE_TIERS.length - 1,
        cur: `${SAFE_TIERS[S.safeLv].cols}×${SAFE_TIERS[S.safeLv].rows} Indestructible`,
        next: S.safeLv < SAFE_TIERS.length - 1 ? `${SAFE_TIERS[S.safeLv + 1].cols}×${SAFE_TIERS[S.safeLv + 1].rows} Indestructible` : 'MAXED',
        cost: S.safeLv < SAFE_TIERS.length - 1 ? SAFE_TIERS[S.safeLv + 1].cost : 0,
        buy: () => { S.safeLv++; syncContainerDims(); }
      },
      {
        title: '👁 NVG Radar & Sprint Rig',
        lv: S.radarLv, max: RADAR_TIERS.length - 1,
        cur: RADAR_TIERS[S.radarLv].label,
        next: S.radarLv < RADAR_TIERS.length - 1 ? RADAR_TIERS[S.radarLv + 1].label : 'MAXED',
        cost: S.radarLv < RADAR_TIERS.length - 1 ? RADAR_TIERS[S.radarLv + 1].cost : 0,
        buy: () => { S.radarLv++; }
      },
      {
        title: '⚡ EMP Jammer & Breacher',
        lv: S.empLv, max: EMP_TIERS.length - 1,
        cur: EMP_TIERS[S.empLv].label,
        next: S.empLv < EMP_TIERS.length - 1 ? EMP_TIERS[S.empLv + 1].label : 'MAXED',
        cost: S.empLv < EMP_TIERS.length - 1 ? EMP_TIERS[S.empLv + 1].cost : 0,
        buy: () => { S.empLv++; }
      }
    ];
    upgs.forEach(u => {
      const maxed = u.lv >= u.max;
      const card = document.createElement('div');
      card.className = 'upg-card';
      card.innerHTML = `
        <div style="font-weight:900;font-size:14px;">${u.title} <span style="color:#38bdf8;font-size:11px;">LV.${u.lv + 1}/${u.max + 1}</span></div>
        <div style="font-size:11.5px;color:#94a3b8;">Current: <b style="color:#e2e8f0;">${u.cur}</b></div>
        <div style="font-size:11.5px;color:#6ee7b7;">Next: <b>${u.next}</b></div>
        <button class="btn-primary ${maxed ? '' : 'gold'}" ${maxed || S.cash < u.cost ? 'disabled' : ''}>
          ${maxed ? '✓ MAX LEVEL' : `UPGRADE (${fmtMoney(u.cost)})`}
        </button>`;
      card.querySelector('button').addEventListener('click', () => {
        if (maxed || S.cash < u.cost) return;
        S.cash -= u.cost;
        u.buy();
        saveState();
        SFX.play('cash', 0.7);
        renderHideout();
        renderContainers();
      });
      ug.appendChild(card);
    });

    // Vault
    const vg = $('vaultGrid');
    vg.innerHTML = '';
    let passive = 0;
    S.vault.forEach(v => { passive += Math.round(RELIC_MAP[v.relicId].base * 0.15); });
    $('vaultIncomePill').textContent = `PASSIVE: +${fmtMoney(passive)} / RAID`;
    for (let i = 0; i < 6; i++) {
      const slot = document.createElement('div');
      slot.className = 'vault-slot';
      const item = S.vault[i];
      if (!item) {
        slot.innerHTML = `<div style="font-size:11px;color:#64748b;text-align:center;padding:18px 6px;">PEDESTAL #${i + 1}<br/>Mount high-value relics from Black Market Stash to earn +15% passive tickets every raid!</div>`;
      } else {
        const r = RELIC_MAP[item.relicId];
        const inc = Math.round(r.base * 0.15);
        slot.innerHTML = `
          <div class="stash-top">
            <img src="${r.img}" alt="${r.name}" />
            <div>
              <div style="font-weight:900;font-size:12.5px;">${r.name}</div>
              <div style="font-size:11px;color:#6ee7b7;font-weight:800;">+${fmtMoney(inc)} / raid</div>
            </div>
          </div>
          <button class="btn-sm">RETURN TO STASH</button>`;
        slot.querySelector('button').addEventListener('click', () => {
          S.vault.splice(i, 1);
          S.stash.push(item);
          saveState();
          renderHideout();
        });
      }
      vg.appendChild(slot);
    }

    // Codex
    const cg = $('codexGrid');
    cg.innerHTML = '';
    RELICS.forEach(r => {
      const found = S.codex.includes(r.id);
      const card = document.createElement('div');
      card.className = 'codex-card' + (found ? '' : ' locked');
      card.innerHTML = `
        <div class="stash-top">
          <img src="${r.img}" alt="${found ? r.name : 'Unknown'}" />
          <div>
            <div style="font-weight:900;font-size:12.5px;">${found ? r.name : '??? CLASSIFIED ???'}</div>
            <div style="font-size:11px;color:#94a3b8;">${r.tier} · ${r.w}×${r.h} · ${r.sector}</div>
            <div style="font-family:monospace;font-size:11.5px;color:#fcd34d;">${found ? fmtMoney(r.base) : 'Extract to unlock'}</div>
          </div>
        </div>`;
      cg.appendChild(card);
    });
  }

  function syncContainerDims() {
    const pt = PACK_TIERS[S.packLv];
    const st = SAFE_TIERS[S.safeLv];
    packContainer.cols = pt.cols + (tempDuffelActive ? 1 : 0);
    packContainer.rows = pt.rows + (tempDuffelActive ? 1 : 0);
    safeContainer.cols = st.cols;
    safeContainer.rows = st.rows;
  }

  // ---------------- RAID GENERATOR & LOOP ----------------
  function generateWalls() {
    return [
      { x: 240, y: 140, w: 190, h: 46 },
      { x: 560, y: 120, w: 50,  h: 220 },
      { x: 820, y: 170, w: 220, h: 48 },
      { x: 1150, y: 130, w: 52, h: 240 },
      { x: 260, y: 410, w: 220, h: 52 },
      { x: 640, y: 440, w: 210, h: 54 },
      { x: 1010, y: 460, w: 54, h: 210 },
      { x: 220, y: 690, w: 52,  h: 190 },
      { x: 480, y: 710, w: 240, h: 48 },
      { x: 880, y: 740, w: 220, h: 48 }
    ];
  }
  function circleHitsRect(cx, cy, r, rect) {
    const nx = Math.max(rect.x, Math.min(cx, rect.x + rect.w));
    const ny = Math.max(rect.y, Math.min(cy, rect.y + rect.h));
    const dx = cx - nx, dy = cy - ny;
    return (dx * dx + dy * dy) < r * r;
  }
  function pointInWall(x, y, pad, walls) {
    if (x < pad || y < pad || x > WORLD_W - pad || y > WORLD_H - pad) return true;
    return walls.some(w => circleHitsRect(x, y, pad, w));
  }

  function rollCrateItems(isHighValue) {
    // Dynamic house pity algorithm: boost Mythic weight after 2 dry raids!
    const pity = Math.min(0.55, activeZone.mythicBoost + Math.max(0, S.dryStreak - 1) * 0.08);
    const count = isHighValue ? 3 : (Math.random() < 0.55 ? 2 : 1);
    const picked = [];
    for (let i = 0; i < count; i++) {
      const roll = Math.random();
      let pool;
      if ((isHighValue && i === 0 && roll < Math.max(0.42, pity)) || roll < pity * 0.55) {
        pool = RELICS.filter(r => r.tier === 'MYTHIC' || r.tier === 'MEME');
      } else if (roll < 0.48 + activeZone.mythicBoost) {
        pool = RELICS.filter(r => r.tier === 'EPIC');
      } else {
        pool = RELICS.filter(r => r.tier === 'RARE');
      }
      const relic = pool[Math.floor(Math.random() * pool.length)];
      picked.push({ uid: 'it_' + (uidSeq++), relicId: relic.id });
    }
    return picked;
  }

  function startRaid(zone) {
    activeZone = zone;
    tempDuffelActive = false;
    safeContainer.items = [];
    packContainer.items = [];
    selectedItem = null;
    openCrate = null;
    syncContainerDims();

    const walls = generateWalls();
    const crates = [];
    for (let i = 0; i < zone.crates; i++) {
      let x = 200, y = 200, tries = 0;
      while (tries++ < 80) {
        x = 120 + Math.random() * (WORLD_W - 240);
        y = 120 + Math.random() * (WORLD_H - 240);
        if (Math.hypot(x - 110, y - 110) < 220) continue;
        if (Math.hypot(x - (WORLD_W - 130), y - (WORLD_H - 130)) < 190) continue;
        if (pointInWall(x, y, 42, walls)) continue;
        if (crates.some(c => Math.hypot(c.x - x, c.y - y) < 130)) continue;
        break;
      }
      const highVal = i < (zone.id === 'bunker' ? 3 : zone.id === 'lab' ? 2 : 1);
      crates.push({
        id: 'cr_' + i, x, y, highVal, opened: false, pryProgress: 0,
        items: rollCrateItems(highVal)
      });
    }

    const drones = [];
    for (let i = 0; i < zone.drones; i++) {
      let x = 400, y = 400, tries = 0;
      while (tries++ < 80) {
        x = 280 + Math.random() * (WORLD_W - 420);
        y = 160 + Math.random() * (WORLD_H - 280);
        if (Math.hypot(x - 110, y - 110) < 340) continue;
        if (pointInWall(x, y, 32, walls)) continue;
        break;
      }
      const ang = Math.random() * Math.PI * 2;
      drones.push({
        x, y, ang, vx: Math.cos(ang), vy: Math.sin(ang),
        alert: 0, stunTimer: 0, wanderTimer: 1.5 + Math.random() * 2.5
      });
    }

    const radar = RADAR_TIERS[S.radarLv];
    const emp = EMP_TIERS[S.empLv];
    raid = {
      timeLeft: zone.time,
      walls, crates, drones,
      helipad: { x: WORLD_W - 125, y: WORLD_H - 125, r: 72 },
      extractHold: 0,
      player: { x: 110, y: 110, ang: 0.4, hp: 100, stam: radar.stamMax, stamMax: radar.stamMax, speed: radar.speed },
      empLeft: emp.charges,
      empWave: 0,
      pryingCrate: null,
      spotted: false,
      ended: false
    };

    mode = 'RAID';
    $('hideoutOverlay').classList.add('hidden');
    $('lootDrawer').classList.add('hidden');
    $('raidHud').classList.remove('hidden');
    $('hudZone').textContent = `${zone.name.toUpperCase()} · LIVE`;
    $('empCount').textContent = raid.empLeft;
    $('empBtnCount').textContent = raid.empLeft;
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      $('touchPad').classList.remove('hidden');
    }
    renderContainers();
    CG.start();
    SFX.play('slam', 0.5);
  }

  function triggerEmp() {
    if (mode !== 'RAID' || !raid || raid.ended || raid.empLeft <= 0) return;
    raid.empLeft--;
    raid.empWave = 1.0;
    const emp = EMP_TIERS[S.empLv];
    raid.drones.forEach(d => {
      if (Math.hypot(d.x - raid.player.x, d.y - raid.player.y) < 340) {
        d.stunTimer = emp.stunSec;
        d.alert = 0;
      }
    });
    $('empCount').textContent = raid.empLeft;
    $('empBtnCount').textContent = raid.empLeft;
    SFX.play('grind', 0.7);
  }

  function triggerMythicFlash(relic) {
    $('mbTitle').textContent = relic.name.toUpperCase();
    $('mbVal').textContent = fmtMoney(itemMarketVal(relic.id));
    $('mythicBanner').classList.remove('hidden');
    SFX.play('jackpot', 0.85);
    CG.happy();
    setTimeout(() => $('mythicBanner').classList.add('hidden'), 1900);
  }

  function openCrateDrawer(crate) {
    openCrate = crate;
    crate.opened = true;
    $('crateTierLabel').textContent = crate.highVal ? '★ HIGH-SECURITY VAULT CRATE ★' : 'TACTICAL SUPPLY CRATE';
    $('crateTitle').textContent = crate.items.length ? `${crate.items.length} ITEMS DISCOVERED` : 'EMPTY CRATE';
    const mythic = crate.items.map(ci => RELIC_MAP[ci.relicId]).find(r => r.tier === 'MYTHIC' || r.tier === 'MEME');
    if (mythic) triggerMythicFlash(mythic);
    else SFX.play('tick', 0.65);
    renderCrateDrawer();
    $('lootDrawer').classList.remove('hidden');
  }

  function renderCrateDrawer() {
    if (!openCrate) return;
    const list = $('crateItemsList');
    list.innerHTML = '';
    if (!openCrate.items.length) {
      list.innerHTML = `<div style="color:#6ee7b7;font-size:12.5px;padding:8px;">✓ Crate looted clean! Press E or Close to move toward the green Extraction Helipad.</div>`;
    } else {
      openCrate.items.forEach(ci => {
        const r = RELIC_MAP[ci.relicId];
        const card = document.createElement('div');
        card.className = `crate-card tier-${r.tier}` + (selectedItem && selectedItem.uid === ci.uid ? ' selected' : '');
        card.innerHTML = `
          <img src="${r.img}" alt="${r.name}" />
          <div class="cc-info">
            <div class="cc-name">${r.name}</div>
            <div class="cc-meta">${r.tier} · ${r.w}×${r.h} · ${r.sector}</div>
            <div class="cc-val">${fmtMoney(itemMarketVal(r.id))}</div>
          </div>`;
        card.addEventListener('click', () => {
          const preferSafe = r.tier === 'MYTHIC' || r.tier === 'MEME';
          const packed = autoPackRelic(ci.relicId, preferSafe);
          if (packed) {
            openCrate.items = openCrate.items.filter(x => x.uid !== ci.uid);
            selectedItem = null;
            SFX.play('tick', 0.6);
            renderCrateDrawer();
            renderContainers();
          } else {
            selectedItem = { source: 'crate', uid: ci.uid, relicId: ci.relicId, w: r.w, h: r.h, rot: false };
            SFX.play('slam', 0.35);
            $('drawerHint').textContent = `Pack full for ${r.w}×${r.h}! Drop cheaper items on the right OR tap +6 Folding Duffel!`;
            if (!tempDuffelActive) $('btnExpandDuffel').classList.remove('hidden');
            renderCrateDrawer();
            renderInspector();
          }
        });
        list.appendChild(card);
      });
    }
    const anyBigLeft = openCrate.items.some(ci => ['MYTHIC', 'MEME', 'EPIC'].includes(RELIC_MAP[ci.relicId].tier));
    $('btnExpandDuffel').classList.toggle('hidden', tempDuffelActive || !anyBigLeft);
  }

  function finishRaid(success, reason) {
    if (!raid || raid.ended) return;
    raid.ended = true;
    openCrate = null;
    $('lootDrawer').classList.add('hidden');
    CG.stop();

    const safeItems = [...safeContainer.items];
    const packItems = [...packContainer.items];
    const hasHighPackLoot = packItems.some(i => ['MYTHIC', 'MEME', 'EPIC'].includes(RELIC_MAP[i.relicId].tier));

    if (!success && hasHighPackLoot) {
      // NEAR-MISS / LOSS AVERSION HOOK: Emergency Drone Rescue!
      SFX.play('heart', 0.8);
      const topTwo = [...packItems].sort((a, b) => itemMarketVal(b.relicId) - itemMarketVal(a.relicId)).slice(0, 2);
      showResultModal(
        '⚠ CRITICAL LOSS ALERT — EMERGENCY DRONE READY',
        reason,
        `You went down with high-value contraband in your Tactical Pack! Your Titanium Safe kept ${safeItems.length} item(s). Call an Emergency Extraction Drone now to rescue your Top ${topTwo.length} Pack items before they vanish!`,
        topTwo,
        [
          {
            label: `🚁 WATCH AD · RESCUE TOP ${topTwo.length} ITEMS (${fmtMoney(topTwo.reduce((s, i) => s + itemMarketVal(i.relicId), 0))})`,
            cls: 'btn-primary gold',
            onClick: () => CG.rewarded(() => finalizeLoot([...safeItems, ...topTwo], false, true))
          },
          {
            label: `ACCEPT LOSS (KEEP ${safeItems.length} SAFE ITEMS ONLY)`,
            cls: 'btn-sm',
            onClick: () => finalizeLoot(safeItems, false, false)
          }
        ]
      );
      return;
    }

    if (success) {
      SFX.play('jackpot', 0.8);
      CG.happy();
      finalizeLoot([...safeItems, ...packItems], true, false);
    } else {
      SFX.play('slam', 0.7);
      finalizeLoot(safeItems, false, false);
    }
  }

  function finalizeLoot(keptItems, extracted, rescued) {
    S.raidsDone++;
    const foundMythic = keptItems.some(i => ['MYTHIC', 'MEME'].includes(RELIC_MAP[i.relicId].tier));
    S.dryStreak = foundMythic ? 0 : S.dryStreak + 1;

    keptItems.forEach(it => {
      S.stash.push({ uid: 'st_' + (uidSeq++), relicId: it.relicId });
      registerCodex(it.relicId);
    });

    // Passive Museum Vault tickets
    let passive = 0;
    S.vault.forEach(v => { passive += Math.round(RELIC_MAP[v.relicId].base * 0.15); });
    if (passive > 0) S.cash += passive;

    const totalExtractedVal = keptItems.reduce((s, it) => s + itemMarketVal(it.relicId), 0);
    rollMarket();
    saveState();

    showResultModal(
      extracted ? '✓ EXTRACTION COMPLETE' : (rescued ? '🚁 EMERGENCY DRONE RESCUE SUCCESS' : '✖ OPERATIVE MIA'),
      extracted ? 'CHOPPER DEPARTED SAFELY' : (rescued ? 'TOP CONTRABAND SECURED' : 'PACK LOST IN THE DARK'),
      `Secured ${keptItems.length} item(s) worth ${fmtMoney(totalExtractedVal)} into your Black Market Stash.` +
      (passive > 0 ? ` Your Museum Vault also generated +${fmtMoney(passive)} in passive tickets!` : '') +
      ` Underground Black Market sector multipliers have refreshed.`,
      keptItems,
      [
        {
          label: '▶ RETURN TO HIDEOUT & BLACK MARKET',
          cls: 'btn-primary',
          onClick: () => {
            $('resultModal').classList.add('hidden');
            mode = 'HIDEOUT';
            $('raidHud').classList.add('hidden');
            $('touchPad').classList.add('hidden');
            $('hideoutOverlay').classList.remove('hidden');
            safeContainer.items = [];
            packContainer.items = [];
            tempDuffelActive = false;
            syncContainerDims();
            renderHideout();
            renderContainers();
          }
        }
      ]
    );
  }

  function showResultModal(kicker, title, desc, items, buttons) {
    $('resKicker').textContent = kicker;
    $('resTitle').textContent = title;
    $('resDesc').textContent = desc;
    const list = $('resLootPreview');
    list.innerHTML = '';
    if (!items.length) {
      list.innerHTML = `<div class="res-loot-row" style="color:#94a3b8;">No items recovered from this deployment.</div>`;
    } else {
      items.forEach(it => {
        const r = RELIC_MAP[it.relicId];
        const row = document.createElement('div');
        row.className = 'res-loot-row';
        row.innerHTML = `<div class="res-loot-left"><img src="${r.img}" /><b>${r.name}</b> <span style="font-size:10.5px;color:#94a3b8;">(${r.tier})</span></div><b style="color:#fcd34d;font-family:monospace;">${fmtMoney(itemMarketVal(r.id))}</b>`;
        list.appendChild(row);
      });
    }
    const acts = $('resActions');
    acts.innerHTML = '';
    buttons.forEach(b => {
      const btn = document.createElement('button');
      btn.className = b.cls;
      btn.textContent = b.label;
      btn.addEventListener('click', b.onClick);
      acts.appendChild(btn);
    });
    $('resultModal').classList.remove('hidden');
  }

  // ---------------- UPDATE & DRAW LOOP (60 FPS) ----------------
  function nearestCrate() {
    if (!raid) return null;
    let best = null, bestD = 72;
    for (const c of raid.crates) {
      const d = Math.hypot(c.x - raid.player.x, c.y - raid.player.y);
      if (d < bestD) { bestD = d; best = c; }
    }
    return best;
  }

  function updateRaid(dt) {
    if (!raid || raid.ended) return;

    raid.timeLeft = Math.max(0, raid.timeLeft - dt);
    const mins = Math.floor(raid.timeLeft / 60);
    const secs = Math.floor(raid.timeLeft % 60);
    $('raidTimer').textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    $('raidTimerBox').classList.toggle('urgent', raid.timeLeft < 25);
    if (raid.timeLeft <= 0) {
      finishRaid(false, 'EXTRACTION CHOPPER DEPARTED (TIME EXPIRED)');
      return;
    }

    if (raid.empWave > 0) raid.empWave = Math.max(0, raid.empWave - dt * 1.9);

    // Movement (paused only lightly while loot drawer is open, or allow moving to auto-close!)
    let mx = 0, my = 0;
    if (keys['w'] || keys['arrowup']) my -= 1;
    if (keys['s'] || keys['arrowdown']) my += 1;
    if (keys['a'] || keys['arrowleft']) mx -= 1;
    if (keys['d'] || keys['arrowright']) mx += 1;
    if (touchVec.active) { mx += touchVec.x; my += touchVec.y; }

    const len = Math.hypot(mx, my);
    const p = raid.player;
    const sprinting = (keys['shift'] && len > 0.1 && p.stam > 4);
    if (sprinting) p.stam = Math.max(0, p.stam - 28 * dt);
    else p.stam = Math.min(p.stamMax, p.stam + 18 * dt);

    if (len > 0.05) {
      if (openCrate) { openCrate = null; $('lootDrawer').classList.add('hidden'); }
      raid.pryingCrate = null;
      const spd = p.speed * (sprinting ? 1.48 : 1.0);
      const nx = p.x + (mx / len) * spd * dt;
      const ny = p.y + (my / len) * spd * dt;
      if (!pointInWall(nx, p.y, 16, raid.walls)) p.x = nx;
      if (!pointInWall(p.x, ny, 16, raid.walls)) p.y = ny;
      p.ang = Math.atan2(my, mx);
    }

    // Crate prying
    const nc = nearestCrate();
    $('btnPry').textContent = nc ? (nc.opened ? '📦 INSPECT CRATE' : '🔓 PRY CRATE (E)') : '🔓 PRY CRATE';
    if (raid.pryingCrate && !raid.pryingCrate.opened) {
      const emp = EMP_TIERS[S.empLv];
      const pryDur = (raid.pryingCrate.highVal ? 1.25 : 0.72) / emp.prySpeed;
      raid.pryingCrate.pryProgress += dt / pryDur;
      if (raid.pryingCrate.pryProgress >= 1) {
        raid.pryingCrate.pryProgress = 1;
        const doneCrate = raid.pryingCrate;
        raid.pryingCrate = null;
        openCrateDrawer(doneCrate);
      }
    }

    // Helipad extraction hold
    const dHeli = Math.hypot(p.x - raid.helipad.x, p.y - raid.helipad.y);
    if (dHeli < raid.helipad.r) {
      raid.extractHold += dt / 3.0;
      if (raid.extractHold >= 1) {
        finishRaid(true, 'EXTRACTED SAFELY');
        return;
      }
    } else {
      raid.extractHold = Math.max(0, raid.extractHold - dt * 0.8);
    }

    // Patrol drones AI
    let anySpotted = false;
    for (const d of raid.drones) {
      if (d.stunTimer > 0) {
        d.stunTimer = Math.max(0, d.stunTimer - dt);
        continue;
      }
      const dx = p.x - d.x, dy = p.y - d.y;
      const dist = Math.hypot(dx, dy);
      const angToP = Math.atan2(dy, dx);
      let diff = angToP - d.ang;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;

      const detectRange = sprinting ? 235 : 175;
      const inCone = dist < detectRange && Math.abs(diff) < 0.56;
      const closeSense = dist < 68;

      if (inCone || closeSense) {
        anySpotted = true;
        d.alert = Math.min(1, d.alert + dt * 2.4);
        d.ang = angToP;
        const chaseSpd = activeZone.droneSpeed * 1.42;
        const nx = d.x + Math.cos(d.ang) * chaseSpd * dt;
        const ny = d.y + Math.sin(d.ang) * chaseSpd * dt;
        if (!pointInWall(nx, d.y, 15, raid.walls)) d.x = nx;
        if (!pointInWall(d.x, ny, 15, raid.walls)) d.y = ny;

        if (dist < 42) {
          p.hp = Math.max(0, p.hp - 48 * dt);
          if (p.hp <= 0) {
            finishRaid(false, 'ELIMINATED BY SECURITY DRONE');
            return;
          }
        }
      } else {
        d.alert = Math.max(0, d.alert - dt * 0.7);
        d.wanderTimer -= dt;
        if (d.wanderTimer <= 0) {
          d.ang += (Math.random() - 0.5) * 2.2;
          d.wanderTimer = 1.6 + Math.random() * 2.4;
        }
        const nx = d.x + Math.cos(d.ang) * activeZone.droneSpeed * dt;
        const ny = d.y + Math.sin(d.ang) * activeZone.droneSpeed * dt;
        if (pointInWall(nx, ny, 18, raid.walls)) {
          d.ang += Math.PI * 0.75;
        } else {
          d.x = nx; d.y = ny;
        }
      }
    }
    raid.spotted = anySpotted;
    $('raidAlert').classList.toggle('hidden', !anySpotted);
    $('hpFill').style.width = `${p.hp}%`;
    $('stamFill').style.width = `${(p.stam / p.stamMax) * 100}%`;
  }

  function drawRaid() {
    const cw = canvas.clientWidth, ch = canvas.clientHeight;
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = Math.max(320, cw);
      canvas.height = Math.max(240, ch);
    }
    const W = canvas.width, H = canvas.height;
    ctx.fillStyle = '#070b12';
    ctx.fillRect(0, 0, W, H);
    if (!raid) return;

    const p = raid.player;
    const camX = Math.max(0, Math.min(WORLD_W - W, p.x - W / 2));
    const camY = Math.max(0, Math.min(WORLD_H - H, p.y - H / 2));

    ctx.save();
    ctx.translate(-camX, -camY);

    // Tactical concrete floor grid
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.06)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= WORLD_W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, WORLD_H); ctx.stroke(); }
    for (let y = 0; y <= WORLD_H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(WORLD_W, y); ctx.stroke(); }

    // Outer compound border
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, WORLD_W - 8, WORLD_H - 8);

    // Helipad extraction zone
    const hp = raid.helipad;
    const pulseR = hp.r + Math.sin(performance.now() / 220) * 6;
    ctx.beginPath();
    ctx.arc(hp.x, hp.y, pulseR, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(16, 185, 129, 0.15)';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#10b981';
    ctx.stroke();
    ctx.fillStyle = '#6ee7b7';
    ctx.font = '900 22px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('H', hp.x, hp.y + 7);
    ctx.font = '800 11px sans-serif';
    ctx.fillText('EXTRACT ZONE', hp.x, hp.y + 30);

    if (raid.extractHold > 0) {
      ctx.beginPath();
      ctx.arc(hp.x, hp.y, hp.r + 12, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * raid.extractHold);
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 6;
      ctx.stroke();
    }

    // Walls
    for (const w of raid.walls) {
      ctx.fillStyle = '#141e2e';
      ctx.fillRect(w.x, w.y, w.w, w.h);
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2;
      ctx.strokeRect(w.x, w.y, w.w, w.h);
    }

    // Crates
    const radar = RADAR_TIERS[S.radarLv];
    for (const c of raid.crates) {
      const dist = Math.hypot(c.x - p.x, c.y - p.y);
      const visible = dist < 340 || (c.highVal && radar.revealMythic);
      ctx.save();
      ctx.translate(c.x, c.y);
      if (c.highVal && !c.opened) {
        ctx.beginPath();
        ctx.arc(0, 0, 26 + Math.sin(performance.now() / 180) * 4, 0, Math.PI * 2);
        ctx.fillStyle = visible ? 'rgba(239, 68, 68, 0.22)' : 'rgba(239, 68, 68, 0.08)';
        ctx.fill();
      }
      ctx.fillStyle = c.opened ? '#1e293b' : (c.highVal ? '#7f1d1d' : '#1e3a5f');
      ctx.strokeStyle = c.opened ? '#475569' : (c.highVal ? '#fbbf24' : '#38bdf8');
      ctx.lineWidth = 2.5;
      ctx.fillRect(-16, -13, 32, 26);
      ctx.strokeRect(-16, -13, 32, 26);
      ctx.fillStyle = c.opened ? '#64748b' : (c.highVal ? '#fde047' : '#bae6fd');
      ctx.font = '900 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(c.opened ? 'OPEN' : (c.highVal ? 'VAULT' : 'LOOT'), 0, 4);

      if (c.pryProgress > 0 && c.pryProgress < 1) {
        ctx.fillStyle = '#000';
        ctx.fillRect(-22, -26, 44, 6);
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(-22, -26, 44 * c.pryProgress, 6);
      }
      ctx.restore();
    }

    // Patrol Drones + Red Vision Cones
    for (const d of raid.drones) {
      ctx.save();
      ctx.translate(d.x, d.y);
      if (d.stunTimer <= 0) {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, 175, d.ang - 0.56, d.ang + 0.56);
        ctx.closePath();
        ctx.fillStyle = d.alert > 0.2 ? 'rgba(239, 68, 68, 0.34)' : 'rgba(239, 68, 68, 0.14)';
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(0, 0, 13, 0, Math.PI * 2);
      ctx.fillStyle = d.stunTimer > 0 ? '#38bdf8' : '#dc2626';
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();
      if (d.stunTimer > 0) {
        ctx.fillStyle = '#bae6fd';
        ctx.font = '900 10px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('EMP', 0, -18);
      }
      ctx.restore();
    }

    // EMP Shockwave Ring
    if (raid.empWave > 0) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, (1 - raid.empWave) * 340, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(56, 189, 248, ${raid.empWave})`;
      ctx.lineWidth = 5;
      ctx.stroke();
    }

    // Player Emerald NVG Flashlight Cone
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 210, p.ang - 0.52, p.ang + 0.52);
    ctx.closePath();
    const grad = ctx.createRadialGradient(0, 0, 10, 0, 0, 210);
    grad.addColorStop(0, 'rgba(16, 185, 129, 0.32)');
    grad.addColorStop(1, 'rgba(16, 185, 129, 0)');
    ctx.fillStyle = grad;
    ctx.fill();

    // Operative token
    ctx.beginPath();
    ctx.arc(0, 0, 14, 0, Math.PI * 2);
    ctx.fillStyle = '#10b981';
    ctx.fill();
    ctx.strokeStyle = '#ecfdf5';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    // Visor direction notch
    ctx.beginPath();
    ctx.arc(Math.cos(p.ang) * 7, Math.sin(p.ang) * 7, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#fef08a';
    ctx.fill();
    ctx.restore();

    ctx.restore();

    // Off-screen Extraction Helipad Direction Arrow
    const dxH = hp.x - p.x, dyH = hp.y - p.y;
    const distH = Math.hypot(dxH, dyH);
    if (distH > 160) {
      const ang = Math.atan2(dyH, dxH);
      const ax = W / 2 + Math.cos(ang) * Math.min(W * 0.38, 220);
      const ay = H / 2 + Math.sin(ang) * Math.min(H * 0.36, 160);
      ctx.save();
      ctx.translate(ax, ay);
      ctx.rotate(ang);
      ctx.fillStyle = '#10b981';
      ctx.beginPath(); ctx.moveTo(12, 0); ctx.lineTo(-8, -7); ctx.lineTo(-8, 7); ctx.closePath(); ctx.fill();
      ctx.restore();
      ctx.fillStyle = '#6ee7b7';
      ctx.font = '900 11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`EXTRACT ${Math.round(distH / 10)}m`, ax, ay + 20);
    }
  }

  function loop(ts) {
    const dt = Math.min(0.05, (ts - lastFrameTs) / 1000 || 0.016);
    lastFrameTs = ts;
    if (mode === 'RAID') {
      updateRaid(dt);
      drawRaid();
    }
    requestAnimationFrame(loop);
  }

  // ---------------- INTERACTION HANDLERS ----------------
  function interactNearestCrate() {
    if (mode !== 'RAID' || !raid || raid.ended) return;
    if (openCrate) {
      openCrate = null;
      $('lootDrawer').classList.add('hidden');
      return;
    }
    const c = nearestCrate();
    if (!c) return;
    if (c.opened) {
      openCrateDrawer(c);
    } else {
      raid.pryingCrate = c;
      SFX.play('grind', 0.45);
    }
  }

  function bindEvents() {
    window.addEventListener('keydown', e => {
      const k = e.key.toLowerCase();
      keys[k] = true;
      if (k === 'm') {
        SFX.muted = !SFX.muted;
        $('btnMute').textContent = SFX.muted ? '🔇' : '🔊';
      } else if (k === 'r') {
        rotateSelected();
      } else if (k === 'e' || k === ' ') {
        if (mode === 'RAID') { e.preventDefault(); interactNearestCrate(); }
      } else if (k === 'f') {
        triggerEmp();
      } else if (k === 'escape' && openCrate) {
        openCrate = null;
        $('lootDrawer').classList.add('hidden');
      }
    });
    window.addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });

    $('btnMute').addEventListener('click', () => {
      SFX.muted = !SFX.muted;
      $('btnMute').textContent = SFX.muted ? '🔇' : '🔊';
    });
    $('btnEmp').addEventListener('click', triggerEmp);
    $('btnPry').addEventListener('click', interactNearestCrate);
    $('btnCloseLoot').addEventListener('click', () => { openCrate = null; $('lootDrawer').classList.add('hidden'); });
    $('btnAutoPackAll').addEventListener('click', () => {
      if (!openCrate) return;
      const remaining = [];
      for (const ci of openCrate.items) {
        const r = RELIC_MAP[ci.relicId];
        const ok = autoPackRelic(ci.relicId, r.tier === 'MYTHIC' || r.tier === 'MEME');
        if (!ok) remaining.push(ci);
      }
      openCrate.items = remaining;
      if (remaining.length && !tempDuffelActive) {
        $('btnExpandDuffel').classList.remove('hidden');
        $('drawerHint').textContent = 'Some items did not fit! Drop cheaper items or unlock +6 Folding Duffel!';
      }
      SFX.play('tick', 0.65);
      renderCrateDrawer();
      renderContainers();
    });
    $('btnExpandDuffel').addEventListener('click', () => {
      CG.rewarded(() => {
        tempDuffelActive = true;
        syncContainerDims();
        $('btnExpandDuffel').classList.add('hidden');
        SFX.play('jackpot', 0.65);
        renderContainers();
      });
    });

    $('btnRotate').addEventListener('click', rotateSelected);
    $('btnDropSel').addEventListener('click', dropSelected);
    $('btnInspDrop').addEventListener('click', dropSelected);
    $('btnMoveSafe').addEventListener('click', () => quickMoveSelected('safe'));
    $('btnMovePack').addEventListener('click', () => quickMoveSelected('pack'));

    // Hideout tabs
    document.querySelectorAll('.htab').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.htab').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const t = btn.dataset.tab;
        ['Deploy', 'Market', 'Upgrades', 'Vault', 'Codex'].forEach(p => {
          $('panel' + p).classList.toggle('hidden', p.toLowerCase() !== t);
        });
      });
    });

    $('btnSellAllStash').addEventListener('click', () => {
      if (!S.stash.length) return;
      let sum = 0;
      S.stash.forEach(st => { sum += itemMarketVal(st.relicId); });
      S.stash = [];
      S.cash += sum;
      saveState();
      SFX.play('cash', 0.75);
      renderHideout();
    });

    $('btnClaimDaily').addEventListener('click', () => {
      const today = new Date().toISOString().slice(0, 10);
      if (S.lastDailyDate === today) return;
      const reward = 35000 + S.dailyStreak * 25000;
      S.cash += reward;
      S.dailyStreak++;
      S.lastDailyDate = today;
      saveState();
      SFX.play('jackpot', 0.7);
      renderHideout();
    });

    // Mobile virtual joystick
    const pad = $('touchPad'), knob = $('touchKnob');
    const handleTouch = (e) => {
      e.preventDefault();
      const t = e.touches[0];
      const rect = pad.getBoundingClientRect();
      const dx = t.clientX - (rect.left + rect.width / 2);
      const dy = t.clientY - (rect.top + rect.height / 2);
      const maxR = rect.width * 0.42;
      const d = Math.min(maxR, Math.hypot(dx, dy));
      const ang = Math.atan2(dy, dx);
      touchVec.x = (d / maxR) * Math.cos(ang);
      touchVec.y = (d / maxR) * Math.sin(ang);
      touchVec.active = true;
      knob.style.transform = `translate(calc(-50% + ${Math.cos(ang) * d}px), calc(-50% + ${Math.sin(ang) * d}px))`;
    };
    pad.addEventListener('touchstart', handleTouch, { passive: false });
    pad.addEventListener('touchmove', handleTouch, { passive: false });
    pad.addEventListener('touchend', () => {
      touchVec.active = false; touchVec.x = 0; touchVec.y = 0;
      knob.style.transform = 'translate(-50%, -50%)';
    });

    // Click crate directly on canvas
    canvas.addEventListener('click', () => {
      if (mode === 'RAID') interactNearestCrate();
    });
  }

  // ---------------- BOOT ----------------
  CG.init();
  syncContainerDims();
  bindEvents();
  renderHideout();
  renderContainers();
  requestAnimationFrame(loop);
})();
