/* Frostbound paints its menus: this tells the controller helper (shared/hubpad.js) where the buttons are. main.js keeps them in window.__ui. Produced by Jack Orville Rose Jr. */
(() => {
  const fresh = () => window.__ui && performance.now() - window.__uiT < 400 ? window.__ui.btns.filter(b => b.enabled) : [];
  window.PAD_SPOTS = () => { const c = document.getElementById('game'); if (!c) return []; const r = c.getBoundingClientRect(), k = r.width / 1280, q = r.height / 720; return fresh().map(b => ({ key: b.id + '@' + Math.round(b.x) + ',' + Math.round(b.y), x: r.left + b.x * k, y: r.top + b.y * q, w: b.w * k, h: b.h * q, main: /^(play|continue|new|next|start|go|resume)/.test(b.id) })); };
  window.PAD_MENU = () => fresh().length > 0;
})();

/* The 3D games read only keys and the mouse: this plays them with a controller. main.js calls it at the start of every frame. */
(() => {
  let was = [], cx = -1, cy = -1, tower = 0; const on = new Set(), dot = document.createElement('div'); dot.style.cssText = 'position:fixed;z-index:30;width:22px;height:22px;margin:-11px;border:3px solid #fff;border-radius:50%;box-shadow:0 0 0 2px #0b2a4a;pointer-events:none;display:none';
  window.__w3pad = (w, dt) => {
    let g = null; try { g = [...navigator.getGamepads()].find(p => p && p.connected); } catch (e) { } if (!g) return; if (!dot.isConnected) document.body.append(dot);
    const b = g.buttons.map(x => x.pressed || x.value > .4), hit = i => b[i] && !was[i], dz = v => Math.abs(v) < .16 ? 0 : (v - Math.sign(v) * .16) / .84, ax = [0, 1, 2, 3].map(i => dz(g.axes[i] || 0)), cursor = !!w.mode.opts.cursor, fly = /Sleigh/i.test(w.mode.title || '');
    const key = (k, v) => { if (v) { if (!on.has(k)) { on.add(k); w.pressed.add(k); } w.keys.add(k); } else if (on.delete(k)) w.keys.delete(k); }, btn = (n, v) => { const k = 'm' + n; if (v) { if (!on.has(k)) { on.add(k); w.mouseClick[n] = true; } w.mouse[n] = true; } else if (on.delete(k)) w.mouse[n] = false; };
    if (!w.running) { for (const k of [...on]) k[0] === 'm' && k.length === 2 ? btn(+k[1], false) : key(k, false); dot.style.display = 'none'; was = b; return; }
    const l = b[14] || ax[0] < -.25, r = b[15] || ax[0] > .25, u = b[12] || ax[1] < -.25, d = b[13] || ax[1] > .25;
    if (hit(9)) { was = b; w.pause(); return; }
    if (cursor) { // towers: the left stick moves the map, the right stick moves the pointer
      key('KeyA', ax[0] < -.25); key('KeyD', ax[0] > .25); key('KeyW', ax[1] < -.25); key('KeyS', ax[1] > .25); key('KeyQ', b[14]); key('KeyE', b[15]); key('KeyU', b[3]); key('KeyX', b[2]); key('Space', b[11]); key('KeyT', b[10]);
      if (cx < 0) { cx = innerWidth / 2; cy = innerHeight / 2; } cx = Math.max(4, Math.min(innerWidth - 4, cx + ax[2] * 760 * dt)); cy = Math.max(4, Math.min(innerHeight - 4, cy + ax[3] * 760 * dt));
      dot.style.display = 'block'; dot.style.left = cx + 'px'; dot.style.top = cy + 'px'; w.mm({ clientX: cx, clientY: cy, movementX: 0, movementY: 0 }); w.wheel += ((b[6] ? 1 : 0) - (b[7] ? 1 : 0)) * 900 * dt;
      const e = document.elementFromPoint(cx, cy), q = e && e.closest && e.closest('button'); if (q) { if (hit(0)) q.click(); } else btn(0, b[0]);
      for (const [i, s] of [[4, 3], [5, 1]]) if (hit(i)) { tower = (tower + s) % 4; key('Digit' + (tower + 1), true); setTimeout(() => { for (let n = 1; n < 5; n++) key('Digit' + n, false); }, 60); }
    } else {
      if (fly) { key('ArrowLeft', l); key('ArrowRight', r); key('ArrowUp', u); key('ArrowDown', d); key('ShiftLeft', b[7] || b[5]); key('KeyS', b[6] || b[4]); }
      else { key('KeyA', l); key('KeyD', r); key('KeyW', u); key('KeyS', d); key('ShiftLeft', b[4] || b[10] || b[1]); btn(0, b[7]); btn(2, b[6]); key('KeyR', b[2]); }
      key('Space', b[0]); key('KeyE', b[3]); key('KeyF', b[5] && !fly); key('KeyT', b[11]);
      w.lookX += ax[2] * Math.abs(ax[2]) * 950 * dt; w.lookY += ax[3] * Math.abs(ax[3]) * 700 * dt;
    }
    was = b;
  };
})();
