import {ART} from './icons.js?v=0.2.0';
import {PALETTES, LOOKS} from './themes.js?v=0.2.0';

const OPTS = [
  ['sty','Stile delle card',[['casa','Casa'],['mushroom','Essenziale'],['bubble','Bolla'],['fluvy','Morbido']]],
  ['rl','Rilievo',[['auto','Piatto'],['clay','Argilla'],['neu','Neumorfismo'],['glass','Vetro'],['brut','Brutale'],['tonal','Tonale']]],
  ['fo','Forma',[['auto','Dello stile'],['soft','Morbida'],['round','Tonda'],['crisp','Netta']]],
  ['ri','Riempimento',[['neu','Neutro'],['tinta','Tinta'],['pieno','Pieno']]],
  ['di','Disposizione',[['gri','Griglia'],['righe','Righe'],['comp','3 colonne']]],
  ['bt','Pulsanti',[['auto','Dello stile'],['pil','Pillola'],['sof','Morbido'],['net','Netto']]],
  ['de','Densità',[['com','Compatta'],['ampia','Ampia']]],
  ['mo','Movimento',[['on','Animazioni attive'],['off','Ferme']]],
];
const ACCENTS = ['','#E91E63','#FF5A1F','#F5B700','#3F9D5B','#1FB5A8','#2F80C9','#6C4DFF','#D6336C'];
const DEF_LOOK = {sty:'casa', rl:'auto', fo:'auto', ri:'neu', di:'gri', bt:'auto', de:'com', mo:'on', ac:''};
const palOf = k => PALETTES[k] || PALETTES.bosco;
const onAccent = h => { const [r,g,b] = [1,3,5].map(i => parseInt(h.slice(i, i + 2), 16)); return r * .299 + g * .587 + b * .114 > 150 ? '#141a16' : '#ffffff'; };
const GUESS = [['soggiorno','Soggiorno'],['salotto','Soggiorno'],['living','Soggiorno'],['sala','Soggiorno'],['cucina','Cucina'],['kitchen','Cucina'],['cameretta','Cameretta'],['camera','Camera'],['bedroom','Camera'],['bagnetto','Bagnetto'],['bagno','Bagno'],['bath','Bagno'],['ingresso','Ingresso'],['entrata','Ingresso'],['corridoio','Ingresso'],['ripostiglio','Ripostiglio'],['cantina','Cantina'],['palestra','Vespa']];
const ROOM_ICONS = ['Soggiorno','Cucina','Camera','Cameretta','Bagno','Bagnetto','Ingresso','Ripostiglio','Cantina','Vespa','Cabinet'];
const OPEN_CLASSES = ['door','window','opening','garage_door'];
const DOM_IT = {light:'Luci',switch:'Interruttori',climate:'Termostati',media_player:'Lettori multimediali',camera:'Telecamere',cover:'Tapparelle',fan:'Ventilatori',vacuum:'Robot'};
const STEPS = ['La tua casa','Quali stanze?','Senza area','Le stanze','Extra','Aspetto'];
const HELP = ['Come ti salutiamo e che foto vuoi in alto. Puoi lasciare tutto com\'è.','Accendi le stanze da mostrare e mettile in ordine con le frecce. Tocca il disegno per cambiarlo.','Questi dispositivi non sono in nessuna stanza. Puoi saltare: così non cambia nulla.','Quello che è colorato comparirà nella card. Tocca per aggiungere o togliere.','Cose in più, se le hai. Se non sai cosa sono, vai avanti.','Scegli un tema. Potrai cambiarlo quando vuoi dalla tavolozza.'];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dom = id => id.split('.')[0];
const num = v => { const n = parseFloat(v); return Number.isFinite(n) ? n : null; };
const fmt = (n, d = 1) => n === null ? '–' : n.toFixed(d).replace('.', ',');

class PsychoPanel extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({mode:'open'});
    this.cfg = undefined; this.view = 'load'; this.step = 0; this.ri = 0;
    this.sheet = null; this.pending = {}; this.sig = '';
    this.shadowRoot.innerHTML = `<style>${CSS}</style><div></div>`; this.box = this.shadowRoot.lastElementChild; this.box.style.height = '100%';
    this.shadowRoot.addEventListener('click', e => this.onClick(e));
    this.shadowRoot.addEventListener('pointerdown', e => this.onDown(e));
    this.shadowRoot.addEventListener('change', e => this.onChange(e));
    this.shadowRoot.addEventListener('input', e => { if (e.target.dataset.in) this.draft[e.target.dataset.in] = e.target.value; });
    this._pop = () => { if (this.sheet) this.closeSheet(); };
    this.tab = 'temi';
    this._res = () => { const w = this.offsetWidth >= 680; if (w !== this.wide) { this.wide = w; this.render(); } };
  }
  connectedCallback() {
    window.addEventListener('popstate', this._pop);
    this.ro = new ResizeObserver(this._res); this.ro.observe(this);
  }
  disconnectedCallback() { window.removeEventListener('popstate', this._pop); this.ro?.disconnect(); }
  set narrow(v) { this._narrow = v; if (this.view === 'home') this.render(); }
  set hass(h) {
    const first = !this._hass; this._hass = h;
    if (first) { this.load(); return; }
    if (this.view !== 'home' || this.drag) return;
    const sig = this.signature();
    if (sig !== this.sig) this.render();
  }
  get hass() { return this._hass; }

  async load() {
    try { this.cfg = (await this.hass.callWS({type:'psycho/get'})).config; }
    catch (e) { this.view = 'error'; this.err = e.message; return this.render(); }
    if (this.cfg?.done) { this.view = 'home'; this.enter = true; } else this.startWizard();
    this.render();
  }

  /* ---------- dati ---------- */
  areaOf(id) { const e = this.hass.entities[id]; return e?.area_id || this.hass.devices[e?.device_id]?.area_id || null; }
  usable(id, diag = false) {
    const e = this.hass.entities[id];
    if (!this.hass.states[id] || e?.hidden) return false;
    return !e?.entity_category || (diag && e.entity_category === 'diagnostic');
  }
  all(domain, diag = false) { return Object.keys(this.hass.states).filter(id => dom(id) === domain && this.usable(id, diag)).sort((a,b) => this.name(a).localeCompare(this.name(b))); }
  dc(id) { return this.hass.states[id]?.attributes.device_class; }
  st(id) { return this.hass.states[id]; }
  name(id, area) {
    let n = this.st(id)?.attributes.friendly_name || id;
    const a = area && this.hass.areas[area]?.name;
    if (a && n.toLowerCase().endsWith(' ' + a.toLowerCase())) n = n.slice(0, -a.length - 1);
    return n;
  }
  inArea(area) {
    const l = d => this.all(d).filter(id => this.areaOf(id) === area);
    const sensors = l('sensor');
    return {
      lights:l('light'), switches:l('switch'), climates:l('climate'),
      temps:sensors.filter(i => this.dc(i) === 'temperature'), hums:sensors.filter(i => this.dc(i) === 'humidity'),
      openings:l('binary_sensor').filter(i => OPEN_CLASSES.includes(this.dc(i))),
      media:l('media_player'), cameras:l('camera'), covers:l('cover'), fans:l('fan'),
    };
  }
  newRoom(area) {
    const f = this.inArea(area), n = this.hass.areas[area].name.toLowerCase();
    const guess = GUESS.find(g => n.includes(g[0]));
    const count = f.lights.length + f.switches.length + f.climates.length + f.openings.length + f.temps.length + f.media.length + f.covers.length + f.cameras.length + f.fans.length;
    return {area, on:count > 0, icon:guess ? guess[1] : '', lights:f.lights, switches:f.switches, climate:f.climates[0] || '', temp:f.temps[0] || '', hum:f.hums[0] || '', openings:f.openings, media:f.media, cameras:f.cameras, covers:f.covers, fans:f.fans};
  }
  startWizard() {
    const old = this.cfg ? JSON.parse(JSON.stringify(this.cfg)) : null;
    const rooms = (old?.rooms || []).filter(r => this.hass.areas[r.area]);
    for (const a of Object.keys(this.hass.areas)) if (!rooms.some(r => r.area === a)) rooms.push(this.newRoom(a));
    this.draft = Object.assign({
      version:1, name:this.hass.user?.name || '', photo:'', weather:this.all('weather')[0] || '', persons:this.all('person'), theme:'bosco',
      extras:{cameras:true, camList:this.all('camera'), alarm:this.all('alarm_control_panel')[0] || '', vacuum:this.all('vacuum')[0] || '', batteries:true, appliances:[]},
    }, old || {}, {rooms});
    this.view = 'wizard'; this.step = 0; this.ri = 0; this.sheet = null; this.assign = {};
  }
  get onRooms() { return this.draft.rooms.filter(r => r.on); }
  get styleCfg() { return (this.view === 'wizard' ? this.draft : this.cfg) || {theme:'bosco'}; }
  get look() { return Object.assign({}, DEF_LOOK, this.styleCfg.look); }
  get theme() { return {art: palOf(this.styleCfg.theme)[9] ? 'notte' : 'bosco'}; }
  vars() {
    const [, bg, card, ink, sub, acc, onink, line, heat] = palOf(this.styleCfg.theme), ac = this.look.ac;
    return Object.entries({bg, card, ink, sub, acc:ac || acc, acct:ac ? onAccent(ac) : onink, line, heat}).map(([k, v]) => `--${k}:${v}`).join(';');
  }
  attrs() { return Object.entries(this.look).filter(x => x[0] !== 'ac').map(([k, v]) => `data-${k}="${esc(v)}"`).join(' '); }
  moving() { return this.look.mo !== 'off' && !matchMedia('(prefers-reduced-motion: reduce)').matches; }
  smooth(fn) {
    const go = () => { fn?.(); this.render(); };
    if (this.moving() && document.startViewTransition) document.startViewTransition(go); else go();
  }
  closeSheet() {
    const el = this.shadowRoot.querySelector('.sheet'), done = () => { this.sheet = null; this.render(); };
    if (!el || !this.moving()) return done();
    this.shadowRoot.querySelector('.veil').animate([{opacity:1}, {opacity:0}], {duration:220, fill:'forwards'});
    el.animate([{transform:'none'}, {transform:'translateY(100%)'}], {duration:220, easing:'ease-in', fill:'forwards'}).finished.then(done, done);
  }
  setStyle(patch) {
    const c = this.styleCfg;
    this.smooth(() => { if (patch.theme) c.theme = patch.theme; if (patch.look) c.look = Object.assign(this.look, patch.look); });
    if (this.view === 'home') this.saveNow();
  }
  saveNow() {
    clearTimeout(this._save);
    this._save = setTimeout(() => this.hass.callWS({type:'psycho/save', config:this.cfg}).catch(e => this.toast('Salvataggio non riuscito: ' + e.message)), 600);
  }

  /* ---------- servizi ---------- */
  async call(domain, service, data) {
    try { await this.hass.callService(domain, service, data); }
    catch (e) { this.toast('Comando non riuscito: ' + e.message); this.pending = {}; this.render(); }
  }
  toast(m) {
    const t = document.createElement('div'); t.className = 'toast'; t.textContent = m;
    this.shadowRoot.appendChild(t); setTimeout(() => t.remove(), 3500);
  }
  hold(id, value) {
    this.pending[id] = value;
    clearTimeout(this['_t' + id]);
    this['_t' + id] = setTimeout(() => { delete this.pending[id]; this.render(); }, 8000);
  }
  isOn(id) {
    const s = this.st(id)?.state;
    const real = s === 'on' || s === 'playing' || s === 'open';
    const p = this.pending[id];
    if (p === undefined) return real;
    if (p === real) delete this.pending[id];
    return p;
  }
  toggle(id) { const v = !this.isOn(id); this.smooth(() => this.hold(id, v)); this.call('homeassistant', v ? 'turn_on' : 'turn_off', {entity_id:id}); }
  roomPower(r) { return [...r.lights, ...r.switches].filter(id => this.st(id)); }

  /* ---------- eventi ---------- */
  onClick(e) {
    const el = e.composedPath().find(n => n.dataset && n.dataset.a);
    if (!el) return;
    const {a, v, k} = el.dataset;
    if (a === 'edit') { this.edit = !this.edit; if (!this.edit) this.saveNow(); return this.smooth(); }
    if (this.edit && (a === 'bulb' || (a === 'open' && v === 'room'))) return;
    if (a === 'tip') { this.noTip = true; try { localStorage.setItem('psycho-tip', '1'); } catch (e) {} }
    const d = this.draft;
    if (a === 'menu') return this.dispatchEvent(new CustomEvent('hass-toggle-menu', {bubbles:true, composed:true}));
    if (a === 'more') return this.dispatchEvent(new CustomEvent('hass-more-info', {detail:{entityId:v}, bubbles:true, composed:true}));
    if (a === 'next') { this.step++; if (this.step === 3) this.ri = 0; }
    if (a === 'prev') this.step = Math.max(0, this.step - 1);
    if (a === 'nextroom') { if (this.ri < this.onRooms.length - 1) this.ri++; else this.step++; }
    if (a === 'prevroom') { if (this.ri > 0) this.ri--; else this.step = 2; }
    if (a === 'room-on') d.rooms[+v].on = !d.rooms[+v].on;
    if (a === 'up' || a === 'down') { const i = +v, j = i + (a === 'up' ? -1 : 1); if (d.rooms[j]) [d.rooms[i], d.rooms[j]] = [d.rooms[j], d.rooms[i]]; }
    if (a === 'icons') this.sheet = {t:'icons', i:+v};
    if (a === 'seticon') { d.rooms[this.sheet.i].icon = v; this.sheet = null; }
    if (a === 'chip') { const r = this.onRooms[this.ri]; const L = r[k]; const i = L.indexOf(v); i < 0 ? L.push(v) : L.splice(i, 1); }
    if (a === 'person') { const i = d.persons.indexOf(v); i < 0 ? d.persons.push(v) : d.persons.splice(i, 1); }
    if (a === 'appl') { const L = d.extras.appliances; const i = L.indexOf(v); i < 0 ? L.push(v) : L.splice(i, 1); }
    if (a === 'extra') d.extras[v] = !d.extras[v];
    if (a === 'camx') { const L = d.extras.camList; const i = L.indexOf(v); i < 0 ? L.push(v) : L.splice(i, 1); }
    if (a === 'theme') return this.setStyle({theme:v});
    if (a === 'lk') { const l = LOOKS.find(x => x[0] === v)[2], {pal, ...o} = l; return this.setStyle({theme:pal, look:{...DEF_LOOK, mo:this.look.mo, ...o}}); }
    if (a === 'opt') return this.setStyle({look:{[k]:v}});
    if (a === 'tab') this.tab = v;
    if (a === 'nophoto') d.photo = '';
    if (a === 'assign') return this.writeAreas();
    if (a === 'finish') return this.finish();
    if (a === 'cancel') { this.view = 'home'; this.sheet = null; }
    if (a === 'setup') this.startWizard();
    if (a === 'open') { this.sheet = {t:v, i:k === undefined ? null : +k}; history.pushState(null, ''); }
    if (a === 'close') { if (e.target !== el && el.classList.contains('veil')) return; if (this.view === 'home') return history.back(); this.sheet = null; }
    if (a === 'toggle') return this.toggle(v);
    if (a === 'bulb') { const ids = this.cfg.rooms.filter(r => r.on)[+v].lights.filter(i => this.st(i)); const on = !ids.some(i => this.isOn(i)); ids.forEach(i => this.hold(i, on)); if (ids.length) this.call('light', on ? 'turn_on' : 'turn_off', {entity_id:ids}); }
    if (a === 'alloff') { const ids = this.lightsOn(); ids.forEach(i => this.hold(i, false)); if (ids.length) this.call('homeassistant', 'turn_off', {entity_id:ids}); }
    if (a === 'temp') {
      const s = this.st(v), at = s.attributes, step = at.target_temp_step || 0.5;
      const cur = this.pending[v] ?? at.temperature; if (cur === undefined || cur === null) return;
      const t = Math.min(at.max_temp ?? 35, Math.max(at.min_temp ?? 5, Math.round((cur + step * +k) * 10) / 10));
      this.hold(v, t); this.call('climate', 'set_temperature', {entity_id:v, temperature:t});
    }
    if (a === 'range') {
      const at = this.st(v).attributes, d2 = (at.target_temp_step || 0.5) * +k;
      const [lo, hi] = this.pending[v] || [at.target_temp_low, at.target_temp_high];
      const n = [Math.max(at.min_temp ?? 5, lo + d2), Math.min(at.max_temp ?? 35, hi + d2)].map(x => Math.round(x * 10) / 10);
      this.hold(v, n); this.call('climate', 'set_temperature', {entity_id:v, target_temp_low:n[0], target_temp_high:n[1]});
    }
    if (a === 'hvac') this.call('climate', 'set_hvac_mode', {entity_id:v, hvac_mode:k});
    if (a === 'cover') this.call('cover', k, {entity_id:v});
    if (a === 'media') this.call('media_player', 'media_play_pause', {entity_id:v});
    this.render();
  }
  onDown(e) {
    const h = e.composedPath().find(n => n.dataset && (n.dataset.grip !== undefined || n.dataset.size !== undefined));
    if (!h || this.drag) return;
    e.preventDefault();
    const card = h.closest('.rm'), grid = card.parentElement, root = this.box.querySelector('.root');
    const room = this.cfg.rooms.find(r => r.area === card.dataset.area), sizing = h.dataset.size !== undefined;
    const r0 = card.getBoundingClientRect(), off = {x:e.clientX - r0.left, y:e.clientY - r0.top};
    const w0 = room.w || 1, h0 = room.h || 1;
    let moved = false, last = null;
    this.drag = true; card.classList.add('dragging');
    const flip = fn => {
      const before = new Map([...grid.children].map(c => [c, c.getBoundingClientRect()]));
      fn();
      for (const c of grid.children) {
        if (c === card && !sizing) continue;
        const a = before.get(c), b = c.getBoundingClientRect();
        if (a && (a.left !== b.left || a.top !== b.top)) c.animate([{transform:`translate(${a.left - b.left}px,${a.top - b.top}px)`}, {transform:'none'}], {duration:240, easing:'ease-out'});
      }
    };
    const follow = (x, y) => { card.style.transform = ''; const b = card.getBoundingClientRect(); card.style.transform = `translate(${x - off.x - b.left}px,${y - off.y - b.top}px) scale(1.04)`; };
    const setSize = (w, hh) => { if ((room.w || 1) === w && (room.h || 1) === hh) return; room.w = w; room.h = hh; flip(() => { card.classList.toggle('w2', w === 2); card.classList.toggle('h2', hh === 2); }); };
    const move = ev => {
      const dx = ev.clientX - e.clientX, dy = ev.clientY - e.clientY;
      if (Math.abs(dx) + Math.abs(dy) > 8) moved = true;
      if (sizing) return setSize(dx > 40 ? 2 : dx < -40 ? 1 : w0, dy > 40 ? 2 : dy < -40 ? 1 : h0);
      const box = root.getBoundingClientRect();
      if (ev.clientY > box.bottom - 70) root.scrollTop += 14; else if (ev.clientY < box.top + 70) root.scrollTop -= 14;
      const over = [...grid.children].find(c => { if (c === card) return false; const q = c.getBoundingClientRect(); return ev.clientX > q.left && ev.clientX < q.right && ev.clientY > q.top && ev.clientY < q.bottom; });
      if (over && over !== last) { const list = [...grid.children]; flip(() => grid.insertBefore(card, list.indexOf(over) > list.indexOf(card) ? over.nextSibling : over)); }
      last = over || null;
      follow(ev.clientX, ev.clientY);
    };
    const up = ev => {
      removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
      // un tocco sull'angolo, senza trascinare, passa alla misura successiva
      if (sizing && !moved && ev.type === 'pointerup') { const seq = [[1,1],[2,1],[2,2],[1,2]], i = seq.findIndex(q => q[0] === w0 && q[1] === h0); setSize(...seq[(i + 1) % 4]); }
      const order = [...grid.children].map(c => c.dataset.area);
      const shown = this.cfg.rooms.filter(r => order.includes(r.area)).map(r => r.area);
      const byArea = Object.fromEntries(this.cfg.rooms.map(r => [r.area, r]));
      let n = 0; this.cfg.rooms = this.cfg.rooms.map(r => shown.includes(r.area) ? byArea[order[n++]] : r);
      this.drag = false; this.render(); this.saveNow();
    };
    addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  }
  onChange(e) {
    const t = e.target, f = t.dataset.f, d = this.draft;
    if (t.dataset.bri) { this.call('light', 'turn_on', {entity_id:t.dataset.bri, brightness_pct:+t.value}); this.hold('b:' + t.dataset.bri, +t.value); return; }
    if (t.dataset.as !== undefined) { if (t.value) this.assign[t.dataset.as] = t.value; else delete this.assign[t.dataset.as]; this.openDom = dom(t.dataset.as); return this.render(); }
    if (t.type === 'file' && t.files[0]) return this.readPhoto(t.files[0]);
    if (!f) return;
    if (f === 'weather') d.weather = t.value;
    if (f === 'alarm' || f === 'vacuum') d.extras[f] = t.value;
    if (['climate','temp','hum'].includes(f)) this.onRooms[this.ri][f] = t.value;
  }
  readPhoto(file) {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, 1200 / img.width), c = document.createElement('canvas');
      c.width = img.width * k; c.height = img.height * k; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      this.draft.photo = c.toDataURL('image/jpeg', 0.8); URL.revokeObjectURL(url); this.render();
    };
    img.onerror = () => this.toast('Immagine non leggibile');
    img.src = url;
  }
  orphans() {
    return Object.keys(DOM_IT).map(d => [d, this.all(d).filter(id => this.hass.entities[id] && !this.areaOf(id))]).filter(x => x[1].length);
  }
  async writeAreas() {
    const list = Object.entries(this.assign); let ok = 0;
    for (const [entity_id, area_id] of list) {
      try {
        try { await this.hass.callWS({type:'config/entity_registry/update', entity_id, area_id}); }
        catch (e) {
          // le entità senza un nome proprio prendono l'area solo dal dispositivo
          const device_id = this.hass.entities[entity_id]?.device_id;
          if (e.code !== 'invalid_info' || !device_id) throw e;
          await this.hass.callWS({type:'config/device_registry/update', device_id, area_id});
        }
        ok++; delete this.assign[entity_id];
      } catch (e) { this.toast(this.name(entity_id) + ': ' + e.message); }
    }
    await new Promise(r => setTimeout(r, 900));
    // aggiunge alle stanze della bozza quello che è appena entrato nell'area
    for (const r of this.draft.rooms) {
      const n = this.newRoom(r.area); const touched = list.some(x => x[1] === r.area);
      if (!touched) continue;
      for (const [id, area] of list) {
        if (area !== r.area) continue;
        const key = {light:'lights', switch:'switches', media_player:'media', camera:'cameras', cover:'covers', fan:'fans'}[dom(id)];
        if (key && !r[key].includes(id)) r[key].push(id);
        if (dom(id) === 'climate' && !r.climate) r.climate = id;
      }
      r.on = r.on || n.on;
    }
    this.toast(ok === 1 ? '1 entità assegnata in Home Assistant' : ok + ' entità assegnate in Home Assistant');
    this.render();
  }
  async finish() {
    const cfg = Object.assign({}, this.draft, {done:true});
    try { await this.hass.callWS({type:'psycho/save', config:cfg}); }
    catch (e) { return this.toast('Salvataggio non riuscito: ' + e.message); }
    this.cfg = cfg; this.view = 'home'; this.enter = true; this.smooth();
  }

  /* ---------- disegno ---------- */
  render() {
    if (!this.hass || this.drag) return;
        let body = '';
    if (this.view === 'load') body = '<div class="empty">Carico…</div>';
    if (this.view === 'error') body = `<div class="empty">Psycho non risponde: ${esc(this.err)}</div>`;
    if (this.view === 'wizard') body = this.hass.user?.is_admin === false ? '<div class="empty">La guida va completata da un amministratore.</div>' : this.wizard();
    if (this.view === 'home') body = this.home();
    const y = this.shadowRoot.querySelector('.sheet')?.scrollTop;
    const key = this.sheet ? this.sheet.t + this.sheet.i : '';
    const page = this.view + this.step + ':' + this.ri;
    const top = this.box.querySelector('.root')?.scrollTop;
    this.box.innerHTML = `<div class="root${this.enter && this.view === 'home' && this.moving() ? ' enter' : ''}" ${this.attrs()} style="${this.vars()}">${body}${this.sheet ? this.sheetHtml() : ''}</div>`;
    if (key && key !== this.skey && this.moving()) this.shadowRoot.querySelector('.veil').classList.add('in');
    this.enter = false;
    if (page === this.page && top) this.box.querySelector('.root').scrollTop = top;
    this.page = page;
    if (key && key === this.skey && y) this.shadowRoot.querySelector('.sheet').scrollTop = y;
    this.skey = key; this.sig = this.signature();
  }
  signature() {
    if (this.view !== 'home' || !this.cfg) return '';
    const ids = [this.cfg.weather, this.cfg.extras.alarm, this.cfg.extras.vacuum, ...this.cfg.persons, ...this.cfg.extras.appliances];
    for (const r of this.cfg.rooms) if (r.on) ids.push(r.climate, r.temp, r.hum, ...r.lights, ...r.switches, ...r.openings, ...r.media, ...r.covers, ...r.fans, ...r.cameras);
    if (this.cfg.extras.batteries) ids.push(...this.batteries());
    ids.push(...this.cameras());
    return ids.map(i => this.st(i)?.last_updated || '').join();
  }
  art(k) { const a = ART[this.theme.art][k]; return a ? `<img src="${a}" alt="">` : ''; }
  roomIcon(r) { return r.icon && ART[this.theme.art][r.icon] ? this.art(r.icon) : `<ha-icon icon="${esc(this.hass.areas[r.area]?.icon || 'mdi:sofa-outline')}"></ha-icon>`; }
  select(f, value, ids, none = 'Nessuno') {
    return `<select data-f="${f}"><option value="">${none}</option>${ids.map(i => `<option value="${esc(i)}"${i === value ? ' selected' : ''}>${esc(this.name(i))}</option>`).join('')}</select>`;
  }
  chips(ids, chosen, a, k, area) {
    return `<div class="chips">${ids.map(i => `<button class="chip${chosen.includes(i) ? ' on' : ''}" data-a="${a}" data-k="${k}" data-v="${esc(i)}">${esc(this.name(i, area))}</button>`).join('')}</div>`;
  }
  sw(on, a, v) { return `<button class="sw${on ? ' on' : ''}" data-a="${a}" data-v="${esc(v)}" aria-pressed="${on}"></button>`; }

  lookEditor() {
    const cur = this.styleCfg.theme || 'bosco', look = this.look;
    const tabs = [['temi','Temi ' + LOOKS.length], ['colori','Colori ' + Object.keys(PALETTES).length], ['forme','Forme']];
    let body = '';
    if (this.tab === 'temi') body = `<div class="looks">${LOOKS.map(([id, name, o]) => {
      const [, bg, card, ink, , acc] = palOf(o.pal), dark = palOf(o.pal)[9];
      const sel = cur === o.pal && ['sty','fo','ri','di','rl'].every(k => look[k] === (o[k] || DEF_LOOK[k]));
      return `<button class="lk${sel ? ' sel' : ''}" data-a="lk" data-v="${id}" style="background:${bg};color:${ink}"><span style="background:${card}"><img src="${ART[dark ? 'notte' : 'bosco'].Soggiorno}" alt=""><i style="background:${acc}"></i></span><b>${esc(name)}</b></button>`; }).join('')}</div>`;
    if (this.tab === 'colori') body = `<div class="pals">${Object.entries(PALETTES).map(([id, p]) => `<button class="pal${cur === id ? ' sel' : ''}" data-a="theme" data-v="${id}"><i style="background:linear-gradient(135deg,${p[1]} 0 50%,${p[5]} 50%)"></i><small>${esc(p[0])}</small></button>`).join('')}</div>`;
    if (this.tab === 'forme') body = OPTS.map(([k, label, list]) => `<h3>${label}</h3><div class="chips">${list.map(([v, n]) => `<button class="chip${look[k] === v ? ' on' : ''}" data-a="opt" data-k="${k}" data-v="${v}">${n}</button>`).join('')}</div>`).join('')
      + `<h3>Accento</h3><div class="chips">${ACCENTS.map(c => `<button class="dot${look.ac === c ? ' sel' : ''}" data-a="opt" data-k="ac" data-v="${c}" style="background:${c || palOf(cur)[5]}" aria-label="${c || 'Della palette'}">${c ? '' : 'A'}</button>`).join('')}</div>`;
    return `<div class="tabs">${tabs.map(([k, n]) => `<button class="chip${this.tab === k ? ' on' : ''}" data-a="tab" data-v="${k}">${n}</button>`).join('')}</div>${body}`;
  }
  wizard() {
    const d = this.draft, s = this.step;
    let title = STEPS[s], body = '', next = `<button class="main" data-a="next">${s ? 'Avanti' : 'Inizia'}</button>`, back = s ? 'prev' : '';
    if (s === 0) {
      const persons = this.all('person');
      body = `<label class="f">Nome nel saluto<input data-in="name" value="${esc(d.name)}"></label>
        <label class="f">Foto in testata<input type="file" accept="image/*"></label>
        ${d.photo.startsWith('data:image/') ? `<div class="prev" style="background-image:url(${d.photo})"><button data-a="nophoto">Togli</button></div>` : ''}
        <label class="f">Meteo${this.select('weather', d.weather, this.all('weather'))}</label>
        ${persons.length ? '<h3>Persone</h3>' + this.chips(persons, d.persons, 'person', '') : ''}`;
    }
    if (s === 1) {
      body = d.rooms.map((r, i) => {
        const f = this.inArea(r.area);
        const info = [[f.lights.length,'luce','luci'],[f.switches.length,'interruttore','interruttori'],[f.climates.length,'termostato','termostati'],[f.openings.length,'apertura','aperture']].filter(x => x[0]).map(x => x[0] + ' ' + x[x[0] > 1 ? 2 : 1]).join(' · ') || 'nessun comando';
        return `<div class="row"><button class="ric" data-a="icons" data-v="${i}" aria-label="Cambia icona">${this.roomIcon(r)}</button><div class="grow"><b>${esc(this.hass.areas[r.area].name)}</b><small>${info}</small></div>
          <button class="arrow" data-a="up" data-v="${i}">▲</button><button class="arrow" data-a="down" data-v="${i}">▼</button>${this.sw(r.on, 'room-on', i)}</div>`;
      }).join('') || '<div class="empty">Non ci sono aree. Creale in Impostazioni → Aree, etichette e zone.</div>';
    }
    if (s === 2) {
      const o = this.orphans(), n = Object.keys(this.assign).length;
      const areas = Object.values(this.hass.areas);
      body = o.length ? o.map(([k, ids]) => `<details${this.openDom === k ? ' open' : ''} data-d="${k}"><summary>${DOM_IT[k]} <small>${ids.length}</small></summary>${ids.map(id =>
          `<div class="as"><span>${esc(this.name(id))}</span><select data-as="${esc(id)}"><option value="">Salta</option>${areas.map(a => `<option value="${esc(a.area_id)}"${this.assign[id] === a.area_id ? ' selected' : ''}>${esc(a.name)}</option>`).join('')}</select></div>`).join('')}</details>`).join('')
        + (n ? `<button class="alt" data-a="assign">Scrivi in Home Assistant (${n})</button>` : '') : '<div class="empty">Tutto ha già un\'area.</div>';
    }
    if (s === 3) {
      const rooms = this.onRooms;
      if (!rooms.length) body = '<div class="empty">Nessuna stanza scelta.</div>';
      else {
        const r = rooms[this.ri], f = this.inArea(r.area);
        title = this.hass.areas[r.area].name;
        const group = (label, ids, k) => ids.length ? `<h3>${label}</h3>${this.chips(ids, r[k], 'chip', k, r.area)}` : '';
        body = `<small class="count">Stanza ${this.ri + 1} di ${rooms.length}</small>`
          + group('Luci', f.lights, 'lights') + group('Interruttori', f.switches, 'switches')
          + (f.climates.length ? `<label class="f">Termostato${this.select('climate', r.climate, f.climates)}</label>` : '')
          + (f.temps.length ? `<label class="f">Temperatura${this.select('temp', r.temp, f.temps)}</label>` : '')
          + (f.hums.length ? `<label class="f">Umidità${this.select('hum', r.hum, f.hums)}</label>` : '')
          + group('Porte e finestre', f.openings, 'openings') + group('Tapparelle', f.covers, 'covers') + group('Ventilatori', f.fans, 'fans')
          + group('TV e audio', f.media, 'media') + group('Telecamere', f.cameras, 'cameras');
        next = `<button class="main" data-a="nextroom">${this.ri < rooms.length - 1 ? 'Stanza dopo' : 'Avanti'}</button>`; back = 'prevroom';
      }
    }
    if (s === 4) {
      const x = d.extras, power = this.all('sensor').filter(i => this.dc(i) === 'power');
      body = `<div class="row"><div class="grow"><b>Telecamere</b></div>${this.sw(x.cameras, 'extra', 'cameras')}</div>
        ${x.cameras && this.all('camera').length ? this.chips(this.all('camera'), x.camList, 'camx', '') : ''}
        <div class="row"><div class="grow"><b>Batterie scariche</b></div>${this.sw(x.batteries, 'extra', 'batteries')}</div>
        <label class="f">Allarme${this.select('alarm', x.alarm, this.all('alarm_control_panel'))}</label>
        <label class="f">Robot aspirapolvere${this.select('vacuum', x.vacuum, this.all('vacuum'))}</label>
        ${power.length ? '<h3>Elettrodomestici (sensori di potenza)</h3>' + this.chips(power, x.appliances, 'appl', '') : ''}`;
    }
    if (s === 5) {
      body = this.lookEditor();
      next = '<button class="main" data-a="finish">Crea la mia casa</button>';
    }
    return `<div class="wiz"><div class="top">${this._narrow ? '<button class="ib" data-a="menu" aria-label="Menu"><ha-icon icon="mdi:menu"></ha-icon></button>' : ''}<div class="dots">${STEPS.map((_, i) => `<i class="${i <= s ? 'on' : ''}"></i>`).join('')}</div>${this.cfg?.done ? '<button class="ib" data-a="cancel" aria-label="Chiudi">✕</button>' : ''}</div>
      <small>Passo ${s + 1} di ${STEPS.length}</small><h1>${esc(title)}</h1><p class="help">${HELP[s]}</p><div class="body">${body}</div>
      <div class="foot">${back ? `<button class="back" data-a="${back}">Indietro</button>` : '<span></span>'}${next}</div></div>`;
  }

  lightsOn() { return [...new Set(this.cfg.rooms.filter(r => r.on).flatMap(r => r.lights))].filter(i => this.st(i) && this.isOn(i)); }
  openNow() { return this.cfg.rooms.filter(r => r.on).flatMap(r => r.openings).filter(i => this.st(i)?.state === 'on'); }
  heating() { return this.cfg.rooms.filter(r => r.on && this.st(r.climate)?.attributes.hvac_action === 'heating').map(r => r.climate); }
  batteries() { return this.all('sensor', true).filter(i => this.dc(i) === 'battery' && num(this.st(i).state) !== null); }
  running() { return this.cfg.extras.appliances.filter(i => (num(this.st(i)?.state) ?? 0) * (this.st(i)?.attributes.unit_of_measurement === 'kW' ? 1000 : 1) > 5); }
  cameras() { return (this.cfg.extras.camList || []).filter(i => this.st(i)); }

  home() {
    const c = this.cfg, rooms = c.rooms.filter(r => r.on && this.hass.areas[r.area]);
    const temps = rooms.map(r => num(this.st(r.temp)?.state)).filter(v => v !== null);
    const hums = rooms.map(r => num(this.st(r.hum)?.state)).filter(v => v !== null);
    const avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
    const out = num(this.st(c.weather)?.attributes.temperature);
    const pills = [out !== null ? `<button class="pill" data-a="more" data-v="${esc(c.weather)}">Fuori <b>${fmt(out)}°</b></button>` : '<span></span>',
      `<span class="pr">${temps.length ? `<span class="pill">Casa <b>${fmt(avg(temps))}°</b></span>` : ''}${hums.length ? `<span class="pill">Umidità <b>${fmt(avg(hums), 0)}%</b></span>` : ''}</span>`].join('');
    const who = c.persons.filter(p => this.st(p)).map(p => `<button class="who${this.st(p).state === 'home' ? ' in' : ''}" data-a="more" data-v="${esc(p)}">${esc(this.name(p))}</button>`).join('');
    const q = (v, icon, label, count, hot) => `<button class="q${hot ? ' hot' : ''}" data-a="open" data-v="${v}"><ha-icon icon="${icon}"></ha-icon><b>${count}</b><small>${label}</small></button>`;
    const lo = this.lightsOn().length, op = this.openNow().length, he = this.heating().length;
    let qk = q('lights', 'mdi:lightbulb', 'Luci', lo, lo) + q('openings', 'mdi:window-open-variant', 'Aperte', op, op) + q('heat', 'mdi:fire', 'Scaldano', he, he);
    if (c.extras.cameras && this.cameras().length) qk += q('cams', 'mdi:cctv', 'Camere', this.cameras().length);
    if (this.st(c.extras.alarm)) qk += `<button class="q" data-a="more" data-v="${esc(c.extras.alarm)}"><ha-icon icon="mdi:shield-home"></ha-icon><small>Allarme</small></button>`;
    if (this.st(c.extras.vacuum)) qk += `<button class="q" data-a="more" data-v="${esc(c.extras.vacuum)}"><ha-icon icon="mdi:robot-vacuum"></ha-icon><small>Robot</small></button>`;
    if (c.extras.batteries) { const low = this.batteries().filter(i => num(this.st(i).state) <= 20).length; qk += q('batt', 'mdi:battery-alert-variant-outline', 'Scariche', low, low); }
    const cards = rooms.map((r, i) => {
      const lit = r.lights.some(id => this.st(id) && this.isOn(id));
      const cl = this.st(r.climate), heat = cl?.attributes.hvac_action === 'heating';
      const t = num(this.st(r.temp)?.state) ?? num(cl?.attributes.current_temperature);
      const h = num(this.st(r.hum)?.state);
      const open = r.openings.some(id => this.st(id)?.state === 'on');
      const lo = num(cl?.attributes.target_temp_low), hi = num(cl?.attributes.target_temp_high);
      const one = num(cl?.attributes.temperature);
      const tgt = !cl || cl.state === 'off' ? null : one !== null ? fmt(one) : lo !== null && hi !== null ? fmt(lo, 0) + '–' + fmt(hi, 0) : null;
      return `<div style="--i:${i}" data-area="${esc(r.area)}" class="rm${r.w === 2 ? ' w2' : ''}${r.h === 2 ? ' h2' : ''}${lit ? ' lit' : ''}" data-a="open" data-v="room" data-k="${i}"><div class="ri">${this.roomIcon(r)}</div>
        <div class="vals">${t !== null ? `<b>${fmt(t)}°</b>` : ''}${h !== null ? `<small>${fmt(h, 0)}%</small>` : ''}</div>
        <div class="nm">${esc(this.hass.areas[r.area].name)}</div>
        <div class="foot2">${tgt !== null ? `<span class="tg${heat ? ' heat' : ''}"><ha-icon icon="${heat ? 'mdi:fire' : 'mdi:thermometer'}"></ha-icon>${tgt}°</span>` : '<span></span>'}
        <span>${open ? '<ha-icon class="warn" icon="mdi:window-open-variant"></ha-icon>' : ''}${r.lights.length ? `<button class="bulb${lit ? ' on' : ''}" data-a="bulb" data-v="${i}" aria-label="Luci"><ha-icon icon="mdi:lightbulb"></ha-icon></button>` : ''}</span></div>${this.edit ? '<span class="grip" data-grip aria-label="Sposta"><ha-icon icon="mdi:drag"></ha-icon></span><span class="size" data-size aria-label="Ridimensiona"><ha-icon icon="mdi:arrow-bottom-right"></ha-icon></span>' : ''}</div>`;
    }).join('');
    const hero = c.photo?.startsWith('data:image/') ? `style="background-image:url(${c.photo})"` : '';
    const live = this.wide ? `<aside><h2>In funzione</h2>${this.liveList()}</aside>` : '';
    return `<div class="home${this.wide ? ' wide' : ''}"><div class="col"><header class="${hero ? 'ph' : ''}" ${hero}>
      <div class="hrow">${this._narrow ? '<button class="ib" data-a="menu" aria-label="Menu"><ha-icon icon="mdi:menu"></ha-icon></button>' : ''}<h1>Ciao ${esc(c.name)}</h1>${this.hass.user?.is_admin ? `<button class="ib${this.edit ? ' sel' : ''}" data-a="edit" aria-label="Sposta e ridimensiona"><ha-icon icon="${this.edit ? 'mdi:check' : 'mdi:view-dashboard-edit-outline'}"></ha-icon></button>` : ''}${this.hass.user?.is_admin ? '<button class="ib" data-a="open" data-v="look" aria-label="Aspetto"><ha-icon icon="mdi:palette"></ha-icon></button>' : ''}${this.hass.user?.is_admin ? '<button class="ib" data-a="setup" aria-label="Configura"><ha-icon icon="mdi:cog"></ha-icon></button>' : ''}</div>
      <div class="whos">${who}</div><div class="pills">${pills}</div></header>
      <nav>${qk}</nav>${this.tip()}<div class="grid${this.edit ? ' editing' : ''}">${cards || '<div class="empty">Nessuna stanza. Tocca l\'ingranaggio.</div>'}</div></div>${live}</div>`;
  }
  tip() {
    if (this.edit) return '<div class="tip"><span>Trascina <b>⠿</b> per spostare, l\'angolo <b>↘</b> per ingrandire. Poi tocca ✓.</span></div>';
    let seen = this.noTip; try { seen = seen || localStorage.getItem('psycho-tip'); } catch (e) {}
    if (seen || !this.hass.user?.is_admin) return '';
    return '<div class="tip"><span>In alto: <ha-icon icon="mdi:view-dashboard-edit-outline"></ha-icon> sposta le stanze, <ha-icon icon="mdi:palette"></ha-icon> cambia tema, <ha-icon icon="mdi:cog"></ha-icon> rifà la guida.</span><button class="ib" data-a="tip" aria-label="Ho capito">✕</button></div>';
  }
  tile(id, area) {
    const s = this.st(id); if (!s) return '';
    const on = this.isOn(id), light = dom(id) === 'light', na = s.state === 'unavailable';
    const dim = light && (s.attributes.supported_color_modes || []).some(m => m !== 'onoff');
    const bri = this.pending['b:' + id] ?? (s.attributes.brightness ? Math.round(s.attributes.brightness / 2.55) : 0);
    return `<div class="tile${on ? ' on' : ''}${na ? ' na' : ''}"><div class="th1" data-a="${na ? 'more' : 'toggle'}" data-v="${esc(id)}"><ha-icon icon="${esc(s.attributes.icon || (light ? 'mdi:lightbulb' : dom(id) === 'fan' ? 'mdi:fan' : 'mdi:power-socket-it'))}" class="${on && dom(id) === 'fan' ? 'spin' : ''}"></ha-icon>
      <div class="grow"><b>${esc(this.name(id, area))}</b><small>${na ? 'non disponibile' : on ? 'accesa' : 'spenta'}</small></div></div>
      <button class="ib" data-a="more" data-v="${esc(id)}" aria-label="Dettagli"><ha-icon icon="mdi:dots-vertical"></ha-icon></button>
      ${dim && on ? `<input type="range" min="1" max="100" value="${bri || 100}" data-bri="${esc(id)}">` : ''}</div>`;
  }
  thermo(id, label) {
    const s = this.st(id); if (!s) return '';
    const at = s.attributes, range = num(at.target_temp_low) !== null && num(at.target_temp_high) !== null;
    const r = range ? this.pending[id] || [at.target_temp_low, at.target_temp_high] : null;
    const tgt = range ? null : this.pending[id] ?? num(at.temperature);
    const mode = (at.hvac_modes || []).find(m => m !== 'off');
    return `<div class="thermo${at.hvac_action === 'heating' ? ' heat' : ''}"><div class="grow" data-a="more" data-v="${esc(id)}"><b>${esc(label || this.name(id))}</b><small>${s.state === 'unavailable' ? 'non disponibile' : 'ora ' + fmt(num(at.current_temperature)) + '°' + (at.hvac_action === 'heating' ? ' · scalda' : s.state === 'off' ? ' · spento' : '')}</small></div>
      ${tgt !== null && s.state !== 'off' ? `<button class="pm" data-a="temp" data-v="${esc(id)}" data-k="-1">−</button><strong>${fmt(tgt)}°</strong><button class="pm" data-a="temp" data-v="${esc(id)}" data-k="1">+</button>` : ''}
      ${r && s.state !== 'off' ? `<button class="pm" data-a="range" data-v="${esc(id)}" data-k="-1">−</button><strong>${fmt(r[0], 0)}–${fmt(r[1], 0)}°</strong><button class="pm" data-a="range" data-v="${esc(id)}" data-k="1">+</button>` : ''}
      ${(at.hvac_modes || []).includes('off') && mode ? `<button class="pm${s.state !== 'off' ? ' on' : ''}" data-a="hvac" data-v="${esc(id)}" data-k="${s.state === 'off' ? mode : 'off'}" aria-label="Acceso o spento"><ha-icon icon="mdi:power"></ha-icon></button>` : ''}</div>`;
  }
  line(id, text, icon) { return `<div class="line" data-a="more" data-v="${esc(id)}"><ha-icon icon="${icon}"></ha-icon><span class="grow">${esc(this.name(id))}</span><b>${esc(text)}</b></div>`; }
  since(id) { const d = new Date(this.st(id).last_changed); return d.toLocaleString('it-IT', {day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit'}); }
  liveList() {
    let h = '';
    for (const id of this.openNow()) h += this.line(id, 'aperta', 'mdi:window-open-variant');
    for (const id of this.heating()) h += this.thermo(id);
    for (const id of this.running()) h += this.line(id, fmt(num(this.st(id).state), 0) + ' ' + this.st(id).attributes.unit_of_measurement, 'mdi:washing-machine');
    h += this.lightsOn().map(id => this.tile(id)).join('');
    return h || '<div class="empty">Tutto spento e chiuso.</div>';
  }
  sheetHtml() {
    const {t, i} = this.sheet;
    let title = '', body = '';
    if (t === 'look') { title = 'Aspetto'; body = this.lookEditor(); }
    else if (t === 'icons') {
      title = 'Icona stanza';
      body = `<div class="icons">${ROOM_ICONS.map(k => `<button data-a="seticon" data-v="${k}">${this.art(k)}</button>`).join('')}<button data-a="seticon" data-v=""><ha-icon icon="mdi:shape-outline"></ha-icon></button></div>`;
    } else if (t === 'room') {
      const r = this.cfg.rooms.filter(x => x.on && this.hass.areas[x.area])[i];
      title = this.hass.areas[r.area].name;
      const sec = (l, h) => h ? `<h3>${l}</h3>${h}` : '';
      body = sec('Riscaldamento', r.climate ? this.thermo(r.climate, title) : '')
        + (r.temp && this.st(r.temp) ? this.line(r.temp, fmt(num(this.st(r.temp).state)) + '°', 'mdi:thermometer') : '')
        + (r.hum && this.st(r.hum) ? this.line(r.hum, fmt(num(this.st(r.hum).state), 0) + '%', 'mdi:water-percent') : '')
        + sec('Luci', r.lights.map(x => this.tile(x, r.area)).join(''))
        + sec('Interruttori', r.switches.map(x => this.tile(x, r.area)).join(''))
        + sec('Ventilatori', r.fans.map(x => this.tile(x, r.area)).join(''))
        + sec('Porte e finestre', r.openings.filter(x => this.st(x)).map(x => this.line(x, (this.st(x).state === 'on' ? 'aperta' : 'chiusa') + ' · ' + this.since(x), this.st(x).state === 'on' ? 'mdi:window-open-variant' : 'mdi:window-closed-variant')).join(''))
        + sec('Tapparelle', r.covers.filter(x => this.st(x)).map(x => `<div class="thermo"><div class="grow" data-a="more" data-v="${esc(x)}"><b>${esc(this.name(x, r.area))}</b><small>${this.st(x).attributes.current_position ?? (this.st(x).state === 'open' ? 'aperta' : 'chiusa')}${this.st(x).attributes.current_position !== undefined ? '%' : ''}</small></div>${[['open_cover','▲'],['stop_cover','■'],['close_cover','▼']].map(b => `<button class="pm" data-a="cover" data-v="${esc(x)}" data-k="${b[0]}">${b[1]}</button>`).join('')}</div>`).join(''))
        + sec('TV e audio', r.media.filter(x => this.st(x)).map(x => `<div class="thermo"><div class="grow" data-a="more" data-v="${esc(x)}"><b>${esc(this.name(x, r.area))}</b><small>${esc(this.st(x).attributes.app_name || this.st(x).attributes.media_title || this.hass.formatEntityState?.(this.st(x)) || this.st(x).state)}</small></div><button class="pm" data-a="media" data-v="${esc(x)}">⏯</button></div>`).join(''))
        + sec('Telecamere', r.cameras.map(x => this.cam(x)).join(''));
    } else if (t === 'lights') { title = 'Luci accese'; const l = this.lightsOn(); body = l.map(x => this.tile(x)).join('') + (l.length ? '<button class="alt" data-a="alloff">Spegni tutte</button>' : '<div class="empty">Tutte spente.</div>'); }
    else if (t === 'openings') { title = 'Aperte'; body = this.openNow().map(x => this.line(x, 'dal ' + this.since(x), 'mdi:window-open-variant')).join('') || '<div class="empty">Tutto chiuso.</div>'; }
    else if (t === 'heat') { title = 'Riscaldamento'; body = this.cfg.rooms.filter(r => r.on && r.climate && this.hass.areas[r.area]).map(r => this.thermo(r.climate, this.hass.areas[r.area].name)).join('') || '<div class="empty">Nessun termostato.</div>'; }
    else if (t === 'cams') { title = 'Telecamere'; body = this.cameras().map(x => this.cam(x)).join(''); }
    else if (t === 'batt') { title = 'Batterie'; body = this.batteries().sort((a, b) => num(this.st(a).state) - num(this.st(b).state)).map(x => this.line(x, fmt(num(this.st(x).state), 0) + '%', num(this.st(x).state) <= 20 ? 'mdi:battery-alert' : 'mdi:battery')).join('') || '<div class="empty">Nessuna batteria.</div>'; }
    return `<div class="veil" data-a="close"><div class="sheet"><div class="shead"><h2>${esc(title)}</h2><button class="ib" data-a="close" aria-label="Chiudi">✕</button></div>${body}</div></div>`;
  }
  cam(id) {
    const s = this.st(id); if (!s) return '';
    const src = s.attributes.entity_picture ? this.hass.hassUrl(s.attributes.entity_picture) : '';
    return `<button class="cam" data-a="more" data-v="${esc(id)}">${src ? `<img src="${esc(src)}" alt="">` : ''}<b>${esc(this.name(id))}</b></button>`;
  }
}

const CSS = `
:host{display:block;height:100vh;height:100dvh;font-family:var(--ha-font-family-body,Roboto,Arial,sans-serif)}
*{box-sizing:border-box;margin:0;padding:0}
.root{--on:color-mix(in srgb,var(--acc) 22%,var(--card));--r:20px;--rb:14px;height:100%;overflow-y:auto;background:var(--bg);color:var(--ink)}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
h1{font-size:23px}h2{font-size:18px}h3{font-size:13px;color:var(--sub);margin:8px 2px 0}small{color:var(--sub);font-size:12px;display:block}
ha-icon{--mdc-icon-size:22px}
.ib{width:38px;height:38px;border-radius:19px;display:inline-flex;align-items:center;justify-content:center;flex:none}
.grow{flex:1;min-width:0}.empty{padding:24px 8px;text-align:center;color:var(--sub)}
.wiz{max-width:520px;margin:0 auto;min-height:100%;display:flex;flex-direction:column;padding:12px 16px}
.top{display:flex;align-items:center;gap:8px;min-height:38px}.dots{display:flex;gap:5px;flex:1}.dots i{height:5px;flex:1;border-radius:3px;background:var(--line)}.dots i.on{background:var(--acc)}
.wiz h1{margin:2px 0 12px}.body{flex:1;display:flex;flex-direction:column;gap:8px}
.foot{position:sticky;bottom:0;display:flex;justify-content:space-between;align-items:center;background:var(--bg);padding:10px 0}
.main{background:var(--acc);color:var(--acct);padding:13px 24px;border-radius:18px;font-weight:600}.back{color:var(--sub);padding:12px}
.alt{padding:13px;border-radius:16px;background:var(--on);font-weight:600;margin-top:6px}
.f{background:var(--card);border-radius:16px;padding:10px 14px;display:flex;flex-direction:column;gap:6px;font-size:12px;color:var(--sub)}
input:not([type=range]),select{font:inherit;font-size:15px;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:8px;width:100%;min-width:0}
.prev{height:110px;border-radius:16px;background-size:cover;background-position:center;display:flex;justify-content:flex-end;align-items:flex-end;padding:8px}.prev button{background:var(--card);padding:6px 12px;border-radius:12px}
.chips{display:flex;flex-wrap:wrap;gap:6px}.chip{padding:9px 13px;border-radius:14px;background:var(--card);font-size:13px;text-align:left}.chip.on{background:var(--acc);color:var(--acct)}
.row{background:var(--card);border-radius:16px;padding:8px 10px;display:flex;align-items:center;gap:8px;min-height:54px}
.ric{width:46px;height:46px;flex:none;display:flex;align-items:center;justify-content:center}.ric img{width:100%;height:100%;object-fit:contain}
.arrow{width:26px;height:34px;color:var(--sub);font-size:11px}
.sw{width:44px;height:26px;border-radius:13px;background:var(--line);position:relative;flex:none}.sw:after{content:"";position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:10px;background:#fff}.sw.on{background:var(--acc)}.sw.on:after{left:21px}
details{background:var(--card);border-radius:16px;padding:4px 12px}summary{padding:11px 0;cursor:pointer;font-weight:600;display:flex;justify-content:space-between}
.as{display:flex;align-items:center;gap:8px;padding:5px 0}.as span{flex:1;font-size:13px;overflow-wrap:anywhere}.as select{width:140px}
.count{margin-top:-8px}
.home{max-width:560px;margin:0 auto;padding-bottom:24px}.home.wide{max-width:1120px;display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:14px;align-items:start;padding:0 12px 24px}
header{padding:10px 12px;background:linear-gradient(160deg,var(--on),var(--bg));display:flex;flex-direction:column;gap:6px;background-size:cover;background-position:center}
header.ph{height:190px;color:#fff;text-shadow:0 1px 4px #000a}header.ph .pills{margin-top:auto}
.hrow{display:flex;align-items:center;gap:6px}.hrow h1{flex:1;min-width:0;overflow-wrap:anywhere}
.whos{display:flex;gap:6px;flex-wrap:wrap}.who{font-size:12px;opacity:.6;padding:2px 4px}.who.in{opacity:1;font-weight:600}.who.in:before{content:"● "}
.pills{display:flex;justify-content:space-between;align-items:flex-end;gap:8px}.pr{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
.pill{background:var(--card);color:var(--ink);text-shadow:none;border-radius:14px;padding:6px 10px;font-size:12px;white-space:nowrap}
nav{display:flex;gap:6px;padding:10px 10px 0}.q{flex:1;min-width:0;background:var(--card);border-radius:16px;padding:7px 1px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;min-height:62px}.q b{font-size:14px}.q small{font-size:10px;white-space:nowrap}.q.hot ha-icon{color:var(--acc)}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;padding:10px}
.wide .grid{grid-template-columns:repeat(3,minmax(0,1fr))}
.rm{background:var(--card);border-radius:20px;padding:10px 11px;cursor:pointer;display:grid;grid-template-columns:1fr auto;gap:2px 6px;min-width:0}.rm.lit{background:var(--on)}
.ri{height:52px}.ri img{height:56px;width:62px;object-fit:contain}.ri ha-icon{--mdc-icon-size:40px;color:var(--acc)}
.vals{text-align:right}.vals b{font-size:17px;font-weight:600}
.nm{grid-column:1/-1;font-weight:600;overflow-wrap:anywhere}
.foot2{grid-column:1/-1;display:flex;justify-content:space-between;align-items:center;min-height:34px}
.tg{font-size:12px;color:var(--sub);display:flex;align-items:center;gap:2px}.tg ha-icon{--mdc-icon-size:17px}.tg.heat{color:var(--heat)}.tg.heat ha-icon{animation:pulse 3s ease-in-out infinite}
.warn{color:var(--heat);vertical-align:middle}
.bulb{width:34px;height:34px;border-radius:17px;vertical-align:middle;color:var(--sub)}.bulb.on{color:#d69a12}.bulb.on ha-icon{animation:pulse 3s ease-in-out infinite}
@keyframes pulse{50%{opacity:.55}}@keyframes turn{to{transform:rotate(360deg)}}.spin{animation:turn 3s linear infinite}
aside{padding:12px 0;display:flex;flex-direction:column;gap:8px}
.veil{position:fixed;inset:0;background:#0007;display:flex;align-items:flex-end;justify-content:center;z-index:5}
.sheet{width:100%;max-width:520px;max-height:90%;overflow-y:auto;background:var(--bg);color:var(--ink);border-radius:24px 24px 0 0;padding:12px 12px 24px;display:flex;flex-direction:column;gap:8px}
.sheet>*{flex:none}.shead{display:flex;justify-content:space-between;align-items:center}
.tile{background:var(--card);border-radius:16px;padding:8px 8px 8px 12px;display:grid;grid-template-columns:1fr auto;align-items:center}.tile.on{background:var(--on)}.tile.na{opacity:.55}
.th1{display:flex;gap:10px;align-items:center;cursor:pointer;min-height:42px;min-width:0}.tile input{grid-column:1/-1;width:100%;accent-color:var(--acc);margin:6px 0 2px}
.thermo{background:var(--card);border-radius:16px;padding:10px 12px;display:flex;align-items:center;gap:6px}.thermo strong{min-width:50px;text-align:center}.thermo.heat small{color:var(--heat)}
.pm{width:38px;height:38px;border-radius:19px;background:var(--bg);display:inline-flex;align-items:center;justify-content:center;flex:none;font-size:18px}.pm.on{background:var(--acc);color:var(--acct)}
.line{background:var(--card);border-radius:14px;padding:11px 12px;display:flex;align-items:center;gap:10px;cursor:pointer;font-size:14px}
.cam{display:block;background:var(--card);border-radius:16px;overflow:hidden;text-align:left}.cam img{display:block;width:100%}.cam b{display:block;padding:8px 12px}
.icons{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.icons button{background:var(--card);border-radius:16px;aspect-ratio:1;padding:8px;display:flex;align-items:center;justify-content:center}.icons img{width:100%;height:100%;object-fit:contain}
.tabs{display:flex;gap:6px}.tabs .chip{flex:1;text-align:center}
.looks{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.lk{border-radius:18px;padding:7px;border:3px solid transparent;text-align:center;font-size:12px}.lk span{display:flex;flex-direction:column;align-items:center;border-radius:12px;padding:5px}.lk img{height:46px;max-width:100%;object-fit:contain}.lk i{height:5px;width:60%;border-radius:3px;margin-top:3px}.lk b{display:block;margin-top:4px}.lk.sel{border-color:var(--acc)}
.pals{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.pal{padding:6px 2px;border-radius:14px;border:3px solid transparent}.pal i{display:block;width:40px;height:40px;border-radius:20px;margin:0 auto 4px;box-shadow:inset 0 0 0 1px #8886}.pal small{font-size:10px;line-height:1.2}.pal.sel{border-color:var(--acc)}
.dot{width:36px;height:36px;border-radius:18px;border:3px solid transparent;color:var(--acct);font-weight:700}.dot.sel{border-color:var(--ink)}
/* forma, pulsanti, densita, disposizione */
.root[data-fo=round]{--r:30px;--rb:20px}.root[data-fo=crisp]{--r:6px;--rb:5px}
.rm,.q,.tile,.thermo,.row,.f,.cam,.line,details{border-radius:var(--r)}.chip,.alt,.main,.pill{border-radius:var(--rb)}
.root[data-bt=pil]{--rb:999px}.root[data-bt=sof]{--rb:12px}.root[data-bt=net]{--rb:4px}
.root[data-bt=net] .pm,.root[data-bt=net] .bulb{border-radius:4px}.root[data-bt=sof] .pm{border-radius:12px}
.root[data-de=ampia] .grid{gap:14px;padding:14px}.root[data-de=ampia] .rm{padding:15px 14px}.root[data-de=ampia] .sheet{gap:12px}
.root[data-di=righe] .grid{grid-template-columns:minmax(0,1fr)}
.root[data-di=righe] .rm{grid-template-columns:70px 1fr auto;align-items:center}.root[data-di=righe] .ri{grid-row:1/3}.root[data-di=righe] .vals{grid-column:3;grid-row:1}.root[data-di=righe] .nm{grid-column:2;grid-row:1}.root[data-di=righe] .foot2{grid-column:2/4;grid-row:2}
.root[data-di=comp] .grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.root[data-di=comp] .rm{grid-template-columns:1fr;padding:8px;text-align:center}.root[data-di=comp] .ri{justify-self:center}.root[data-di=comp] .vals{display:none}.root[data-di=comp] .nm{font-size:12px}.root[data-di=comp] .foot2{justify-content:center;flex-wrap:wrap;gap:4px}
/* stile card */
.root[data-sty=mushroom] .ri{width:58px;height:58px;border-radius:50%;background:color-mix(in srgb,var(--acc) 14%,transparent);display:flex;align-items:center;justify-content:center}.root[data-sty=mushroom] .ri img{height:46px;width:46px}
.root[data-sty=bubble] .rm{border-radius:38px;padding:9px 12px 10px}.root[data-sty=bubble] .ri{width:60px;height:60px;border-radius:50%;background:var(--on);display:flex;align-items:center;justify-content:center}.root[data-sty=bubble] .ri img{height:50px;width:50px}.root[data-sty=bubble] .nm{padding-left:6px}.root[data-sty=bubble] .sheet .tile{border-radius:999px;padding-left:18px}
.root[data-sty=fluvy] .vals b{font-size:27px;font-weight:300;letter-spacing:-.5px}.root[data-sty=fluvy] .nm{font-size:12px;color:var(--sub);text-transform:uppercase;letter-spacing:.8px}
/* riempimento */
.root[data-ri=tinta] .rm,.root[data-ri=tinta] .q{background:color-mix(in srgb,var(--acc) 9%,var(--card))}.root[data-ri=tinta] .rm.lit{background:color-mix(in srgb,var(--acc) 30%,var(--card))}
.root[data-ri=pieno] .rm,.root[data-ri=pieno] .q{background:color-mix(in srgb,var(--acc) 18%,var(--card))}.root[data-ri=pieno] .rm.lit,.root[data-ri=pieno] .tile.on{background:var(--acc);color:var(--acct)}.root[data-ri=pieno] .rm.lit :is(small,.tg,.nm,.bulb),.root[data-ri=pieno] .tile.on small{color:var(--acct)}.root[data-ri=pieno] .tile.on input{accent-color:var(--acct)}
/* rilievo */
.root[data-rl=clay] :is(.rm,.q,.tile,.thermo){box-shadow:0 8px 16px #0000002e,inset 0 -5px 9px #0000001f,inset 0 5px 9px #ffffff38}
.root[data-rl=neu] :is(.rm,.q,.tile,.thermo){box-shadow:6px 6px 13px #00000030,-6px -6px 13px #ffffff26;background:var(--bg)}.root[data-rl=neu] :is(.rm.lit,.tile.on){box-shadow:inset 4px 4px 9px #00000030,inset -4px -4px 9px #ffffff30}
.root[data-rl=glass]{background:radial-gradient(90% 55% at 10% 0,color-mix(in srgb,var(--acc) 45%,var(--bg)),var(--bg) 70%),var(--bg)}.root[data-rl=glass] :is(.rm,.q,.tile,.thermo){background:color-mix(in srgb,var(--card) 55%,transparent);border:1px solid #ffffff38;backdrop-filter:blur(14px)}.root[data-rl=glass] :is(.rm.lit,.tile.on){background:color-mix(in srgb,var(--acc) 38%,transparent)}
.root[data-rl=brut] :is(.rm,.q,.tile,.thermo,.chip,.main){border:2px solid var(--ink);box-shadow:4px 4px 0 var(--ink)}.root[data-rl=brut] :is(.rm.lit,.tile.on){background:var(--acc);color:var(--acct)}.root[data-rl=brut] .rm.lit :is(small,.tg,.bulb),.root[data-rl=brut] .tile.on small{color:var(--acct)}
.root[data-rl=tonal] :is(.rm,.q,.thermo){background:color-mix(in srgb,var(--acc) 15%,var(--bg))}.root[data-rl=tonal] .rm.lit{background:color-mix(in srgb,var(--acc) 34%,var(--bg))}
/* transizioni */
.veil.in{animation:fade .25s both}.veil.in .sheet{animation:up .38s cubic-bezier(.2,.9,.25,1) both}
.enter header{animation:down .5s both}.enter .q,.enter .rm{animation:pop .5s cubic-bezier(.2,.9,.3,1.2) both}.enter .q{animation-delay:.1s}.enter .rm{animation-delay:calc(.16s + var(--i) * 70ms)}
@keyframes fade{from{opacity:0}}@keyframes up{from{transform:translateY(100%)}}@keyframes down{from{opacity:0;transform:translateY(-24px)}}@keyframes pop{from{opacity:0;transform:translateY(22px) scale(.92)}}
.root[data-mo=off] *{animation:none!important}
.help{color:var(--sub);font-size:13px;line-height:1.45;margin:-6px 0 12px}
.tip{margin:10px 10px 0;padding:6px 6px 6px 12px;min-height:44px;border-radius:14px;background:var(--on);display:flex;align-items:center;gap:6px;font-size:12.5px;line-height:1.4}.tip span{flex:1}.tip ha-icon{--mdc-icon-size:16px;vertical-align:middle}
.ib.sel{background:var(--acc);color:var(--acct)}header.ph .ib.sel{text-shadow:none}
.rm{position:relative}.rm.w2{grid-column:span 2}.rm.h2{grid-row:span 2;align-content:space-between}
.rm.h2 .ri,.rm.w2 .ri{height:auto}.rm.h2 .ri img{height:128px;width:132px}.rm.w2:not(.h2) .ri img{height:78px;width:100px}.rm.h2:not(.w2) .ri{grid-column:1/-1;justify-self:center;order:-1}.rm.h2:not(.w2) .vals{grid-column:1/-1;text-align:center}
.root[data-di=righe] .rm.w2{grid-column:auto}.root[data-di=righe] .rm .ri{height:56px}.root[data-di=righe] .rm .ri img{height:54px;width:64px}.root[data-di=righe] .rm.h2 .ri{grid-column:1;order:0;justify-self:start}.root[data-di=righe] .rm.h2 .vals{grid-column:3;text-align:right}.root[data-di=righe] .rm.h2{grid-row:auto;min-height:130px}.root[data-di=comp] .rm.h2 .ri img{height:80px;width:80px}
.editing .rm{outline:2px dashed var(--acc);outline-offset:-2px;cursor:default}.editing .rm:not(.dragging){animation:wob .5s ease-in-out infinite alternate}.editing .rm:nth-child(even):not(.dragging){animation-delay:-.25s}
.rm.dragging{z-index:3;box-shadow:0 14px 28px #0005}
.grip,.size{position:absolute;width:40px;height:40px;border-radius:20px;background:var(--acc);color:var(--acct);display:flex;align-items:center;justify-content:center;touch-action:none;cursor:grab;z-index:2}
.grip{left:50%;top:50%;margin:-20px}.size{right:-4px;bottom:-4px;cursor:nwse-resize}
@keyframes wob{from{transform:rotate(-.7deg)}to{transform:rotate(.7deg)}}
.toast{position:fixed;left:50%;bottom:84px;transform:translateX(-50%);background:#222;color:#fff;padding:10px 16px;border-radius:12px;z-index:9;max-width:90%}
`;

customElements.define('psycho-panel', PsychoPanel);
