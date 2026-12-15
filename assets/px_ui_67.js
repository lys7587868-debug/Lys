/* px_ui_67.js — 67 Procedural Pixel Art Icons (18 UI + 17 Vũ khí + 4 Giáp + 4 Phù + Hồ Lô Đại Thánh + 23 Cá/Đồ câu)
   + Chuyển đổi chế độ Icon (Pixel Art <-> Giao diện Cũ) lưu trong localStorage['thdd_icon_style'] */
(function(){
  const STYLE_KEY = 'thdd_icon_style';

  window.isPxIconMode = function() {
    try {
      const v = localStorage.getItem(STYLE_KEY);
      return v !== 'classic';
    } catch (e) {
      return true;
    }
  };

  window.setPxIconMode = function(on) {
    try {
      localStorage.setItem(STYLE_KEY, on ? 'pixel' : 'classic');
    } catch (e) {}
    try {
      if (typeof initIcons === 'function') initIcons();
    } catch (e) {}
    try {
      const ft = document.getElementById('ftBtn');
      if (ft) {
        ft.innerHTML = (window.isPxIconMode() && window.PX_ICONS && typeof window.PX_ICONS.animHtml === 'function')
          ? window.PX_ICONS.animHtml('shd_main', 48, 48, 32, 'display:block;pointer-events:none;')
          : '🌀';
      }
    } catch (e) {}
    try {
      const act = document.getElementById('actBtn');
      if (act && act.dataset && act.dataset.ic && typeof icoBtn === 'function') {
        icoBtn(act, act.dataset.ic, act.dataset.l || '');
      }
    } catch (e) {}
    try {
      if (window.HL && window.HL.btn) window.HL.btn.dataset.k = '';
      if (typeof hlTick === 'function') hlTick();
    } catch (e) {}
    try {
      const qp = document.getElementById('qpBtn');
      if (qp) qp.dataset.k = '';
      if (typeof qpTick === 'function') qpTick();
    } catch (e) {}
    try {
      if (typeof window.syncMobileHudBtns === 'function') window.syncMobileHudBtns();
    } catch (e) {}
    try {
      const tr = document.getElementById('train');
      if (tr && tr.style.display === 'flex' && typeof renderProfile === 'function') renderProfile();
    } catch (e) {}
  };

  function px(x, ix, iy, col) {
    if (ix < 0 || iy < 0 || ix >= x.canvas.width || iy >= x.canvas.height) return;
    x.fillStyle = col;
    x.fillRect(ix | 0, iy | 0, 1, 1);
  }
  function rect(x, ix, iy, w, h, col) {
    x.fillStyle = col;
    x.fillRect(ix | 0, iy | 0, w | 0, h | 0);
  }
  function line(x, x0, y0, x1, y1, col) {
    x0 |= 0; y0 |= 0; x1 |= 0; y1 |= 0;
    let dx = Math.abs(x1 - x0), sx = x0 < x1 ? 1 : -1;
    let dy = -Math.abs(y1 - y0), sy = y0 < y1 ? 1 : -1;
    let err = dx + dy;
    while (true) {
      px(x, x0, y0, col);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * err;
      if (e2 >= dy) { err += dy; x0 += sx; }
      if (e2 <= dx) { err += dx; y0 += sy; }
    }
  }
  function outline(c, x, olCol) {
    const w = c.width, h = c.height, d = x.getImageData(0, 0, w, h).data, toOl = [];
    const a = (ix, iy) => (ix >= 0 && iy >= 0 && ix < w && iy < h) ? d[(iy * w + ix) * 4 + 3] : 0;
    for (let y = 0; y < h; y++) {
      for (let X = 0; X < w; X++) {
        if (a(X, y) === 0 && (a(X - 1, y) > 128 || a(X + 1, y) > 128 || a(X, y - 1) > 128 || a(X, y + 1) > 128)) {
          toOl.push([X, y]);
        }
      }
    }
    x.fillStyle = olCol || '#141628';
    for (let i = 0; i < toOl.length; i++) x.fillRect(toOl[i][0], toOl[i][1], 1, 1);
  }
  function drawGrid(x, rows, pal) {
    for (let y = 0; y < rows.length; y++) {
      const r = rows[y];
      for (let X = 0; X < r.length; X++) {
        const ch = r[X];
        if (ch !== '.' && pal[ch]) px(x, X, y, pal[ch]);
      }
    }
  }

  function drawSword(x, cHi, cMid, cDk, cGd, cGdDk, cHilt, cGem, style) {
    for (let i = 0; i <= 11; i++) {
      const bx = 19 - i, by = 3 + i;
      px(x, bx - 1, by, cHi);
      px(x, bx, by, '#ffffff');
      px(x, bx + 1, by, cMid);
      px(x, bx, by + 1, cMid);
      px(x, bx + 1, by + 1, cDk);
    }
    px(x, 20, 2, '#ffffff'); px(x, 20, 3, cHi); px(x, 21, 3, cMid); px(x, 20, 4, cDk);
    line(x, 5, 11, 12, 18, cGd);
    line(x, 5, 12, 11, 18, cGdDk);
    px(x, 4, 11, '#ffffff'); px(x, 12, 19, cGdDk);
    line(x, 4, 19, 7, 16, cHilt);
    line(x, 5, 19, 8, 16, cHilt);
    px(x, 5, 18, cGdDk); px(x, 6, 17, cGdDk);
    rect(x, 3, 19, 2, 2, cGd); px(x, 3, 19, '#ffffff');
    if (cGem) { px(x, 8, 15, cGem); px(x, 9, 14, '#ffffff'); }

    if (style === 'wind') { px(x, 12, 4, '#a7f3d0'); px(x, 14, 3, '#6ee7b7'); px(x, 16, 3, '#ffffff'); px(x, 19, 8, '#a7f3d0'); px(x, 17, 10, '#34d399'); }
    else if (style === 'bolt') { px(x, 12, 5, '#fef08a'); px(x, 14, 6, '#fde047'); px(x, 11, 7, '#ffffff'); px(x, 16, 2, '#fde047'); px(x, 20, 7, '#facc15'); }
    else if (style === 'dragon') { px(x, 15, 4, '#38bdf8'); px(x, 12, 7, '#7dd3fc'); px(x, 5, 10, '#fde047'); px(x, 13, 18, '#fde047'); }
    else if (style === 'gold') { px(x, 17, 1, '#ffffff'); px(x, 16, 2, '#fef08a'); px(x, 18, 2, '#fef08a'); px(x, 17, 3, '#fef08a'); }
    else if (style === 'satan') { px(x, 4, 9, '#991b1b'); px(x, 3, 8, '#ef4444'); px(x, 13, 19, '#991b1b'); px(x, 14, 20, '#ef4444'); px(x, 14, 7, '#facc15'); px(x, 11, 10, '#ef4444'); }
    else if (style === 'snake') { px(x, 13, 5, '#bef264'); px(x, 15, 7, '#a3e635'); px(x, 11, 8, '#bef264'); px(x, 19, 9, '#4ade80'); px(x, 19, 11, '#86efac'); }
    else if (style === 'fire') { px(x, 14, 3, '#fde047'); px(x, 16, 2, '#fb923c'); px(x, 20, 6, '#f97316'); px(x, 12, 6, '#fef08a'); px(x, 10, 9, '#fb923c'); }
    else if (style === 'whitedragon') { px(x, 15, 3, '#e0f2fe'); px(x, 13, 5, '#ffffff'); px(x, 19, 7, '#7dd3fc'); px(x, 15, 9, '#bae6fd'); }
    else if (style === 'void') { px(x, 15, 4, '#f0abfc'); px(x, 13, 6, '#f43f5e'); px(x, 11, 8, '#f0abfc'); px(x, 18, 1, '#fde047'); }
    else if (style === 'angel') { px(x, 4, 10, '#ffffff'); px(x, 3, 9, '#e0f2fe'); px(x, 3, 8, '#ffffff'); px(x, 12, 18, '#ffffff'); px(x, 13, 19, '#e0f2fe'); px(x, 14, 19, '#ffffff'); px(x, 16, 3, '#fef08a'); }
    else if (style === 'solar') { px(x, 15, 2, '#fef08a'); px(x, 17, 1, '#fde047'); px(x, 21, 5, '#fb923c'); px(x, 13, 4, '#fb923c'); px(x, 18, 8, '#fde047'); px(x, 11, 7, '#fef08a'); }
    else if (style === 'chaos') { px(x, 14, 4, '#fef08a'); px(x, 12, 6, '#38bdf8'); px(x, 18, 7, '#e879f9'); px(x, 19, 1, '#ffffff'); px(x, 21, 4, '#fde047'); px(x, 13, 2, '#c084fc'); }
  }

  function drawFish(x, hi, mid, dk, belly, fin, eyeCol, kind) {
    if (kind === 'small') {
      for (let X = 6; X <= 16; X++) {
        const h = X < 8 ? 2 : X < 13 ? 3 : X < 15 ? 2 : 1;
        for (let dy = -h; dy <= h; dy++) px(x, X, 12 + dy, dy < 0 ? hi : dy === 0 ? mid : belly);
      }
      px(x, 17, 11, fin); px(x, 18, 10, fin); px(x, 18, 11, fin); px(x, 17, 13, fin); px(x, 18, 14, fin); px(x, 18, 13, fin);
      px(x, 11, 8, fin); px(x, 12, 8, fin); px(x, 8, 11, eyeCol || '#0f172a'); px(x, 8, 10, '#ffffff');
      return;
    }
    for (let X = 5; X <= 16; X++) {
      const t = (X - 5) / 11, h = t < 0.18 ? 2 : t < 0.65 ? 4 : t < 0.85 ? 3 : 1;
      for (let dy = -h; dy <= h; dy++) px(x, X, 12 + dy, dy <= -2 ? hi : dy <= 0 ? mid : dy === h ? dk : belly);
    }
    px(x, 17, 10, fin); px(x, 18, 9, fin); px(x, 19, 9, fin); px(x, 18, 11, fin);
    px(x, 17, 14, fin); px(x, 18, 15, fin); px(x, 19, 15, fin); px(x, 18, 13, fin);
    px(x, 10, 7, fin); px(x, 11, 7, fin); px(x, 12, 7, fin); px(x, 11, 6, hi);
    px(x, 7, 11, eyeCol || '#0f172a'); px(x, 7, 10, '#ffffff');
  }

  /* 18 UI icons keyed identically to IC */
  const UI_DEFS = {
    train: x => drawGrid(x, [
      '........................','...........WW...........','...........YY...........',
      '..........YYYY..........','.........YYWWYY.........','.........YYWWYY.........',
      '........YYYWWYYY........','..CC...YYYYWWYYYY...CC..','...CCCCYYYYWWYYYYCCCC...',
      '....YYYYYYWWWWYYYYYY....','...YYYYYYWWWWWWYYYYYY...','....YYYYYYWWWWYYYYYY....',
      '.....GGGYYYYYYYYGGG.....','......GGGYYYYYYGGG......','.......GGYYGGYYGG.......',
      '......GGGYYGGYYGGG......','.....GGG.GG..GG.GGG.....','.....GG..........GG.....'
    ], { W: '#ffffff', Y: '#fde047', G: '#f59e0b', C: '#67e8f9' }),
    bag: x => drawGrid(x, [
      '........................','........................','.........GGGGGG.........',
      '........GLLLLLLG........','........G..RR..G........','........RRRRRRRR........',
      '.......GMMMMMMMMG.......','......GLLMMMMMMMDG......','.....GLLMMMMMMMMMDG.....',
      '.....GLMMMGGGGMMMDG.....','.....GLMMGYYYYGMMDG.....','.....GLMMGYWWYGMMDG.....',
      '.....GLMMMGGGGMMMDG.....','.....GMMMMMMMMMMMDG.....','.....GMMMMMMMMMMMDG.....',
      '......GDDDDDDDDDDG......','.......GGGGGGGGGG.......','........................'
    ], { G: '#78350f', L: '#d97706', M: '#b45309', D: '#92400e', R: '#ef4444', Y: '#fde047', W: '#ffffff' }),
    hero: x => drawGrid(x, [
      '........................','..........RRRR..........','.........RLLLLR.........',
      '........RRYYYYRR........','.......GSSSSSSSSG.......','......GSLLLLLLLLSG......',
      '.....GSLMMMMMMMMMSG.....','.....GSLMMYYYYMMMSG.....','.....GSMMMYWWYMMMSG.....',
      '.....GSMMDDKKDDMMSG.....','.....GSMMDKCCKDMMSG.....','......GSDDDDDDDDSG......',
      '.....GGSSSSSSSSSSGG.....','....GLLSSSSSSSSSSLLG....','....GDDDDDDDDDDDDDDG....',
      '.....GGGGGGGGGGGGGG.....','........................'
    ], { R: '#dc2626', L: '#fca5a5', Y: '#fde047', G: '#f59e0b', S: '#cbd5e1', M: '#94a3b8', D: '#475569', K: '#0f172a', C: '#38bdf8', W: '#ffffff' }),
    gift: x => drawGrid(x, [
      '........................','........................','......YYYY....YYYY......',
      '.....YWWWWY..YWWWWY.....','......YYYYYYYYYYYY......','....RRRRRRYYYYRRRRRR....',
      '....RLLLLLYWWYLLLLLR....','....RRRRRRYYYYRRRRRR....','.....RRRRRYYYYRRRRR.....',
      '.....RLLLLYYYYLLLLR.....','.....RMMMMYYYYMMMMR.....','.....RMMMMYYYYMMMMR.....',
      '.....RMMMMYYYYMMMMR.....','.....RDDDDYYYYDDDDR.....','.....RDDDDYYYYDDDDR.....',
      '......RRRRRRRRRRRR......','........................'
    ], { Y: '#fde047', W: '#ffffff', R: '#dc2626', L: '#f87171', M: '#ef4444', D: '#991b1b' }),
    paw: x => drawGrid(x, [
      '........................','........................','........GGG..GGG........',
      '.......GLLG..GLLG.......','....GGGGLLG..GLLGGGG....','...GLLGGMMG..GMMGGLLG...',
      '...GLLG.GG....GG.GLLG...','...GMMG..GGGGGG..GMMG...','....GG..GLLLLLLG..GG....',
      '.......GLLWWWWLLG.......','......GLLMMMMMMLLG......','......GLMMMMMMMMMG......',
      '......GMMMMMMMMMMG......','......GMDDDDDDDDMG......','.......GDDDDDDDDG.......',
      '........GGGGGGGG........','........................'
    ], { G: '#047857', L: '#6ee7b7', M: '#10b981', D: '#059669', W: '#d1fae5' }),
    chat: x => drawGrid(x, [
      '........................','........................','....BBBBBBBBBBBBBBBB....',
      '...BLLLLLLLLLLLLLLLLB...','..BLLWWWWWWWWWWWWWWLLB..','..BLWWWWWWWWWWWWWWWWLB..',
      '..BLWWYYWWYYWWYYWWWWLB..','..BLWWGGWWGGWWGGWWWWLB..','..BLWWWWWWWWWWWWWWWWLB..',
      '..BLMMMMMMMMMMMMMMMMMB..','...BMMMMMMMMMMMMMMMMB...','....BBBBBBMMBBBBBBBB....',
      '.......BBMMB............','......BMMB..............','.....BBB................',
      '........................'
    ], { B: '#0284c7', L: '#bae6fd', W: '#f0f9ff', M: '#7dd3fc', Y: '#fde047', G: '#f59e0b' }),
    cup: x => drawGrid(x, [
      '........................','........................','.....YYYYYYYYYYYYYY.....',
      '...GGYWWWWWWWWWWWWYGG...','..GYYGLLLLLLLLLLLLGYYG..','..GY.GLLMMRRRRMMLLG.YG..',
      '..GY.GLMMMRWWRMMMLG.YG..','...GGGLMMMRRRRMMMLGGG...',
      '......GMMMMMMMMMMG......','.......GDDDDDDDDG.......','........GGYYYYGG........',
      '..........GYYG..........','..........GYYG..........','........GGYYYYGG........',
      '.......BBBBBBBBBB.......','......BDDDDDDDDDDB......','........................'
    ], { Y: '#fde047', W: '#ffffff', L: '#fef08a', M: '#f59e0b', G: '#d97706', D: '#b45309', R: '#ef4444', B: '#78350f' }),
    medal: x => drawGrid(x, [
      '........................','.....RRRR......RRRR.....','.....RLLR......RLLR.....',
      '......RLLR....RLLR......','.......RLLR..RLLR.......','........RRRRRRRR........',
      '........GGGGGGGG........','......GGLLLLLLLLGG......','.....GLLMMYYYYMMLLG.....',
      '.....GLMMYWWWWYMMLG.....','.....GLMMYYYYYYMMLG.....','.....GLMMYWWWWYMMLG.....',
      '.....GLLMMYYYYMMLLG.....','......GDDDDDDDDDDG......','........GGGGGGGG........',
      '........................'
    ], { R: '#dc2626', L: '#f87171', G: '#b45309', Y: '#fde047', W: '#ffffff', M: '#f59e0b', D: '#d97706' }),
    sword: x => drawSword(x, '#e0f2fe', '#94a3b8', '#475569', '#fde047', '#b45309', '#78350f', '#ef4444', ''),
    fist: x => drawGrid(x, [
      '........................','........................','......GGGGGGGGGGGG......',
      '.....GLLGLLGLLGLLG......','.....GLMGLLGLLGLLG......','....GGMMGLLGLLGLLG......',
      '...GLLMMGGGGGGGGGG......','...GLMMMMMMMMMMMMG......','...GLMMMMLLLLMMMMG......',
      '....GMMMMMMMMMMMMG......','.....GDDDDDDDDDDG.......','......YYYYYYYYYY........',
      '......YWWWWWWWWY........','......YYYYYYYYYY........','.......RRRRRRRR.........',
      '........................'
    ], { G: '#92400e', L: '#fed7aa', M: '#fb923c', D: '#ea580c', Y: '#fde047', W: '#ffffff', R: '#dc2626' }),
    shield: x => drawGrid(x, [
      '........................','...........YY...........','......YYYYYYYYYYYY......',
      '....YYBBBBBBBBBBBBYY....','....YBLLLLLLLLLLLLBY....','....YBLMMMMYYMMMMLBY....',
      '....YBLMMMYWWYMMMLBY....','....YBLMMYYYYYYMMLBY....','....YBLMMMYWWYMMMLBY....',
      '.....YBMMMMYYMMMMBY.....','.....YBBMMMMMMMMBBY.....','......YBBDDDDDDBBY......',
      '.......YYBBDDDBBYY......','.........YYBBYY.........','...........YY...........'
    ], { Y: '#fde047', B: '#1d4ed8', L: '#93c5fd', M: '#3b82f6', D: '#1e40af', W: '#ffffff' }),
    flame: x => drawGrid(x, [
      '........................','...........RR...........','..........RRRR..........',
      '.........RROORR.........','........RROOOORR........','.......RROOYYOORR.......',
      '......RROOYYYYOORR......','.....RROOYYWWYYOORR.....','.....RROOYWWWWYOORR.....',
      '.....RROOYYWWYYOORR.....','.....RROOOYYYYOOORR.....','......RROOYYYYOORR......',
      '.......RROOOOOORR.......','........RRRRRRRR........','..........RRRR..........',
      '........................'
    ], { R: '#dc2626', O: '#f97316', Y: '#fde047', W: '#ffffff' }),
    speed: x => drawGrid(x, [
      '........................','........................','....YY........YY........',
      '....YWW.......YWW.......','....YWWW......YWWW......','....YWWYY.....YWWYY.....',
      '....YWWYYY....YWWYYY....','....YWWYYYY...YWWYYYY...','....YWWYYY....YWWYYY....',
      '....YWWYY.....YWWYY.....','....YWWW......YWWW......','....YWW.......YWW.......',
      '....YY........YY........','........................'
    ], { Y: '#f59e0b', W: '#fef08a' }),
    exit: x => drawGrid(x, [
      '........................','........................','....BBBBBBBBBB..........',
      '....BLLLLLLLLB..........','....BLDDDDDDLB..........','....BLD....DLB...RR.....',
      '....BLD....DLB...RRR....','....BLD..RRRRRRRRRRRR...',
      '....BLD..RLLLLLLLLLLRR..','....BLD..RRRRRRRRRRRR...',
      '....BLD....DLB...RRR....','....BLD....DLB...RR.....','....BLDDDDDDLB..........',
      '....BLLLLLLLLB..........','....BBBBBBBBBB..........'
    ], { B: '#78350f', L: '#d97706', D: '#451a03', R: '#ef4444' }),
    fish: x => {
      line(x, 4, 19, 15, 4, '#d97706'); line(x, 5, 19, 16, 4, '#fbbf24');
      line(x, 16, 5, 16, 14, '#e0f2fe');
      rect(x, 15, 13, 3, 2, '#ef4444'); rect(x, 15, 15, 3, 1, '#ffffff');
      rect(x, 10, 16, 5, 3, '#38bdf8'); px(x, 11, 16, '#bae6fd'); px(x, 10, 17, '#0f172a');
      px(x, 15, 15, '#0284c7'); px(x, 15, 19, '#0284c7');
    },
    hammer: x => {
      rect(x, 10, 4, 9, 5, '#94a3b8'); rect(x, 11, 4, 7, 2, '#e2e8f0'); px(x, 12, 4, '#ffffff');
      rect(x, 10, 8, 9, 1, '#475569'); rect(x, 13, 9, 3, 1, '#f59e0b');
      line(x, 13, 9, 5, 18, '#92400e'); line(x, 14, 9, 6, 18, '#d97706');
      rect(x, 4, 18, 2, 2, '#f59e0b');
    },
    gem: x => drawGrid(x, [
      '........................','........................','.......PPPPPPPPPP.......',
      '.....PPLLLLLLLLPP.......','....PPLWWWWLLLLPPP......','...PPLWWLLLLLLMMMPP.....',
      '...PPLLLLLLMMMMMMPP.....','....PPLLLMMMMMMDPP......','.....PPLMMMMMMDPP.......',
      '......PPMMMMMDPP........','.......PPMMMDPP.........','........PPMDPP..........',
      '.........PPDP...........','..........PP............'
    ], { P: '#86198f', L: '#f0abfc', W: '#ffffff', M: '#e879f9', D: '#a21caf' }),
    flag: x => drawGrid(x, [
      '........................','.....YY.................','.....YGY................',
      '.....GG.RRRRRRRRRRRR....','.....GG.RLLLLLLLLLLRR...','.....GG.RLMMYYYYMMLLR...',
      '.....GG.RLMMYWWYMMLR....','.....GG.RLMMYYYYMMLR....','.....GG.RMMMMMMMMMLRR...',
      '.....GG.RDDDDDDDDDDDR...','.....GG.RRRRRRRRRRRR....','.....GG.................',
      '.....GG.................','.....GG.................','.....GG.................',
      '....YYYY................'
    ], { Y: '#fde047', G: '#d97706', R: '#b91c1c', L: '#f87171', M: '#ef4444', D: '#991b1b', W: '#ffffff' })
  };

  /* 17 Weapons + 4 Armors + 4 Charms */
  const ITEM_DEFS = {
    'Thiết Kiếm': x => drawSword(x, '#e2e8f0', '#94a3b8', '#64748b', '#cbd5e1', '#475569', '#78350f', '#94a3b8', ''),
    'Thanh Phong Kiếm': x => drawSword(x, '#a7f3d0', '#34d399', '#059669', '#fbbf24', '#b45309', '#065f46', '#6ee7b7', 'wind'),
    'Tử Điện Kiếm': x => drawSword(x, '#e9d5ff', '#a855f7', '#6b21a8', '#fde047', '#ca8a04', '#3b0764', '#fef08a', 'bolt'),
    'Thiên Long Kiếm': x => drawSword(x, '#fef08a', '#f59e0b', '#b45309', '#38bdf8', '#0369a1', '#7c2d12', '#38bdf8', 'dragon'),
    'Kiếm Vàng': x => drawSword(x, '#fef9c3', '#facc15', '#ca8a04', '#f59e0b', '#92400e', '#78350f', '#ef4444', 'gold'),
    'Kiếm Của Satan': x => drawSword(x, '#fca5a5', '#ef4444', '#7f1d1d', '#374151', '#111827', '#450a0a', '#facc15', 'satan'),
    'Bích Độc Xà Kiếm': x => drawSword(x, '#bbf7d0', '#22c55e', '#15803d', '#a3e635', '#4d7c0f', '#14532d', '#bef264', 'snake'),
    'Hỏa Long Kiếm': x => drawSword(x, '#fed7aa', '#f97316', '#c2410c', '#facc15', '#b45309', '#7f1d1d', '#fef08a', 'fire'),
    'Bạch Thiên Long Kiếm': x => drawSword(x, '#ffffff', '#bae6fd', '#38bdf8', '#38bdf8', '#0284c7', '#1e3a8a', '#e0f2fe', 'whitedragon'),
    'Liềm Linh Hồn': x => {
      line(x, 5, 20, 15, 6, '#581c87'); line(x, 6, 20, 16, 6, '#7e22ce'); px(x, 16, 6, '#c084fc'); px(x, 15, 7, '#e9d5ff');
      [[14,5],[15,4],[17,4],[19,5],[20,7],[20,9],[19,11],[17,13],[16,13]].forEach(([a,b]) => px(x, a, b, '#dc2626'));
      [[15,5],[17,5],[18,6],[19,8],[18,10]].forEach(([a,b]) => px(x, a, b, '#fca5a5'));
      px(x, 15, 6, '#ef4444'); px(x, 16, 5, '#ffffff'); px(x, 13, 8, '#c084fc'); px(x, 12, 8, '#e9d5ff');
    },
    'Hàn Băng Thần Thương': x => {
      line(x, 4, 19, 14, 9, '#0369a1'); line(x, 5, 19, 15, 9, '#0284c7'); line(x, 12, 7, 16, 11, '#bae6fd');
      line(x, 14, 9, 20, 3, '#38bdf8'); line(x, 15, 9, 20, 4, '#7dd3fc'); line(x, 14, 8, 19, 3, '#e0f2fe');
      px(x, 20, 3, '#ffffff'); px(x, 17, 5, '#ffffff');
    },
    'Lôi Đình Kích': x => {
      line(x, 4, 20, 15, 9, '#1e3a8a'); line(x, 5, 20, 16, 9, '#2563eb');
      line(x, 15, 8, 20, 3, '#60a5fa'); line(x, 16, 8, 20, 4, '#93c5fd'); px(x, 20, 3, '#ffffff');
      rect(x, 10, 6, 4, 2, '#fde047'); px(x, 9, 7, '#fef08a'); px(x, 9, 9, '#facc15'); px(x, 10, 10, '#eab308');
      px(x, 16, 11, '#38bdf8'); px(x, 17, 12, '#7dd3fc');
    },
    'Gươm Vạn Kiếp': x => drawSword(x, '#f5d0fe', '#a855f7', '#4c1d95', '#f43f5e', '#9f1239', '#1e1b4b', '#f43f5e', 'void'),
    'Thiên Thần Kiếm': x => drawSword(x, '#ffffff', '#fef08a', '#eab308', '#fde047', '#ca8a04', '#1d4ed8', '#ffffff', 'angel'),
    'Hỏa Thần Kiếm': x => drawSword(x, '#fef08a', '#fb923c', '#ea580c', '#facc15', '#9a3412', '#7c2d12', '#ffffff', 'solar'),
    'Nhật Nguyệt Song Đao': x => {
      [[18,4],[19,5],[19,7],[18,9],[16,11],[14,13],[13,14]].forEach(([a,b]) => { px(x, a, b, '#fb923c'); px(x, a - 1, b, '#ea580c'); });
      px(x, 18, 5, '#fef08a'); px(x, 17, 8, '#fde047');
      [[5,4],[4,5],[4,7],[5,9],[7,11],[9,13],[10,14]].forEach(([a,b]) => { px(x, a, b, '#38bdf8'); px(x, a + 1, b, '#0284c7'); });
      px(x, 5, 5, '#e0f2fe'); px(x, 6, 8, '#7dd3fc');
      line(x, 9, 15, 6, 19, '#facc15'); line(x, 14, 15, 17, 19, '#facc15'); rect(x, 11, 13, 2, 2, '#fef08a');
    },
    'Hỗn Độn Tinh Kiếm': x => drawSword(x, '#f5d0fe', '#c084fc', '#4338ca', '#fde047', '#a16207', '#312e81', '#38bdf8', 'chaos'),

    'Giáp Vải': x => drawGrid(x, [
      '........................','........................','........................',
      '......LLLL....LLLL......','.....LMMMMLLLLMMMML.....','....LMMMMMMMMMMMMMML....',
      '...LMMMDDDDDDDDDDMMML...','...LMM.MMMMMMMMMM.MML...','.......MMMMMMMMMM.......',
      '.......MMDDDDDDMM.......','.......MMMMMMMMMM.......','.......BBBBYYBBBB.......',
      '.......BBBBYYBBBB.......','.......MMMMMMMMMM.......','.......MMDDDDDDMM.......',
      '.......MMDDDDDDMM.......','.......DDDDDDDDDD.......','........................'
    ], { L: '#93c5fd', M: '#60a5fa', D: '#2563eb', B: '#92400e', Y: '#fbbf24' }),
    'Giáp Hộ Thân': x => drawGrid(x, [
      '........................','........................','.....LLLL......LLLL.....',
      '....LMMMMLL..LLMMMML....','...LMMMMMMMLLMMMMMMML...','..LMMMDDDDDDDDDDDDMMML..',
      '..LMM.MLLLLLLLLLLM.MML..','......MLLMMMMMMLLM......','......MLMMMMMMMMMM......',
      '......MLMMMMMMMMMM......','......MMDDDDDDDDMM......','......YYYYYYYYYYYY......',
      '......MMDDDDDDDDMM......','......MMDDDDDDDDMM......','.......MDDDDDDDDM.......',
      '........DDDDDDDD........','........................'
    ], { L: '#e2e8f0', M: '#94a3b8', D: '#475569', Y: '#f59e0b' }),
    'Huyền Quy Giáp': x => drawGrid(x, [
      '........................','........................','.........DDDDDD.........',
      '.......DDLLLLLLDD.......','......DLLMMMMMMLLD......','.....DLMMDDDDDDMMLD.....',
      '.....DLMDLLLLLLDMLD.....','.....DLMDLMMMMLDMLD.....','.....DLMDLMMMMLDMLD.....',
      '.....DLMDDDDDDDDMLD.....','.....DLMMDDDDDDMMLD.....','......DLLMMMMMMLLD......',
      '.......DDLLLLLLDD.......','........DDMMMMDD........','.........DDDDDD.........'
    ], { L: '#5eead4', M: '#14b8a6', D: '#0f766e' }),
    'Kim Thiền Giáp': x => drawGrid(x, [
      '........................','........................','.....GGGG......GGGG.....',
      '....GYYYYGG..GGYYYYG....','...GYYYYYYYGGYYYYYYYG...','..GYYYDDDDDDDDDDDDYYYG..',
      '..GYY.YLLLLLLLLLLY.YYG..','......YLGGRRRRGGLY......','......YLGRRRRRRGLY......',
      '......YLLGGRRGGLYY......','......YYDDDDDDDDYY......','......GGGGGGGGGGGG......',
      '......YYDDDDDDDDYY......','.......YDDDDDDDDY.......','........DDDDDDDD........'
    ], { L: '#fef08a', Y: '#facc15', G: '#f59e0b', D: '#b45309', R: '#ef4444' }),

    'Hộ Phù': x => drawGrid(x, [
      '........................','........................','.........RRRRRR.........',
      '........RYYYYYYR........','........RYRRRRYY........','........RYYYYYYR........',
      '........RYYRRYYR........','........RYRRRRYY........','........RYYRRYYR........',
      '........RYYYYYYR........','........RYRRRRYY........','........RYYRRYYR........',
      '........RYYYYYYR........','........RYYYYYYR........','.........RRRRRR.........',
      '..........R..R..........','.........R.RR.R.........','........R..RR..R........'
    ], { Y: '#fde047', R: '#dc2626' }),
    'Ngọc Bội': x => drawGrid(x, [
      '........................','...........RR...........','...........RR...........',
      '........LLLLLLLL........','.......LLMMMMMMLL.......','......LLMDDDDDDMML......',
      '.....LLMD......DMLL.....','.....LMD........DML.....','.....LMD........DML.....',
      '.....LLMD......DMLL.....','......LLMDDDDDDMML......','.......LLMMMMMMLL.......',
      '........LLLLLLLL........','...........RR...........','..........R..R..........',
      '.........R.RR.R.........','........R..RR..R........'
    ], { L: '#a7f3d0', M: '#10b981', D: '#047857', R: '#ef4444' }),
    'Linh Châu': x => {
      for (let y = 7; y <= 16; y++) for (let X = 7; X <= 16; X++) {
        const d = Math.hypot(X - 11.5, y - 11.5);
        if (d <= 5.1) px(x, X, y, d < 2.2 ? '#ede9fe' : d < 3.6 ? '#a78bfa' : '#6d28d9');
      }
      px(x, 9, 9, '#ffffff'); px(x, 10, 9, '#ede9fe');
      line(x, 4, 15, 19, 8, '#7dd3fc'); px(x, 4, 14, '#bae6fd'); px(x, 19, 9, '#bae6fd'); px(x, 17, 6, '#e0f2fe');
    },
    'Nộ Long Phù': x => drawGrid(x, [
      '........................','...........YY...........','.........RRRRRR.........',
      '.......RROOOOOORR.......','......ROOOYYYYOOOR......','.....ROOYYLLLLYYOOR.....',
      '.....ROOYLLYYLLYOOR.....','.....ROOYYLLLLYYOOR.....','.....ROOOYYYYYYOOOR.....',
      '......ROOOYYYYOOOR......','......RROOOYYOOORR......','.......RROOOOOORR.......',
      '........RRRRRRRR........','.........RRRRRR.........','...........RR...........'
    ], { R: '#dc2626', O: '#f97316', Y: '#fde047', L: '#fef9c3' })
  };

  /* 1 Special: Hồ Lô Đại Thánh */
  function drawHoLo(x) {
    drawGrid(x, [
      '........................','..........BBBB..........','..........BWWB..........',
      '..........GGGG..........','.........GLLLLG.........','........GLLMMMLG........',
      '........GLMMMMMG........','........GMMMMMDG........','.........GDDDDG.........',
      '.........RRRRRR.........','........RRYYYYRR........','.......GGMMMMMMGG.......',
      '......GLLMMMMMMMDG......','.....GLLMMMMMMMMMDG.....','.....GLMMMMMMMMMDDG.....',
      '.....GLMMMMMMMMMDDG.....','.....GMMMMMMMMMDDD......','......GMMMMMMMDDDG......',
      '.......GDDDDDDDDG.......','........GGGGGGGG........'
    ], { B: '#451a03', W: '#92400e', G: '#b45309', L: '#fde047', M: '#f59e0b', D: '#d97706', R: '#dc2626', Y: '#fef08a' });
    px(x, 10, 5, '#ffffff'); px(x, 7, 13, '#ffffff'); px(x, 7, 14, '#fef08a');
  }

  /* 23 Fish & Fishing items */
  const FISH_DEFS = {
    'Cá trích': x => drawFish(x, '#e2e8f0', '#94a3b8', '#475569', '#f8fafc', '#cbd5e1', '#0f172a', 'small'),
    'Rêu': x => drawGrid(x, [
      '........................','..........GG............','.........GLLG....GG.....',
      '......GG.GLLG...GLLG....','.....GLLGGMMG..GLLG.....','.....GLLMGMMGG.GMMG.....',
      '......GMMGMMDGGMMG......','......GMMDDMMMGMDG......','.......GDDDDDDDDG.......',
      '........GGGGGGGG........'
    ], { L: '#86efac', M: '#22c55e', D: '#15803d', G: '#166534' }),
    'Cá hồi': x => { drawFish(x, '#fda4af', '#fb7185', '#e11d48', '#fecdd3', '#f97316', '#0f172a', 'std'); px(x, 10, 11, '#fed7aa'); px(x, 12, 11, '#fed7aa'); px(x, 14, 11, '#fed7aa'); },
    'Cá nhám': x => { drawFish(x, '#93c5fd', '#3b82f6', '#1e40af', '#e0f2fe', '#60a5fa', '#0f172a', 'std'); px(x, 11, 5, '#3b82f6'); px(x, 12, 6, '#93c5fd'); },
    'Ngọc': x => {
      for (let y = 6; y <= 17; y++) for (let X = 6; X <= 17; X++) { const d = Math.hypot(X - 11.5, y - 11.5); if (d <= 5.6) px(x, X, y, d < 2.2 ? '#f5d0fe' : d < 3.8 ? '#c084fc' : '#7e22ce'); }
      px(x, 9, 9, '#ffffff'); px(x, 10, 9, '#fae8ff'); px(x, 9, 10, '#fae8ff'); px(x, 5, 6, '#fde047'); px(x, 18, 16, '#e879f9');
    },
    'Cá cơm': x => drawFish(x, '#f1f5f9', '#cbd5e1', '#64748b', '#ffffff', '#94a3b8', '#0f172a', 'small'),
    'Cá mòi': x => drawFish(x, '#bae6fd', '#60a5fa', '#1d4ed8', '#e0f2fe', '#93c5fd', '#0f172a', 'small'),
    'Cá nục': x => drawFish(x, '#fed7aa', '#fb923c', '#c2410c', '#fef3c7', '#f59e0b', '#0f172a', 'small'),
    'Cá thu nhỏ': x => { drawFish(x, '#7dd3fc', '#38bdf8', '#0369a1', '#e0f2fe', '#0284c7', '#0f172a', 'small'); px(x, 10, 10, '#1e3a8a'); px(x, 12, 10, '#1e3a8a'); px(x, 14, 10, '#1e3a8a'); },
    'Giày rách': x => drawGrid(x, [
      '........................','........................','.......BBBBBB...........',
      '......BMMMMMMB..........','......BMDDDDMB..........','......BMMMMMMB..........',
      '......BMDDDDMB..........','......BMMMMMMBBBB.......','......BMMMMMMMMMMB......',
      '......BDDDDDDDDDDB......','.......BBBBBBBBBB.......'
    ], { B: '#451a03', M: '#a16207', D: '#713f12' }),
    'Lon rỉ': x => drawGrid(x, [
      '........................','........SSSSSS..........','.......SLLLLLLS.........',
      '.......SMMMMMMS.........','.......SRRRRRRS.........','.......SMMMMMMS.........',
      '.......SRRRRRRS.........','.......SMMMMMMS.........','.......SDDDDDDS.........',
      '........SSSSSS..........'
    ], { S: '#64748b', L: '#cbd5e1', M: '#94a3b8', R: '#b45309', D: '#475569' }),
    'Xương cá': x => drawGrid(x, [
      '........................','........................','....WW........W....W....',
      '...WLLW....W..W..W.W....','...WWWWWWWWWWWWWWWW.....','...WLLW....W..W..W.W....',
      '....WW........W....W....'
    ], { W: '#cbd5e1', L: '#f8fafc' }),
    'Chai nhựa': x => drawGrid(x, [
      '........................','.........RRRR...........','.........CLLC...........',
      '........CLLLLLC.........','.......CLLMMMLLC........','.......CLMMMMMLC........',
      '.......CLWWWWMLC........','.......CLMMMMMLC........','.......CDDDDDDDC........',
      '........CCCCCCC.........'
    ], { R: '#ef4444', C: '#0284c7', L: '#bae6fd', M: '#38bdf8', W: '#ffffff', D: '#0369a1' }),
    'Rong rêu': x => drawGrid(x, [
      '........................','.....GG......GG.........','....GLLG....GLLG...GG...',
      '.....GMMG..GMMG...GLLG..','....GLLG...GLLG...GMMG..','.....GMMG..GMMG..GLLG...',
      '......GDDGGDDGGDDGG.....'
    ], { G: '#14532d', L: '#4ade80', M: '#16a34a', D: '#15803d' }),
    'Tất thối': x => drawGrid(x, [
      '........................','.......PPPPPP...........','......PWWWWWWP..........',
      '......PMMMMMMP..........','......PMGGGGMP..........','......PMMMMMMPPP........',
      '......PGGGGMMMMMP.......','.......PPPPPPPPPP.......'
    ], { P: '#9f1239', W: '#fda4af', M: '#e11d48', G: '#84cc16' }),
    'Cá chép': x => { drawFish(x, '#fde047', '#f59e0b', '#b45309', '#fef3c7', '#ef4444', '#0f172a', 'std'); px(x, 10, 11, '#ef4444'); px(x, 13, 12, '#ffffff'); },
    'Rùa': x => drawGrid(x, [
      '........................','........................','.......GGGGGG...........',
      '......GLLLLLLG..........','...GGGLMMDDMMLGGG.......','..GLLLGMDLLDMGLLG.......',
      '..GLLLGDDDDDDG..........','.....GG......GG.........','....GDDG....GDDG........'
    ], { G: '#166534', L: '#86efac', M: '#22c55e', D: '#15803d' }),
    'Cá lóc': x => { drawFish(x, '#a3e635', '#65a30d', '#3f6212', '#d9f99d', '#84cc16', '#facc15', 'std'); px(x, 9, 10, '#365314'); px(x, 12, 10, '#365314'); px(x, 14, 11, '#365314'); },
    'Cá trê': x => { drawFish(x, '#94a3b8', '#64748b', '#334155', '#cbd5e1', '#475569', '#fde047', 'std'); px(x, 4, 11, '#cbd5e1'); px(x, 3, 12, '#cbd5e1'); px(x, 4, 13, '#cbd5e1'); },
    'Cá mập trắng': x => {
      for (let X = 3; X <= 19; X++) { const h = X < 6 ? 2 : X < 14 ? 4 : X < 17 ? 3 : 1; for (let dy = -h; dy <= h; dy++) px(x, X, 13 + dy, dy <= 0 ? '#60a5fa' : '#f8fafc'); }
      px(x, 10, 8, '#3b82f6'); px(x, 11, 7, '#93c5fd'); px(x, 11, 8, '#60a5fa');
      px(x, 20, 11, '#3b82f6'); px(x, 21, 9, '#60a5fa'); px(x, 20, 15, '#3b82f6'); px(x, 21, 17, '#60a5fa');
      px(x, 6, 12, '#0f172a'); px(x, 6, 14, '#ffffff'); px(x, 5, 14, '#ffffff');
    },
    'Cá voi xanh': x => {
      for (let X = 3; X <= 18; X++) { const h = X < 5 ? 3 : X < 13 ? 5 : X < 16 ? 3 : 2; for (let dy = -h; dy <= h; dy++) px(x, X, 13 + dy, dy <= 1 ? '#2563eb' : '#bae6fd'); }
      px(x, 7, 9, '#60a5fa'); px(x, 9, 9, '#60a5fa');
      px(x, 19, 11, '#1d4ed8'); px(x, 20, 10, '#3b82f6'); px(x, 19, 15, '#1d4ed8'); px(x, 20, 16, '#3b82f6');
      px(x, 6, 12, '#0f172a'); px(x, 8, 5, '#e0f2fe'); px(x, 7, 4, '#ffffff'); px(x, 9, 4, '#ffffff');
    },
    'Cá đuối khổng lồ': x => drawGrid(x, [
      '........................','...........BB...........','.........BBLLBB.........',
      '.......BBLLMMLLBB.......','.....BBLLMMMMMMLLBB.....','...BBLLMMMMMMMMMMLLBB...',
      '.....BBDDMMMMMMDDDB.....','.......BBDDMMDDD........','.........BBMMBB.........',
      '...........BB...........','...........DD...........','............DD..........'
    ], { B: '#0369a1', L: '#7dd3fc', M: '#38bdf8', D: '#0c4a6e' }),
    'Mực khổng lồ': x => drawGrid(x, [
      '........................','.........RRRRRR.........','........RLLLLLLR........',
      '.......RLLMMMMLLR.......','.......RLMMMMMMLR.......','.......RMWWMMWWMR.......',
      '.......RMWKMMKWMR.......','........RMMMMMMR........','.......RR.RRRR.RR.......',
      '......RR..R..R..RR......','.....RR..RR..RR..RR.....'
    ], { R: '#be123c', L: '#fda4af', M: '#fb7185', W: '#ffffff', K: '#0f172a' })
  };

  const SPRITE_CACHE = new Map();
  const CACHE = new Map();

  const UI_SPARK = { train: 1, gift: 1, cup: 1, medal: 1, flame: 1, gem: 1 };
  const ITEM_CLS = {
    'Kiếm Của Satan': 'q4', 'Bích Độc Xà Kiếm': 'q4',
    'Hỏa Long Kiếm': 'q5', 'Bạch Thiên Long Kiếm': 'q5', 'Liềm Linh Hồn': 'q5', 'Hàn Băng Thần Thương': 'q5', 'Lôi Đình Kích': 'q5',
    'Gươm Vạn Kiếp': 'q6', 'Thiên Thần Kiếm': 'q6', 'Hỏa Thần Kiếm': 'q6', 'Nhật Nguyệt Song Đao': 'q6',
    'Hỗn Độn Tinh Kiếm': 'q7'
  };
  const GLOW = { q4: '#ff6b6b', q5: '#ffb45a', q6: '#fde047', q7: '#e879f9' };
  const SP = [[3, 4], [25, 5], [4, 24], [24, 23], [14, 2], [26, 14]];

  function buildSprite(key, fn) {
    if (SPRITE_CACHE.has(key)) return SPRITE_CACHE.get(key);
    if (typeof document === 'undefined' || !fn) return null;
    try {
      const s = document.createElement('canvas');
      s.width = s.height = 24;
      const sx = s.getContext('2d');
      sx.imageSmoothingEnabled = false;
      fn(sx);
      outline(s, sx, '#141628');

      let minX = 24, minY = 24, maxX = -1, maxY = -1;
      try {
        const d = sx.getImageData(0, 0, 24, 24).data;
        for (let y = 0; y < 24; y++) {
          for (let x = 0; x < 24; x++) {
            if (d[(y * 24 + x) * 4 + 3] > 10) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
        }
      } catch (_) {}
      if (maxX < minX || maxY < minY) { minX = 0; minY = 0; maxX = 23; maxY = 23; }
      const bw = maxX - minX + 1, bh = maxY - minY + 1;

      const sp = document.createElement('canvas');
      sp.width = bw;
      sp.height = bh;
      const spx = sp.getContext('2d');
      spx.imageSmoothingEnabled = false;
      spx.drawImage(s, minX, minY, bw, bh, 0, 0, bw, bh);

      const entry = { cv: sp, w: bw, h: bh };
      SPRITE_CACHE.set(key, entry);
      return entry;
    } catch (e) {
      return null;
    }
  }

  function renderToUrl(key, fn, uiPad) {
    if (CACHE.has(key)) return CACHE.get(key);
    const sp = buildSprite(key, fn);
    if (!sp) return '';
    try {
      const sz = Math.max(20, Math.min(28, Math.max(sp.w, sp.h) + (uiPad ? 2 : 3)));
      const out = document.createElement('canvas');
      out.width = out.height = sz;
      const ox = out.getContext('2d');
      ox.imageSmoothingEnabled = false;
      const dx = Math.floor((sz - sp.w) / 2);
      const dy = Math.floor((sz - sp.h) / 2);
      ox.drawImage(sp.cv, dx, dy);
      const url = out.toDataURL('image/png');
      CACHE.set(key, url);
      return url;
    } catch (e) {
      return '';
    }
  }

  function paintAnimCanvas(cv, tm) {
    const spec = cv && cv.dataset ? cv.dataset.px67Anim : '';
    if (!spec) return;
    let sp = null, cls = '', spark = false;
    if (spec.startsWith('ui:')) {
      const k = spec.slice(3);
      sp = UI_DEFS[k] ? buildSprite('ui:' + k, UI_DEFS[k]) : null;
      spark = !!UI_SPARK[k];
    } else if (spec === 'sp:hl') {
      sp = buildSprite('sp:hl', drawHoLo);
      cls = 'q6';
    } else if (spec.startsWith('it:')) {
      const nm = spec.slice(3);
      sp = ITEM_DEFS[nm] ? buildSprite('it:' + nm, ITEM_DEFS[nm]) : null;
      cls = ITEM_CLS[nm] || '';
    }
    if (!sp) return;
    const x = cv.getContext('2d');
    if (!x) return;
    const W = cv.width || 30, H = cv.height || 30;
    x.imageSmoothingEnabled = false;
    x.clearRect(0, 0, W, H);

    const tierNum = cls === 'q7' ? 7 : cls === 'q6' ? 6 : cls === 'q5' ? 5 : cls === 'q4' ? 4 : 0;
    const bob = (tierNum >= 5 || spark) ? Math.round(Math.sin(tm / 460)) : 0;

    if (tierNum >= 5) {
      const N = tierNum === 7 ? 20 : tierNum === 6 ? 16 : 10;
      const cx = W * 0.5, cy = H * 0.5, rad = Math.min(cx, cy) - 2.2;
      for (let i = 0; i < N; i++) {
        const a = (i / N) * 6.283 + (tierNum >= 6 ? tm / 1600 : 0);
        x.globalAlpha = 0.35 + 0.35 * Math.sin(tm / 320 + i);
        x.fillStyle = tierNum === 7 ? 'hsl(' + ((tm / 22 + i * 15) % 360) + ',100%,74%)' : GLOW[cls];
        x.fillRect(Math.round(cx + rad * Math.cos(a)), Math.round(cy + rad * Math.sin(a)), 1, 1);
      }
      x.globalAlpha = 1;
    }

    const dx = Math.floor((W - sp.w) / 2);
    const dy = Math.floor((H - sp.h) / 2) + bob;
    x.drawImage(sp.cv, dx, dy);

    if (tierNum >= 4 || spark) {
      const count = tierNum === 7 ? 6 : tierNum === 6 ? 5 : tierNum === 5 ? 4 : spark ? 3 : 2;
      x.fillStyle = tierNum === 7 ? '#ffffff' : '#fef08a';
      for (let i = 0; i < count; i++) {
        const f = Math.sin(tm / 280 + i * 1.9);
        if (f < 0.15) continue;
        const sx = SP[i][0], sy = SP[i][1];
        x.fillRect(sx, sy, 1, 1);
        if (f > 0.68) {
          x.fillRect(sx - 1, sy, 1, 1); x.fillRect(sx + 1, sy, 1, 1);
          x.fillRect(sx, sy - 1, 1, 1); x.fillRect(sx, sy + 1, 1, 1);
        }
      }
    }
  }

  let _animList = [], _animDirty = true;
  function refreshAnimList() {
    if (!_animDirty || typeof document.querySelectorAll !== 'function') return;
    _animDirty = false;
    _animList = Array.from(document.querySelectorAll('canvas[data-px67-anim]'));
  }
  function paintVisible(tm) {
    if (typeof document !== 'undefined' && document.hidden) return;
    refreshAnimList();
    if (!_animList.length) return;
    const now = tm || (typeof performance !== 'undefined' ? performance.now() : Date.now());
    const vw = typeof innerWidth === 'number' ? innerWidth : 1920;
    const vh = typeof innerHeight === 'number' ? innerHeight : 1080;
    let painted = 0;
    for (let i = 0; i < _animList.length; i++) {
      const cv = _animList[i];
      if (!cv || !cv.isConnected || cv.offsetParent === null) continue;
      const r = cv.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0 || r.bottom < -24 || r.top > vh + 24 || r.right < -24 || r.left > vw + 24) continue;
      paintAnimCanvas(cv, now);
      if (++painted >= 36) break;
    }
  }

  if (typeof setInterval === 'function' && typeof document !== 'undefined') {
    setInterval(function() { paintVisible(); }, 140);
  }
  if (typeof MutationObserver === 'function') {
    const paintFresh = function() {
      _animDirty = true;
      if (typeof document.querySelectorAll !== 'function') return;
      const list = document.querySelectorAll('canvas[data-px67-anim]:not([data-px67-init])');
      if (!list.length) return;
      const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
      let painted = 0;
      for (let i = 0; i < list.length; i++) {
        const cv = list[i];
        cv.dataset.px67Init = '1';
        if (painted < 24 && cv.offsetParent !== null) {
          paintAnimCanvas(cv, now);
          painted++;
        }
      }
    };
    const startObs = function() {
      if (!document.body) return;
      paintFresh();
      const obs = new MutationObserver(paintFresh);
      obs.observe(document.body, { childList: true, subtree: true });
    };
    if (document.body) startObs();
    else if (typeof addEventListener === 'function') addEventListener('DOMContentLoaded', startObs, { once: true });
  }

  function imgHtml(url, sz, alt, cls) {
    if (!url) return '';
    sz = sz || 24;
    return '<img class="px-ico' + (cls ? ' ' + cls : '') + '" src="' + url + '" width="' + sz + '" height="' + sz + '" alt="' + (alt || '').replace(/"/g, '&quot;') + '" style="width:' + sz + 'px;height:' + sz + 'px;image-rendering:pixelated;image-rendering:crisp-edges;display:block;flex:none;pointer-events:none">';
  }

  function animHtml(spec, sz, alt, cls) {
    sz = sz || 24;
    return '<canvas class="px-ico' + (cls ? ' ' + cls : '') + '" data-px67-anim="' + spec.replace(/"/g, '&quot;') + '" width="30" height="30" aria-label="' + (alt || '').replace(/"/g, '&quot;') + '" style="width:' + sz + 'px;height:' + sz + 'px;image-rendering:pixelated;image-rendering:crisp-edges;display:block;flex:none;pointer-events:none"></canvas>';
  }

  window.PX_UI67 = {
    UI_KEYS: Object.keys(UI_DEFS),
    ITEM_KEYS: Object.keys(ITEM_DEFS),
    FISH_KEYS: Object.keys(FISH_DEFS),
    uiUrl: function(key) {
      return UI_DEFS[key] ? renderToUrl('ui:' + key, UI_DEFS[key], true) : '';
    },
    itemUrl: function(name) {
      return ITEM_DEFS[name] ? renderToUrl('it:' + name, ITEM_DEFS[name], false) : '';
    },
    hlUrl: function() {
      return renderToUrl('sp:hl', drawHoLo, false);
    },
    fishUrl: function(name) {
      return FISH_DEFS[name] ? renderToUrl('fs:' + name, FISH_DEFS[name], false) : '';
    },
    uiHtml: function(key, sz, alt) {
      if (!UI_DEFS[key]) return '';
      if (UI_SPARK[key]) return animHtml('ui:' + key, sz, alt || key);
      return imgHtml(this.uiUrl(key), sz, alt || key);
    },
    itemHtml: function(name, sz, alt) {
      if (!ITEM_DEFS[name]) return '';
      if (ITEM_CLS[name]) return animHtml('it:' + name, sz, alt || name);
      return imgHtml(this.itemUrl(name), sz, alt || name);
    },
    hlHtml: function(sz) {
      return animHtml('sp:hl', sz || 36, 'Hồ Lô Đại Thánh');
    },
    imgHtml: imgHtml,
    animHtml: animHtml
  };
})();
