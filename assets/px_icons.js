/* Procedural Pixel-Art Icon & Background Packs for Tiên Hiệp Đối Đầu */
(function(){
  if (typeof document === 'undefined') return;
  const cache = new Map();

  function mkCv(w, h) {
    const cv = document.createElement('canvas');
    cv.width = w; cv.height = h;
    return cv;
  }
  function cached(key, w, h, drawFn) {
    if (cache.has(key)) return cache.get(key);
    const cv = mkCv(w, h);
    drawFn(cv);
    const url = cv.toDataURL('image/png');
    cache.set(key, url);
    return url;
  }

  /* ================================================================
   * 1. ĐÁ THỜI GIAN (48x48)
   * ================================================================ */
  const renderTimeStone = (function(){
    const CX=24, TOP=9, GIR=20, BOT=41;
    const LL=[90,80,76,68,60,54,84,72,62,66,56];
    const hw=y=>y<TOP||y>BOT?-1:y<GIR?11+(y-TOP)*(10/(GIR-TOP)):21*(BOT-y)/(BOT-GIR);
    function K(px,py){
      const w=hw(py); if(w<0||Math.abs(px+.5-CX)>w)return -1;
      const u=(px+.5-CX)/w, a=Math.abs(u), s=u<0?-1:1;
      if(py<GIR){const t=(py-TOP)/(GIR-TOP);if(a<.5)return t<.45?0:1;if(a<.8)return s<0?2:3;return s<0?4:5;}
      const t=(py-GIR)/(BOT-GIR);if(a<.3)return 6;if(t<a*.55)return s<0?9:10;return s<0?7:8;
    }
    return function(cv, tm){
      const x=cv.getContext('2d');
      const R=(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w||1,h||1);};
      const plus=(cx,cy,r)=>{R('#fff',cx-r,cy,2*r+1,1);R('#fff',cx,cy-r,1,2*r+1);};
      x.clearRect(0,0,48,48);
      const bob=Math.round(Math.sin(tm/500)), sweep=(tm/18)%110-30;
      for(let py=0;py<48;py++)for(let px=0;px<48;px++){
        const k=K(px,py); if(k<0)continue; let c;
        if(K(px-1,py)<0||K(px+1,py)<0||K(px,py-1)<0||K(px,py+1)<0)c='#26325a';
        else{const b=K(px+1,py)!=k||K(px,py+1)!=k;let L=b?96:LL[k];
          const d=(px+py)-sweep;if(d>0&&d<5)L=Math.min(98,L+14);
          c=`hsl(${(tm/14+px*5+py*3)%360},${b?60:92}%,${L}%)`;}
        R(c,px,py+bob);
      }
      R('#fff',15,14+bob,3,1);R('#fff',14,15+bob);R('#fff',30,27+bob,2,1);
      const p=1+Math.round(1+Math.sin(tm/300));
      plus(6,13,p); plus(41,11,2-p+1);
      [[10,34],[38,30],[24,3],[4,26],[44,22]].forEach(([a,b],i)=>{if(Math.sin(tm/250+i*1.7)>.1)R('#fff',a,b);});
    };
  })();

  /* ================================================================
   * 2. ĐAN DƯỢC • PHÙ CHÚ • LƯ HƯƠNG (48x48 x 5 phẩm)
   * ================================================================ */
  const renderPill = (function(){
    const S = 48;
    const ITEMS = [
      { id: 0, key: 'hp_pill',      k: 'p', h: 350, e: ['..cc..','..cc..','cccccc','cccccc','..cc..','..cc..'] },
      { id: 1, key: 'dmg_pill',     k: 'p', h: 20,  e: ['...c..','..cc..','.cccc.','cccccc','cccccc','.cccc.'] },
      { id: 2, key: 'def_pill',     k: 'p', h: 212, e: ['cccccc','cccccc','cccccc','.cccc.','.cccc.','..cc..'] },
      { id: 3, key: 'exp_pill',     k: 'p', h: 278, e: ['..cc..','..cc..','cccccc','cccccc','..cc..','.c..c.'] },
      { id: 4, key: 'spd_talis',    k: 't', h: 175, e: ['...cc.','..cc..','.cc...','cccccc','...cc.','..cc..','.c....'] },
      { id: 5, key: 'pen_talis',    k: 't', h: 325, e: ['..cc..','.cccc.','..cc..','..cc..','cccccc','..cc..','..cc..'] },
      { id: 6, key: 'shield_talis', k: 't', h: 2,   e: ['.c..c.','cccccc','cccccc','cccccc','.cccc.','..cc..'] },
      { id: 7, key: 'loot_incense', k: 'i', h: 352, e: ['..c..','.ccc.','ccccc','.ccc.','..c..'] },
      { id: 8, key: 'calm_incense', k: 'i', h: 148, e: ['...cc','..ccc','.ccc.','ccc..','cc...'] }
    ];
    const BY_KEY = {};
    ITEMS.forEach(it => { BY_KEY[it.key] = it; BY_KEY[String(it.id)] = it; });

    const hsl = (h, s, l) => `hsl(${((h % 360) + 360) % 360},${Math.max(0, Math.min(100, s))}%,${Math.max(0, Math.min(100, l))}%)`;
    const makeGrid = () => new Array(S * S).fill(null);
    const gSet = (g, x, y, c) => { x = x | 0; y = y | 0; if (x >= 0 && x < S && y >= 0 && y < S) g[y * S + x] = c; };
    const gRect = (g, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) gSet(g, x + i, y + j, c); };
    function gOutline(g, col) {
      const out = g.slice();
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
        if (g[y * S + x]) continue;
        if ((x > 0 && g[y * S + x - 1]) || (x < S - 1 && g[y * S + x + 1]) || (y > 0 && g[(y - 1) * S + x]) || (y < S - 1 && g[(y + 1) * S + x])) out[y * S + x] = col;
      }
      return out;
    }
    function blitGrid(ctx, g) {
      for (let y = 0; y < S; y++) {
        let rs = -1, rc = null;
        for (let x = 0; x <= S; x++) {
          const c = x < S ? g[y * S + x] : null;
          if (c !== rc) { if (rc) { ctx.fillStyle = rc; ctx.fillRect(rs, y, x - rs, 1); } rc = c; rs = x; }
        }
      }
    }
    function drawSpark(ctx, cx, cy, big, col, alpha) {
      ctx.globalAlpha = alpha; ctx.fillStyle = col; ctx.fillRect(cx, cy, 1, 1);
      if (big) { ctx.fillRect(cx - 1, cy, 3, 1); ctx.fillRect(cx, cy - 1, 1, 3); }
      ctx.globalAlpha = 1;
    }
    function drawBackdrop(ctx, it, t, tm) {
      const cx = 24, cy = 22;
      if (t === 3) {
        for (let i = 0; i < 20; i++) {
          const a = (i / 20) * Math.PI * 2 + tm / 2600;
          ctx.globalAlpha = 0.35 + 0.2 * Math.sin(tm / 350 + i); ctx.fillStyle = '#ffe580';
          ctx.fillRect(Math.round(cx + Math.cos(a) * 16), Math.round(cy + Math.sin(a) * 16), 1, 1);
        }
        ctx.globalAlpha = 1;
      } else if (t === 4) {
        const rot = tm / 2400;
        for (let i = 0; i < 32; i++) {
          const a = (i / 32) * Math.PI * 2 + rot;
          ctx.globalAlpha = 0.65 + 0.25 * Math.sin(tm / 300 + i);
          ctx.fillStyle = i % 2 === 0 ? '#ffffff' : '#ffe678';
          ctx.fillRect(Math.round(cx + Math.cos(a) * 18), Math.round(cy + Math.sin(a) * 18), 1, 1);
        }
        ctx.globalAlpha = 1;
      }
    }
    function drawPill(ctx, it, t, tm) {
      const g = makeGrid(), h = it.h, bob = t >= 3 ? Math.round(Math.sin(tm / 380) * 1.1) : 0;
      const sat = [26, 62, 78, 90, 95][t], lig = [46, 50, 52, 53, 55][t];
      const cMid = hsl(h, sat, lig), cDark = hsl(h, sat + 4, lig - 17), cDeep = hsl(h, sat + 6, lig - 27);
      const cLit = hsl(h, Math.max(20, sat - 8), Math.min(86, lig + 20)), cSpec = '#ffffff';
      const gold = ['#948266', '#cfa754', '#ebb942', '#ffd24c', '#ffe985'][t];
      const goldD = ['#635540', '#8f6b29', '#ad7d1c', '#c78712', '#d99c18'][t], goldH = '#fffbe0';
      const cx = 24, cy = [26, 23, 21, 19 + bob, 19 + bob][t];
      if (t === 1) { gRect(g, 16, 32, 16, 2, gold); gRect(g, 18, 34, 12, 2, goldD); }
      else if (t === 2) {
        const p1 = '#f59dc4', p2 = '#d96ba0', p3 = '#ffd1e6';
        gRect(g, 12, 30, 5, 3, p2); gRect(g, 13, 29, 4, 2, p1); gSet(g, 12, 29, p3);
        gRect(g, 31, 30, 5, 3, p2); gRect(g, 31, 29, 4, 2, p1); gSet(g, 35, 29, p3);
        gRect(g, 17, 30, 14, 4, p1); gRect(g, 19, 29, 10, 2, p3); gRect(g, 17, 34, 14, 2, '#57a872');
      } else if (t === 3) {
        gRect(g, 15, 33, 18, 2, goldH); gRect(g, 17, 35, 14, 2, gold);
        gRect(g, 21, 37, 6, 3, goldD); gRect(g, 16, 40, 16, 2, gold);
      } else if (t === 4) {
        gRect(g, 10, 23, 2, 5, goldH); gRect(g, 11, 27, 3, 4, gold); gRect(g, 13, 30, 5, 3, gold);
        gRect(g, 36, 23, 2, 5, goldH); gRect(g, 34, 27, 3, 4, gold); gRect(g, 30, 30, 5, 3, gold);
        gRect(g, 17, 32, 14, 3, gold); gRect(g, 18, 32, 12, 1, goldH);
        gRect(g, 20, 35, 8, 2, goldD); gRect(g, 16, 37, 16, 2, '#62d4ad'); gRect(g, 18, 39, 12, 1, '#3b997a');
      }
      const rad = [7, 8, 9, 9, 10][t];
      for (let dy = -rad - 1; dy <= rad + 1; dy++) for (let dx = -rad - 1; dx <= rad + 1; dx++) {
        let inside = false; const dist = Math.hypot(dx, dy);
        if (t === 0) inside = dist <= rad + Math.sin(dx * 0.7 + dy * 0.5) * 0.65 - 0.3;
        else if (t === 3) inside = dist <= rad && (Math.abs(dx) + Math.abs(dy) <= rad * 1.32);
        else if (t === 4) inside = Math.hypot(dx * 1.05, dy * 0.92) <= rad;
        else inside = dist <= rad;
        if (!inside) continue;
        let col = cMid;
        if (t === 0) { if (dx + dy < -4) col = cLit; else if (dx + dy > 4) col = cDark; if ((dx === 2 && dy === -2) || (dx === 3 && dy === -1)) col = cDeep; }
        else if (t === 1) { if (dist > rad - 1.4 && dx + dy > 2) col = cDeep; else if (dx + dy > 5) col = cDark; else if (dx + dy < -5) col = cLit; }
        else if (t === 2) { const vein = Math.abs(dy - Math.round(Math.sin((dx + 10) * 0.42) * 2.0)) <= 0.55; if (vein) col = hsl(h, 45, 86); else if (dx + dy > 6) col = cDark; else if (dx + dy < -5) col = cLit; }
        else if (t === 3) { const edge = dist > rad - 1.3 || (Math.abs(dx) + Math.abs(dy) >= rad * 1.2); if (edge) col = gold; else if (dx < 0 && dy < 0) col = cLit; else if (dx > 1 && dy > 1) col = cDark; }
        else { const edge = Math.hypot(dx * 1.05, dy * 0.92) > rad - 1.4, innerRing = Math.abs(dist - 6.3) < 0.85; if (edge) col = (dx + dy < 0) ? goldH : gold; else if (innerRing) col = '#fff3b8'; else if (dist < 5.4) col = hsl(h, 92, 52); else if (dx < -1 && dy < 0) col = cLit; else if (dx > 2 && dy > 2) col = cDark; }
        gSet(g, cx + dx, cy + dy, col);
      }
      const ew = it.e[0].length, eh = it.e.length, ex = cx - Math.floor(ew / 2), ey = cy - Math.floor(eh / 2);
      const embCol = t === 0 ? hsl(h, 25, 80) : '#ffffff', embShadow = t >= 2 ? cDeep : null;
      it.e.forEach((row, ry) => { for (let rx = 0; rx < row.length; rx++) if (row[rx] !== '.' && embShadow) gSet(g, ex + rx, ey + ry + 1, embShadow); });
      it.e.forEach((row, ry) => { for (let rx = 0; rx < row.length; rx++) if (row[rx] !== '.') gSet(g, ex + rx, ey + ry, embCol); });
      if (t >= 1) { gSet(g, cx - 4, cy - 5, cSpec); gSet(g, cx - 3, cy - 5, cSpec); gSet(g, cx - 5, cy - 4, cSpec); }
      blitGrid(ctx, gOutline(g, ['#2c2e36', '#162f4a', '#2c174d', '#4f1e06', '#6e3d00'][t]));
    }
    function drawTalisman(ctx, it, t, tm) {
      const g = makeGrid(), h = it.h, bob = t >= 3 ? Math.round(Math.sin(tm / 400) * 1.0) : 0;
      const paper = ['#d6ccb6', '#f2d97c', '#f7dc68', '#ffe278', '#fff0a6'][t];
      const paperH = ['#e6decb', '#fce9a4', '#fff0ad', '#fff5c2', '#ffffff'][t];
      const paperD = ['#b0a58e', '#cfa948', '#d6a82d', '#db9a1f', '#e3b334'][t];
      const gold = ['#877860', '#c2933a', '#ebbc42', '#ffd24a', '#ffe985'][t];
      const goldD = ['#5c503e', '#825d1d', '#a37317', '#bd7b0f', '#d49419'][t];
      const ink = hsl(h, [38, 74, 84, 92, 95][t], [36, 40, 42, 44, 46][t]);
      const red = ['#9c4747', '#d93636', '#eb3140', '#ff3b4f', '#ff4763'][t], jade = '#5cd9ab';
      const cx = 24, topY = [10, 9, 8, 8 + bob, 9 + bob][t], w = [12, 14, 16, 16, 18][t], hh = 24, x0 = cx - Math.floor(w / 2);
      if (t >= 3) { gRect(g, x0 - 2, topY + 2, w + 4, hh - 4, t === 4 ? gold : goldD); gRect(g, x0 - 1, topY + 3, w + 2, hh - 6, t === 4 ? red : gold); }
      for (let y = 0; y < hh; y++) for (let x = 0; x < w; x++) {
        if (t === 0 && y >= hh - 2 && ((x + y) % 3 === 0)) continue;
        let col = paper; if (x === 0 || y === 0) col = paperH; else if (x === w - 1 || y === hh - 1) col = paperD;
        if (t >= 1 && (x === 1 || x === w - 2 || y === 1 || y === hh - 2)) col = t >= 3 ? gold : red;
        if (t >= 2 && ((x <= 2 || x >= w - 3) && (y <= 2 || y >= hh - 3))) col = gold;
        gSet(g, x0 + x, topY + y, col);
      }
      if (t === 1) { gRect(g, x0 - 2, topY - 1, w + 4, 2, gold); }
      else if (t === 2) {
        gRect(g, x0 - 2, topY - 1, w + 4, 3, gold); gRect(g, x0 - 4, topY - 1, 2, 3, jade); gRect(g, x0 + w + 2, topY - 1, 2, 3, jade);
        gRect(g, x0 - 2, topY + hh - 1, w + 4, 2, gold); gRect(g, x0 - 3, topY + hh - 1, 2, 2, jade); gRect(g, x0 + w + 1, topY + hh - 1, 2, 2, jade);
      } else if (t >= 3) {
        const ext = t === 4 ? 5 : 4;
        gRect(g, x0 - ext, topY - 1, w + ext * 2, 3, gold); gRect(g, x0 - ext, topY - 1, w + ext * 2, 1, '#fff6c4');
        gRect(g, x0 - ext - 1, topY - 2, 2, 5, t === 4 ? jade : red); gRect(g, x0 + w + ext - 1, topY - 2, 2, 5, t === 4 ? jade : red);
        gRect(g, x0 - ext + 1, topY + hh - 1, w + (ext - 1) * 2, 3, gold);
        gRect(g, x0 - ext, topY + hh - 1, 2, 3, t === 4 ? jade : goldD); gRect(g, x0 + w + ext - 2, topY + hh - 1, 2, 3, t === 4 ? jade : goldD);
      }
      if (t === 1) { gRect(g, cx - 1, topY + hh, 2, 5, red); }
      else if (t === 2) { gRect(g, cx - 1, topY + hh + 1, 2, 2, jade); gRect(g, cx - 3, topY + hh + 3, 2, 5, red); gRect(g, cx + 1, topY + hh + 3, 2, 5, red); }
      else if (t >= 3) { gRect(g, cx - 2, topY + hh + 2, 4, 2, t === 4 ? jade : gold); gRect(g, cx - 1, topY + hh + 4, 2, 5, red); gRect(g, cx - 4, topY + hh + 3, 2, 4, gold); gRect(g, cx + 2, topY + hh + 3, 2, 4, gold); }
      const ew = it.e[0].length, ex = cx - Math.floor(ew / 2), ey = topY + 5;
      if (t >= 1) gRect(g, cx - 3, topY + 3, 6, 1, ink);
      it.e.forEach((row, ry) => { for (let rx = 0; rx < row.length; rx++) if (row[rx] !== '.') gSet(g, ex + rx, ey + ry, ink); });
      if (t >= 2) { gRect(g, cx - 2, topY + hh - 6, 4, 3, red); gSet(g, cx - 1, topY + hh - 5, '#ffe082'); gSet(g, cx, topY + hh - 5, '#ffe082'); }
      blitGrid(ctx, gOutline(g, ['#2e2a24', '#382214', '#2e1645', '#521b08', '#6e3d00'][t]));
    }
    function drawIncense(ctx, it, t, tm) {
      const g = makeGrid(), h = it.h, bob = t >= 4 ? Math.round(Math.sin(tm / 400) * 1.0) : 0;
      const sat = [20, 48, 70, 84, 90][t], lig = [46, 46, 48, 50, 52][t];
      const body = hsl(h, sat, lig), bodyD = hsl(h, sat + 5, lig - 16), bodyH = hsl(h, Math.max(15, sat - 10), Math.min(86, lig + 20));
      const gold = ['#8f7e66', '#cfa34c', '#ebb942', '#ffd24c', '#ffe985'][t];
      const goldD = ['#5e5240', '#8c6724', '#a67718', '#bd7e0e', '#d69718'][t], goldH = '#fffbe0';
      const cx = 24, by = [25, 24, 23, 24, 23 + bob][t];
      if (t === 0) { gRect(g, cx, by - 9, 1, 9, '#9c7b52'); gSet(g, cx, by - 10, '#ff6b35'); }
      else if (t === 1 || t === 2) {
        const stickCol = t === 2 ? gold : '#bd8d57';
        [-4, 0, 4].forEach((ox, idx) => { const sh = idx === 1 ? 10 : 8; gRect(g, cx + ox, by - sh, 1, sh, stickCol); gSet(g, cx + ox, by - sh - 1, '#ff7b3b'); });
      } else if (t === 3) {
        gRect(g, 16, by - 3, 16, 3, gold); gRect(g, 18, by - 6, 12, 3, goldD); gRect(g, 20, by - 8, 8, 2, gold);
        gSet(g, 20, by - 4, '#fff6bd'); gSet(g, 23, by - 4, '#fff6bd'); gSet(g, 24, by - 4, '#fff6bd'); gSet(g, 27, by - 4, '#fff6bd');
        gRect(g, 23, by - 10, 2, 2, goldH);
      } else if (t === 4) {
        gRect(g, 15, by - 3, 18, 3, gold); gRect(g, 17, by - 6, 14, 3, '#5cd9ab'); gRect(g, 19, by - 9, 10, 3, goldH);
        gRect(g, 22, by - 12, 4, 3, gold); gRect(g, 23, by - 14, 2, 2, '#ffffff');
        gSet(g, 20, by - 5, '#ffffff'); gSet(g, 23, by - 5, '#ffffff'); gSet(g, 27, by - 5, '#ffffff');
      }
      if (t >= 2) {
        const hw = t === 4 ? 4 : 3;
        gRect(g, 11 - (t === 4 ? 1 : 0), by + 2, hw, 6, gold); gSet(g, 12 - (t === 4 ? 1 : 0), by + 4, null);
        gRect(g, 34, by + 2, hw, 6, gold); gSet(g, 35, by + 4, null);
        if (t >= 3) { gSet(g, 10, by + 1, goldH); gSet(g, 37, by + 1, goldH); }
      }
      const bw = [16, 18, 22, 22, 24][t], bh = [10, 11, 12, 12, 13][t], bx0 = cx - Math.floor(bw / 2);
      gRect(g, bx0 - 1, by, bw + 2, 2, t === 0 ? bodyH : gold); if (t >= 2) gRect(g, bx0 - 1, by, bw + 2, 1, goldH);
      for (let y = 2; y < bh; y++) {
        const taper = y > bh - 4 ? (y - (bh - 4)) : 0;
        for (let x = taper; x < bw - taper; x++) {
          let col = body; if (x < taper + 3) col = bodyH; else if (x > bw - taper - 4) col = bodyD;
          if (t >= 2 && y === 3) col = gold; if (t === 4 && (y === 3 || y === bh - 2)) col = goldH;
          gSet(g, bx0 + x, by + y, col);
        }
      }
      if (t === 0) { gRect(g, cx - 5, by + bh, 10, 2, bodyD); }
      else {
        const legCol = t >= 2 ? gold : bodyD;
        gRect(g, bx0 + 2, by + bh - 1, 3, 4, legCol); gRect(g, bx0 + bw - 5, by + bh - 1, 3, 4, legCol);
        if (t >= 2) gRect(g, cx - 1, by + bh, 2, 3, goldD);
      }
      const ew = it.e[0].length, ex = cx - Math.floor(ew / 2), ey = by + 4, embCol = t === 0 ? bodyH : '#ffffff';
      it.e.forEach((row, ry) => { for (let rx = 0; rx < row.length; rx++) if (row[rx] !== '.') gSet(g, ex + rx, ey + ry, embCol); });
      blitGrid(ctx, gOutline(g, ['#2c2824', '#2e2214', '#24183d', '#4d1e06', '#6b3b00'][t]));
      const smokeCount = [3, 5, 6, 8, 10][t], smokeStartY = t >= 3 ? by - 12 : by - 11;
      for (let k = 0; k < smokeCount; k++) {
        const prog = ((tm / 1500 + k / smokeCount) % 1), sy = Math.round(smokeStartY - prog * 10);
        if (sy < 1) continue;
        const amp = t >= 3 ? 3.2 : 1.8, sx = Math.round(cx + Math.sin(prog * Math.PI * 2.2 + tm / 500 + k) * amp);
        ctx.globalAlpha = (1 - prog) * 0.72; ctx.fillStyle = t >= 3 ? '#fff6cc' : (t === 2 ? hsl(h, 70, 84) : '#eef2fa');
        ctx.fillRect(sx, sy, 1, 1);
      }
      ctx.globalAlpha = 1;
    }
    const SPARK_PTS = [[8, 9], [39, 9], [8, 37], [39, 37]];
    return function(cv, idOrIdx, tier, tm) {
      const it = BY_KEY[String(idOrIdx)] || ITEMS[0];
      const t = Math.max(0, Math.min(4, tier | 0));
      const ctx = cv.getContext('2d');
      ctx.clearRect(0, 0, S, S);
      drawBackdrop(ctx, it, t, tm);
      if (it.k === 'p') drawPill(ctx, it, t, tm);
      else if (it.k === 't') drawTalisman(ctx, it, t, tm);
      else drawIncense(ctx, it, t, tm);
      const nSparks = [0, 0, 1, 2, 4][t];
      for (let i = 0; i < nSparks; i++) {
        const wave = Math.sin(tm / 300 + i * 1.9); if (wave < 0.2) continue;
        const [px, py] = SPARK_PTS[i];
        drawSpark(ctx, px, py, t === 4 && wave > 0.75, '#fff8d6', wave * 0.9);
      }
    };
  })();

  /* ================================================================
   * 3. NGŨ ĐẠI BẢO THUẬT (64x64)
   * ================================================================ */
  const renderBook = (function(){
    const S = 64;
    const BOOKS = [
      { id: 0, key: 'kunpeng',     coverL: ['#1598d9', '#2cc4fa', '#7ce6ff', '#0d5e94'], coverR: ['#1598d9', '#2cc4fa', '#7ce6ff', '#0d5e94'], spine: '#0a4673', gem: '#4ff5d4', aura: ['#7ce6ff', '#ffe97d'], emblem: 'kunpeng' },
      { id: 1, key: 'chanlong',    coverL: ['#9e4606', '#cc6712', '#f29a3a', '#632602'], coverR: ['#9e4606', '#cc6712', '#f29a3a', '#632602'], spine: '#4d1b02', gem: '#ff3647', aura: ['#ff8a3d', '#ffe866'], emblem: 'dragon' },
      { id: 2, key: 'phuonghoang', coverL: ['#c9350c', '#f2571d', '#ff9057', '#821c04'], coverR: ['#0c6ca8', '#1aa0e0', '#6ed3ff', '#084470'], spine: '#331c3d', gem: '#ff6e4a', aura: ['#ff7d40', '#7ae8ff'], emblem: 'phoenix' },
      { id: 3, key: 'huyenvu',     coverL: ['#0a5c54', '#138a7c', '#3bc4b2', '#063b36'], coverR: ['#0a5c54', '#138a7c', '#3bc4b2', '#063b36'], spine: '#042b28', gem: '#6effef', aura: ['#6effef', '#ffe680'], emblem: 'xuanwu' },
      { id: 4, key: 'loide',       coverL: ['#2f35b8', '#4d57eb', '#828bff', '#1c1f78'], coverR: ['#2f35b8', '#4d57eb', '#828bff', '#1c1f78'], spine: '#15175c', gem: '#ffec66', aura: ['#99a6ff', '#fff078'], emblem: 'thunder' }
    ];
    const BY_KEY = {};
    BOOKS.forEach(b => { BY_KEY[b.key] = b; BY_KEY[b.emblem] = b; BY_KEY[String(b.id)] = b; });

    const makeGrid = () => new Array(S * S).fill(null);
    const gSet = (g, x, y, c) => { x = x | 0; y = y | 0; if (x >= 0 && x < S && y >= 0 && y < S) g[y * S + x] = c; };
    const gRect = (g, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) gSet(g, x + i, y + j, c); };
    function gOutline(g, col) {
      const out = g.slice();
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
        if (g[y * S + x]) continue;
        if ((x > 0 && g[y * S + x - 1]) || (x < S - 1 && g[y * S + x + 1]) || (y > 0 && g[(y - 1) * S + x]) || (y < S - 1 && g[(y + 1) * S + x])) out[y * S + x] = col;
      }
      return out;
    }
    function blitGrid(ctx, g) {
      for (let y = 0; y < S; y++) {
        let rs = -1, rc = null;
        for (let x = 0; x <= S; x++) {
          const c = x < S ? g[y * S + x] : null;
          if (c !== rc) { if (rc) { ctx.fillStyle = rc; ctx.fillRect(rs, y, x - rs, 1); } rc = c; rs = x; }
        }
      }
    }
    function drawEmblem(g, type, cx, cy) {
      const OL = '#101524';
      const put = (mat, pal) => {
        const h = mat.length, w = mat[0].length, x0 = cx - Math.floor(w / 2), y0 = cy - Math.floor(h / 2);
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
          const ch = mat[y][x]; if (ch !== '.' && pal[ch]) gSet(g, x0 + x, y0 + y, pal[ch]);
        }
      };
      if (type === 'kunpeng') {
        put(['.ooo.............ooo.','ohwwo...........owwho','ohwyyo...ooo...oyywho','ohwyyyo.ohwho.oyyywho','.oyywwyohwywhoywwyyo.','..oyyywwywywywwyyyo..','..ooyyyyywyyyyyyoo...','...oyyddyyyyyddyyo...','....ooodoyyyodooo....','.......oywhwyo.......','......oyyhyhyyo......','.....oyyo.o.oyyo.....','....oyyo..o..oyyo....','....ooo..oyo..ooo....','........oyyyo........','.........oyo.........','..........o..........'], { o: OL, w: '#ffffff', h: '#fff9c4', y: '#ffd845', d: '#cc8210' });
      } else if (type === 'dragon') {
        put(['...ooo.......ooo.....','..ohwho.....owwho....','...ohyyo...oyyho.....','....ohyyo.oyyho......','....oohyyyyyhoo......','...ohwwyyyyywwho.....','..ohwyyyooyyywwho....','..oyyyrrooryyywyo....','.ohyyrrwyooyyyyyho...','.oyyyyyyyyyyyyyyyo...','..oooyyyyyyywyyyoo...','....ohyyyyywwyyho....','...ohyyddyyyyyddo....','..oyyydoowoyyyoo.....','..oyyoo..o.oyyo......','...oo....o..oo.......','........oyo..........','.........o...........','.....................'], { o: OL, w: '#ffffff', h: '#fff8bf', y: '#ffd538', d: '#c9740c', r: '#ef233c' });
      } else if (type === 'phoenix') {
        put(['.........ooo.........','........ohwho........','.......ohwyyho.......','..oo....oywyo....oo..','.ohwo...ohwho...owho.','ohwyyo..oywyo..oyywho','ohwyyyoohwywhooyyywho','.oyywwyoyywyoyywwyyo.','..oyyywwyyyyywwyyyo..','..ooyyyyywyyyyyyoo...','...ooyddyyyyyddyoo...','....oo.oywhwyo.oo....','.......oyyhyyo.......','......oyyooyyyo......','.....oyyo.oyyyo......','....oyyo..oywyo......','....ooo...oywyo......','..........oyyyo......','...........oyo.......','...........oyo.......','............o........'], { o: OL, w: '#ffffff', h: '#fff8b8', y: '#ffe04d', d: '#e07a14' });
      } else if (type === 'xuanwu') {
        put(['.......ooooo.......','.....oohhhhhoo.....','...oohhaaaaahhoo...','..ohaawaaaaawaaho..','.ohaawwaaaaawwaaho.','.ohaaaoaaaaaoaaaho.','.ohaaaaohhhhaaaaho.','.oaaaaohwwwahaaaao.','.oaaaaohwyywhaaaao.','.oaaaaohwwwahaaaao.','.oaaaaaoaaaaoaaaao.','.oaaaoaaaaaaaaoaao.','..oaaaoaaaaaaoaao..','...oaaaoaaaaoaao...','....oaaaoaaoaao....','.....oaaaoaaao.....','......oaaaaao......','.......oaaao.......','........ooo........','.........o.........','...................'], { o: OL, w: '#ffffff', h: '#c4fff8', a: '#42f2dc', y: '#ffe46b' });
      } else {
        put(['..........ooooo....','.........ohwyyo....','........ohwyyo.....','.......ohwyyo......','......ohwyyo.......','.....ohwyyo........','....ohwyyyoooooo...','...ohwyyyyyyyyyyo..','...ohwwyyyyyyyyyo..','...oooooddyyyyydo..','.........oyyyyyo...','........oywyyyo....','.......oywyyyo.....','......oywyyyo......','.....oywyyyo.......','....oywyyyo........','....oyyyyo.........','....oyyyo..........','....oyyo...........','....ooo............','...................'], { o: OL, w: '#ffffff', h: '#fffcc2', y: '#ffe438', d: '#d98a14' });
      }
    }
    return function(cv, idOrIdx, tm) {
      const bk = BY_KEY[String(idOrIdx)] || BOOKS[0];
      const ctx = cv.getContext('2d');
      ctx.clearRect(0, 0, S, S);
      const cx = 32, cy = 31, bob = Math.round(Math.sin(tm / 440) * 1.2), rot = tm / 2600;
      const glowR = 23 + Math.sin(tm / 500) * 1.5;
      const grd = ctx.createRadialGradient(cx, cy + bob, 4, cx, cy + bob, glowR);
      grd.addColorStop(0, bk.aura[1] + '55'); grd.addColorStop(0.55, bk.aura[0] + '26'); grd.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grd; ctx.fillRect(0, 0, S, S);
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2 + rot;
        ctx.globalAlpha = 0.35 + 0.45 * Math.abs(Math.sin(tm / 420 + i * 0.9));
        ctx.fillStyle = i % 2 === 0 ? bk.aura[0] : bk.aura[1];
        ctx.fillRect(Math.round(cx + Math.cos(a) * 24), Math.round(cy + Math.sin(a) * 23), i % 4 === 0 ? 2 : 1, i % 4 === 0 ? 2 : 1);
      }
      ctx.globalAlpha = 1;
      const g = makeGrid(), gold = '#f5c23b', goldH = '#fff7bd', goldD = '#b3710e', pageL = '#faf3e0', pageM = '#e6d9b8', pageD = '#bfae88';
      const bw = 34, bh = 40, x0 = cx - Math.floor(bw / 2), y0 = 11 + bob, midX = x0 + Math.floor(bw / 2);
      gRect(g, cx - 2, y0 + bh + 2, 5, 6, bk.gem); gRect(g, cx - 1, y0 + bh + 2, 3, 5, gold); gSet(g, cx, y0 + bh + 3, goldH);
      gSet(g, cx - 2, y0 + bh + 8, bk.gem); gSet(g, cx + 2, y0 + bh + 8, bk.gem);
      gRect(g, x0 + 3, y0 + bh - 1, bw - 3, 4, pageL); gRect(g, x0 + 3, y0 + bh + 1, bw - 3, 1, pageM); gRect(g, x0 + 3, y0 + bh + 2, bw - 3, 1, pageD);
      gRect(g, x0 + bw - 1, y0 + 3, 2, bh - 2, pageM); gRect(g, x0 + bw, y0 + 4, 1, bh - 3, pageD);
      for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) {
        if ((x <= 1 || x >= bw - 2) && (y === 0 || y === bh - 1)) continue;
        if ((x === 0 || x === bw - 1) && (y <= 1 || y >= bh - 2)) continue;
        const pal = (x0 + x) >= midX ? bk.coverR : bk.coverL; let col = pal[1];
        if (y <= 4) col = pal[2]; else if (y >= bh - 5 || x >= bw - 4) col = pal[0]; else if (y >= bh - 3) col = pal[3];
        if (x > 6 && x < bw - 4 && y > 5 && y < bh - 5) {
          if (bk.emblem === 'dragon' && ((x + y) % 5 === 0) && (y % 2 === 0)) col = pal[0];
          if (bk.emblem === 'kunpeng' && y > bh - 12 && ((x + Math.floor(y / 2)) % 4 === 0)) col = pal[2];
          if (bk.emblem === 'xuanwu' && ((x % 6 === 0 && y % 6 < 3) || (y % 6 === 0 && x % 6 < 3))) col = pal[0];
          if (bk.emblem === 'thunder' && ((x - y + 64) % 9 === 0) && y < 14) col = pal[2];
        }
        if (bk.emblem === 'phoenix' && (x0 + x === midX - 1 || x0 + x === midX)) col = (y % 4 === 0) ? goldH : gold;
        gSet(g, x0 + x, y0 + y, col);
      }
      gRect(g, x0 + 1, y0 + 2, 5, bh - 4, bk.spine); gRect(g, x0 + 2, y0 + 2, 1, bh - 4, bk.coverL[0]); gRect(g, x0 + 5, y0 + 2, 1, bh - 4, goldD);
      [y0 + 8, y0 + 19, y0 + 30].forEach(by => { gRect(g, x0 + 1, by, 5, 2, gold); gRect(g, x0 + 2, by, 2, 1, goldH); });
      gRect(g, x0 + 7, y0 + 3, bw - 10, 1, gold); gRect(g, x0 + 7, y0 + bh - 4, bw - 10, 1, goldD); gRect(g, x0 + bw - 4, y0 + 3, 1, bh - 6, goldD);
      gRect(g, x0 + 2, y0 + 1, bw - 4, 1, goldH); gRect(g, x0 + 2, y0 + bh - 2, bw - 4, 1, goldD); gRect(g, x0 + bw - 2, y0 + 2, 1, bh - 4, gold);
      const drawCorner = (cx0, cy0, sx, sy) => {
        for (let i = 0; i < 6; i++) { gSet(g, cx0 + sx * i, cy0, gold); gSet(g, cx0, cy0 + sy * i, gold); }
        for (let i = 1; i < 4; i++) { gSet(g, cx0 + sx * i, cy0 + sy, goldH); gSet(g, cx0 + sx, cy0 + sy * i, goldH); }
        gSet(g, cx0 + sx * 2, cy0 + sy * 2, goldD);
      };
      drawCorner(x0 + 2, y0 + 2, 1, 1); drawCorner(x0 + bw - 3, y0 + 2, -1, 1);
      drawCorner(x0 + 2, y0 + bh - 3, 1, -1); drawCorner(x0 + bw - 3, y0 + bh - 3, -1, -1);
      const claspY = y0 + Math.floor(bh / 2) - 4;
      gRect(g, x0 + bw - 4, claspY, 6, 8, gold); gRect(g, x0 + bw - 4, claspY, 6, 1, goldH); gRect(g, x0 + bw - 4, claspY + 7, 6, 1, goldD);
      gRect(g, x0 + bw - 2, claspY + 2, 3, 4, bk.gem); gSet(g, x0 + bw - 1, claspY + 2, '#ffffff');
      gRect(g, cx + 1, y0 + 5, 3, 2, goldH); gRect(g, cx + 1, y0 + bh - 7, 3, 2, gold);
      drawEmblem(g, bk.emblem, cx + 2, y0 + Math.floor(bh / 2));
      blitGrid(ctx, gOutline(g, '#0e1324'));
      const p0 = Math.sin(tm / 300);
      if (bk.emblem === 'kunpeng') {
        ctx.fillStyle = '#7ce6ff'; ctx.fillRect(7, 22 + bob, 5, 1); ctx.fillRect(5, 25 + bob, 6, 1); ctx.fillRect(52, 24 + bob, 5, 1); ctx.fillRect(53, 27 + bob, 6, 1);
        ctx.fillStyle = '#fff5bd'; ctx.fillRect(8, 21 + bob, 2, 1); ctx.fillRect(54, 23 + bob, 2, 1);
      } else if (bk.emblem === 'dragon') {
        [[9, 44], [54, 42], [10, 26], [53, 22]].forEach(([ex, ey], i) => {
          const dy = Math.round(((tm / 90 + i * 7) % 10)); ctx.fillStyle = i % 2 ? '#ffe45e' : '#ff5e3a'; ctx.fillRect(ex, ey - dy, 2, 2);
        });
      } else if (bk.emblem === 'phoenix') {
        ctx.fillStyle = '#ff7b3b'; ctx.fillRect(7, 24 + bob, 2, 3); ctx.fillRect(9, 38 + bob, 2, 2);
        ctx.fillStyle = '#ffe866'; ctx.fillRect(7, 25 + bob, 1, 1);
        ctx.fillStyle = '#7ae8ff'; ctx.fillRect(54, 24 + bob, 2, 3); ctx.fillRect(53, 37 + bob, 3, 1); ctx.fillRect(54, 36 + bob, 1, 3);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(54, 37 + bob, 1, 1);
      } else if (bk.emblem === 'xuanwu') {
        ctx.fillStyle = '#6effef'; [[9, 18], [53, 18], [9, 44], [53, 44]].forEach(([bx, by]) => ctx.fillRect(bx, by + Math.round(p0), 2, 2));
      } else if (bk.emblem === 'thunder') {
        ctx.fillStyle = '#fff078'; ctx.fillRect(8, 19 + bob, 2, 2); ctx.fillRect(6, 21 + bob, 2, 2); ctx.fillRect(8, 23 + bob, 2, 2);
        ctx.fillStyle = '#99a6ff'; ctx.fillRect(54, 33 + bob, 2, 2); ctx.fillRect(56, 35 + bob, 2, 2); ctx.fillRect(54, 37 + bob, 2, 2);
      }
      [[10, 12], [53, 13], [11, 51], [53, 49]].forEach(([sx, sy], i) => {
        const ph = (tm / 340 + i * 1.6) % (Math.PI * 2), a = 0.25 + 0.75 * Math.max(0, Math.sin(ph));
        if (a < 0.35) return;
        ctx.globalAlpha = a; ctx.fillStyle = i % 2 === 0 ? '#ffffff' : bk.aura[1];
        const oy = Math.round(Math.sin(ph) * 1.5);
        ctx.fillRect(sx, sy + oy, 1, 1);
        if (a > 0.72) { ctx.fillRect(sx - 1, sy + oy, 3, 1); ctx.fillRect(sx, sy - 1 + oy, 1, 3); }
      });
      ctx.globalAlpha = 1;
    };
  })();

  /* ================================================================
   * 4. VẬT PHẨM TRIỆU HỒI PHƯỢNG – LONG (28x28)
   * ================================================================ */
  const renderSummon = (function(){
    const N=28, O=6, cx=13.5, PI2=Math.PI*2;
    const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
    const hs=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x);};
    const mk=a=>({o:a[0],d:a[1],m:a[2],l:a[3],w:a[4]});
    const blank=()=>Array.from({length:16},()=>Array(16).fill("."));
    function outline(g){const o=g.map(r=>r.slice());for(let y=0;y<16;y++)for(let x=0;x<16;x++)if(g[y][x]=="."){for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const v=g[y+b]?.[x+a];if(v&&v!="."&&v!="o"){o[y][x]="o";break;}}}return o;}
    const EM=["#ffe27a","#ffa030","#ff5a22"];
    function feather(){const g=blank();
      for(let y=0;y<16;y++){const s=(15-y)/15,x0=7.5+Math.sin(s*Math.PI*1.1)*1.6;
        const hw=s<.08?.5:4.1*Math.pow(Math.sin(Math.PI*cl((s-.03)/.95,0,1)),.7)+.4;
        for(let x=0;x<16;x++){const q=x+.5-x0;if(Math.abs(q)>hw)continue;const r=Math.abs(q)/hw;
          if(r>.78&&s>.3&&s<.92&&(x*5+y*3)%4==0)continue;g[y][x]=r<.22?"w":r<.5?"l":r<.82?"m":"d";}}return g;}
    function star(){const g=blank();
      for(let y=0;y<16;y++)for(let x=0;x<16;x++){const dx=x+.5-8,dy=y+.5-8;
        if(Math.pow(Math.abs(dx),.62)+Math.pow(Math.abs(dy),.62)>Math.pow(8.4,.62))continue;
        g[y][x]=(Math.abs(dx)<1&&Math.abs(dy)<1)?"w":dx<0?(dy<0?"l":"m"):(dy<0?"w":"d");}return g;}
    function pearl(){const g=blank();
      for(let y=0;y<16;y++)for(let x=0;x<16;x++){const dx=x+.5-8,dy=y+.5-9.2,d=Math.hypot(dx,dy);if(d>6)continue;
        const u=dx*.6+dy*.8;g[y][x]=u<-3.6&&d>2?"w":u<-1.4?"l":u<2.4?"m":"d";}
      for(const[x,y,c]of[[8,0,"m"],[7,1,"l"],[8,1,"w"],[9,1,"l"],[8,2,"m"]])g[y][x]=c;return g;}
    function shield(){const g=blank(),M=Array.from({length:16},()=>Array(16).fill(0));
      for(let y=0;y<16;y++){const hw=y<1?4.5:y<9?6.4:Math.max(.6,6.4*(1-(y-8)/7.4));for(let x=0;x<16;x++)if(Math.abs(x+.5-8)<=hw)M[y][x]=1;}
      for(let y=0;y<16;y++)for(let x=0;x<16;x++)if(M[y][x]){const e=!M[y-1]?.[x]||!M[y+1]?.[x]||!M[y][x-1]||!M[y][x+1];
        g[y][x]=e?"l":(y<7?"m":"d");}return g;}
    function bone(){const g=blank();
      for(let i=0;i<10;i++){g[12-i][3+i]="l";g[12-i][4+i]="m";if(11-i>=0)g[11-i][3+i]="w";}
      for(const[ex,ey]of[[2,13],[12,3]])for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)g[ey+b][ex+a]=a+b<0?"w":a+b>0?"m":"l";
      for(const[x,y,c]of[[1,13,"l"],[2,14,"l"],[13,4,"m"],[14,3,"w"],[12,2,"l"],[11,3,"l"],[3,14,"m"],[1,12,"m"]])g[y][x]=c;
      for(const[x,y]of[[6,5],[7,5],[7,6],[8,6],[8,7],[9,7],[9,8]])g[y][x]="y";return g;}
    function dan(){const g=blank();
      for(let y=0;y<16;y++)for(let x=0;x<16;x++){const dx=x+.5-8,dy=y+.5-9.6,d=Math.hypot(dx,dy);if(d>5.8)continue;
        const u=dx*.6+dy*.8;g[y][x]=d<1.7?"w":u<-3?"w":u<-1.2?"l":u<2.2?"m":"d";}
      for(const[x,y,c]of[[8,0,"l"],[8,1,"m"],[7,2,"m"],[8,2,"l"],[9,2,"m"],[8,3,"w"],[6,12,"d"],[8,13,"d"],[10,12,"d"],[7,11,"d"],[9,11,"d"]])g[y][x]=c;return g;}
    const ITEMS=[
      {id:"hoa-phuong-chan-vu", alias:"fire", p:mk(["#3a0f10","#c01c1c","#ff6a1a","#ffb830","#fff2b0"]),g:feather(),
        pre(h){h.aura("#ff6a1a",.45,9.5);for(const a of[.3,.75,1.15]){const L=5+2*Math.sin(h.t*3+a*4);for(let i=2;i<=L;i++){const dx=i*Math.cos(a),dy=i*Math.sin(a)*.9,col=EM[i%3];h.px(cx-dx-1,17-dy,col,.55);h.px(cx+dx,17-dy,col,.55);}}},
        post(h){for(let j=-1;j<=1;j++){const H=1+(Math.sin(h.t*6+j*2)+1)*2;for(let k=0;k<H;k++)h.px(O+7+j,O-1-k,EM[Math.min(2,k)],1-k/(H+1));}h.rise(EM,7,15,9,true,1);h.spark(["#fff2b0","#ffb830"],4,10);}},
      {id:"bang-phuong-han-tinh", alias:"ice", p:mk(["#12305a","#2d78c8","#5fc0f0","#aee8ff","#ffffff"]),g:star(),
        pre(h){h.aura("#5fc0f0",.4,9.5);const L=4+3*Math.sin(h.t*2);for(let i=0;i<L;i++){const a=.8*(1-i/L),col=i%2?"#ffffff":"#aee8ff";h.px(13.5-8-i,13.5,col,a);h.px(13.5+8+i,13.5,col,a);h.px(13.5,13.5-8-i,col,a);h.px(13.5,13.5+8+i,col,a);}},
        post(h){h.ring(true,["#ffffff","#aee8ff"],20,11.5,3.4,15);h.rise(["#ffffff","#aee8ff","#5fc0f0"],6,3,20,false,1);h.spark(["#ffffff","#aee8ff"],5,10.5);}},
      {id:"hai-hon-chau", alias:"m1", p:mk(["#0b3a40","#138a86","#2ec4b0","#7ef0d8","#e6fffa"]),g:pearl(),
        pre(h){h.aura("#2ec4b0",.4,9.5);for(const k of[0,.5]){const f=(h.ph+k)%1,r=2+f*11;for(let i=0;i<28;i++){const a=i/28*PI2;h.px(cx+r*Math.cos(a),22+r*.32*Math.sin(a),"#7ef0d8",.7*(1-f));}}},
        post(h){for(const[off,al]of[[0,1],[2,.6]])for(let x=0;x<16;x++){const y=Math.round(10.6+off+1.3*Math.sin(x*.85-h.t)),v=this.G[y]?.[x];if(v&&v!="."&&v!="o")h.px(x+O,y+O,(x+Math.round(h.t*2))%4==0?"#e6fffa":"#7ef0d8",al);}h.rise(["#e6fffa","#7ef0d8"],5,19,5,true,.9);h.spark(["#e6fffa","#7ef0d8"],5,10.5);}},
      {id:"tram-uyen-lan-giap", alias:"m2", p:mk(["#0a1e4a","#1b4f9c","#2f86e0","#7cc4ff","#e8f6ff"]),g:shield(),
        pre(h){h.aura("#2f86e0",.4,9.5);},
        post(h){for(const wy of[5,8,11])for(let x=0;x<16;x++){const y=Math.round(wy+1.1*Math.sin(x*.8+h.t+wy)),v=this.G[y]?.[x];if(v=="m"||v=="d")h.px(x+O,y+O,"#e8f6ff",.85);}h.rise(["#e8f6ff","#7cc4ff"],5,4,18,true,.8);h.spark(["#e8f6ff","#7cc4ff"],4,10.5);}},
      {id:"bac-minh-loi-cot", alias:"m3", p:{...mk(["#1d0f30","#6a2a9a","#a45ad8","#d9a6ff","#f5e6ff"]),y:"#ffe34a"},g:bone(),
        dyn:ph=>({y:hs(Math.floor(ph*12))>.5?"#fff8b0":"#ffe34a"}),
        pre(h){h.aura("#a45ad8",.2+.3*hs(Math.floor(h.ph*12)),9.5);},
        post(h){const sd=Math.floor(h.ph*12);[[12,3,-.6],[3,12,2.5],[8,8,1.0]].forEach(([sx,sy,b],k)=>{if(hs(sd*3+k)<.4)return;let x=O+sx,y=O+sy;for(let i=0;i<6;i++){const a=b+(hs(sd*17+k*5+i)-.5)*2.2;x+=Math.cos(a)*1.8;y+=Math.sin(a)*1.8;h.px(x,y,i%2?"#fff8b0":"#ffe34a",.95);}});h.spark(["#ffe34a","#d9a6ff"],5,10);}},
      {id:"giao-long-noi-dan", alias:"m4", p:mk(["#4a1a08","#c8420f","#ff8a1f","#ffc545","#fff2c0"]),g:dan(),
        pre(h){h.aura("#ff8a1f",.5,9.5);[100,120,140,160].forEach((a,i)=>{const r=8.4+(i%2)*.5,x=cx+r*Math.cos(a*Math.PI/180),y=15+r*Math.sin(a*Math.PI/180),c=i==3?"#fff2c0":"#ffc545";h.px(x,y,c);h.px(27-x,y,c);});h.ring(false,["#ffc545","#ff8a1f"],20,11.5,3.4,15);},
        post(h){h.ring(true,["#ffc545","#ff8a1f"],20,11.5,3.4,15);const k=.5+.5*Math.sin(h.t*2);h.px(O+8,O+9,"#fff2c0",.4+.5*k);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])h.px(O+8+a,O+9+b,"#fff2c0",.3*k);for(let j=-1;j<=1;j++){const H=1+(Math.sin(h.t*6+j*2)+1)*1.8;for(let q=0;q<H;q++)h.px(O+8+j,O-1-q,EM[Math.min(2,q)],1-q/(H+1));}h.rise(EM,6,9,10,true,1);h.spark(["#fff2b0","#ffb830"],4,10.5);}}
    ];
    const BY_KEY = {};
    ITEMS.forEach((it, idx) => { it.G = outline(it.g); BY_KEY[it.id] = it; BY_KEY[it.alias] = it; BY_KEY[String(idx)] = it; });
    return function(cv, kind, ph) {
      const it = BY_KEY[String(kind)] || ITEMS[0];
      const c = cv.getContext('2d'), t = ph * PI2, P = it.dyn ? { ...it.p, ...it.dyn(ph) } : it.p;
      c.clearRect(0, 0, N, N);
      const px = (x, y, col, a) => { c.globalAlpha = a == null ? 1 : cl(a, 0, 1); c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), 1, 1); c.globalAlpha = 1; };
      const h = { t, ph, px };
      h.aura = (col, k, r0) => { const R = r0 + Math.sin(t * 2) * .9; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const d = Math.hypot(x - cx, y - cx); if (d > 6.5 && d < R && (x + y) % 2 == 0) px(x, y, col, k * (1 - (d - 6.5) / (R - 6.5)) * (.65 + .35 * Math.sin(t * 3 + d))); } };
      h.rise = (cols, n, x0, w, up, al) => { for (let i = 0; i < n; i++) { const yy = up ? 27 - ((ph * 28 + i * 5) % 28) : ((ph * 28 + i * 5) % 28), xx = x0 + ((i * 7) % w) + Math.sin(t * 2 + i) * 1.3; px(xx, yy, cols[i % cols.length], Math.sin(yy / 27 * Math.PI) * al); } };
      h.ring = (f, cols, n, rx, ry, cy) => { for (let i = 0; i < n; i++) { const a = i / n * PI2 + t; if ((Math.sin(a) > 0) !== f) continue; px(cx + rx * Math.cos(a), cy + ry * Math.sin(a), cols[i % cols.length], f ? 1 : .6); } };
      h.spark = (cols, n, r0) => { for (let i = 0; i < n; i++) { const a = i * 2.399 + t * (i % 2 ? 1 : -1), r = r0 + (i % 3) * 1.4, q = Math.sin(t * 3 + i * 1.7); if (q < 0) continue; const col = cols[i % cols.length], x = cx + r * Math.cos(a), y = cx + r * Math.sin(a); px(x, y, col); if (q > .6) { px(x + 1, y, col); px(x - 1, y, col); px(x, y + 1, col); px(x, y - 1, col); } } };
      it.pre && it.pre.call(it, h);
      const sw = ph * 1.3 - .15;
      for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
        const ch = it.G[y][x]; if (ch == ".") continue; let col = P[ch];
        if (ch != "o" && Math.abs((x + y) / 30 - sw) < .04) col = P.w;
        px(x + O, y + O, col);
      }
      it.post && it.post.call(it, h);
    };
  })();

  /* ================================================================
   * 5. SƠN HẢI ĐỒ ICON & BACKGROUND PACK
   * ================================================================ */
  const SHD = (function(){
    function makeGrid(w, h) { return new Array(w * h).fill(null); }
    function gSet(g, w, h, x, y, c) { x = x | 0; y = y | 0; if (x >= 0 && x < w && y >= 0 && y < h) g[y * w + x] = c; }
    function gRect(g, w, h, x, y, rw, rh, c) { for (let j = 0; j < rh; j++) for (let i = 0; i < rw; i++) gSet(g, w, h, x + i, y + j, c); }
    function gDisc(g, w, h, cx, cy, r, c) { const r2 = r * r; for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) if (dx * dx + dy * dy <= r2) gSet(g, w, h, cx + dx, cy + dy, c); }
    function gOutline(g, w, h, col) {
      const out = g.slice();
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        if (g[y * w + x]) continue;
        if ((x > 0 && g[y * w + x - 1]) || (x < w - 1 && g[y * w + x + 1]) || (y > 0 && g[(y - 1) * w + x]) || (y < h - 1 && g[(y + 1) * w + x])) out[y * w + x] = col;
      }
      return out;
    }
    function blit(ctx, g, w, h) {
      for (let y = 0; y < h; y++) {
        let sx = -1, sc = null;
        for (let x = 0; x <= w; x++) {
          const c = x < w ? g[y * w + x] : null;
          if (c !== sc) { if (sc) { ctx.fillStyle = sc; ctx.fillRect(sx, y, x - sx, 1); } sc = c; sx = x; }
        }
      }
    }
    function drawMainIcon(cv, tm) {
      const ctx = cv.getContext('2d'), W = 48, H = 48;
      ctx.clearRect(0, 0, W, H);
      const g = makeGrid(W, H), gold = '#ffd24c', goldH = '#fff7bd', goldD = '#ba7d14', paper = '#f5e6c0', paperD = '#d4bc85';
      for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2 + tm / 3200;
        ctx.globalAlpha = 0.35 + 0.2 * Math.sin(tm / 400 + i); ctx.fillStyle = '#8cc8ff';
        ctx.fillRect(Math.round(24 + Math.cos(a) * 20), Math.round(24 + Math.sin(a) * 20), 1, 1);
      }
      ctx.globalAlpha = 1;
      const R = (x, y, rw, rh, c) => gRect(g, W, H, x, y, rw, rh, c), P = (x, y, c) => gSet(g, W, H, x, y, c);
      R(5, 11, 4, 26, gold); R(5, 11, 2, 26, goldH); R(6, 8, 2, 3, '#52e0b8'); R(6, 37, 2, 3, '#52e0b8');
      R(39, 11, 4, 26, gold); R(39, 11, 2, 26, goldH); R(40, 8, 2, 3, '#52e0b8'); R(40, 37, 2, 3, '#52e0b8');
      R(9, 13, 30, 22, paper); R(9, 13, 30, 2, gold); R(9, 33, 30, 2, goldD); R(9, 15, 2, 18, paperD); R(37, 15, 2, 18, paperD);
      R(11, 15, 26, 10, '#234b8a'); R(11, 21, 26, 4, '#3a79c2'); R(30, 17, 3, 3, '#ffe57a'); P(31, 18, '#ffffff');
      for (let i = 0; i < 9; i++) R(13 + Math.floor(i / 2), 25 - i, 10 - i, 1, i > 5 ? '#7be6d0' : '#2ea89c');
      for (let i = 0; i < 7; i++) R(22 + Math.floor(i / 2), 25 - i, 9 - i, 1, i > 4 ? '#52c2b8' : '#1f7a85');
      R(11, 26, 26, 7, '#1b5fa8'); R(11, 29, 26, 4, '#133e7a');
      const waveShift = Math.floor(tm / 350) % 4;
      for (let x = 12; x < 36; x += 4) { R(x + (waveShift % 2), 27, 2, 1, '#99e6ff'); R(x + 1, 30, 2, 1, '#5cb8ff'); }
      R(22, 9, 4, 4, goldH); P(23, 8, '#ffffff'); P(24, 8, '#ffffff');
      blit(ctx, gOutline(g, W, H, '#141b30'), W, H);
    }
    function drawMainBg(cv, tm) {
      const ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
      const bands = ['#070b1a', '#0c132b', '#121e42', '#192b59', '#213a70', '#2b4d87'], bh = Math.ceil(H / bands.length);
      bands.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(0, i * bh, W, bh + 1); });
      const stars = [[18,12],[42,22],[68,9],[95,18],[124,14],[152,24],[182,11],[214,19],[228,34],[32,38],[140,32],[200,30]];
      ctx.fillStyle = 'rgba(130, 180, 255, 0.22)'; ctx.fillRect(42, 22, 26, 1); ctx.fillRect(95, 18, 29, 1);
      stars.forEach(([sx, sy], i) => { ctx.globalAlpha = 0.45 + 0.5 * Math.sin(tm / 450 + i * 1.3); ctx.fillStyle = i % 3 === 0 ? '#ffe896' : '#cfe4ff'; ctx.fillRect(sx, sy, 1, 1); });
      ctx.globalAlpha = 1;
      const mx = Math.round(W * 0.78), my = Math.round(H * 0.24);
      ctx.fillStyle = 'rgba(255, 235, 165, 0.14)'; ctx.fillRect(mx - 12, my - 12, 24, 24);
      for (let dy = -8; dy <= 8; dy++) for (let dx = -8; dx <= 8; dx++) if (dx * dx + dy * dy <= 64) { ctx.fillStyle = (dx + dy < -2) ? '#fff9de' : '#f5d276'; ctx.fillRect(mx + dx, my + dy, 1, 1); }
      const iy = Math.round(H * 0.3 + Math.sin(tm / 900) * 1.2);
      ctx.fillStyle = '#244778'; ctx.fillRect(24, iy, 28, 4); ctx.fillStyle = '#183157'; ctx.fillRect(28, iy + 4, 20, 4); ctx.fillStyle = '#11223d'; ctx.fillRect(33, iy + 8, 10, 4);
      ctx.fillStyle = '#38a389'; ctx.fillRect(25, iy - 1, 26, 2); ctx.fillStyle = '#f5cf64'; ctx.fillRect(35, iy - 6, 6, 5);
      ctx.fillStyle = '#ff6b57'; ctx.fillRect(33, iy - 7, 10, 2); ctx.fillRect(35, iy - 10, 6, 2);
      const horY = Math.round(H * 0.68);
      for (let x = 0; x < W; x++) {
        const h1 = Math.round(Math.sin(x * 0.045) * 14 + Math.cos(x * 0.09) * 7 + 20); ctx.fillStyle = '#162952'; ctx.fillRect(x, horY - h1, 1, h1);
        const h2 = Math.round(Math.sin(x * 0.065 + 1.8) * 10 + Math.cos(x * 0.13) * 5 + 12); ctx.fillStyle = '#1d3b6b'; ctx.fillRect(x, horY - h2, 1, h2);
        ctx.fillStyle = 'rgba(130, 195, 255, 0.25)'; ctx.fillRect(x, horY - 3, 1, 3);
      }
      ctx.fillStyle = '#0e244a'; ctx.fillRect(0, horY, W, H - horY); ctx.fillStyle = '#091836'; ctx.fillRect(0, horY + Math.round((H - horY) * 0.45), W, H);
      const shift = Math.floor(tm / 280) % 12;
      for (let y = horY + 3; y < H - 2; y += 5) for (let x = (y * 7 + shift) % 16; x < W; x += 18) {
        const nearMoon = Math.abs(x - mx) < 28;
        ctx.fillStyle = nearMoon ? 'rgba(255, 232, 148, 0.55)' : 'rgba(102, 178, 255, 0.32)'; ctx.fillRect(x, y, nearMoon ? 7 : 5, 1);
      }
      ctx.globalAlpha = 0.16; ctx.fillStyle = '#ffd870';
      for (let i = 0; i < 48; i++) { const a = (i / 48) * Math.PI * 2 + tm / 6000; ctx.fillRect(Math.round(W / 2 + Math.cos(a) * 34), Math.round(H * 0.5 + Math.sin(a) * 34), 1, 1); }
      ctx.globalAlpha = 1;
    }
    function drawRealmIcon(cv, id) {
      const ctx = cv.getContext('2d'), W = 24, H = 24;
      ctx.clearRect(0, 0, W, H);
      const g = makeGrid(W, H), R = (x, y, rw, rh, c) => gRect(g, W, H, x, y, rw, rh, c);
      if (id === 'ha' || id === 'base') { R(11, 12, 2, 7, '#4fd17b'); R(6, 8, 5, 4, '#6cf096'); R(7, 11, 4, 2, '#35a85e'); R(13, 7, 5, 4, '#6cf096'); R(13, 10, 4, 2, '#35a85e'); }
      else if (id === 'tan' || id === 'new') { R(6, 6, 12, 12, '#3b8df5'); R(8, 8, 8, 8, '#7ae0ff'); R(11, 4, 2, 16, '#ffe066'); R(4, 11, 16, 2, '#ffe066'); }
      else if (id === 'bi' || id === 'secret') { R(8, 10, 8, 9, '#ff6229'); R(10, 6, 4, 5, '#ff9436'); R(10, 12, 4, 5, '#ffe866'); }
      else if (id === 'long') { R(6, 9, 12, 8, '#28b899'); R(8, 6, 8, 4, '#5ce6c4'); R(10, 10, 4, 4, '#ffe052'); }
      blit(ctx, gOutline(g, W, H, '#10182b'), W, H);
    }
    function drawDragonBossHead(R, P, D, pal, isKing) {
      const [dark, mid, hi, horn, eye, aura] = pal;
      if (isKing) {
        D(16, 16, 12, aura); D(16, 16, 10, null);
        R(11, 5, 10, 3, '#ffd24c'); R(11, 3, 2, 2, '#fff5bd'); R(15, 2, 2, 3, '#fff5bd'); R(19, 3, 2, 2, '#fff5bd'); P(16, 6, '#ff3b5c');
      } else {
        R(9, 6, 3, 5, horn); R(7, 4, 3, 3, horn); R(20, 6, 3, 5, horn); R(22, 4, 3, 3, horn);
      }
      R(10, 9, 12, 10, mid); R(11, 8, 10, 3, hi); R(8, 12, 3, 6, dark); R(21, 12, 3, 6, dark);
      R(11, 18, 10, 6, mid); R(12, 19, 8, 2, hi); R(12, 24, 2, 3, '#ffffff'); R(18, 24, 2, 3, '#ffffff'); R(14, 23, 4, 2, dark);
      R(11, 13, 3, 2, eye); P(12, 13, '#ffffff'); R(18, 13, 3, 2, eye); P(19, 13, '#ffffff');
      R(15, 10, 2, 3, aura); R(6, 19, 4, 2, horn); R(22, 19, 4, 2, horn);
    }
    function drawLocIcon(cv, id) {
      const ctx = cv.getContext('2d'), W = 32, H = 32;
      ctx.clearRect(0, 0, W, H);
      const g = makeGrid(W, H), R = (x, y, rw, rh, c) => gRect(g, W, H, x, y, rw, rh, c), P = (x, y, c) => gSet(g, W, H, x, y, c), D = (cx, cy, r, c) => gDisc(g, W, H, cx, cy, r, c);
      if (id === 'field') { R(14, 18, 4, 9, '#8c5a32'); R(15, 18, 2, 9, '#b57845'); R(8, 10, 16, 9, '#2fa857'); R(10, 7, 12, 6, '#5ce082'); R(12, 9, 5, 3, '#9ef7b2'); R(7, 25, 18, 3, '#45c76e'); }
      else if (id === 'village') { R(6, 21, 20, 4, '#2ea87c'); R(8, 20, 16, 2, '#5ce0ad'); R(8, 14, 6, 7, '#f27eb4'); R(18, 14, 6, 7, '#f27eb4'); R(11, 11, 10, 10, '#ff9ec9'); R(13, 9, 6, 8, '#ffd4e8'); R(14, 15, 4, 3, '#ffe066'); }
      else if (id === 'beach') { R(19, 6, 6, 6, '#ffe066'); R(20, 7, 4, 4, '#fff7bd'); R(5, 17, 22, 9, '#1c7ed6'); R(5, 21, 22, 5, '#1357a6'); R(7, 13, 12, 5, '#4dabf7'); R(9, 12, 7, 2, '#ffffff'); R(17, 19, 6, 2, '#a5d8ff'); }
      else if (id === 'casino') { R(13, 5, 6, 2, '#ffd24c'); R(8, 7, 16, 15, '#d92638'); R(10, 8, 12, 13, '#ff4757'); R(13, 10, 6, 9, '#ffe066'); R(15, 12, 2, 5, '#d92638'); R(13, 22, 6, 2, '#ffd24c'); R(15, 24, 2, 4, '#ff4757'); }
      else if (id === 'dojo') { for (let i = 0; i < 16; i++) { R(8 + i, 8 + i, 2, 2, i > 11 ? '#c78732' : '#d8e4f5'); R(22 - i, 8 + i, 2, 2, i > 11 ? '#c78732' : '#eef5ff'); } R(14, 14, 4, 4, '#ffd24c'); }
      else if (id === 'shrine') { R(10, 6, 12, 3, '#ffe066'); R(12, 5, 8, 2, '#ffffff'); R(10, 11, 12, 3, '#e8edf7'); R(12, 14, 3, 10, '#cfd8eb'); R(17, 14, 3, 10, '#e8edf7'); R(8, 24, 16, 3, '#b8c4de'); }
      else if (id === 'ice') { R(15, 5, 2, 22, '#99f0ff'); R(5, 15, 22, 2, '#99f0ff'); for (let i = 0; i < 12; i++) { R(10 + i, 10 + i, 2, 1, '#5cd6ff'); R(20 - i, 10 + i, 2, 1, '#5cd6ff'); } R(13, 13, 6, 6, '#ffffff'); }
      else if (id === 'cave') { R(6, 10, 20, 16, '#3b184f'); R(8, 8, 16, 4, '#592375'); R(10, 13, 12, 13, '#12081c'); R(13, 16, 6, 4, '#ff2e4c'); R(15, 17, 2, 2, '#ffe066'); }
      else if (id === 'forge') { R(13, 6, 6, 7, '#ff6b26'); R(14, 8, 4, 5, '#ffe066'); R(6, 15, 20, 4, '#73829e'); R(8, 15, 16, 2, '#a8b7d4'); R(11, 19, 10, 4, '#4e5b73'); R(8, 23, 16, 3, '#63718a'); }
      else if (id === 'sword') { R(15, 5, 2, 15, '#fff5bd'); R(14, 6, 1, 13, '#ffe066'); R(10, 11, 12, 2, '#ffd24c'); R(14, 4, 4, 2, '#5ce0ff'); R(8, 20, 16, 7, '#6c7a96'); R(10, 19, 12, 3, '#97a6c4'); }
      else if (id === 'akaza') { R(8, 8, 16, 16, '#1b2b59'); R(15, 6, 2, 20, '#5ce6ff'); R(6, 15, 20, 2, '#5ce6ff'); R(11, 11, 10, 10, '#eb3452'); R(13, 13, 6, 6, '#7ae8ff'); R(15, 15, 2, 2, '#ffffff'); }
      else if (id === 'vuitown') { R(8, 13, 16, 13, '#e8dec8'); R(7, 11, 6, 3, '#e84343'); R(19, 11, 6, 3, '#e84343'); R(12, 7, 8, 6, '#f5d259'); R(14, 5, 4, 2, '#ff6b57'); R(14, 19, 4, 7, '#6e4326'); R(10, 16, 2, 2, '#ffe066'); R(20, 16, 2, 2, '#ffe066'); }
      else if (id === 'vuilake') { R(6, 17, 20, 9, '#17a69c'); R(8, 19, 16, 5, '#38d9c4'); R(12, 7, 8, 8, '#ffe994'); R(14, 8, 4, 4, '#ffffff'); R(12, 20, 8, 2, '#fff5bd'); R(8, 12, 2, 2, '#a8ff8a'); R(22, 13, 2, 2, '#a8ff8a'); }
      else if (id === 'vuifarm') { R(10, 14, 12, 12, '#d9483b'); R(9, 12, 14, 3, '#8c3b2b'); R(14, 19, 4, 7, '#ffe066'); for (let i = 0; i < 10; i++) { R(11 + i, 6 + i, 2, 1, '#fff3c4'); R(19 - i, 6 + i, 2, 1, '#fff3c4'); } R(6, 25, 20, 2, '#62cc68'); }
      else if (id === 'vuisheep') { R(6, 24, 20, 3, '#58c96b'); R(11, 21, 2, 4, '#473c38'); R(19, 21, 2, 4, '#473c38'); D(16, 16, 6, '#f7f9fc'); D(12, 16, 4, '#eef2f7'); D(20, 16, 4, '#eef2f7'); D(16, 12, 4, '#ffffff'); R(8, 14, 6, 5, '#594a45'); R(7, 13, 2, 2, '#3d322e'); R(13, 13, 2, 2, '#3d322e'); P(9, 16, '#ffffff'); P(12, 16, '#ffffff'); P(10, 18, '#f5a6b8'); }
      else if (id === 'vuiforest') { R(13, 19, 6, 8, '#3b2b52'); R(15, 20, 2, 7, '#2dd4bf'); D(16, 16, 5, '#198f83'); D(16, 15, 3, '#5efce8'); R(10, 11, 3, 2, '#7efce8'); R(8, 7, 2, 5, '#7efce8'); R(6, 6, 2, 3, '#d9fff8'); R(19, 11, 3, 2, '#7efce8'); R(22, 7, 2, 5, '#7efce8'); R(24, 6, 2, 3, '#d9fff8'); P(15, 16, '#ffffff'); P(17, 16, '#ffffff'); P(7, 21, '#ffe066'); P(24, 19, '#a8ff8a'); }
      else if (id === 'xangu') { R(6, 8, 2, 18, '#36b56d'); R(24, 8, 2, 18, '#36b56d'); R(5, 13, 4, 1, '#7cf0a8'); R(23, 16, 4, 1, '#7cf0a8'); R(9, 10, 14, 3, '#258f79'); R(7, 12, 18, 2, '#4ae0bd'); R(11, 14, 3, 12, '#a36539'); R(18, 14, 3, 12, '#a36539'); R(14, 14, 4, 4, '#ffd24c'); R(9, 25, 14, 2, '#6b7a8c'); }
      else if (id === 'newland') { D(16, 16, 10, '#45248a'); D(16, 16, 8, '#7b4ce0'); D(16, 16, 5, '#c4b5fd'); D(16, 16, 2, '#ffffff'); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; P(Math.round(16 + Math.cos(a) * 10), Math.round(16 + Math.sin(a) * 6), i % 2 ? '#ffe066' : '#7ae8ff'); } P(7, 7, '#ffffff'); P(25, 9, '#ffe066'); P(23, 24, '#7ae8ff'); }
      else if (id === 'xatre') { [9, 15, 21].forEach((bx, idx) => { const top = idx === 1 ? 5 : 7; R(bx, top, 3, 21 - (top - 5), idx === 1 ? '#4ade80' : '#26a65b'); R(bx, top + 5, 3, 1, '#14693a'); R(bx, top + 11, 3, 1, '#14693a'); R(bx, top + 17, 3, 1, '#14693a'); }); R(5, 9, 4, 2, '#86efac'); R(23, 11, 4, 2, '#86efac'); R(12, 6, 3, 2, '#bbf7d0'); }
      else if (id === 'mangxa') { D(16, 17, 8, '#166534'); R(10, 9, 12, 9, '#22c55e'); R(12, 8, 8, 3, '#86efac'); R(11, 13, 3, 2, '#facc15'); R(18, 13, 3, 2, '#facc15'); P(12, 13, '#dc2626'); P(19, 13, '#dc2626'); R(12, 18, 2, 4, '#ffffff'); R(18, 18, 2, 4, '#ffffff'); R(12, 23, 2, 2, '#a3e635'); R(18, 24, 2, 2, '#a3e635'); }
      else if (id === 'xavuong') { R(7, 13, 18, 13, '#1f2937'); R(5, 11, 22, 3, '#3f6212'); R(8, 8, 16, 3, '#65a30d'); R(12, 6, 8, 2, '#a3e635'); R(11, 16, 10, 10, '#0f172a'); R(12, 18, 3, 2, '#bef264'); R(17, 18, 3, 2, '#bef264'); P(15, 9, '#facc15'); P(16, 9, '#facc15'); }
      else if (id === 'bm_z1') { R(5, 18, 22, 9, '#0f3d7a'); R(5, 22, 22, 5, '#09244d'); R(6, 15, 10, 4, '#2563eb'); R(16, 16, 10, 4, '#38bdf8'); R(7, 14, 7, 2, '#bae6fd'); R(17, 15, 7, 2, '#ffffff'); R(11, 7, 10, 4, '#38bdf8'); R(13, 5, 7, 3, '#fde047'); R(9, 10, 14, 4, '#1d4ed8'); R(14, 9, 4, 4, '#fef08a'); }
      else if (id === 'bm_z2') { D(16, 16, 9, '#0c4a6e'); D(16, 16, 7, '#0284c7'); D(16, 16, 4, '#38bdf8'); D(16, 16, 2, '#bae6fd'); R(7, 9, 4, 2, '#7dd3fc'); R(21, 21, 4, 2, '#7dd3fc'); }
      else if (id === 'bm_z3') { R(5, 18, 22, 9, '#0b356e'); D(16, 15, 6, '#1e40af'); D(16, 15, 4, '#38bdf8'); D(16, 15, 2, '#fde047'); R(8, 9, 3, 4, '#a855f7'); R(21, 9, 3, 4, '#a855f7'); }
      else if (id === 'bm_z4') { R(6, 22, 20, 5, '#0c4a6e'); R(9, 12, 14, 3, '#38bdf8'); R(11, 9, 10, 3, '#fde047'); R(10, 15, 3, 7, '#7dd3fc'); R(19, 15, 3, 7, '#7dd3fc'); D(16, 17, 3, '#facc15'); }
      else if (id === 'bm_z5') { R(5, 20, 22, 6, '#09244d'); R(7, 10, 18, 5, '#2563eb'); R(9, 6, 14, 4, '#fde047'); R(13, 4, 6, 3, '#ffffff'); R(10, 14, 12, 5, '#38bdf8'); R(14, 12, 4, 6, '#fef08a'); }
      else if (id === 'phs_z1') { for (let i = 0; i < 11; i++) { R(6 + Math.floor(i / 2), 25 - i, 12 - i, 1, i > 7 ? '#e0f2fe' : '#38bdf8'); R(15 + Math.floor(i / 2), 25 - i, 11 - i, 1, i > 7 ? '#fef08a' : '#ea580c'); } R(13, 8, 6, 10, '#f97316'); R(14, 5, 4, 6, '#facc15'); R(15, 10, 2, 6, '#ffffff'); R(9, 10, 4, 3, '#fb923c'); R(19, 10, 4, 3, '#fb923c'); }
      else if (id === 'phs_z2') { for (let i = 0; i < 13; i++) R(7 + Math.floor(i / 2), 25 - i, 18 - i, 1, i > 8 ? '#e0f2fe' : '#0284c7'); R(15, 5, 2, 18, '#bae6fd'); R(11, 13, 10, 2, '#ffffff'); R(13, 9, 6, 6, '#7dd3fc'); }
      else if (id === 'phs_z3') { R(7, 21, 18, 5, '#7c2d12'); R(10, 18, 12, 3, '#f97316'); R(13, 7, 6, 10, '#fb923c'); R(14, 4, 4, 5, '#fde047'); R(8, 10, 4, 4, '#38bdf8'); R(20, 10, 4, 4, '#facc15'); P(15, 11, '#ffffff'); }
      else if (id === 'dragon_island') { R(6, 18, 20, 4, '#92400e'); R(9, 22, 14, 4, '#78350f'); R(12, 26, 8, 2, '#451a03'); R(7, 16, 18, 3, '#22c55e'); for (let i = 0; i < 8; i++) R(10 + Math.floor(i / 2), 16 - i, 12 - i, 1, i > 4 ? '#f59e0b' : '#b45309'); D(16, 8, 3, '#fde047'); P(15, 7, '#ffffff'); }
      else if (id === 'drg_z1') { R(5, 18, 22, 9, '#166534'); R(7, 20, 18, 5, '#22c55e'); D(11, 19, 2, '#a3e635'); D(20, 21, 2, '#a3e635'); D(16, 15, 2, '#bef264'); R(13, 8, 6, 8, '#15803d'); R(15, 6, 4, 4, '#4ade80'); P(16, 8, '#facc15'); }
      else if (id === 'drg_z2') { for (let i = 0; i < 14; i++) R(6 + Math.floor(i / 2), 25 - i, 20 - i, 1, i > 9 ? '#7f1d1d' : '#450a0a'); R(13, 10, 6, 5, '#f97316'); R(14, 6, 4, 6, '#fde047'); R(15, 14, 2, 10, '#ef4444'); R(16, 16, 2, 8, '#fb923c'); }
      else if (id === 'drg_z3') { R(7, 17, 18, 5, '#bae6fd'); R(10, 14, 12, 4, '#ffffff'); R(10, 22, 12, 4, '#38bdf8'); R(8, 8, 14, 2, '#7dd3fc'); R(18, 10, 5, 2, '#e0f2fe'); R(11, 11, 10, 2, '#38bdf8'); }
      else if (id === 'drg_z4') { R(6, 23, 20, 4, '#0369a1'); R(8, 12, 16, 3, '#0ea5e9'); R(10, 9, 12, 3, '#38bdf8'); R(9, 15, 3, 9, '#7dd3fc'); R(20, 15, 3, 9, '#7dd3fc'); D(16, 18, 3, '#fde047'); P(15, 17, '#ffffff'); }
      else if (id === 'drg_z5') { R(6, 7, 20, 7, '#312e81'); R(9, 5, 14, 5, '#6366f1'); R(16, 11, 4, 4, '#fde047'); R(13, 14, 5, 4, '#fef08a'); R(15, 18, 4, 4, '#fde047'); R(12, 22, 4, 5, '#c084fc'); }
      else if (id === 'drg_b1') { drawDragonBossHead(R, P, D, ['#7f1d1d', '#dc2626', '#f87171', '#fb923c', '#fde047', '#f97316'], false); }
      else if (id === 'drg_b2') { drawDragonBossHead(R, P, D, ['#1e3a8a', '#2563eb', '#60a5fa', '#fde047', '#fef08a', '#38bdf8'], false); }
      else if (id === 'drg_b3') { drawDragonBossHead(R, P, D, ['#0c4a6e', '#0284c7', '#7dd3fc', '#e0f2fe', '#ffffff', '#bae6fd'], false); }
      else if (id === 'drg_b4') { drawDragonBossHead(R, P, D, ['#312e81', '#4f46e5', '#a5b4fc', '#38bdf8', '#fde047', '#c084fc'], false); }
      else if (id === 'drg_b5') { drawDragonBossHead(R, P, D, ['#92400e', '#f59e0b', '#fde047', '#ffffff', '#38bdf8', '#fef08a'], false); }
      else if (id === 'drg2_island') { D(16, 10, 6, '#fbbf24'); D(16, 10, 4, '#fef08a'); R(6, 18, 20, 4, '#7c2d12'); R(9, 22, 14, 4, '#451a03'); R(7, 16, 18, 3, '#10b981'); R(11, 10, 10, 7, '#f59e0b'); R(9, 12, 14, 2, '#fde047'); R(14, 6, 4, 4, '#ffffff'); }
      else if (id === 'drg2_z1') { R(5, 10, 7, 17, '#3b0764'); R(20, 10, 7, 17, '#3b0764'); R(7, 12, 5, 15, '#581c87'); R(20, 12, 5, 15, '#581c87'); R(10, 21, 12, 6, '#15803d'); R(12, 18, 8, 5, '#4ade80'); D(16, 13, 3, '#a3e635'); P(15, 12, '#ffffff'); }
      else if (id === 'drg2_z2') { for (let i = 0; i < 14; i++) R(5 + Math.floor(i / 2), 26 - i, 22 - i, 1, i > 9 ? '#991b1b' : '#450a0a'); R(11, 7, 10, 6, '#f97316'); R(13, 5, 6, 5, '#fde047'); R(8, 10, 3, 4, '#fb923c'); R(21, 10, 3, 4, '#fb923c'); R(14, 15, 4, 11, '#ef4444'); R(15, 15, 2, 10, '#fef08a'); }
      else if (id === 'drg2_z3') { for (let i = 0; i < 12; i++) { R(5 + Math.floor(i / 2), 25 - i, 12 - i, 1, i > 7 ? '#ffffff' : '#38bdf8'); R(15 + Math.floor(i / 2), 25 - i, 12 - i, 1, i > 7 ? '#e0f2fe' : '#0284c7'); } D(16, 10, 4, '#bae6fd'); D(16, 10, 2, '#ffffff'); R(8, 8, 16, 2, '#7dd3fc'); }
      else if (id === 'drg2_z4') { D(16, 17, 10, '#0c4a6e'); D(16, 17, 8, '#0284c7'); D(16, 17, 5, '#38bdf8'); D(16, 17, 3, '#fde047'); P(15, 16, '#ffffff'); R(6, 10, 8, 2, '#7dd3fc'); R(18, 23, 8, 2, '#7dd3fc'); }
      else if (id === 'drg2_z5') { R(7, 10, 18, 3, '#f59e0b'); R(9, 7, 14, 3, '#fde047'); R(9, 13, 3, 13, '#d97706'); R(20, 13, 3, 13, '#d97706'); R(14, 13, 4, 12, '#4f46e5'); R(15, 11, 2, 14, '#fef08a'); R(6, 5, 2, 7, '#a855f7'); R(24, 5, 2, 7, '#a855f7'); }
      else if (id === 'drg2_b1') { drawDragonBossHead(R, P, D, ['#7f1d1d', '#ef4444', '#fca5a5', '#fde047', '#fef08a', '#fb923c'], true); }
      else if (id === 'drg2_b2') { drawDragonBossHead(R, P, D, ['#1e3a8a', '#3b82f6', '#93c5fd', '#fde047', '#ffffff', '#60a5fa'], true); }
      else if (id === 'drg2_b3') { drawDragonBossHead(R, P, D, ['#0c4a6e', '#0ea5e9', '#bae6fd', '#ffffff', '#fef08a', '#7dd3fc'], true); }
      else if (id === 'drg2_b4') { drawDragonBossHead(R, P, D, ['#312e81', '#6366f1', '#c4b5fd', '#fde047', '#38bdf8', '#a855f7'], true); }
      else if (id === 'drg2_b5') { drawDragonBossHead(R, P, D, ['#92400e', '#f59e0b', '#fef08a', '#ffffff', '#38bdf8', '#fde047'], true); }
      else { R(10, 10, 12, 12, '#60a5fa'); R(12, 12, 8, 8, '#fde047'); }
      blit(ctx, gOutline(g, W, H, '#0d1324'), W, H);
    }
    function drawLocBg(cv, id) {
      const ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
      const fill = (x, y, rw, rh, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, rw, rh); };
      const themes = {
        field: ['#1d4f6e', '#2f827d', '#3cb371', '#227548'], village: ['#1b2a52', '#2b4d78', '#1f7a6c', '#14524a'],
        beach: ['#1c5896', '#3ca0de', '#1c7ed6', '#e0bd75'], casino: ['#2b1224', '#591c31', '#8a2b2b', '#42161c'],
        dojo: ['#2b2240', '#5e3b4c', '#8a5542', '#4d3629'], shrine: ['#1e386b', '#4170ad', '#75a6db', '#cfd9eb'],
        ice: ['#10264a', '#1f4f85', '#4ca6db', '#bce8ff'], cave: ['#14071c', '#2e0f38', '#4f1233', '#210714'],
        forge: ['#240e0e', '#591c12', '#993314', '#38130d'], sword: ['#1c2138', '#333d63', '#52618f', '#2a324d'],
        akaza: ['#0d122b', '#1c244f', '#3d1d42', '#171229'], vuitown: ['#242254', '#493c85', '#78529e', '#3b2b59'],
        vuilake: ['#102e42', '#1b596e', '#1e8c82', '#124f54'], vuifarm: ['#245c8f', '#4e9bd1', '#d9a841', '#4b8f42'],
        vuisheep: ['#266396', '#56a6d9', '#67c26f', '#398a49'], vuiforest: ['#0d2630', '#164a52', '#1f7a6e', '#103b38'],
        xangu: ['#132e33', '#1e574e', '#2d7d64', '#18453a'], newland: ['#0d0a26', '#241759', '#4c288f', '#1c1142'],
        xatre: ['#102b24', '#1a523e', '#2a8056', '#164a32'], mangxa: ['#0d1f18', '#173d28', '#255c2e', '#102916'],
        xavuong: ['#121426', '#212b38', '#334d21', '#141f12'],
        bm_z1: ['#071530', '#0d2c61', '#144c8f', '#09234a'], bm_z2: ['#061b3a', '#0c366b', '#0f5c8a', '#072247'],
        bm_z3: ['#091230', '#16285e', '#1e4a8f', '#0a1c42'], bm_z4: ['#081d38', '#113a6b', '#196699', '#09264a'],
        bm_z5: ['#071333', '#132d6e', '#2563eb', '#0b2254'],
        phs_z1: ['#1c1738', '#522138', '#99341f', '#1d466e'], phs_z2: ['#0c203d', '#163f6e', '#256ba3', '#0d2a4d'],
        phs_z3: ['#290e1c', '#6e2024', '#b5461b', '#1b355e'],
        dragon_island: ['#1a183b', '#472a4f', '#8c4820', '#2b1d14'], drg_z1: ['#0f2419', '#1a472d', '#2b733e', '#13361e'],
        drg_z2: ['#260c0c', '#631a12', '#a83416', '#3d100a'], drg_z3: ['#132a4f', '#24588a', '#5ca9db', '#274f78'],
        drg_z4: ['#081f3d', '#0f4273', '#1b72a8', '#0a2d52'], drg_z5: ['#131036', '#2b206e', '#553399', '#1c154d'],
        drg_b1: ['#24070a', '#5e1117', '#9e1c1c', '#360a0d'], drg_b2: ['#0b1438', '#173073', '#2957b3', '#122254'],
        drg_b3: ['#0a213b', '#144775', '#3489bd', '#0f3052'], drg_b4: ['#110f38', '#252175', '#4c3eb3', '#191652'],
        drg_b5: ['#2b1b0a', '#694012', '#b87718', '#42280b'], drg2_island: ['#1f1238', '#54265e', '#b56c1d', '#331c10'],
        drg2_z1: ['#170a2b', '#361557', '#1e663e', '#122924'], drg2_z2: ['#290a0a', '#701810', '#c23f13', '#420f08'],
        drg2_z3: ['#0e2445', '#1d5285', '#68bae8', '#1d446b'], drg2_z4: ['#061830', '#0c3661', '#166399', '#082342'],
        drg2_z5: ['#171038', '#39227a', '#8c5a18', '#24174f'], drg2_b1: ['#2b070c', '#6e1118', '#b8251d', '#3d090c'],
        drg2_b2: ['#0c1640', '#1c3b8a', '#396ed4', '#14255c'], drg2_b3: ['#0b2645', '#17548a', '#4aa4db', '#11365c'],
        drg2_b4: ['#151042', '#31268a', '#654bd1', '#1d175c'], drg2_b5: ['#301e08', '#784a10', '#d9941c', '#4a2e09']
      };
      const [c0, c1, c2, c3] = themes[id] || themes.field;
      fill(0, 0, W, 16, c0); fill(0, 16, W, 18, c1); fill(0, 34, W, 12, c2); fill(0, 46, W, 10, c3);
      if (id === 'field') { for (let x = 70; x < W; x++) { const mh = Math.round(Math.sin(x * 0.08) * 6 + 10); fill(x, 36 - mh, 1, mh, '#286e56'); } fill(124, 24, 6, 18, '#6e4626'); fill(112, 12, 28, 14, '#38b563'); fill(116, 8, 20, 8, '#66e088'); }
      else if (id === 'village') { fill(126, 8, 10, 10, '#ffe9a3'); [95, 118, 142].forEach((lx, i) => { fill(lx, 39 + (i % 2) * 3, 12, 3, '#2aa87c'); fill(lx + 3, 36 + (i % 2) * 3, 6, 4, '#ff9ec9'); fill(lx + 5, 37 + (i % 2) * 3, 2, 2, '#ffe066'); }); }
      else if (id === 'beach') { fill(130, 8, 10, 10, '#ffe066'); for (let x = 70; x < W; x += 12) { fill(x, 38, 7, 1, '#a5e3ff'); fill(x + 4, 43, 6, 1, '#ffffff'); } }
      else if (id === 'casino') { [92, 114, 136].forEach(lx => { fill(lx + 3, 0, 1, 10, '#ffd24c'); fill(lx, 10, 8, 10, '#ff3b4f'); fill(lx + 2, 12, 4, 6, '#ffe066'); }); }
      else if (id === 'dojo') { fill(128, 12, 12, 12, '#ff9f59'); [96, 112, 142].forEach(px => { fill(px, 26, 2, 16, '#c7a073'); fill(px - 3, 30, 8, 2, '#9e7448'); }); }
      else if (id === 'shrine') { fill(116, 0, 14, H, 'rgba(255, 238, 168, 0.22)'); [92, 110, 136].forEach(cx => { fill(cx, 18, 6, 28, '#dce6f7'); fill(cx - 1, 16, 8, 3, '#ffffff'); }); }
      else if (id === 'ice') { for (let i = 0; i < 20; i++) fill(96 + i, 36 - i, 40 - i * 2, 1, i > 12 ? '#e6f9ff' : '#5cb8eb'); [[88,10],[108,18],[128,8],[146,16],[102,28],[138,24]].forEach(([sx, sy]) => fill(sx, sy, 2, 2, '#ffffff')); }
      else if (id === 'cave') { [88, 108, 128, 144].forEach((sx, i) => fill(sx, 0, 6, 12 + (i % 2) * 6, '#1f0826')); [[96,36],[112,28],[124,40],[138,22],[148,34]].forEach(([ex, ey]) => fill(ex, ey, 2, 2, '#ff3852')); }
      else if (id === 'forge') { fill(114, 18, 26, 26, '#3b1510'); fill(119, 24, 16, 18, '#ff6224'); fill(123, 28, 8, 12, '#ffe066'); [[94,20],[106,14],[144,18],[102,32]].forEach(([sx, sy]) => fill(sx, sy, 2, 2, '#ffd24c')); }
      else if (id === 'sword') { fill(120, 0, 10, H, 'rgba(255, 224, 112, 0.2)'); fill(124, 10, 2, 26, '#fff5bd'); fill(118, 18, 14, 2, '#ffd24c'); fill(114, 34, 22, 12, '#4a5678'); }
      else if (id === 'akaza') { fill(124, 10, 2, 36, 'rgba(92, 230, 255, 0.55)'); fill(106, 27, 38, 2, 'rgba(92, 230, 255, 0.55)'); fill(116, 19, 18, 18, 'rgba(235, 52, 82, 0.45)'); }
      else if (id === 'vuitown') { fill(96, 22, 16, 24, '#342c5c'); fill(116, 14, 20, 32, '#433875'); fill(138, 24, 14, 22, '#2d2652'); fill(122, 8, 8, 6, '#e84343'); [[100,28],[106,28],[120,20],[128,20],[124,30],[142,30]].forEach(([wx, wy]) => fill(wx, wy, 3, 3, '#ffe066')); }
      else if (id === 'vuilake') { fill(126, 8, 10, 10, '#fff2b2'); fill(120, 38, 22, 2, 'rgba(255, 242, 178, 0.65)'); [[96,24],[108,18],[144,26],[114,32]].forEach(([fx, fy]) => fill(fx, fy, 2, 2, '#9eff8a')); }
      else if (id === 'vuifarm') { fill(124, 16, 12, 24, '#c94336'); for (let i = 0; i < 14; i++) { fill(123 + i, 10 + i, 2, 1, '#fff3c4'); fill(135 - i, 10 + i, 2, 1, '#fff3c4'); } }
      else if (id === 'vuisheep') { [98, 122, 140].forEach((sx, i) => { fill(sx, 36 + (i % 2) * 3, 9, 5, '#ffffff'); fill(sx - 2, 37 + (i % 2) * 3, 3, 3, '#4a3d38'); }); fill(86, 30, 68, 2, '#b08354'); }
      else if (id === 'vuiforest') { [94, 118, 142].forEach(tx => { fill(tx, 10, 8, 36, '#102e2c'); fill(tx - 6, 4, 20, 14, '#1b594f'); }); [[90,26],[110,18],[128,30],[146,20],[104,36]].forEach(([fx, fy]) => fill(fx, fy, 2, 2, '#5efce8')); }
      else if (id === 'xangu') { fill(106, 16, 32, 4, '#258f79'); fill(110, 20, 4, 24, '#7d4d2a'); fill(130, 20, 4, 24, '#7d4d2a'); [92, 98, 144, 150].forEach(bx => fill(bx, 6, 3, 40, '#2ea86b')); }
      else if (id === 'newland') { fill(108, 12, 36, 26, 'rgba(167, 139, 250, 0.25)'); [[90,10],[104,22],[118,14],[132,26],[146,12],[124,34],[140,38]].forEach(([sx, sy], i) => fill(sx, sy, 2, 2, i % 2 ? '#fde047' : '#e0f2fe')); }
      else if (id === 'xatre') { [88, 98, 110, 124, 136, 148].forEach((bx, i) => { fill(bx, 0, 4, H, i % 2 ? '#228b54' : '#34b56c'); fill(bx, 14 + (i % 3) * 8, 4, 1, '#124d2e'); }); }
      else if (id === 'mangxa') { fill(98, 16, 46, 30, '#0a1710'); [[92,38],[108,34],[126,40],[142,36]].forEach(([px, py]) => fill(px, py, 6, 3, '#84cc16')); fill(116, 24, 3, 2, '#facc15'); fill(125, 24, 3, 2, '#facc15'); }
      else if (id === 'xavuong') { fill(100, 14, 44, 6, '#3f6212'); fill(108, 20, 28, 26, '#141a24'); fill(116, 28, 4, 2, '#bef264'); fill(126, 28, 4, 2, '#bef264'); }
      else if (id.startsWith('bm_z')) { for (let x = 76; x < W; x += 14) { fill(x, 36, 9, 2, '#38bdf8'); fill(x + 4, 42, 7, 2, '#bae6fd'); } fill(108, 14, 28, 4, '#38bdf8'); fill(114, 10, 16, 4, id === 'bm_z5' ? '#fde047' : '#7dd3fc'); if (id === 'bm_z5') fill(118, 6, 8, 4, '#ffffff'); }
      else if (id.startsWith('phs_z')) { for (let i = 0; i < 18; i++) { fill(86 + i, 38 - i, 24 - i, 1, '#38bdf8'); fill(118 + i, 38 - i, 24 - i, 1, id === 'phs_z2' ? '#7dd3fc' : '#f97316'); } [[102,12],[122,10],[136,18],[114,22]].forEach(([fx, fy]) => fill(fx, fy, 2, 2, id === 'phs_z2' ? '#e0f2fe' : '#fde047')); }
      else if (id === 'dragon_island' || id === 'drg2_island') { const is2 = id === 'drg2_island'; fill(104, 26, 38, 8, is2 ? '#9a3412' : '#78350f'); fill(112, 34, 22, 6, '#451a03'); fill(114, 12, 18, 14, is2 ? '#f59e0b' : '#b45309'); fill(120, 6, 6, 6, '#fde047'); }
      else if (id === 'drg_z1' || id === 'drg2_z1') { [[92,38],[112,34],[130,40],[146,35]].forEach(([bx, by]) => fill(bx, by, 7, 3, '#a3e635')); if (id === 'drg2_z1') { fill(96, 10, 10, 28, '#3b0764'); fill(138, 10, 10, 28, '#3b0764'); } }
      else if (id === 'drg_z2' || id === 'drg2_z2') { for (let i = 0; i < 20; i++) fill(98 + i, 40 - i, 40 - i * 2, 1, '#450a0a'); fill(115, 16, 6, 24, '#f97316'); fill(117, 12, 3, 24, '#fde047'); }
      else if (id === 'drg_z3' || id === 'drg2_z3') { fill(92, 26, 28, 8, '#e0f2fe'); fill(118, 18, 30, 8, '#ffffff'); [[96,12],[114,10],[138,14],[106,36]].forEach(([sx, sy]) => fill(sx, sy, 2, 2, '#bae6fd')); }
      else if (id === 'drg_z4' || id === 'drg2_z4') { fill(104, 18, 34, 4, '#38bdf8'); fill(108, 22, 4, 22, '#7dd3fc'); fill(130, 22, 4, 22, '#7dd3fc'); fill(118, 28, 6, 6, '#fde047'); }
      else if (id === 'drg_z5' || id === 'drg2_z5') { fill(118, 6, 4, 16, '#fde047'); fill(114, 18, 4, 16, '#c084fc'); if (id === 'drg2_z5') { fill(102, 14, 36, 4, '#f59e0b'); fill(106, 18, 4, 24, '#d97706'); fill(130, 18, 4, 24, '#d97706'); } }
      else {
        const isKing = id.startsWith('drg2_');
        fill(102, 34, 42, 8, isKing ? 'rgba(253, 224, 71, 0.35)' : 'rgba(255, 255, 255, 0.2)');
        fill(106, 14, 5, 28, 'rgba(255,255,255,0.22)'); fill(135, 14, 5, 28, 'rgba(255,255,255,0.22)');
        fill(118, 16, 10, 10, isKing ? '#fde047' : '#ffffff');
        [[94,14],[110,10],[132,12],[148,18]].forEach(([sx, sy]) => fill(sx, sy, 2, 2, '#fde047'));
      }
    }
    return { drawMainIcon, drawMainBg, drawRealmIcon, drawLocIcon, drawLocBg };
  })();

  function paintAnimCanvas(cv, tm) {
    const spec = cv && cv.dataset ? cv.dataset.pxAnim : '';
    if (!spec) return;
    if (spec === 'ts') renderTimeStone(cv, tm);
    else if (spec === 'shd_main') SHD.drawMainIcon(cv, tm);
    else if (spec.startsWith('art:')) renderBook(cv, spec.slice(4), tm);
    else if (spec.startsWith('sum:')) renderSummon(cv, spec.slice(4), ((tm % 2400) / 2400));
    else if (spec.startsWith('pill:')) {
      const pts = spec.split(':');
      renderPill(cv, pts[1], pts[2] | 0, tm);
    }
  }

  let _pxList = [], _pxDirty = true;
  function refreshPxList() {
    if (!_pxDirty || typeof document.querySelectorAll !== 'function') return;
    _pxDirty = false;
    _pxList = Array.from(document.querySelectorAll('canvas[data-px-anim]'));
  }

  function isInViewport(cv) {
    if (!cv || !cv.isConnected || cv.offsetParent === null || !cv.getBoundingClientRect) return false;
    const r = cv.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return false;
    const vw = typeof innerWidth === 'number' ? innerWidth : 1920;
    const vh = typeof innerHeight === 'number' ? innerHeight : 1080;
    return r.bottom >= -24 && r.top <= vh + 24 && r.right >= -24 && r.left <= vw + 24;
  }

  function paintVisible(tm) {
    if (typeof document === 'undefined' || document.hidden) return;
    refreshPxList();
    if (!_pxList.length) return;
    const now = tm || (typeof performance !== 'undefined' ? performance.now() : Date.now());
    let painted = 0;
    for (let i = 0; i < _pxList.length; i++) {
      const cv = _pxList[i];
      if (!isInViewport(cv)) continue;
      paintAnimCanvas(cv, now);
      if (++painted >= 36) break;
    }
  }

  if (typeof setInterval === 'function' && typeof document !== 'undefined') {
    setInterval(() => {
      if (!document.hidden) paintVisible();
    }, 140);
  }

  if (typeof MutationObserver === 'function') {
    const paintFresh = () => {
      _pxDirty = true;
      if (typeof document.querySelectorAll !== 'function') return;
      const list = document.querySelectorAll('canvas[data-px-anim]:not([data-px-init])');
      if (!list.length) return;
      const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
      let painted = 0;
      for (let i = 0; i < list.length; i++) {
        const cv = list[i];
        cv.dataset.pxInit = '1';
        if (painted < 24 && isInViewport(cv)) {
          paintAnimCanvas(cv, now);
          painted++;
        }
      }
    };
    const startObs = () => {
      if (!document.body) return;
      paintFresh();
      const obs = new MutationObserver(paintFresh);
      obs.observe(document.body, { childList: true, subtree: true });
    };
    if (document.body) startObs();
    else if (typeof addEventListener === 'function') addEventListener('DOMContentLoaded', startObs, { once: true });
  }

  window.PX_ICONS = {
    pillUrl: function(id, t) {
      const k = 'pill:' + id + ':' + (t | 0);
      return cached(k, 48, 48, cv => renderPill(cv, id, t | 0, 600));
    },
    artUrl: function(id) {
      return cached('art:' + id, 64, 64, cv => renderBook(cv, id, 450));
    },
    summonUrl: function(kind) {
      return cached('sum:' + kind, 28, 28, cv => renderSummon(cv, kind, 0.35));
    },
    timeStoneUrl: function() {
      return cached('ts:0', 48, 48, cv => renderTimeStone(cv, 620));
    },
    shdMainUrl: function() {
      return cached('shd:main', 48, 48, cv => SHD.drawMainIcon(cv, 400));
    },
    shdBgUrl: function() {
      return cached('shd:bg', 240, 135, cv => SHD.drawMainBg(cv, 400));
    },
    realmUrl: function(id) {
      return cached('shd:realm:' + id, 24, 24, cv => SHD.drawRealmIcon(cv, id));
    },
    locIconUrl: function(id) {
      return cached('shd:loc:' + id, 32, 32, cv => SHD.drawLocIcon(cv, id));
    },
    locBgUrl: function(id) {
      return cached('shd:locbg:' + id, 160, 56, cv => SHD.drawLocBg(cv, id));
    },
    animHtml: function(spec, natW, natH, cssSz, extraStyle) {
      return '<canvas data-px-anim="' + spec + '" width="' + natW + '" height="' + natH + '" style="width:' + cssSz + 'px;height:' + cssSz + 'px;image-rendering:pixelated;display:inline-block;flex:none;' + (extraStyle || '') + '"></canvas>';
    },
    paintVisible: paintVisible
  };
})();
