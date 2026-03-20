/* ═══════════════════════════════════════════════════════════
   ADDIS TYCOON — Complete Game Engine
   ═══════════════════════════════════════════════════════════ */

(function() {
  'use strict';

  // ─── BUSINESS DATA ───
  const BUSINESSES = [
    { id: 0, name: 'Street Coffee Cart',   icon: '\u2615',     baseCost: 50,          baseIncome: 1,        managerCost: 500 },
    { id: 1, name: 'Spice Market Stall',   icon: '\uD83C\uDF36', baseCost: 500,       baseIncome: 8,        managerCost: 5000 },
    { id: 2, name: 'Rooftop Restaurant',   icon: '\uD83C\uDF7D', baseCost: 5000,      baseIncome: 60,       managerCost: 50000 },
    { id: 3, name: 'Boutique Hotel',        icon: '\uD83C\uDFE8', baseCost: 50000,     baseIncome: 500,      managerCost: 500000 },
    { id: 4, name: 'City Shopping Mall',    icon: '\uD83C\uDFEC', baseCost: 500000,    baseIncome: 4000,     managerCost: 5000000 },
    { id: 5, name: 'Tech Startup HQ',      icon: '\uD83D\uDCBB', baseCost: 5000000,   baseIncome: 30000,    managerCost: 50000000 },
    { id: 6, name: 'International Airport', icon: '\u2708\uFE0F', baseCost: 50000000,  baseIncome: 200000,   managerCost: 500000000 },
    { id: 7, name: 'Golden Skyscraper',     icon: '\uD83C\uDFD9', baseCost: 500000000, baseIncome: 1500000,  managerCost: 5000000000 }
  ];

  // ─── ACHIEVEMENT DATA ───
  const ACHIEVEMENTS = [
    { id: 'first_tap',       name: 'First Tap',           desc: 'Tap for the first time',             icon: '\uD83D\uDC46', check: s => s.totalTaps >= 1, reward: 10 },
    { id: 'tap_100',         name: 'Tap Master',           desc: 'Tap 100 times',                      icon: '\uD83D\uDCAA', check: s => s.totalTaps >= 100, reward: 100 },
    { id: 'tap_1000',        name: 'Tap Legend',           desc: 'Tap 1,000 times',                    icon: '\u26A1',       check: s => s.totalTaps >= 1000, reward: 1000 },
    { id: 'tap_10000',       name: 'Tap God',              desc: 'Tap 10,000 times',                   icon: '\uD83D\uDD25', check: s => s.totalTaps >= 10000, reward: 10000 },
    { id: 'first_business',  name: 'Entrepreneur',         desc: 'Buy your first business',            icon: '\uD83C\uDFEA', check: s => s.totalBusinesses >= 1, reward: 50 },
    { id: 'all_businesses',  name: 'Mogul',                desc: 'Own all 8 business types',           icon: '\uD83D\uDC51', check: s => s.ownedTypes >= 8, reward: 100000 },
    { id: 'first_manager',   name: 'Delegator',            desc: 'Hire your first manager',            icon: '\uD83D\uDC68\u200D\uD83D\uDCBC', check: s => s.totalManagers >= 1, reward: 500 },
    { id: 'all_managers',    name: 'CEO',                  desc: 'Hire all managers',                  icon: '\uD83C\uDFC6', check: s => s.totalManagers >= 8, reward: 500000 },
    { id: 'earn_1k',         name: 'Thousandaire',         desc: 'Earn a total of 1,000 coins',        icon: '\uD83D\uDCB0', check: s => s.totalEarned >= 1000, reward: 100 },
    { id: 'earn_1m',         name: 'First Million!',       desc: 'Earn a total of 1,000,000 coins',    icon: '\uD83C\uDF89', check: s => s.totalEarned >= 1000000, reward: 10000 },
    { id: 'earn_1b',         name: 'Billionaire',          desc: 'Earn a total of 1,000,000,000 coins',icon: '\uD83D\uDC8E', check: s => s.totalEarned >= 1000000000, reward: 1000000 },
    { id: 'earn_1t',         name: 'Trillionaire',         desc: 'Earn a total of 1T coins',           icon: '\uD83C\uDF1F', check: s => s.totalEarned >= 1000000000000, reward: 100000000 },
    { id: 'prestige_1',      name: 'Legend',               desc: 'Prestige for the first time',        icon: '\u2B50',       check: s => s.prestigeCount >= 1, reward: 0 },
    { id: 'prestige_5',      name: 'Eternal Legend',       desc: 'Prestige 5 times',                   icon: '\uD83C\uDF1F', check: s => s.prestigeCount >= 5, reward: 0 },
    { id: 'upgrade_10',      name: 'Upgrader',             desc: 'Purchase 10 upgrades',               icon: '\u2B06\uFE0F', check: s => s.totalUpgrades >= 10, reward: 5000 },
    { id: 'upgrade_50',      name: 'Maxed Out',            desc: 'Purchase 50 upgrades',               icon: '\uD83D\uDE80', check: s => s.totalUpgrades >= 50, reward: 500000 }
  ];

  // ─── DAILY BONUS AMOUNTS ───
  const DAILY_REWARDS = [100, 200, 500, 1000, 2000, 5000, 10000];

  // ─── MILESTONE THRESHOLDS ───
  const MILESTONES = [
    { amount: 1000,          title: '\uD83C\uDF89 Thousandaire!',    text: 'You earned your first 1,000 coins!' },
    { amount: 1000000,       title: '\uD83C\uDF89 First Million!',   text: 'You\'re a millionaire!' },
    { amount: 1000000000,    title: '\uD83D\uDC8E Billionaire!',     text: 'A billion coins! Incredible!' },
    { amount: 1000000000000, title: '\uD83C\uDF1F Trillionaire!',    text: 'ONE TRILLION coins! You\'re unstoppable!' }
  ];

  // ─── WEEKLY CHALLENGE ───
  const WEEKLY_TARGET = 1000000;

  // ─── GAME STATE ───
  let state = getDefaultState();

  function getDefaultState() {
    return {
      coins: 0,
      totalEarned: 0,
      totalTaps: 0,
      tapValue: 1,
      businesses: BUSINESSES.map(b => ({
        id: b.id,
        owned: 0,
        level: 1,
        hasManager: false
      })),
      upgrades: {},
      achievements: {},
      prestigeCount: 0,
      prestigeMultiplier: 1,
      lastSave: Date.now(),
      lastOnline: Date.now(),
      dailyStreak: 0,
      lastDailyClaimDate: null,
      dailyClaimedDays: [],
      weeklyEarned: 0,
      weeklyStartDate: null,
      weeklyCompleted: false,
      milestonesShown: [],
      surgeBusiness: -1,
      surgeEndTime: 0,
      boostEndTime: 0,
      totalBusinesses: 0,
      totalManagers: 0,
      totalUpgrades: 0,
      ownedTypes: 0,
      firstSession: true,
      lastInterstitialTime: 0,
      lastAlmostThereTime: 0,
      settings: {
        sound: true,
        music: true,
        notifications: true
      }
    };
  }

  // ─── FORMATTING ───
  function formatNumber(n) {
    if (n < 0) return '-' + formatNumber(-n);
    if (n < 1000) return Math.floor(n).toLocaleString();
    const suffixes = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc'];
    let tier = 0;
    let scaled = n;
    while (scaled >= 1000 && tier < suffixes.length - 1) {
      scaled /= 1000;
      tier++;
    }
    if (scaled >= 100) return Math.floor(scaled) + suffixes[tier];
    if (scaled >= 10) return scaled.toFixed(1) + suffixes[tier];
    return scaled.toFixed(2) + suffixes[tier];
  }

  // ─── INCOME CALCULATIONS ───
  function getBusinessIncome(bizIndex) {
    const biz = state.businesses[bizIndex];
    const base = BUSINESSES[bizIndex].baseIncome;
    if (biz.owned <= 0) return 0;
    let income = base * biz.owned * Math.pow(2, biz.level - 1);
    // Prestige multiplier
    income *= state.prestigeMultiplier;
    // Surge multiplier
    if (state.surgeBusiness === bizIndex && Date.now() < state.surgeEndTime) {
      income *= 10;
    }
    // 2x boost
    if (Date.now() < state.boostEndTime) {
      income *= 2;
    }
    return income;
  }

  function getTotalIncomePerSec() {
    let total = 0;
    for (let i = 0; i < 8; i++) {
      if (state.businesses[i].owned > 0 && state.businesses[i].hasManager) {
        total += getBusinessIncome(i);
      }
    }
    return total;
  }

  function getBusinessCost(bizIndex) {
    const base = BUSINESSES[bizIndex].baseCost;
    const owned = state.businesses[bizIndex].owned;
    return Math.floor(base * Math.pow(1.15, owned));
  }

  function getUpgradeCost(bizIndex, currentLevel) {
    const base = BUSINESSES[bizIndex].baseCost;
    return Math.floor(base * 10 * Math.pow(3, currentLevel - 1));
  }

  function getTapValue() {
    let val = state.tapValue;
    val *= state.prestigeMultiplier;
    if (Date.now() < state.boostEndTime) val *= 2;
    return val;
  }

  // ─── PARTICLE SYSTEM ───
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  class Particle {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.vx = (Math.random() - 0.5) * 6;
      this.vy = -Math.random() * 8 - 4;
      this.gravity = 0.25;
      this.life = 1;
      this.decay = 0.015 + Math.random() * 0.01;
      this.size = 4 + Math.random() * 6;
      this.rotation = Math.random() * Math.PI * 2;
      this.rotationSpeed = (Math.random() - 0.5) * 0.2;
      const colors = ['#F5C542', '#D4890A', '#FFD700', '#FFA500', '#FFEC80'];
      this.color = colors[Math.floor(Math.random() * colors.length)];
    }
    update() {
      this.vy += this.gravity;
      this.x += this.vx;
      this.y += this.vy;
      this.life -= this.decay;
      this.rotation += this.rotationSpeed;
    }
    draw(ctx) {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation);
      ctx.globalAlpha = this.life;
      ctx.fillStyle = this.color;
      // Draw a coin shape
      ctx.beginPath();
      ctx.ellipse(0, 0, this.size, this.size * 0.7, 0, 0, Math.PI * 2);
      ctx.fill();
      // Inner circle
      ctx.fillStyle = 'rgba(255,255,255,0.3)';
      ctx.beginPath();
      ctx.ellipse(0, 0, this.size * 0.5, this.size * 0.35, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function spawnParticles(x, y, count) {
    for (let i = 0; i < count; i++) {
      particles.push(new Particle(x, y));
    }
  }

  function spawnConfetti() {
    const container = document.getElementById('confettiContainer');
    container.innerHTML = '';
    const colors = ['#F5C542', '#D4890A', '#C75B39', '#5BA4CF', '#4CAF50', '#E53935', '#9C27B0', '#FF8C42'];
    for (let i = 0; i < 60; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = Math.random() * 100 + '%';
      piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      piece.style.animationDelay = Math.random() * 0.5 + 's';
      piece.style.animationDuration = (2 + Math.random() * 2) + 's';
      piece.style.width = (6 + Math.random() * 8) + 'px';
      piece.style.height = (6 + Math.random() * 8) + 'px';
      piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      container.appendChild(piece);
    }
    setTimeout(() => { container.innerHTML = ''; }, 4000);
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter(p => p.life > 0);
    particles.forEach(p => {
      p.update();
      p.draw(ctx);
    });
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  // ─── FLOATING TAP NUMBER ───
  function showTapNumber(x, y, amount) {
    const el = document.createElement('div');
    el.className = 'tap-number';
    el.textContent = '+' + formatNumber(amount);
    el.style.left = (x - 30) + 'px';
    el.style.top = (y - 20) + 'px';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 800);
  }

  // ─── TAP HANDLER ───
  const tapCircle = document.getElementById('tapCircle');
  tapCircle.addEventListener('pointerdown', function(e) {
    e.preventDefault();
    const val = getTapValue();
    state.coins += val;
    state.totalEarned += val;
    state.totalTaps++;
    state.weeklyEarned += val;

    // Particles
    const rect = tapCircle.getBoundingClientRect();
    const cx = e.clientX || (rect.left + rect.width / 2);
    const cy = e.clientY || (rect.top + rect.height / 2);
    spawnParticles(cx, cy, 5);
    showTapNumber(cx, cy, val);

    updateUI();
    checkAchievements();
    checkMilestones();
    resetIdleTimer();
  });

  // ─── NAVIGATION ───
  const navBtns = document.querySelectorAll('.nav-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  navBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const tabId = this.dataset.tab;
      navBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      tabPanels.forEach(p => p.classList.remove('active'));
      document.getElementById(tabId).classList.add('active');
      if (tabId === 'tabBusinesses') renderBusinesses();
      if (tabId === 'tabUpgrades') renderUpgrades();
      if (tabId === 'tabAchievements') renderAchievements();

      // Interstitial on tab switch (sometimes)
      maybeShowInterstitial('tab_switch');
    });
  });

  // ─── RENDER BUSINESSES ───
  function renderBusinesses() {
    const list = document.getElementById('businessList');
    list.innerHTML = '';
    BUSINESSES.forEach((biz, i) => {
      const s = state.businesses[i];
      const cost = getBusinessCost(i);
      const income = getBusinessIncome(i);
      const canAfford = state.coins >= cost;
      const managerCost = biz.managerCost;
      const canAffordManager = state.coins >= managerCost && s.owned > 0 && !s.hasManager;

      const card = document.createElement('div');
      card.className = 'business-card' + (s.owned > 0 ? ' owned' : '') + (s.owned > 0 && s.hasManager ? ' earning' : '');

      card.innerHTML = `
        <div class="business-icon">${biz.icon}</div>
        <div class="business-info">
          <div class="business-name">${biz.name}</div>
          <div class="business-earning">${s.owned > 0 ? formatNumber(income) + '/sec' : 'Not owned'}</div>
          <div class="business-level">Owned: ${s.owned} | Level: ${s.level}${s.hasManager ? ' | \uD83D\uDC68\u200D\uD83D\uDCBC Manager' : ''}</div>
        </div>
        <div class="business-actions">
          <button class="buy-btn" ${!canAfford ? 'disabled' : ''} data-buy="${i}">
            Buy ${formatNumber(cost)}
          </button>
          ${!s.hasManager && s.owned > 0 ? `<button class="manager-btn" ${!canAffordManager ? 'disabled' : ''} data-manager="${i}">Hire \uD83D\uDC68\u200D\uD83D\uDCBC ${formatNumber(managerCost)}</button>` : ''}
          ${s.hasManager ? '<span class="manager-btn hired">\uD83D\uDC68\u200D\uD83D\uDCBC Managed</span>' : ''}
        </div>
        <div class="business-progress" style="width: ${s.owned > 0 ? '100%' : '0%'}"></div>
      `;
      list.appendChild(card);
    });

    // Attach buy events
    list.querySelectorAll('[data-buy]').forEach(btn => {
      btn.addEventListener('click', function() {
        const idx = parseInt(this.dataset.buy);
        buyBusiness(idx);
      });
    });

    list.querySelectorAll('[data-manager]').forEach(btn => {
      btn.addEventListener('click', function() {
        const idx = parseInt(this.dataset.manager);
        hireManager(idx);
      });
    });
  }

  function buyBusiness(idx) {
    const cost = getBusinessCost(idx);
    if (state.coins < cost) return;
    state.coins -= cost;
    state.businesses[idx].owned++;
    state.totalBusinesses++;

    // Recalculate owned types
    state.ownedTypes = state.businesses.filter(b => b.owned > 0).length;

    updateSkyline();
    renderBusinesses();
    updateUI();
    checkAchievements();
    checkMilestones();
    checkAlmostThere();

    // Interstitial on business milestone
    if (state.businesses[idx].owned === 1) {
      maybeShowInterstitial('business_milestone');
    }
  }

  function hireManager(idx) {
    const cost = BUSINESSES[idx].managerCost;
    if (state.coins < cost || state.businesses[idx].owned <= 0) return;
    state.coins -= cost;
    state.businesses[idx].hasManager = true;
    state.totalManagers = state.businesses.filter(b => b.hasManager).length;
    renderBusinesses();
    updateUI();
    checkAchievements();
  }

  // ─── RENDER UPGRADES ───
  function renderUpgrades() {
    const list = document.getElementById('upgradeList');
    list.innerHTML = '';
    BUSINESSES.forEach((biz, i) => {
      const s = state.businesses[i];
      if (s.owned <= 0) return;
      const cost = getUpgradeCost(i, s.level);
      const canAfford = state.coins >= cost;

      const card = document.createElement('div');
      card.className = 'upgrade-card';
      card.innerHTML = `
        <div class="upgrade-icon">${biz.icon}</div>
        <div class="upgrade-info">
          <div class="upgrade-name">${biz.name} Lv.${s.level}</div>
          <div class="upgrade-desc">2\u00D7 income (${formatNumber(getBusinessIncome(i))} \u2192 ${formatNumber(getBusinessIncome(i) * 2)}/sec)</div>
        </div>
        <button class="upgrade-btn" ${!canAfford ? 'disabled' : ''} data-upgrade="${i}">
          ${formatNumber(cost)}
        </button>
      `;
      list.appendChild(card);
    });

    list.querySelectorAll('[data-upgrade]').forEach(btn => {
      btn.addEventListener('click', function() {
        const idx = parseInt(this.dataset.upgrade);
        purchaseUpgrade(idx);
      });
    });

    // Update prestige section
    updatePrestigeUI();
  }

  function purchaseUpgrade(idx) {
    const cost = getUpgradeCost(idx, state.businesses[idx].level);
    if (state.coins < cost) return;
    state.coins -= cost;
    state.businesses[idx].level++;
    state.totalUpgrades++;
    const key = idx + '_' + state.businesses[idx].level;
    state.upgrades[key] = true;
    renderUpgrades();
    updateUI();
    checkAchievements();
  }

  // ─── PRESTIGE ───
  function updatePrestigeUI() {
    const req = document.getElementById('prestigeRequirement');
    const btn = document.getElementById('btnPrestige');
    const minEarnings = 1000000000; // 1B to prestige
    if (state.totalEarned >= minEarnings) {
      req.textContent = 'You qualify! Total earned: ' + formatNumber(state.totalEarned);
      btn.disabled = false;
    } else {
      req.textContent = 'Earn ' + formatNumber(minEarnings) + ' total to unlock (you have ' + formatNumber(state.totalEarned) + ')';
      btn.disabled = true;
    }
  }

  document.getElementById('btnPrestige').addEventListener('click', function() {
    if (state.totalEarned < 1000000000) return;
    if (!confirm('Are you sure? This resets all progress but gives you a permanent 10\u00D7 multiplier!')) return;
    doPrestige();
  });

  function doPrestige(keepManagers) {
    state.prestigeCount++;
    state.prestigeMultiplier *= 10;
    const savedPrestige = state.prestigeCount;
    const savedMultiplier = state.prestigeMultiplier;
    const savedAchievements = state.achievements;
    const savedSettings = state.settings;
    const savedDailyStreak = state.dailyStreak;
    const savedLastDailyClaim = state.lastDailyClaimDate;
    const savedDailyClaimed = state.dailyClaimedDays;
    const savedMilestones = state.milestonesShown;
    const savedManagers = keepManagers ? state.businesses.map(b => b.hasManager) : null;

    state = getDefaultState();
    state.prestigeCount = savedPrestige;
    state.prestigeMultiplier = savedMultiplier;
    state.achievements = savedAchievements;
    state.settings = savedSettings;
    state.dailyStreak = savedDailyStreak;
    state.lastDailyClaimDate = savedLastDailyClaim;
    state.dailyClaimedDays = savedDailyClaimed;
    state.milestonesShown = savedMilestones;
    state.firstSession = false;

    if (savedManagers) {
      savedManagers.forEach((had, i) => {
        state.businesses[i].hasManager = had;
      });
      state.totalManagers = state.businesses.filter(b => b.hasManager).length;
    }

    updatePrestigeStars();
    updateSkyline();
    updateUI();
    renderBusinesses();
    renderUpgrades();
    saveGame();
    checkAchievements();

    // Show prestige ad modal
    showModal('modalPrestigeAd');
    maybeShowInterstitial('prestige');
  }

  function updatePrestigeStars() {
    const container = document.getElementById('prestigeStars');
    container.innerHTML = '';
    for (let i = 0; i < state.prestigeCount; i++) {
      const star = document.createElement('span');
      star.textContent = '\u2B50';
      star.style.filter = 'drop-shadow(0 0 4px rgba(245,197,66,0.6))';
      container.appendChild(star);
    }
  }

  // ─── PRESTIGE AD MODAL ───
  document.getElementById('btnPrestigeKeepManagers').addEventListener('click', function() {
    // Simulate ad watch — keep managers (already done in doPrestige if needed)
    // In real app, this would trigger an ad SDK
    hideModal('modalPrestigeAd');
    showNotification('Managers kept! \uD83D\uDC68\u200D\uD83D\uDCBC');
  });

  document.getElementById('btnPrestigeNoKeep').addEventListener('click', function() {
    hideModal('modalPrestigeAd');
  });

  // ─── SKYLINE ───
  function updateSkyline() {
    const container = document.getElementById('skylineBuildings');
    container.innerHTML = '';
    // Base silhouette heights for unowned buildings (ascending)
    const silhouetteHeights = [15, 20, 28, 35, 42, 52, 65, 80];
    BUSINESSES.forEach((biz, i) => {
      const s = state.businesses[i];
      const building = document.createElement('div');
      building.className = 'skyline-building' + (s.owned > 0 ? ' owned' : '');
      if (s.owned > 0) building.setAttribute('data-icon', biz.icon);

      // Height: silhouette when unowned, grows when owned
      let h;
      if (s.owned > 0) {
        h = silhouetteHeights[i] + Math.min(s.owned * 3 + s.level * 5, 90 - silhouetteHeights[i]);
      } else {
        h = silhouetteHeights[i];
      }
      building.style.height = h + '%';

      // Windows
      const windowGrid = document.createElement('div');
      windowGrid.className = 'window-grid';
      const numWindows = Math.min(Math.max(Math.floor(h / 8), 2), 12);
      for (let w = 0; w < numWindows; w++) {
        const win = document.createElement('div');
        win.className = 'window' + (Math.random() > 0.4 && s.owned > 0 ? ' lit' : '');
        win.style.animationDelay = (Math.random() * 4) + 's';
        windowGrid.appendChild(win);
      }
      building.appendChild(windowGrid);
      container.appendChild(building);
    });
  }

  // ─── ACHIEVEMENTS ───
  function renderAchievements() {
    const list = document.getElementById('achievementList');
    list.innerHTML = '';

    const stats = getAchievementStats();

    ACHIEVEMENTS.forEach(a => {
      const unlocked = state.achievements[a.id];
      const card = document.createElement('div');
      card.className = 'achievement-card' + (unlocked ? ' unlocked' : '');
      card.innerHTML = `
        <div class="achievement-badge">${a.icon}</div>
        <div class="achievement-info">
          <div class="achievement-name">${a.name}</div>
          <div class="achievement-desc">${a.desc}</div>
          ${a.reward > 0 ? `<div class="achievement-reward">${unlocked ? '\u2713 Claimed' : 'Reward: ' + formatNumber(a.reward) + ' coins'}</div>` : ''}
        </div>
      `;
      list.appendChild(card);
    });
  }

  function getAchievementStats() {
    return {
      totalTaps: state.totalTaps,
      totalBusinesses: state.totalBusinesses,
      totalManagers: state.totalManagers,
      totalEarned: state.totalEarned,
      prestigeCount: state.prestigeCount,
      totalUpgrades: state.totalUpgrades,
      ownedTypes: state.ownedTypes
    };
  }

  function checkAchievements() {
    const stats = getAchievementStats();
    ACHIEVEMENTS.forEach(a => {
      if (!state.achievements[a.id] && a.check(stats)) {
        state.achievements[a.id] = true;
        state.coins += a.reward;
        state.totalEarned += a.reward;
        showNotification('\uD83C\uDFC6 ' + a.name + ' unlocked!' + (a.reward > 0 ? ' +' + formatNumber(a.reward) : ''));
      }
    });
  }

  // ─── MILESTONES ───
  function checkMilestones() {
    MILESTONES.forEach(m => {
      if (state.totalEarned >= m.amount && !state.milestonesShown.includes(m.amount)) {
        state.milestonesShown.push(m.amount);
        showMilestone(m.title, m.text);
      }
    });
  }

  function showMilestone(title, text) {
    document.getElementById('milestoneTitle').textContent = title;
    document.getElementById('milestoneText').textContent = text;
    showModal('modalMilestone');
    spawnConfetti();
  }

  document.getElementById('btnCloseMilestone').addEventListener('click', function() {
    hideModal('modalMilestone');
  });

  // ─── OFFLINE EARNINGS ───
  function calculateOfflineEarnings() {
    const now = Date.now();
    const lastOnline = state.lastOnline || now;
    let elapsed = (now - lastOnline) / 1000; // seconds
    const maxOffline = 8 * 60 * 60; // 8 hours cap
    elapsed = Math.min(elapsed, maxOffline);

    if (elapsed < 10) return 0; // minimum 10 seconds away

    let totalIncome = 0;
    for (let i = 0; i < 8; i++) {
      if (state.businesses[i].owned > 0 && state.businesses[i].hasManager) {
        const base = BUSINESSES[i].baseIncome;
        const biz = state.businesses[i];
        let income = base * biz.owned * Math.pow(2, biz.level - 1);
        income *= state.prestigeMultiplier;
        totalIncome += income;
      }
    }

    return Math.floor(totalIncome * elapsed);
  }

  function showWelcomeBack(earnings) {
    if (earnings <= 0) return;
    document.getElementById('offlineEarnings').textContent = formatNumber(earnings);
    showModal('modalWelcomeBack');
  }

  document.getElementById('btnCollectNormal').addEventListener('click', function() {
    const earnings = calculateOfflineEarnings();
    state.coins += earnings;
    state.totalEarned += earnings;
    hideModal('modalWelcomeBack');
    updateUI();
    checkMilestones();

    // Show interstitial on reopen after 1+ hour
    const elapsed = (Date.now() - state.lastOnline) / 1000;
    if (elapsed > 3600) {
      maybeShowInterstitial('reopen');
    }
  });

  document.getElementById('btnCollectTriple').addEventListener('click', function() {
    const earnings = calculateOfflineEarnings();
    state.coins += earnings * 3;
    state.totalEarned += earnings * 3;
    hideModal('modalWelcomeBack');
    updateUI();
    checkMilestones();
    showNotification('3\u00D7 earnings collected! \uD83C\uDF89');
  });

  // ─── DAILY LOGIN ───
  function checkDailyLogin() {
    const today = new Date().toDateString();
    if (state.lastDailyClaimDate === today) return;

    // Show daily login modal
    renderDailyCalendar();
    showModal('modalDailyLogin');
  }

  function renderDailyCalendar() {
    const calendar = document.getElementById('dailyCalendar');
    calendar.innerHTML = '';

    const today = new Date().toDateString();
    const dayOfWeek = new Date().getDay(); // 0=Sun

    for (let i = 0; i < 7; i++) {
      const day = document.createElement('div');
      const claimed = state.dailyClaimedDays && state.dailyClaimedDays.includes(i);
      const isToday = i === dayOfWeek;
      day.className = 'daily-day' + (claimed ? ' claimed' : '') + (isToday && !claimed ? ' today' : '');
      day.innerHTML = `
        <div class="daily-day-num">D${i + 1}</div>
        <div class="daily-day-coins">${formatNumber(DAILY_REWARDS[i])}</div>
      `;
      calendar.appendChild(day);
    }

    const dayIdx = dayOfWeek;
    const reward = DAILY_REWARDS[Math.min(dayIdx, DAILY_REWARDS.length - 1)];
    document.getElementById('dailyRewardAmount').textContent = formatNumber(reward);
  }

  document.getElementById('btnClaimDaily').addEventListener('click', function() {
    claimDailyBonus(1);
  });

  document.getElementById('btnClaimDailyDouble').addEventListener('click', function() {
    claimDailyBonus(2);
    showNotification('Double daily bonus! \uD83C\uDF89');
  });

  function claimDailyBonus(multiplier) {
    const today = new Date().toDateString();
    const dayIdx = new Date().getDay();
    const reward = DAILY_REWARDS[Math.min(dayIdx, DAILY_REWARDS.length - 1)] * multiplier;

    state.coins += reward;
    state.totalEarned += reward;
    state.lastDailyClaimDate = today;
    state.dailyStreak++;
    if (!state.dailyClaimedDays) state.dailyClaimedDays = [];
    if (!state.dailyClaimedDays.includes(dayIdx)) {
      state.dailyClaimedDays.push(dayIdx);
    }

    hideModal('modalDailyLogin');
    updateUI();
    showNotification('Claimed ' + formatNumber(reward) + ' coins! \uD83C\uDF81');
  }

  // ─── MARKET SURGE ───
  function triggerMarketSurge() {
    // Pick a random owned business
    const ownedIdx = [];
    state.businesses.forEach((b, i) => {
      if (b.owned > 0) ownedIdx.push(i);
    });
    if (ownedIdx.length === 0) return;

    const idx = ownedIdx[Math.floor(Math.random() * ownedIdx.length)];
    state.surgeBusiness = idx;
    state.surgeEndTime = Date.now() + 5 * 60 * 1000; // 5 minutes

    document.getElementById('surgeText').textContent =
      '\uD83D\uDD25 Your ' + BUSINESSES[idx].name + ' is booming!';
    showModal('modalMarketSurge');

    updateSurgeIndicator();
  }

  document.getElementById('btnCloseSurge').addEventListener('click', function() {
    hideModal('modalMarketSurge');
  });

  function updateSurgeIndicator() {
    const indicator = document.getElementById('surgeIndicator');
    const timer = document.getElementById('surgeTimer');
    if (Date.now() < state.surgeEndTime) {
      indicator.classList.remove('hidden');
      const remaining = Math.max(0, state.surgeEndTime - Date.now());
      const mins = Math.floor(remaining / 60000);
      const secs = Math.floor((remaining % 60000) / 1000);
      timer.textContent = mins + ':' + String(secs).padStart(2, '0');
    } else {
      indicator.classList.add('hidden');
      state.surgeBusiness = -1;
    }
  }

  // Random surge: check every 2 minutes, 15% chance
  setInterval(() => {
    if (state.surgeBusiness < 0 || Date.now() >= state.surgeEndTime) {
      if (Math.random() < 0.15 && state.ownedTypes > 0) {
        triggerMarketSurge();
      }
    }
  }, 120000);

  // ─── WEEKLY CHALLENGE ───
  function initWeeklyChallenge() {
    const now = new Date();
    if (!state.weeklyStartDate || (now - new Date(state.weeklyStartDate)) > 7 * 24 * 60 * 60 * 1000) {
      state.weeklyStartDate = now.toISOString();
      state.weeklyEarned = 0;
      state.weeklyCompleted = false;
    }
    updateWeeklyUI();
  }

  function updateWeeklyUI() {
    const bar = document.getElementById('weeklyChallengeBar');
    if (state.weeklyCompleted) {
      bar.classList.add('hidden');
      return;
    }
    bar.classList.remove('hidden');
    const progress = Math.min(state.weeklyEarned / WEEKLY_TARGET, 1);
    document.getElementById('weeklyProgressFill').style.width = (progress * 100) + '%';
    document.getElementById('weeklyProgressText').textContent = Math.floor(progress * 100) + '%';
    document.getElementById('weeklyText').textContent = 'Earn ' + formatNumber(WEEKLY_TARGET) + ' this week';

    if (progress >= 1 && !state.weeklyCompleted) {
      state.weeklyCompleted = true;
      state.coins += 50000;
      state.totalEarned += 50000;
      showNotification('\uD83C\uDFC5 Weekly Challenge Complete! +50K coins!');
      bar.classList.add('hidden');
    }
  }

  // ─── 2x BOOST (REWARDED AD) ───
  document.getElementById('btnDoubleIncome').addEventListener('click', function() {
    // Simulate ad watch
    state.boostEndTime = Date.now() + 2 * 60 * 1000; // 2 minutes boost
    updateBoostIndicator();
    showNotification('\u26A1 2\u00D7 Income activated for 2 minutes!');
  });

  function updateBoostIndicator() {
    const indicator = document.getElementById('boostIndicator');
    const timer = document.getElementById('boostTimer');
    if (Date.now() < state.boostEndTime) {
      indicator.classList.remove('hidden');
      const remaining = Math.max(0, state.boostEndTime - Date.now());
      const mins = Math.floor(remaining / 60000);
      const secs = Math.floor((remaining % 60000) / 1000);
      timer.textContent = mins + ':' + String(secs).padStart(2, '0');
    } else {
      indicator.classList.add('hidden');
    }
  }

  // ─── ALMOST THERE AD PROMPT ───
  function checkAlmostThere() {
    // Find the next unaffordable business
    const now = Date.now();
    if (now - state.lastAlmostThereTime < 120000) return; // Cooldown: 2 min

    for (let i = 0; i < 8; i++) {
      const cost = getBusinessCost(i);
      if (state.coins < cost && state.coins >= cost * 0.8) {
        document.getElementById('almostThereText').textContent =
          'You\'re ' + Math.floor((state.coins / cost) * 100) + '% to affording ' + BUSINESSES[i].name + '!';
        showModal('modalAlmostThere');
        state.lastAlmostThereTime = now;
        return;
      }
    }
  }

  document.getElementById('btnAlmostThereAd').addEventListener('click', function() {
    // Simulate ad: give 20% boost (of next business cost)
    for (let i = 0; i < 8; i++) {
      const cost = getBusinessCost(i);
      if (state.coins < cost) {
        const boost = Math.floor(cost * 0.2);
        state.coins += boost;
        state.totalEarned += boost;
        showNotification('+' + formatNumber(boost) + ' boost! \uD83D\uDCAA');
        break;
      }
    }
    hideModal('modalAlmostThere');
    updateUI();
  });

  document.getElementById('btnAlmostThereClose').addEventListener('click', function() {
    hideModal('modalAlmostThere');
  });

  // ─── INTERSTITIAL ADS ───
  function maybeShowInterstitial(trigger) {
    const now = Date.now();
    if (now - state.lastInterstitialTime < 180000) return; // 3 min cooldown

    if (trigger === 'business_milestone' || trigger === 'prestige' || trigger === 'reopen') {
      state.lastInterstitialTime = now;
      showModal('modalInterstitial');
      let countdown = 5;
      const countdownEl = document.getElementById('interstitialCountdown');
      const closeBtn = document.getElementById('btnCloseInterstitial');
      closeBtn.disabled = true;
      countdownEl.textContent = countdown;

      const timer = setInterval(() => {
        countdown--;
        countdownEl.textContent = countdown;
        if (countdown <= 0) {
          clearInterval(timer);
          closeBtn.disabled = false;
        }
      }, 1000);
    }
  }

  document.getElementById('btnCloseInterstitial').addEventListener('click', function() {
    hideModal('modalInterstitial');
  });

  // ─── BANNER AD (idle) ───
  let idleTimer = null;
  function resetIdleTimer() {
    document.getElementById('bannerAd').classList.add('hidden');
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      document.getElementById('bannerAd').classList.remove('hidden');
    }, 15000); // Show after 15s idle
  }
  resetIdleTimer();

  // ─── SHOP BUTTONS ───
  document.querySelectorAll('.shop-buy-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      showNotification('Payment will be handled by your app store \uD83D\uDED2');
    });
  });

  document.querySelectorAll('.settings-buy').forEach(btn => {
    btn.addEventListener('click', function() {
      showNotification('Payment will be handled by your app store \uD83D\uDED2');
    });
  });

  // ─── SETTINGS ───
  document.getElementById('toggleSound').addEventListener('change', function() {
    state.settings.sound = this.checked;
  });

  document.getElementById('toggleMusic').addEventListener('change', function() {
    state.settings.music = this.checked;
  });

  document.getElementById('toggleNotifications').addEventListener('change', function() {
    state.settings.notifications = this.checked;
  });

  document.getElementById('btnResetGame').addEventListener('click', function() {
    if (confirm('Are you sure you want to reset ALL game progress? This cannot be undone!')) {
      localStorage.removeItem('addisTycoonSave');
      state = getDefaultState();
      updateUI();
      updateSkyline();
      updatePrestigeStars();
      renderBusinesses();
      renderUpgrades();
      renderAchievements();
      showNotification('Game reset! Starting fresh.');
    }
  });

  // ─── MODAL HELPERS ───
  function showModal(id) {
    document.getElementById(id).classList.remove('hidden');
  }

  function hideModal(id) {
    document.getElementById(id).classList.add('hidden');
  }

  // Close modals on overlay click
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', function() {
      this.parentElement.classList.add('hidden');
    });
  });

  // ─── NOTIFICATION TOAST ───
  function showNotification(text) {
    const toast = document.createElement('div');
    toast.style.cssText = `
      position: fixed;
      top: 60px;
      left: 50%;
      transform: translateX(-50%);
      background: rgba(42, 26, 13, 0.95);
      border: 1px solid var(--amber);
      border-radius: 12px;
      padding: 10px 20px;
      color: #FFF5E6;
      font-size: 14px;
      font-weight: 600;
      z-index: 3000;
      max-width: 90%;
      text-align: center;
      animation: modalSlideIn 0.3s ease;
      pointer-events: none;
      border-color: #D4890A;
    `;
    toast.textContent = text;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.transition = 'opacity 0.3s';
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }, 2500);
  }

  // ─── UPDATE UI ───
  function updateUI() {
    document.getElementById('coinCount').textContent = formatNumber(state.coins);
    document.getElementById('incomePerSec').textContent = formatNumber(getTotalIncomePerSec()) + '/sec';

    // Tap value display
    const tapVal = getTapValue();
    const tapMult = document.getElementById('tapMultiplierDisplay');
    if (tapVal > 1) {
      tapMult.textContent = 'Tap: +' + formatNumber(tapVal) + ' per tap';
    } else {
      tapMult.textContent = '';
    }

    // Weekly challenge
    updateWeeklyUI();
  }

  // ─── GAME LOOP (income tick every second) ───
  let lastTick = Date.now();
  function gameTick() {
    const now = Date.now();
    const delta = (now - lastTick) / 1000;
    lastTick = now;

    // Auto-income from managed businesses
    let earned = 0;
    for (let i = 0; i < 8; i++) {
      const biz = state.businesses[i];
      if (biz.owned > 0 && biz.hasManager) {
        const income = getBusinessIncome(i) * delta;
        earned += income;
      }
    }

    if (earned > 0) {
      state.coins += earned;
      state.totalEarned += earned;
      state.weeklyEarned += earned;
      updateUI();
      checkMilestones();
    }

    // Update indicators
    updateSurgeIndicator();
    updateBoostIndicator();
  }

  setInterval(gameTick, 100); // 10 ticks per second for smooth updates

  // ─── AUTO SAVE ───
  function saveGame() {
    state.lastSave = Date.now();
    state.lastOnline = Date.now();
    try {
      localStorage.setItem('addisTycoonSave', JSON.stringify(state));
    } catch (e) {
      // Storage full or unavailable
    }
  }

  function loadGame() {
    try {
      const saved = localStorage.getItem('addisTycoonSave');
      if (saved) {
        const loaded = JSON.parse(saved);
        // Merge with defaults to handle new fields
        const defaults = getDefaultState();
        state = Object.assign({}, defaults, loaded);
        // Ensure nested objects
        state.businesses = loaded.businesses || defaults.businesses;
        state.upgrades = loaded.upgrades || defaults.upgrades;
        state.achievements = loaded.achievements || defaults.achievements;
        state.settings = Object.assign({}, defaults.settings, loaded.settings || {});
        if (!state.milestonesShown) state.milestonesShown = [];
        if (!state.dailyClaimedDays) state.dailyClaimedDays = [];

        // Recalculate derived stats
        state.totalManagers = state.businesses.filter(b => b.hasManager).length;
        state.ownedTypes = state.businesses.filter(b => b.owned > 0).length;
        state.totalBusinesses = state.businesses.reduce((sum, b) => sum + b.owned, 0);

        return true;
      }
    } catch (e) {
      // Corrupted save
    }
    return false;
  }

  // Auto-save every 30 seconds
  setInterval(saveGame, 30000);

  // Save on page hide
  document.addEventListener('visibilitychange', function() {
    if (document.visibilityState === 'hidden') {
      saveGame();
    }
  });

  // ─── INITIALIZATION ───
  function init() {
    const hadSave = loadGame();

    // Update all UI
    updateUI();
    updateSkyline();
    updatePrestigeStars();
    renderBusinesses();
    initWeeklyChallenge();

    // Apply settings
    document.getElementById('toggleSound').checked = state.settings.sound;
    document.getElementById('toggleMusic').checked = state.settings.music;
    document.getElementById('toggleNotifications').checked = state.settings.notifications;

    if (hadSave) {
      // Calculate offline earnings
      const earnings = calculateOfflineEarnings();
      if (earnings > 0) {
        showWelcomeBack(earnings);
      } else {
        // Check daily login
        checkDailyLogin();
      }
    } else {
      // First time: show daily login after a brief delay
      state.firstSession = true;
      setTimeout(checkDailyLogin, 1500);
    }

    // Hide starter pack after day 1 (simple check)
    if (hadSave && state.totalTaps > 100) {
      const starterPack = document.getElementById('starterPackBanner');
      if (starterPack) starterPack.style.display = 'none';
    }
  }

  init();

})();
