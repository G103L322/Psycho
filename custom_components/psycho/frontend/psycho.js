const VERSION = '0.5.2';
const BASE = new URL('.', import.meta.url).pathname;
import {psychoI18n} from './i18n.js?v=0.5.2';
const LANGS = [['it','Italiano'],['en','English'],['fr','Français'],['de','Deutsch']];

const ARTS = [['Soggiorno','Soggiorno'],['Cucina','Cucina'],['Camera','Camera'],['Cameretta','Cameretta'],['Bagno','Bagno'],['Bagnetto','Lavanderia / bagnetto'],['Ingresso','Ingresso'],['Ripostiglio','Ripostiglio'],['Cantina','Cantina'],['Vespa','Palestra'],['Cabinet','Piante']];
const GUESS = [['soggiorno','Soggiorno'],['salotto','Soggiorno'],['living','Soggiorno'],['sala','Soggiorno'],['cucina','Cucina'],['kitchen','Cucina'],['cameretta','Cameretta'],['camera','Camera'],['bedroom','Camera'],['vespa','Vespa'],['moto','Vespa'],['cabinet','Cabinet'],['esterno','Cabinet'],['giardino','Cabinet'],['garden','Cabinet'],['jardin','Cabinet'],['garten','Cabinet'],['bagnetto','Bagnetto'],['lavanderia','Bagnetto'],['bagno','Bagno'],['bath','Bagno'],['ingresso','Ingresso'],['entrata','Ingresso'],['corridoio','Ingresso'],['ripostiglio','Ripostiglio'],['cantina','Cantina'],['palestra','Vespa'],['gym','Vespa'],['fitness','Vespa'],['garage','Ripostiglio'],['piante','Cabinet'],['salon','Soggiorno'],['séjour','Soggiorno'],['wohnzimmer','Soggiorno'],['cuisine','Cucina'],['küche','Cucina'],['kinderzimmer','Cameretta'],['chambre','Camera'],['schlafzimmer','Camera'],['salle de bain','Bagno'],['bad','Bagno'],['entrée','Ingresso'],['flur','Ingresso'],['keller','Cantina'],['cave','Cantina']];
const LIGHT_ICON = [[/piantana|lampada|lamp\b/i,'lampada'],[/comodino|abat/i,'abat'],[/scrivania|desk/i,'scriv'],[/strip/i,'striscia'],[/applique|parete/i,'appl'],[/specchio/i,'glowbar']];
const APPL = [[/lavatrice|washer|washing/i,'lavatrice'],[/asciugatrice|dryer/i,'asciugatrice'],[/lavastoviglie|dishwasher/i,'lavastoviglie'],[/frigo|fridge|freezer|congelatore/i,'frigorifero'],[/microonde|microwave/i,'microonde'],[/friggitrice|fryer/i,'friggitrice'],[/induzione|piano cottura/i,'induzione'],[/stufa|stufetta|heater/i,'stufetta'],[/ventilatore/i,'ventilatore']];
// aree che indicano tutta la casa: non sono una stanza
const WHOLE_HOME = /^(casa|home|house|maison|haus|zuhause|generale|general|général|allgemein)$/i;
// temperature che non sono quella dell'aria della stanza
const NOT_ROOM_T = /dew|rugiada|rosée|taupunkt|processor|\bcpu\b|frigo|fridge|freezer|congelatore|forno|oven|dispositivo|device|allagamento|flood|leak|batter/i;
const ROOM_T = /termometro|thermomet|termostato|thermostat/i;
// aperture che non sono finestre né porte della stanza
const NOT_WINDOW = /armadio|wardrobe|closet|armoire|schrank|buca|cassetta|mailbox|letter|briefkasten|cupboard|cassetto|drawer|frigo|fridge/i;
// "interruttore" che non accende una luce
const NOT_LIGHT = /presa|plug|outlet|prise|steckdose|principale|\bmain\b/i;
const OPEN_CLASSES = ['door','window','opening','garage_door'];
const STEPS = ['La tua casa','Quali stanze?','Le stanze','Extra'];
const HELP = ['Come ti salutiamo, che foto vuoi in alto e quali sensori usare. Puoi lasciare tutto com\'è.',
  'Accendi le stanze da mostrare, mettile in ordine con le frecce e scegli il disegno.',
  'Quello che è colorato comparirà in Psycho. Tocca per aggiungere o togliere.',
  'Telecamere e batterie. Il tema lo scegli dopo, da "Aspetto e personalizzazione".'];
const HIDE = [['temp','Temperatura'],['hum','Umidità'],['target','Temperatura impostata'],['open','Avviso finestra'],['bulb','Tasto luci']];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dom = id => id.split('.')[0];

class PsychoPanel extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({mode:'open'});
    this.cfg = undefined; this.view = 'load'; this.step = 0; this.ri = 0;
    this.shadowRoot.innerHTML = `<style>${CSS}</style><div id="box"></div>`;
    this.box = this.shadowRoot.getElementById('box');
    this.shadowRoot.addEventListener('click', e => this.onClick(e));
    this.shadowRoot.addEventListener('change', e => this.onChange(e));
    this.shadowRoot.addEventListener('input', e => { if (e.target.dataset.in) this.draft[e.target.dataset.in] = e.target.value; });
  }
  set narrow(v) { this._narrow = v; const m = this.shadowRoot.querySelector('.menu'); if (m) m.hidden = !v; }
  set hass(h) { const first = !this._hass; this._hass = h; if (first) this.load(); }
  get lang() {
    const l = this.draft?.lang || this.cfg?.lang || (this.hass?.locale?.language || this.hass?.language || 'en').slice(0, 2);
    return LANGS.some(x => x[0] === l) ? l : 'en';
  }
  translate() {
    if (this.i18nLang === this.lang) return;
    this.i18nLang = this.lang; this.i18n?.disconnect();
    this.i18n = psychoI18n(this.lang).watch(this.shadowRoot);
  }
  get hass() { return this._hass; }
  async load() {
    try { this.cfg = (await this.hass.callWS({type:'psycho/get'})).config; }
    catch (e) { this.view = 'error'; this.err = e.message; return this.render(); }
    if (this.cfg?.done && this.cfg.version === 2) this.view = 'app'; else this.startWizard();
    this.render();
  }

  /* ---------- dati ---------- */
  reg(id) { return this.hass.entities[id] || {}; }
  areaOf(id) { const e = this.reg(id); return e.area_id || this.hass.devices[e.device_id]?.area_id || null; }
  usable(id) { const e = this.reg(id); return !!this.hass.states[id] && !e.hidden && !e.entity_category; }
  name(id, area) {
    let n = this.hass.states[id]?.attributes.friendly_name || id;
    const a = area && this.hass.areas[area]?.name;
    if (a && n.toLowerCase().endsWith(' ' + a.toLowerCase())) n = n.slice(0, -a.length - 1);
    return n;
  }
  dc(id) { return this.hass.states[id]?.attributes.device_class; }
  all(domain) { return Object.keys(this.hass.states).filter(id => dom(id) === domain && this.usable(id)).sort((a, b) => this.name(a).localeCompare(this.name(b))); }
  sensors(dc) { return this.all('sensor').filter(i => this.dc(i) === dc); }
  inArea(area) { return Object.keys(this.hass.states).filter(id => this.areaOf(id) === area && this.usable(id)).sort((a, b) => this.name(a).localeCompare(this.name(b))); }
  groups(area) {
    const all = this.inArea(area), d = x => all.filter(i => dom(i) === x), s = dc => d('sensor').filter(i => this.dc(i) === dc);
    return {all, lights:d('light'), switches:d('switch'), climates:d('climate'), temps:s('temperature'), hums:s('humidity'),
      openings:d('binary_sensor').filter(i => OPEN_CLASSES.includes(this.dc(i))), fans:d('fan'), media:d('media_player'), cameras:d('camera')};
  }
  roomTemp(ids) {
    const label = i => i + ' ' + this.name(i), ok = ids.filter(i => !NOT_ROOM_T.test(label(i)));
    return ok.find(i => ROOM_T.test(label(i))) || ok[0] || '';
  }
  // il sensore di umidità deve essere quello dello stesso termometro
  roomHum(ids, temp) {
    const dev = temp && this.reg(temp).device_id;
    return (dev && ids.find(i => this.reg(i).device_id === dev)) || this.roomTemp(ids);
  }
  // un gruppo di valvole comanda tutta la stanza: va preferito alla valvola singola
  roomClimate(ids) {
    return ids.find(i => this.hass.states[i].attributes.entity_id?.length || /valvole|gruppo|group/i.test(this.name(i))) || ids[0] || '';
  }
  // interruttori a muro: hanno il nome della stanza o dicono che sono luci
  isLight(id, area) {
    const n = this.name(id).trim().toLowerCase(), a = this.hass.areas[area].name.toLowerCase();
    if (n === a || GUESS.some(g => g[0] === n)) return true;
    return /luce|lamp|faretti|plafon|specchio|light|interruttor/i.test(n) && !NOT_LIGHT.test(n);
  }
  newRoom(area) {
    const f = this.groups(area), n = this.hass.areas[area].name.toLowerCase();
    const appl = f.switches.filter(i => APPL.some(a => a[0].test(this.name(i))));
    const rest = f.switches.filter(i => !appl.includes(i));
    const temp = this.roomTemp(f.temps);
    const r = {area, icon:(GUESS.find(g => n.includes(g[0])) || [0, 'Soggiorno'])[1], lights:f.lights.filter((i, k, L) => L.findIndex(j => this.name(j, area).trim().toLowerCase() === this.name(i, area).trim().toLowerCase()) === k), switches:rest.filter(i => this.isLight(i, area)), appliances:appl,
      climate:this.roomClimate(f.climates), temp, hum:this.roomHum(f.hums, temp), openings:f.openings.filter(i => !NOT_WINDOW.test(i + ' ' + this.name(i))), fans:f.fans, media:f.media, more:[], icons:[], hide:[]};
    r.on = !WHOLE_HOME.test(n.trim()) && !!(r.lights.length + r.switches.length + r.climate.length + r.openings.length + r.temp.length + r.media.length + r.fans.length + r.appliances.length);
    return r;
  }
  // di serie una sola voce per telecamera (HD, SD, Direct sono la stessa) e niente telecamere spente
  mainCams() {
    const base = i => this.name(i).toLowerCase().replace(/\([^)]*\)/g, ' ').replace(/[_-]/g, ' ').replace(/\b(hd|sd|stream|direct|sub|main|substream|mainstream|fluent|clear|snapshot|live)\b/g, ' ').replace(/\s+/g, ' ').trim();
    const seen = new Set();
    return this.all('camera').filter(i => this.hass.states[i].state !== 'unavailable').sort((a, b) => this.name(a).length - this.name(b).length).filter(i => { const k = base(i) || i; return !seen.has(k) && !!seen.add(k); });
  }
  startWizard() {
    const old = this.cfg?.version === 2 ? JSON.parse(JSON.stringify(this.cfg)) : {};
    const rooms = (old.rooms || []).filter(r => this.hass.areas[r.area]).map(r => ({...this.newRoom(r.area), ...r}));
    for (const a of Object.keys(this.hass.areas)) if (!rooms.some(r => r.area === a)) rooms.push(this.newRoom(a));
    this.draft = {name:this.hass.user?.name || '', photo:'', weather:this.all('weather')[0] || '', air:this.sensors('pm25')[0] || '', cams:this.mainCams(), batteries:true, ...old, rooms};
    this.view = 'wizard'; this.step = 0; this.ri = 0;
  }
  get onRooms() { return this.draft.rooms.filter(r => r.on); }

  /* ---------- configurazione letta dalla pagina ---------- */
  kind(id) {
    const e = this.reg(id), model = this.hass.devices[e.device_id]?.model || '', n = this.name(id) + ' ' + model;
    if (this.dc(id) === 'tv' || /\btv\b|fire|chromecast|televis/i.test(n)) return 'tv';
    return /show/i.test(n) ? 'show' : /pop/i.test(n) ? 'pop' : /plus/i.test(n) ? 'plus' : 'dot';
  }
  power(id) { const dev = this.reg(id).device_id; return (dev && this.sensors('power').find(s => this.reg(s).device_id === dev)) || null; }
  appCfg() {
    const c = this.cfg, has = i => !!this.hass.states[i];
    const rooms = c.rooms.filter(r => r.on && this.hass.areas[r.area]).map(r => {
      const nm = i => this.name(i, r.area), L = a => (a || []).filter(has);
      const lights = [...L(r.lights), ...L(r.switches)].map(i => [i, nm(i), (LIGHT_ICON.find(x => x[0].test(this.name(i))) || [0, 'plafoniera'])[1]]);
      return {name:this.hass.areas[r.area].name, art:r.icon || 'Soggiorno',
        T:has(r.temp) ? r.temp : null, U:has(r.hum) ? r.hum : null, CL:has(r.climate) ? r.climate : null, LIGHTS:lights,
        OPEN:L(r.openings).map(i => [i, nm(i), this.dc(i) === 'door' || this.dc(i) === 'garage_door' ? 'd' : 'w']),
        FANS:L(r.fans).map(i => [i, nm(i)]),
        AP:L(r.appliances).map(i => ({sw:i, n:nm(i), k:(APPL.find(x => x[0].test(this.name(i))) || [0, 'ciabatta'])[1], pw:this.power(i)})),
        MEDIA:L(r.media).map(i => [i, this.kind(i), nm(i)]), MORE:L(r.more), icons:L(r.icons), hide:r.hide || []};
    });
    const cams = L2 => (L2 || []).filter(has).map(i => {
      const dev = this.reg(i).device_id;
      const motion = dev && this.all('binary_sensor').find(b => this.reg(b).device_id === dev && ['motion', 'occupancy'].includes(this.dc(b)));
      return [i, this.name(i), motion || ''];
    });
    return {lang:this.lang, name:c.name, photo:c.photo || '', batteries:c.batteries !== false, home:{weather:has(c.weather) ? c.weather : null, air:has(c.air) ? c.air : null}, cams:cams(c.cams), rooms,
      sheet:open => { const m = this.shadowRoot.querySelector('.menu'); if (m) m.hidden = open || !this._narrow; },
      setup:() => { if (this.hass.user?.is_admin === false) return alert('Serve un amministratore.'); this.startWizard(); this.render(); }};
  }

  /* ---------- eventi ---------- */
  onClick(e) {
    const el = e.composedPath().find(n => n.dataset && n.dataset.a);
    if (!el) return;
    const {a, v, k} = el.dataset, d = this.draft;
    if (a === 'menu') return this.dispatchEvent(new CustomEvent('hass-toggle-menu', {bubbles:true, composed:true}));
    if (a === 'next') { this.step++; this.ri = 0; }
    if (a === 'prev') this.step--;
    if (a === 'nextroom') { if (this.ri < this.onRooms.length - 1) this.ri++; else this.step++; }
    if (a === 'prevroom') { if (this.ri > 0) this.ri--; else this.step--; }
    if (a === 'room-on') d.rooms[+v].on = !d.rooms[+v].on;
    if (a === 'art') d.rooms[+v].icon = k;
    if (a === 'up' || a === 'down') { const i = +v, j = i + (a === 'up' ? -1 : 1); if (d.rooms[j]) [d.rooms[i], d.rooms[j]] = [d.rooms[j], d.rooms[i]]; }
    const flip = (L, x) => { const i = L.indexOf(x); i < 0 ? L.push(x) : L.splice(i, 1); };
    if (a === 'chip') flip(this.onRooms[this.ri][k], v);
    if (a === 'hide') flip(this.onRooms[this.ri].hide, v);
    if (a === 'cam') flip(d.cams, v);
    if (a === 'batt') d.batteries = !d.batteries;
    if (a === 'nophoto') d.photo = '';
    if (a === 'redo') d.rooms = Object.keys(this.hass.areas).map(x => this.newRoom(x));
    if (a === 'finish') return this.finish();
    if (a === 'cancel') { this.view = 'app'; delete this.draft; }
    this.render();
  }
  onChange(e) {
    const t = e.target, d = this.draft;
    if (t.dataset.photo !== undefined) return this.photo(t.files[0]);
    if (t.dataset.f) d[t.dataset.f] = t.value;
    if (t.dataset.gas) d.gas = {...d.gas, [t.dataset.gas]:t.value};
    if (t.dataset.f === 'lang') { this.box.innerHTML = ''; return this.render(); }
    if (t.dataset.r) this.onRooms[this.ri][t.dataset.r] = t.value;
  }
  photo(file) {
    if (!file) return;
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const w = Math.min(1200, img.width), c = document.createElement('canvas');
      c.width = w; c.height = Math.round(img.height * w / img.width);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      this.draft.photo = c.toDataURL('image/jpeg', .82); URL.revokeObjectURL(url); this.render();
    };
    img.src = url;
  }
  async finish() {
    const cfg = {...this.draft, version:2, done:true};
    try { await this.hass.callWS({type:'psycho/save', config:cfg}); }
    catch (e) { return alert('Salvataggio non riuscito: ' + e.message); }
    this.cfg = cfg; this.view = 'app'; delete this.draft; this.render();
  }

  /* ---------- disegno ---------- */
  render() {
    this.translate();
    if (this.view === 'app') {
      window.PSYCHO = this.appCfg();
      this.box.innerHTML = `<iframe title="Psycho" src="${BASE}app.html?v=${VERSION}"></iframe><button class="menu" data-a="menu" aria-label="Menu"${this._narrow ? '' : ' hidden'}>☰</button>`;
      return;
    }
    let body = '<div class="empty">Carico…</div>';
    if (this.view === 'error') body = `<div class="empty">Psycho non risponde: ${esc(this.err)}</div>`;
    if (this.view === 'wizard') body = this.hass.user?.is_admin === false ? '<div class="empty">La guida va completata da un amministratore.</div>' : this.wizard();
    const y = this.box.querySelector('.wizbox')?.scrollTop, page = this.step + ':' + this.ri;
    this.box.innerHTML = `<div class="wizbox">${body}</div>`;
    if (y && page === this.page) this.box.firstElementChild.scrollTop = y;
    this.page = page;
  }
  options(ids, value, none = 'Nessuno') { return `<option value="">${none}</option>` + ids.map(i => `<option value="${esc(i)}"${i === value ? ' selected' : ''}>${esc(this.name(i))}</option>`).join(''); }
  chips(ids, chosen, k, area) { return `<div class="chips">${ids.map(i => `<button class="chip${chosen.includes(i) ? ' on' : ''}" data-a="chip" data-k="${k}" data-v="${esc(i)}">${esc(this.name(i, area))}</button>`).join('')}</div>`; }
  sw(on, a, v = '') { return `<button class="sw${on ? ' on' : ''}" data-a="${a}" data-v="${esc(v)}" aria-pressed="${on}"></button>`; }
  wizard() {
    const d = this.draft, s = this.step;
    let title = STEPS[s], body = '', next = `<button class="main" data-a="next">${s ? 'Avanti' : 'Inizia'}</button>`, back = s ? 'prev' : '';
    if (s === 0) body = `<label class="f">Lingua<select data-f="lang"><option value="">Come in Home Assistant</option>${LANGS.map(([id, n]) => `<option value="${id}" data-noi18n${d.lang === id ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
      <label class="f">Nome nel saluto<input data-in="name" value="${esc(d.name)}"></label>
      <label class="f">Foto in alto (facoltativa)<input type="file" accept="image/*" data-photo></label>
      ${d.photo ? `<div class="prev" style="background-image:url(${d.photo})"><button data-a="nophoto">Togli</button></div>` : ''}
      <label class="f">Meteo<select data-f="weather">${this.options(this.all('weather'), d.weather)}</select></label>
      <label class="f">Qualità dell'aria (PM2.5)<select data-f="air">${this.options(this.sensors('pm25'), d.air)}</select></label>${this.cfg?.done ? '<button class="chip redo" data-a="redo">Rifai le scelte automatiche di stanze e dispositivi</button>' : ''}`;
    if (s === 1) {
      body = d.rooms.map((r, i) => {
        const f = this.groups(r.area);
        const arts = r.on ? `<div class="arts">${ARTS.map(([id, n]) => `<button class="art${(r.icon || 'Soggiorno') === id ? ' on' : ''}" data-a="art" data-v="${i}" data-k="${id}" aria-pressed="${(r.icon || 'Soggiorno') === id}"><img src="${BASE}art/${id}.webp?v=${VERSION}" alt=""><span>${n}</span></button>`).join('')}</div>` : '';
        return `<div class="row room"><div class="head"><div class="grow"><b>${esc(this.hass.areas[r.area].name)}</b><small>${f.all.length} entità</small></div>
          <button class="arrow" data-a="up" data-v="${i}">▲</button><button class="arrow" data-a="down" data-v="${i}">▼</button>${this.sw(r.on, 'room-on', i)}</div>${arts}</div>`;
      }).join('') || '<div class="empty">Non ci sono aree. Creale in Impostazioni → Aree, etichette e zone, poi riapri Psycho.</div>';
      next = '<button class="main" data-a="next">Avanti</button>';
    }
    if (s === 2) {
      const rooms = this.onRooms;
      if (!rooms.length) body = '<div class="empty">Nessuna stanza scelta.</div>';
      else {
        const r = rooms[this.ri], f = this.groups(r.area);
        title = this.hass.areas[r.area].name;
        const group = (label, ids, k) => ids.length ? `<h3>${label}</h3>${this.chips(ids, r[k], k, r.area)}` : '';
        const pick = (label, k, ids) => ids.length ? `<label class="f">${label}<select data-r="${k}">${this.options(ids, r[k])}</select></label>` : '';
        const main = new Set([...r.lights, ...r.switches, ...r.appliances, ...r.openings, ...r.fans, ...r.media, r.climate, r.temp, r.hum]);
        const other = f.all.filter(i => !main.has(i) && !['sensor', 'device_tracker', 'update'].includes(dom(i)));
        const chosen = [...new Set([...r.lights, ...r.switches, ...r.appliances, ...r.fans, ...r.media, ...r.more])];
        body = `<small class="count">Stanza ${this.ri + 1} di ${rooms.length}</small>`
          + group('Luci', f.lights, 'lights') + group('Interruttori delle luci', f.switches, 'switches') + group('Elettrodomestici', f.switches, 'appliances')
          + pick('Termostato', 'climate', f.climates) + pick('Temperatura', 'temp', f.temps) + pick('Umidità', 'hum', f.hums)
          + group('Porte e finestre', f.openings, 'openings') + group('Ventilatori', f.fans, 'fans') + group('TV, Alexa e audio', f.media, 'media')
          + group('Altre entità della stanza', other, 'more') + group('Icone in più sulla card', chosen, 'icons')
          + `<h3>Cosa si vede sulla card</h3><div class="chips">${HIDE.map(([id, n]) => `<button class="chip${r.hide.includes(id) ? '' : ' on'}" data-a="hide" data-v="${id}">${n}</button>`).join('')}</div>`
          + (f.all.length ? '' : '<div class="empty">Questa stanza non ha entità: assegnale in Home Assistant.</div>');
        next = `<button class="main" data-a="nextroom">${this.ri < rooms.length - 1 ? 'Stanza dopo' : 'Avanti'}</button>`; back = 'prevroom';
      }
    }
    if (s === 3) {
      const cams = this.all('camera');
      body = (cams.length ? `<h3>Telecamere</h3><div class="chips">${cams.map(i => `<button class="chip${d.cams.includes(i) ? ' on' : ''}" data-a="cam" data-v="${esc(i)}">${esc(this.name(i))}</button>`).join('')}</div>` : '')
        + `<div class="row"><div class="grow"><b>Batterie scariche</b></div>${this.sw(d.batteries, 'batt')}</div>`
        + (this.onRooms.some(r => r.climate) ? `<h3>Caldaia a gas (facoltativo)</h3><small>Servono per stimare gas e spesa. Lascia vuoto se non ti serve.</small>
          <label class="f">Consumo caldaia (Smc/ora)<input data-gas="smc_h" inputmode="decimal" value="${esc(d.gas?.smc_h)}"></label>
          <label class="f">Prezzo del gas (€/Smc)<input data-gas="price" inputmode="decimal" value="${esc(d.gas?.price)}"></label>` : '');
      body += `<a class="coffee" href="https://paypal.me/fedethole" target="_blank" rel="noopener noreferrer">☕ Offrimi un caffè</a>`;
      next = '<button class="main" data-a="finish">Crea la mia casa</button>';
    }
    return `<div class="wiz"><div class="top">${this._narrow ? '<button class="ib" data-a="menu" aria-label="Menu">☰</button>' : ''}<div class="dots">${STEPS.map((_, i) => `<i class="${i <= s ? 'on' : ''}"></i>`).join('')}</div>${this.cfg?.done ? '<button class="ib" data-a="cancel" aria-label="Chiudi">✕</button>' : ''}</div>
      <small>Passo ${s + 1} di ${STEPS.length}</small><h1>${esc(title)}</h1><p class="help">${HELP[s]}</p><div class="body">${body}</div>
      <div class="foot">${back ? `<button class="back" data-a="${back}">Indietro</button>` : '<span></span>'}${next}</div></div>`;
  }
}

const CSS = `
:host{display:block;height:100vh;height:100dvh;font-family:Outfit,Roboto,system-ui,sans-serif;--bg:#e6efe4;--card:#f7faf5;--ink:#1f3a2a;--sub:#6d8174;--acc:#2f5c3d;--line:#d3dfd1}
#box{height:100%;position:relative}iframe{border:0;width:100%;height:100%;display:block}
.menu{position:absolute;left:14px;bottom:14px;width:44px;height:44px;border-radius:22px;border:0;background:var(--card);color:var(--ink);font-size:20px;box-shadow:0 2px 10px #0003}
.menu[hidden]{display:none}
button,input,select{font:inherit;color:inherit}button{cursor:pointer}
.wizbox{height:100%;overflow:auto;background:var(--bg);color:var(--ink)}
.wiz{max-width:560px;margin:0 auto;padding:14px 16px 0;min-height:100%;box-sizing:border-box;display:flex;flex-direction:column}
.top{display:flex;align-items:center;gap:8px;min-height:38px}.dots{display:flex;gap:5px;flex:1}.dots i{height:5px;flex:1;border-radius:3px;background:var(--line)}.dots i.on{background:var(--acc)}
.ib{border:0;background:var(--card);width:38px;height:38px;border-radius:19px}
h1{margin:4px 0 0;font-size:28px;font-weight:600}h3{margin:18px 0 8px;font-size:15px}small{color:var(--sub);display:block}.help{color:var(--sub);line-height:1.45}
.body{flex:1}.row{display:flex;align-items:center;gap:8px;background:var(--card);border-radius:16px;padding:10px 12px;margin-bottom:8px}.grow{flex:1;min-width:0}
.row.room{flex-direction:column;align-items:stretch}.head{display:flex;align-items:center;gap:8px}
.arts{display:flex;flex-wrap:wrap;gap:6px}.art{width:76px;padding:4px 2px;background:transparent;border:2px solid transparent;border-radius:12px;font-size:10px;line-height:1.2}.art img{width:100%;height:52px;object-fit:contain;display:block}.art.on{border-color:var(--acc);background:var(--bg,transparent)}
.f{display:flex;flex-direction:column;gap:6px;margin-top:14px;font-size:14px}
input,select{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px;width:100%;box-sizing:border-box}
.redo{margin-top:16px}.chips{display:flex;flex-wrap:wrap;gap:7px}.chip{border:1px solid var(--line);background:var(--card);border-radius:18px;padding:8px 13px}.chip.on{background:var(--acc);border-color:var(--acc);color:#fff}
.sw{flex:none;width:46px;height:28px;border-radius:14px;border:0;background:var(--line);position:relative}.sw::after{content:"";position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:11px;background:#fff;transition:left .2s}.sw.on{background:var(--acc)}.sw.on::after{left:21px}
.arrow{border:0;background:transparent;color:var(--sub);padding:6px}
.prev{height:130px;border-radius:16px;background-size:cover;background-position:center;margin-top:10px;position:relative}.prev button{position:absolute;right:8px;top:8px;border:0;border-radius:14px;padding:6px 12px}
.foot{position:sticky;bottom:0;display:flex;justify-content:space-between;align-items:center;background:var(--bg);padding:12px 0}
.coffee{display:block;width:max-content;margin:22px auto 6px;padding:10px 18px;border-radius:22px;background:#ffdd00;color:#222;text-decoration:none;font-weight:600}
.main{border:0;background:var(--acc);color:#fff;border-radius:22px;padding:12px 26px}.back{border:0;background:transparent}
.empty{padding:24px 8px;text-align:center;color:var(--sub)}`;

customElements.define('psycho-panel', PsychoPanel);
