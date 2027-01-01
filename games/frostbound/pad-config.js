/* Frostbound paints its menus: this tells the controller helper (shared/hubpad.js) where the buttons are. main.js keeps them in window.__ui. Produced by Jack Orville Rose Jr. */
(() => {
  const fresh = () => window.__ui && performance.now() - window.__uiT < 400 ? window.__ui.btns.filter(b => b.enabled) : [];
  window.PAD_SPOTS = () => { const c = document.getElementById('game'); if (!c) return []; const r = c.getBoundingClientRect(), k = r.width / 1280, q = r.height / 720; return fresh().map(b => ({ key: b.id + '@' + Math.round(b.x) + ',' + Math.round(b.y), x: r.left + b.x * k, y: r.top + b.y * q, w: b.w * k, h: b.h * q, main: /^(play|continue|new|next|start|go|resume)/.test(b.id) })); };
  window.PAD_MENU = () => fresh().length > 0;
})();
