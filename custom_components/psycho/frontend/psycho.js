const VERSION = '0.8.0';
const BASE = new URL('.', import.meta.url).pathname;
import {psychoI18n} from './i18n.js?v=0.8.0';
const LANGS = [['it','Italiano'],['en','English'],['fr','Français'],['de','Deutsch']];

const ARTS = [['Soggiorno','Soggiorno'],['Cucina','Cucina'],['Camera','Camera'],['Cameretta','Cameretta'],['Bagno','Bagno'],['Bagnetto','Lavanderia / bagnetto'],['Ingresso','Ingresso'],['Ripostiglio','Ripostiglio'],['Cantina','Cantina'],['Vespa','Palestra'],['Cabinet','Piante'],['Esterno','Esterno / giardino']];
const GUESS = [['bathroom','Bagno'],['kids','Cameretta'],['child','Cameretta'],['nursery','Cameretta'],['enfant','Cameretta'],['soggiorno','Soggiorno'],['salotto','Soggiorno'],['living','Soggiorno'],['sala','Soggiorno'],['cucina','Cucina'],['kitchen','Cucina'],['cameretta','Cameretta'],['camera','Camera'],['bedroom','Camera'],['vespa','Vespa'],['moto','Vespa'],['cabinet','Cabinet'],['esterno','Esterno'],['giardino','Esterno'],['garden','Esterno'],['jardin','Esterno'],['garten','Esterno'],['terrazz','Esterno'],['balcon','Esterno'],['terrasse','Esterno'],['bagnetto','Bagnetto'],['lavanderia','Bagnetto'],['bagno','Bagno'],['bath','Bagno'],['ingresso','Ingresso'],['entrata','Ingresso'],['corridoio','Ingresso'],['ripostiglio','Ripostiglio'],['cantina','Cantina'],['palestra','Vespa'],['gym','Vespa'],['fitness','Vespa'],['garage','Ripostiglio'],['piante','Cabinet'],['salon','Soggiorno'],['séjour','Soggiorno'],['wohnzimmer','Soggiorno'],['cuisine','Cucina'],['küche','Cucina'],['kinderzimmer','Cameretta'],['chambre','Camera'],['schlafzimmer','Camera'],['salle de bain','Bagno'],['bad','Bagno'],['entrée','Ingresso'],['flur','Ingresso'],['keller','Cantina'],['cave','Cantina'],['laundry','Bagnetto'],['utility room','Bagnetto'],['buanderie','Bagnetto'],['waschk','Bagnetto'],['entrance','Ingresso'],['entry','Ingresso'],['hall','Ingresso'],['foyer','Ingresso'],['couloir','Ingresso'],['eingang','Ingresso'],['diele','Ingresso'],['cellar','Cantina'],['basement','Cantina'],['storage','Ripostiglio'],['closet','Ripostiglio'],['pantry','Ripostiglio'],['attic','Ripostiglio'],['abstell','Ripostiglio'],['lounge','Soggiorno'],['family room','Soggiorno'],['outdoor','Esterno'],['patio','Esterno'],['backyard','Esterno'],['porch','Esterno'],['toilet','Bagno'],['shower','Bagno']];
const LIGHT_ICON = [[/bedside|nightstand|chevet|nachttisch/i,'abat'],[/piantana|lampada|lamp\b/i,'lampada'],[/comodino|abat/i,'abat'],[/scrivania|desk/i,'scriv'],[/strip/i,'striscia'],[/applique|parete/i,'appl'],[/specchio/i,'glowbar'],[/bureau|schreibtisch/i,'scriv'],[/lampadaire|stehlampe/i,'lampada'],[/ruban|led.?band/i,'striscia'],[/wall light|sconce|wandl/i,'appl'],[/mirror|miroir|spiegel/i,'glowbar']];
const APPL = [[/lavastoviglie|dish.?washer|lave.?vaisselle|geschirrsp/i,'lavastoviglie'],[/lavatrice|washer|washing|lave.?linge|waschmaschine/i,'lavatrice'],[/asciugatrice|dryer|s[eè]che.?linge|trockner/i,'asciugatrice'],[/frigo|fridge|freezer|congelatore|r[eé]frig|cong[eé]lateur|k[uü]hlschrank|gefrier/i,'frigorifero'],[/microonde|microwave|micro.?onde|mikrowelle/i,'microonde'],[/friggitrice|fryer|friteuse|fritteuse/i,'friggitrice'],[/induzione|piano cottura|induction|cooktop|kochfeld/i,'induzione'],[/stufa|stufetta|heater|heizl[uü]fter/i,'stufetta'],[/ventilatore|\bfan\b|ventilateur|ventilator/i,'ventilatore']];
// aree che indicano tutta la casa: non sono una stanza
const WHOLE_HOME = /^(casa|home|house|maison|haus|zuhause|generale|general|général|allgemein)$/i;
// temperature che non sono quella dell'aria della stanza
const OUTDOOR = /^(esterno|esterni|fuori|outside|outdoor|outdoors|extérieur|exterieur|außen|aussen)$/i;
const OUT_NAME = /estern|outdoor|outside|\bfuori\b|extérieur|exterieur|außen|aussen/i;
const NOT_ROOM_T = /dew|rugiada|rosée|taupunkt|processor|\bcpu\b|frigo|fridge|freezer|congelatore|forno|oven|dispositivo|device|allagamento|flood|leak|batter/i;
const ROOM_T = /termometro|thermomet|termostato|thermostat/i;
// aperture che non sono finestre né porte della stanza
const NOT_WINDOW = /armadio|wardrobe|closet|armoire|schrank|buca|cassetta|mailbox|letter|briefkasten|cupboard|cassetto|drawer|frigo|fridge/i;
// "interruttore" che non accende una luce
const NOT_LIGHT = /presa|plug|outlet|prise|steckdose|principale|\bmain\b/i;
// accessori e impostazioni: restano nelle liste, ma non entrano da soli nei comandi della stanza
const SIDE = /floodlight|effect[_ ](light|sound|status)|[_ .]dnd\b|auto[_ -]?off|auto[_ -]?update|aggiornamento|shuffle|repeat|notifiche|notification|blocco[_ ]bambini|child[_ ]lock|overcharge|overtemp|protection|trigger|detection|privacy|siren|accesso a internet|internet access|pre.?release|^switch\.cloud|report[_ ]state/i;
const EXTRA_DOM = ['sensor', 'device_tracker', 'update', 'button', 'number', 'select', 'text', 'time', 'event'];
const LISTS = ['lights', 'switches', 'appliances', 'openings', 'fans', 'media', 'more'];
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
    this.shadowRoot.innerHTML = `<style>${CSS}</style><div id="box"></div><div class="bar" hidden></div>`;
    this.box = this.shadowRoot.getElementById('box');
    this.shadowRoot.addEventListener('click', e => this.onClick(e));
    this.shadowRoot.addEventListener('change', e => this.onChange(e));
    this.shadowRoot.addEventListener('input', e => { if (e.target.dataset.in) this.draft[e.target.dataset.in] = e.target.value; });
  }
  set narrow(v) { this._narrow = v; const m = this.shadowRoot.querySelector('.menu'); if (m) m.hidden = !v; }
  set hass(h) { const first = !this._hass; this._hass = h; if (first) this.load(); else this.watch(); }
  // aree o dispositivi cambiati, oppure Psycho aggiornato: si avvisa in alto senza ricaricare
  watch() {
    const h = this.hass, reg = [h.entities, h.devices, h.areas, h.panels];
    if (this.reg0 && reg.every((x, i) => x === this.reg0[i])) return;
    this.reg0 = reg; clearTimeout(this.waitT);
    this.waitT = setTimeout(() => this.check(), 1500);
  }
  async check() {
    const url = this.hass.panels?.psycho?.config?._panel_custom?.module_url || '', v = url.split('?v=')[1];
    // il server ha ancora la versione vecchia: ricaricare non basta, serve un riavvio
    const num = x => x.split('.').reduce((a, n) => a * 1000 + (parseInt(n, 10) || 0), 0);
    this.newer = !!v && v !== VERSION;
    this.restart = this.newer && num(v) < num(VERSION);
    this.pending = [];
    const c = this.cfg;
    if (!this.newer && c?.done && c.version === 2 && this.view === 'app' && this.hass.user?.is_admin !== false) {
      if (this.sync(c)) { try { await this.hass.callWS({type:'psycho/save', config:c}); } catch (e) { console.error('psycho', e); } }
      this.pending = this.offer(c).filter(x => x.fresh).map(x => x.area + ' ' + x.id);
    }
    this.updateBar();
  }
  dismissed() { try { return JSON.parse(localStorage.getItem('psy-news-off') || '[]'); } catch (e) { return []; } }
  dismiss() { try { localStorage.setItem('psy-news-off', JSON.stringify(this.pending || [])); } catch (e) {} this.pending = []; }
  updateBar() {
    const bar = this.shadowRoot.querySelector('.bar'), off = this.dismissed();
    const news = (this.pending || []).some(x => !off.includes(x));
    const html = this.view !== 'app' ? '' : this.restart ? '<span>Riavvia Home Assistant per completare l’aggiornamento</span>'
      : this.newer ? '<span>Psycho è stato aggiornato</span><button data-a="reload">Ricarica</button>'
      : news ? '<span>Ci sono entità nuove</span><button data-a="shownews">Vedi</button><button class="x" data-a="nonews" aria-label="Chiudi">✕</button>' : '';
    bar.hidden = !html;
    if (this.barHtml !== html) { this.barHtml = html; bar.innerHTML = html; }
  }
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
    const fixed = this.migrate(this.cfg), grown = this.sync(this.cfg);
    if ((fixed || grown) && this.hass.user?.is_admin !== false) {
      try { await this.hass.callWS({type:'psycho/save', config:this.cfg}); } catch (e) { console.error('psycho', e); }
    }
    if (this.cfg?.done && this.cfg.version === 2) {
      this.view = 'app';
    } else this.startWizard();
    this.render();
    this.check();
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
      openings:d('binary_sensor').filter(i => OPEN_CLASSES.includes(this.dc(i))), fans:d('fan'), media:d('media_player'), cameras:d('camera'), vacuums:d('vacuum')};
  }
  side(i) {
    const label = i + ' ' + this.name(i);
    if (SIDE.test(label) || (dom(i) === 'switch' && /(^|[_ .])led\b/i.test(label))) return true;
    if (dom(i) === 'camera') return false;
    const dev = this.reg(i).device_id;
    return !!dev && Object.keys(this.hass.states).some(c => dom(c) === 'camera' && this.reg(c).device_id === dev);
  }
  // entità che possono stare in una stanza
  ctrl(id) { const d = dom(id); return ['light','switch','climate','fan','media_player','camera','vacuum'].includes(d) || (d === 'sensor' && ['temperature','humidity'].includes(this.dc(id))) || (d === 'binary_sensor' && OPEN_CLASSES.includes(this.dc(id))); }
  orphans() { return Object.keys(this.hass.states).filter(i => this.usable(i) && this.ctrl(i) && !this.areaOf(i)).sort((a, b) => this.name(a).localeCompare(this.name(b))); }
  entitiesPage() {
    const areas = Object.entries(this.hass.areas).sort((a, b) => a[1].name.localeCompare(b[1].name));
    const opt = (cur, none) => `<option value="">${none}</option>` + areas.map(([id, a]) => `<option value="${esc(id)}"${id === cur ? ' selected' : ''}>${esc(a.name)}</option>`).join('');
    const sel = (key, cur, none) => `<select data-chk="${esc(key)}" style="max-width:46%">${opt(cur, none)}</select>`;
    const orph = this.orphans(), main = orph.filter(i => !this.side(i)), side = orph.filter(i => this.side(i));
    const group = ids => {
      const byDev = new Map(), solo = [];
      for (const i of ids) { const dv = this.reg(i).device_id; if (dv && this.hass.devices[dv]) (byDev.get(dv) || byDev.set(dv, []).get(dv)).push(i); else solo.push(i); }
      const dn = dv => this.hass.devices[dv].name_by_user || this.hass.devices[dv].name || dv;
      return [...byDev].map(([dv, l]) => `<div class="row ent"><div class="grow"><b>${esc(dn(dv))}</b><small>Dispositivo · ${l.length} entità: ${esc(l.slice(0, 3).map(i => this.name(i)).join(', '))}${l.length > 3 ? '…' : ''}</small></div>${sel('d:' + dv, '', 'Scegli la stanza…')}</div>`).join('')
        + solo.map(i => `<div class="row ent"><div class="grow"><b>${esc(this.name(i))}</b><small>${esc(i)}</small></div>${sel('e:' + i, '', 'Scegli la stanza…')}</div>`).join('');
    };
    const rows = areas.map(([id, a]) => {
      const l = this.inArea(id).filter(i => this.ctrl(i));
      return `<details class="row"><summary><b>${esc(a.name)}</b> · ${l.length} entità</summary>${l.map(i => `<div class="row ent"><div class="grow"><b>${esc(this.name(i, id))}</b><small>${esc(i)}${this.side(i) ? ' · accessorio o impostazione: non compare di default' : ''}</small></div>${sel('e:' + i, id, 'Senza stanza')}</div>`).join('') || '<small>Nessuna entità.</small>'}</details>`;
    }).join('');
    return `<div class="wiz"><div class="top"><div class="dots"></div><button class="ib" data-a="chkback" aria-label="Chiudi">✕</button></div>
      <h1>Entità e stanze</h1><p class="help">Psycho mostra in ogni stanza solo le entità assegnate a quell'area in Home Assistant. Qui vedi quelle che non ne hanno nessuna e puoi assegnarle: la scelta viene salvata in Home Assistant.</p>
      <div class="body">${this.chkMsg ? `<div class="row"><div class="grow"><small>Fatto: ${esc(this.chkMsg)}</small></div></div>` : ''}
      <h2>Senza stanza (${main.length})</h2>${group(main) || '<div class="empty">Tutte le entità hanno una stanza.</div>'}
      ${side.length ? `<details class="row"><summary><b>Accessori e impostazioni senza stanza</b> · ${side.length}</summary><small>Di solito non servono sulle card: interruttori di rete, cloud, telecamere, Alexa.</small>${group(side)}</details>` : ''}
      <h2>Entità di ogni stanza</h2>${rows}</div>
      <div class="foot"><span></span><button class="main" data-a="chkback">Fatto</button></div></div>`;
  }
  async assign(t) {
    if (this.hass.user?.is_admin === false) return alert('Serve un amministratore.');
    const [kind, ...r] = t.dataset.chk.split(':'), id = r.join(':'), area = t.value || null;
    const who = kind === 'd' ? (this.hass.devices[id]?.name_by_user || this.hass.devices[id]?.name || id) : this.name(id);
    try { await this.hass.callWS(kind === 'd' ? {type:'config/device_registry/update', device_id:id, area_id:area} : {type:'config/entity_registry/update', entity_id:id, area_id:area}); }
    catch (e) { alert('Non riesco a cambiare stanza: ' + (e.message || e.code)); return; }
    this.chkMsg = who + ' → ' + (area ? this.hass.areas[area].name : 'senza stanza');
    setTimeout(() => {
      // la stanza appena riempita prende le sue entità nuove
      const room = area && this.draft?.rooms?.find(x => x.area === area);
      if (room) { const n = this.newRoom(area); for (const k of LISTS) room[k] = [...new Set([...(room[k] || []), ...(n[k] || [])])]; for (const k of ['climate', 'temp', 'hum']) if (!room[k] && n[k]) room[k] = n[k]; }
      this.render();
    }, 700);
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
    for (const k of ['lights', 'switches', 'fans', 'media']) f[k] = f[k].filter(i => !this.side(i));
    f.media = f.media.filter((i, k, L) => L.findIndex(j => this.name(j, area).trim().toLowerCase() === this.name(i, area).trim().toLowerCase()) === k);
    const appl = [...f.switches.filter(i => APPL.some(a => a[0].test(this.name(i)))), ...f.vacuums];
    const rest = f.switches.filter(i => !appl.includes(i));
    const temp = this.roomTemp(f.temps);
    // secondo termometro (altro dispositivo): solo come proposta iniziale, si cambia da "Stanze, icone e sensori"
    const thermo = i => /termometro|thermomet|thermomètre/i.test(i + ' ' + this.name(i));
    const temp2 = (temp && thermo(temp) && f.temps.find(i => i !== temp && thermo(i) && !NOT_ROOM_T.test(i + ' ' + this.name(i)) && this.reg(i).device_id !== this.reg(temp).device_id)) || '';
    const hum2 = temp2 ? (f.hums.find(i => this.reg(i).device_id === this.reg(temp2).device_id) || '') : '';
    const r = {area, icon:(GUESS.find(g => n.includes(g[0])) || [0, 'Soggiorno'])[1], lights:f.lights.filter((i, k, L) => L.findIndex(j => this.name(j, area).trim().toLowerCase() === this.name(i, area).trim().toLowerCase()) === k), switches:rest.filter(i => this.isLight(i, area)), appliances:appl,
      climate:this.roomClimate(f.climates), temp, hum:this.roomHum(f.hums, temp), temp2, hum2, openings:f.openings.filter(i => !NOT_WINDOW.test(i + ' ' + this.name(i))), fans:f.fans, media:f.media, more:[], icons:[], hide:[]};
    r.on = !WHOLE_HOME.test(n.trim()) && !OUTDOOR.test(n.trim()) && !!(r.lights.length + r.switches.length + r.climate.length + r.openings.length + r.temp.length + r.media.length + r.fans.length + r.appliances.length);
    return r;
  }
  // la stessa telecamera in HD, SD, Direct ecc. conta una volta sola
  camBase(i) {
    return this.name(i).toLowerCase().replace(/\([^)]*\)/g, ' ').replace(/[_-]/g, ' ').replace(/\b(main|sub|clear|live)\s*stream\b/g, ' ').replace(/\b(hd|sd|stream|direct|substream|mainstream|fluent|snapshot)\b/g, ' ').replace(/\s+/g, ' ').trim() || i;
  }
  oneEach(ids) {
    const best = new Map(), score = i => (this.hass.states[i].state === 'unavailable' ? 1000 : 0) + this.name(i).length;
    for (const i of ids) { const k = this.camBase(i), cur = best.get(k); if (!cur || score(i) < score(cur)) best.set(k, i); }
    return ids.filter(i => best.get(this.camBase(i)) === i);
  }
  mainCams() { return this.oneEach(this.all('camera')); }
  // il proprio sensore esterno vale piu del meteo
  outdoor(dc) {
    const label = i => i + ' ' + this.name(i);
    return this.sensors(dc).filter(i => !NOT_ROOM_T.test(label(i)) && (OUT_NAME.test(label(i)) || OUTDOOR.test(this.hass.areas[this.areaOf(i)]?.name?.trim() || '')));
  }
  outdoorTemp() { const ok = this.outdoor('temperature'); return ok.find(i => ROOM_T.test(i + ' ' + this.name(i))) || ok[0] || ''; }
  outdoorHum(temp) { return this.roomHum(this.outdoor('humidity'), temp); }
  // chi aggiorna tiene le scelte salvate: gli errori delle vecchie scelte automatiche si correggono una volta sola
  migrate(c) {
    if (!c?.done || c.version !== 2 || c.rev >= 3) return false;
    const has = i => !!this.hass.states[i], label = i => i + ' ' + this.name(i), same = (a, b) => this.name(a).trim().toLowerCase() === this.name(b).trim().toLowerCase();
    for (const r of c.rooms || []) {
      if (!this.hass.areas[r.area]) continue;
      const f = this.groups(r.area), n = this.hass.areas[r.area].name.toLowerCase(), guess = GUESS.find(g => n.includes(g[0]))?.[1];
      for (const k of ['lights', 'switches', 'appliances', 'openings', 'more']) r[k] = r[k] || [];
      if (WHOLE_HOME.test(n.trim()) || OUTDOOR.test(n.trim())) r.on = false;
      if (guess && (!r.icon || r.icon === 'Soggiorno' || (guess === 'Esterno' && r.icon === 'Cabinet'))) r.icon = guess;
      const t = r.temp && has(r.temp) ? r.temp : '', good = this.roomTemp(f.temps);
      if (!r.temp || (t && (NOT_ROOM_T.test(label(t)) || (!ROOM_T.test(label(t)) && good && ROOM_T.test(label(good)))))) { r.temp = good; r.hum = this.roomHum(f.hums, good); }
      else if (!r.hum || !has(r.hum)) r.hum = this.roomHum(f.hums, r.temp);
      const grp = this.roomClimate(f.climates);
      if (grp && (!r.climate || !has(r.climate) || /valvole|gruppo|group/i.test(this.name(grp)))) r.climate = grp;
      const named = i => { const x = this.name(i).trim().toLowerCase(); return x === n || GUESS.some(g => g[0] === x); };
      const out = r.switches.filter(i => has(i) && !named(i) && NOT_LIGHT.test(this.name(i)));
      r.switches = r.switches.filter(i => !out.includes(i)); r.more = [...new Set([...r.more, ...out])];
      for (const i of f.switches) if (named(i) && ![...r.switches, ...r.more, ...r.appliances].includes(i)) r.switches.push(i);
      r.lights = r.lights.filter((i, k, L) => !has(i) || L.findIndex(j => has(j) && same(i, j)) === k);
      r.openings = r.openings.filter(i => !NOT_WINDOW.test(label(i)));
    }
    const cams = (c.cams || []).filter(has), keep = this.oneEach(cams);
    c.cams = (c.cams || []).filter(i => !has(i) || keep.includes(i));
    if (c.out_temp === undefined) c.out_temp = this.outdoorTemp();
    if (c.out_hum === undefined) c.out_hum = this.outdoorHum(c.out_temp);
    c.rev = 3;
    return true;
  }
  // in quale area stava ogni entità l'ultima volta: serve a riconoscere quelle appena assegnate
  areaMap() {
    const m = {};
    for (const i of Object.keys(this.hass.states)) {
      const d = dom(i);
      if (!['light','switch','climate','sensor','binary_sensor','fan','media_player','camera','vacuum'].includes(d) || !this.usable(i)) continue;
      if (d === 'sensor' && !['temperature','humidity'].includes(this.dc(i))) continue;
      if (d === 'binary_sensor' && !OPEN_CLASSES.includes(this.dc(i))) continue;
      m[i] = this.areaOf(i) || '';
    }
    return m;
  }
  // cosa c'è nelle aree e non è nelle stanze: nuove (mai viste lì) o escluse in precedenza
  offer(c) {
    const now = this.areaMap(), old = c.known, out = [], low = i => this.name(i).trim().toLowerCase();
    for (const r of c.rooms) {
      if (!this.hass.areas[r.area]) continue;
      const empty = !r.climate && !r.temp && LISTS.every(k => !r[k]?.length);
      // le stanze spente a mano (o quella che indica tutta la casa) non vengono riproposte
      const an = this.hass.areas[r.area].name.trim();
      if (!r.on && (!empty || WHOLE_HOME.test(an) || OUTDOOR.test(an))) continue;
      const n = this.newRoom(r.area), have = new Set(LISTS.flatMap(k => r[k] || []));
      const put = (k, i) => { if (!have.has(i)) { have.add(i); out.push({area:r.area, k, id:i, fresh:!old || old[i] !== now[i]}); } };
      for (const i of n.lights) if (!(r.lights || []).some(j => this.hass.states[j] && low(j) === low(i))) put('lights', i);
      for (const k of ['switches', 'appliances', 'openings', 'fans', 'media']) for (const i of n[k]) put(k, i);
      for (const i of this.groups(r.area).switches) if (!n.switches.includes(i) && !n.appliances.includes(i) && !this.side(i)) put('more', i);
      for (const k of ['climate', 'temp', 'hum']) if (!r[k] && n[k]) put(k, n[k]);
    }
    const seen = new Set((c.cams || []).filter(i => this.hass.states[i]).map(i => this.camBase(i)));
    for (const i of this.mainCams()) if (!seen.has(this.camBase(i))) out.push({area:'', k:'cams', id:i, fresh:!!old && old[i] === undefined});
    return out;
  }
  // chi è uscito da un'area esce dalla stanza; le entità nuove restano in attesa della risposta
  sync(c) {
    if (!c?.done || c.version !== 2) return false;
    const before = JSON.stringify(c), now = this.areaMap(), known = {...c.known};
    c.rooms = c.rooms || [];
    for (const area of Object.keys(this.hass.areas)) if (!c.rooms.some(r => r.area === area)) c.rooms.push({...this.newRoom(area), on:false, lights:[], switches:[], appliances:[], openings:[], fans:[], media:[], more:[], climate:'', temp:'', hum:''});
    for (const r of c.rooms) {
      const moved = i => known[i] === r.area && !!this.hass.states[i] && this.areaOf(i) !== r.area;
      const gone = [...LISTS.flatMap(k => r[k] || []), r.climate, r.temp, r.hum, r.temp2, r.hum2].filter(i => i && moved(i));
      for (const k of LISTS) r[k] = (r[k] || []).filter(i => !gone.includes(i));
      for (const k of ['climate', 'temp', 'hum', 'temp2', 'hum2']) if (gone.includes(r[k])) r[k] = '';
      for (const i of gone) delete known[i];
    }
    c.known = c.known ? known : undefined;
    const wait = new Set(this.offer(c).filter(x => x.fresh).map(x => x.id));
    for (const [i, area] of Object.entries(now)) if (!wait.has(i)) known[i] = area;
    c.known = known;
    return JSON.stringify(c) !== before;
  }
  openNews() {
    const items = this.offer(this.cfg).map(x => ({...x, on:x.fresh}));
    this.news = {items, old:!items.some(x => x.fresh)};
    this.view = 'news';
  }
  async addNews() {
    const c = this.cfg;
    for (const x of this.news.items) {
      if (!x.on) continue;
      if (x.k === 'cams') { c.cams = [...(c.cams || []), x.id]; continue; }
      const r = c.rooms.find(r => r.area === x.area);
      if (!r.on) r.on = true;
      if (['climate', 'temp', 'hum'].includes(x.k)) r[x.k] = x.id; else (r[x.k] = r[x.k] || []).push(x.id);
    }
    c.known = this.areaMap();
    try { await this.hass.callWS({type:'psycho/save', config:c}); }
    catch (e) { alert('Non riesco a salvare: ' + (e.message || e.code)); return; }
    this.pending = []; this.view = 'app'; this.render(); this.updateBar();
  }
  newsPage() {
    const {items, old} = this.news;
    const KIND = {lights:'Luci', switches:'Interruttori delle luci', appliances:'Elettrodomestici', openings:'Porte e finestre', fans:'Ventilatori', media:'TV, Alexa e audio', more:'Altre entità della stanza', climate:'Termostato', temp:'Temperatura', hum:'Umidità', cams:'Telecamere'};
    const list = fresh => {
      let html = '', area, kind;
      items.forEach((x, i) => {
        if (x.fresh !== fresh) return;
        if (x.area !== area) { area = x.area; kind = null; html += `<h3>${area ? esc(this.hass.areas[area].name) : 'Telecamere'}</h3>`; }
        if (x.k !== kind) { if (kind !== null) html += '</div>'; kind = x.k; html += (area ? `<small>${KIND[kind]}</small>` : '') + '<div class="chips">'; }
        html += `<button class="chip${x.on ? ' on' : ''}" data-a="pick" data-v="${i}" aria-pressed="${x.on}">${esc(this.name(x.id, x.area || undefined))}</button>`;
        const next = items.slice(i + 1).find(y => y.fresh === fresh);
        if (!next || next.area !== area || next.k !== kind) { html += '</div>'; kind = null; }
      });
      return html;
    };
    const some = items.some(x => x.fresh), ex = items.some(x => !x.fresh);
    const body = list(true) + (ex ? (old ? '<h2>Escluse in precedenza</h2>' + list(false) : '<button class="chip redo" data-a="showold">Mostra anche le escluse in precedenza</button>') : '')
      + (items.length ? '' : '<div class="empty">Non c\'è niente da aggiungere.</div>');
    return `<div class="wiz"><div class="top">${this._narrow ? '<button class="ib" data-a="menu" aria-label="Menu">☰</button>' : ''}<div class="dots"></div><button class="ib" data-a="later" aria-label="Chiudi">✕</button></div>
      <h1>${some ? 'Entità nuove trovate' : 'Aggiungi alle stanze'}</h1><p class="help">Vengono aggiunte solo quelle selezionate. Tocca per sceglierle.</p><div class="body">${body}</div>
      <div class="foot"><button class="back" data-a="later">Non ora</button>${items.length ? '<button class="main" data-a="addnew">Aggiungi le selezionate</button>' : '<span></span>'}</div></div>`;
  }
  startWizard() {
    const old = this.cfg?.version === 2 ? JSON.parse(JSON.stringify(this.cfg)) : {};
    const rooms = (old.rooms || []).filter(r => this.hass.areas[r.area]).map(r => ({...this.newRoom(r.area), ...r}));
    for (const a of Object.keys(this.hass.areas)) if (!rooms.some(r => r.area === a)) rooms.push(this.newRoom(a));
    this.draft = {name:this.hass.user?.name || '', photo:'', weather:this.all('weather')[0] || '', air:this.sensors('pm25')[0] || '', cams:this.mainCams(), batteries:true, out_temp:this.outdoorTemp(), out_hum:this.outdoorHum(this.outdoorTemp()), in_temp:'', in_hum:'', ...old, rooms};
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
        T:has(r.temp) ? r.temp : null, U:has(r.hum) ? r.hum : null, T2:has(r.temp2) ? r.temp2 : null, U2:has(r.hum2) ? r.hum2 : null, CL:has(r.climate) ? r.climate : null, LIGHTS:lights,
        OPEN:L(r.openings).map(i => [i, nm(i), this.dc(i) === 'door' || this.dc(i) === 'garage_door' ? 'd' : 'w']),
        FANS:L(r.fans).map(i => [i, nm(i)]),
        AP:L(r.appliances).map(i => ({sw:i, n:nm(i), k:(c.ik || {})[i] || (dom(i) === 'vacuum' ? 'robot' : (APPL.find(x => x[0].test(this.name(i))) || [0, 'ciabatta'])[1]), pw:dom(i) === 'vacuum' ? null : this.power(i)})),
        MEDIA:L(r.media).filter((i, k, all) => this.hass.states[i].state !== 'unavailable' || !all.some(j => j !== i && this.hass.states[j].state !== 'unavailable' && nm(j).trim().toLowerCase() === nm(i).trim().toLowerCase())).map(i => [i, this.kind(i), nm(i)]), MORE:L(r.more), icons:L(r.icons), hide:r.hide || []};
    });
    const cams = L2 => (L2 || []).filter(has).map(i => {
      const dev = this.reg(i).device_id;
      const motion = dev && this.all('binary_sensor').find(b => this.reg(b).device_id === dev && ['motion', 'occupancy'].includes(this.dc(b)));
      return [i, this.name(i), motion || ''];
    });
    return {lang:this.lang, name:c.name, photo:c.photo || '', batteries:c.batteries !== false, home:{weather:has(c.weather) ? c.weather : null, air:has(c.air) ? c.air : null, to:has(c.out_temp) ? c.out_temp : null, ho:has(c.out_hum) ? c.out_hum : null, tc:has(c.in_temp) ? c.in_temp : null, hc:has(c.in_hum) ? c.in_hum : null}, cams:cams(c.cams), rooms,
      sheet:open => { const m = this.shadowRoot.querySelector('.menu'); if (m) m.hidden = open || !this._narrow; },
      setup:room => { if (this.hass.user?.is_admin === false) return alert('Serve un amministratore.'); this.startWizard(); if (room) { const k = this.onRooms.findIndex(r => this.hass.areas[r.area]?.name === room); if (k >= 0) { this.step = 2; this.ri = k; } } this.render(); }, add:() => { if (this.hass.user?.is_admin === false) return alert('Serve un amministratore.'); this.openNews(); this.render(); }, icons:() => { if (this.hass.user?.is_admin === false) return alert('Serve un amministratore.'); this.openIcons(); this.render(); },
      setkind:async (id, k) => { if (this.hass.user?.is_admin === false) return alert('Serve un amministratore.'); const c = {...this.cfg, ik:{...(this.cfg.ik || {})}}; if (k) c.ik[id] = k; else delete c.ik[id]; try { await this.hass.callWS({type:'psycho/save', config:c}); } catch (e) { return alert('Non riesco a salvare: ' + (e.message || e.code)); } this.cfg = c; this.render(); }};
  }

  /* ---------- eventi ---------- */
  onClick(e) {
    const el = e.composedPath().find(n => n.dataset && n.dataset.a);
    if (!el) return;
    const {a, v, k} = el.dataset, d = this.draft;
    if (a === 'menu') return this.dispatchEvent(new CustomEvent('hass-toggle-menu', {bubbles:true, composed:true}));
    if (a === 'chkopen') { this.back = this.view; this.view = 'entities'; this.chkMsg = ''; }
    if (a === 'chkback') { this.view = this.back || 'wizard'; delete this.chkMsg; }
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
    if (a === 'nophoto') { d.photo = ''; this.savePhoto(''); }
    if (a === 'redo') d.rooms = Object.keys(this.hass.areas).map(x => this.newRoom(x));
    if (a === 'pick') this.news.items[+v].on = !this.news.items[+v].on;
    if (a === 'showold') this.news.old = true;
    if (a === 'later') { this.view = 'app'; delete this.news; this.dismiss(); }
    if (a === 'reload') return location.reload();
    if (a === 'nonews') { this.dismiss(); return this.updateBar(); }
    if (a === 'shownews') this.openNews();
    if (a === 'addnew') return this.addNews();
    if (a === 'saveicons') return this.saveIcons();
    if (a === 'finish') return this.finish();
    if (a === 'cancel') { this.view = 'app'; delete this.draft; }
    this.render();
  }
  onChange(e) {
    const t = e.target, d = this.draft;
    if (t.dataset.chk) return this.assign(t);
    if (t.dataset.photo !== undefined) return this.photo(t.files[0]);
    if (t.dataset.roomimg !== undefined) return this.roomImage(+t.dataset.roomimg, t.files[0]);
    if (t.dataset.f) d[t.dataset.f] = t.value;
    if (t.dataset.gas) d.gas = {...d.gas, [t.dataset.gas]:t.value};
    if (t.dataset.f === 'lang') { this.box.innerHTML = ''; return this.render(); }
    if (t.dataset.r) this.onRooms[this.ri][t.dataset.r] = t.value;
  }
  photo(file) {
    if (!file) return;
    const img = new Image(), url = URL.createObjectURL(file), draft = this.draft;
    img.onload = () => {
      const w = Math.min(1200, img.width), c = document.createElement('canvas');
      c.width = w; c.height = Math.round(img.height * w / img.width);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      draft.photo = c.toDataURL('image/jpeg', .82); URL.revokeObjectURL(url);
      this.savePhoto(draft.photo); this.render();
    };
    img.onerror = () => { URL.revokeObjectURL(url); alert('Non riesco a leggere questa immagine.'); };
    img.src = url;
  }
  // a configurazione già fatta la foto si salva subito: se la pagina si ricarica dopo la scelta del file non va persa
  async savePhoto(v) {
    if (!this.cfg?.done || this.hass.user?.is_admin === false) return;
    const c = {...this.cfg, photo:v};
    try { await this.hass.callWS({type:'psycho/save', config:c}); this.cfg = c; }
    catch (e) { console.error('psycho', e); }
  }
  async finish() {
    const cfg = {...this.draft, version:2, rev:3, done:true, known:this.areaMap()};
    try { await this.hass.callWS({type:'psycho/save', config:cfg}); }
    catch (e) { return alert('Salvataggio non riuscito: ' + e.message); }
    this.cfg = cfg; this.view = 'app'; delete this.draft; this.render();
  }

  /* ---------- disegno ---------- */
  render() {
    this.translate();
    if (this.view !== 'app') this.updateBar();
    if (this.view === 'app') {
      window.PSYCHO = this.appCfg();
      this.box.innerHTML = `<iframe title="Psycho" src="${BASE}app.html?v=${VERSION}"></iframe><button class="menu" data-a="menu" aria-label="Menu"${this._narrow ? '' : ' hidden'}>☰</button>`;
      return;
    }
    let body = '<div class="empty">Carico…</div>';
    if (this.view === 'error') body = `<div class="empty">Psycho non risponde: ${esc(this.err)}</div>`;
    if (this.view === 'news') body = this.newsPage();
    if (this.view === 'icons') body = this.iconsPage();
    if (this.view === 'entities') body = this.entitiesPage();
    if (this.view === 'wizard') body = this.hass.user?.is_admin === false ? '<div class="empty">La guida va completata da un amministratore.</div>' : this.wizard();
    const y = this.box.querySelector('.wizbox')?.scrollTop, page = this.step + ':' + this.ri;
    this.box.innerHTML = `<div class="wizbox">${body}</div>`;
    if (y && page === this.page) this.box.firstElementChild.scrollTop = y;
    this.page = page;
  }
  options(ids, value, none = 'Nessuno') { return `<option value="">${none}</option>` + ids.map(i => `<option value="${esc(i)}"${i === value ? ' selected' : ''}>${esc(this.name(i))}</option>`).join(''); }
  chips(ids, chosen, k, area) { return `<div class="chips">${ids.map(i => `<button class="chip${chosen.includes(i) ? ' on' : ''}" data-a="chip" data-k="${k}" data-v="${esc(i)}">${esc(this.name(i, area))}</button>`).join('')}</div>`; }
  sw(on, a, v = '') { return `<button class="sw${on ? ' on' : ''}" data-a="${a}" data-v="${esc(v)}" aria-pressed="${on}"></button>`; }
  artPick(r, i) {
    const own = String(r.icon || '').startsWith('data:');
    const btn = (id, src, label) => `<button class="art${(r.icon || 'Soggiorno') === id ? ' on' : ''}" data-a="art" data-v="${i}" data-k="${id}" aria-pressed="${(r.icon || 'Soggiorno') === id}"><img src="${src}" alt=""><span>${label}</span></button>`;
    return `<div class="arts">${ARTS.map(([id, n]) => btn(id, `${BASE}art/${id}.webp?v=${VERSION}`, n)).join('')}${own ? btn(r.icon, r.icon, 'La tua immagine') : ''}<label class="art up"><b>＋</b><span>Carica immagine</span><input type="file" accept="image/*" data-roomimg="${i}" hidden></label></div>`;
  }
  openIcons() {
    const c = this.cfg;
    this.draft = {rooms:JSON.parse(JSON.stringify(c.rooms)), photo:c.photo || '', weather:c.weather || '', air:c.air || '', out_temp:c.out_temp || '', out_hum:c.out_hum || '', in_temp:c.in_temp || '', in_hum:c.in_hum || ''};
    this.view = 'icons';
  }
  homePickers(d) {
    const pick = (label, f, ids, none) => `<label class="f">${label}<select data-f="${f}">${this.options(ids, d[f], none)}</select></label>`;
    return pick('Temperatura fuori', 'out_temp', this.sensors('temperature'), 'Dal meteo') + pick('Umidità fuori', 'out_hum', this.sensors('humidity'), 'Dal meteo')
      + pick('Temperatura in casa', 'in_temp', this.sensors('temperature'), 'Media delle stanze') + pick('Umidità in casa', 'in_hum', this.sensors('humidity'), 'Media delle stanze')
      + pick('Meteo', 'weather', this.all('weather'), 'Nessuno') + pick("Qualità dell'aria (PM2.5)", 'air', this.sensors('pm25'), 'Nessuno');
  }
  iconsPage() {
    const d = this.draft;
    const rooms = d.rooms.map((r, i) => this.hass.areas[r.area] ? `<div class="row room"><div class="head"><div class="grow"><b>${esc(this.hass.areas[r.area].name)}</b></div>
        <button class="arrow" data-a="up" data-v="${i}">▲</button><button class="arrow" data-a="down" data-v="${i}">▼</button>${this.sw(r.on, 'room-on', i)}</div>${r.on ? this.artPick(r, i) : ''}</div>` : '').join('');
    return `<div class="wiz"><div class="top">${this._narrow ? '<button class="ib" data-a="menu" aria-label="Menu">☰</button>' : ''}<div class="dots"></div><button class="ib" data-a="cancel" aria-label="Chiudi">✕</button></div>
      <h1>Stanze, icone e sensori</h1><p class="help">Scegli cosa si vede in alto, quali stanze mostrare, in che ordine e con quale icona.</p>
      <div class="body"><h2>Sulla foto in alto</h2><label class="f">Foto in alto (facoltativa)<input type="file" accept="image/*" data-photo></label>${d.photo ? `<div class="prev" style="background-image:url(${d.photo})"><button data-a="nophoto">Togli</button></div>` : ''}${this.homePickers(d)}<button class="chip redo" data-a="chkopen">Controlla le entità e assegna quelle senza stanza</button><h2>Stanze</h2>${rooms}</div>
      <div class="foot"><button class="back" data-a="cancel">Annulla</button><button class="main" data-a="saveicons">Salva</button></div></div>`;
  }
  async saveIcons() {
    const c = {...this.cfg, ...this.draft};
    try { await this.hass.callWS({type:'psycho/save', config:c}); }
    catch (e) { alert('Non riesco a salvare: ' + (e.message || e.code)); return; }
    this.cfg = c; delete this.draft; this.view = 'app'; this.render(); this.updateBar();
  }
  roomImage(i, file) {
    if (!file) return;
    const img = new Image(), url = URL.createObjectURL(file), draft = this.draft;
    img.onload = () => {
      const k = Math.min(1, 320 / Math.max(img.width, img.height)), cv = document.createElement('canvas');
      cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
      URL.revokeObjectURL(url); draft.rooms[i].icon = cv.toDataURL('image/webp', .85); this.render();
    };
    img.onerror = () => { URL.revokeObjectURL(url); alert('Non riesco a leggere questa immagine.'); };
    img.src = url;
  }
  wizard() {
    const d = this.draft, s = this.step;
    let title = STEPS[s], body = '', next = `<button class="main" data-a="next">${s ? 'Avanti' : 'Inizia'}</button>`, back = s ? 'prev' : '';
    if (s === 0) body = `<label class="f">Lingua<select data-f="lang"><option value="">Come in Home Assistant</option>${LANGS.map(([id, n]) => `<option value="${id}" data-noi18n${d.lang === id ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
      <label class="f">Nome nel saluto<input data-in="name" value="${esc(d.name)}"></label>
      <label class="f">Foto in alto (facoltativa)<input type="file" accept="image/*" data-photo></label>
      ${d.photo ? `<div class="prev" style="background-image:url(${d.photo})"><button data-a="nophoto">Togli</button></div>` : ''}
      ${this.homePickers(d)}<button class="chip redo" data-a="chkopen">Controlla le entità e assegna quelle senza stanza${(n => n ? ' (' + n + ')' : '')(this.orphans().filter(i => !this.side(i)).length)}</button>${this.cfg?.done ? '<button class="chip redo" data-a="redo">Rifai le scelte automatiche di stanze e dispositivi</button>' : ''}`;
    if (s === 1) {
      const no = this.orphans().filter(i => !this.side(i)).length;
      body = (no ? `<div class="row"><div class="grow"><b>${no} entità senza stanza</b><small>Non compaiono in nessuna stanza finché non le assegni.</small></div><button class="chip" data-a="chkopen">Assegna</button></div>` : '') + d.rooms.map((r, i) => {
        const f = this.groups(r.area);
        const arts = r.on ? this.artPick(r, i) : '';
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
        const main = new Set([...r.lights, ...r.switches, ...r.appliances, ...r.openings, ...r.fans, ...r.media, r.climate, r.temp, r.hum, r.temp2, r.hum2]);
        const other = f.all.filter(i => !main.has(i) && !EXTRA_DOM.includes(dom(i)));
        const chosen = [...new Set([...r.lights, ...r.switches, ...r.appliances, ...r.fans, ...r.media, ...r.more])];
        body = `<small class="count">Stanza ${this.ri + 1} di ${rooms.length}</small>`
          + group('Luci', f.lights, 'lights') + group('Interruttori delle luci', f.switches, 'switches') + group('Elettrodomestici', [...f.switches, ...f.vacuums], 'appliances')
          + pick('Termostato', 'climate', f.climates) + pick('Temperatura', 'temp', f.temps) + pick('Umidità', 'hum', f.hums) + (f.temps.length > 1 ? pick('Seconda temperatura', 'temp2', f.temps) + pick('Seconda umidità', 'hum2', f.hums) : '')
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
:host{display:block;position:relative;height:100vh;height:100dvh;font-family:Outfit,Roboto,system-ui,sans-serif;--bg:#e6efe4;--card:#f7faf5;--ink:#1f3a2a;--sub:#6d8174;--acc:#2f5c3d;--line:#d3dfd1}
#box{height:100%;position:relative}iframe{border:0;width:100%;height:100%;display:block}
.menu{position:absolute;left:14px;bottom:14px;width:44px;height:44px;border-radius:22px;border:0;background:var(--card);color:var(--ink);font-size:20px;box-shadow:0 2px 10px #0003}
.menu[hidden]{display:none}
.bar{position:absolute;left:50%;top:8px;transform:translateX(-50%);z-index:5;display:flex;align-items:center;gap:10px;max-width:calc(100% - 24px);white-space:nowrap;padding:6px 6px 6px 16px;border-radius:24px;background:var(--ink);color:#fff;font-size:13px;box-shadow:0 4px 16px #0004}
.bar[hidden]{display:none}.bar button{border:0;border-radius:18px;padding:7px 14px;background:#fff;color:var(--ink);font:inherit;font-weight:600;cursor:pointer}.bar button.x{padding:7px 10px;background:transparent;color:#fff}
button,input,select{font:inherit;color:inherit}button{cursor:pointer}
.wizbox{height:100%;overflow:auto;background:var(--bg);color:var(--ink)}
.wiz{max-width:560px;margin:0 auto;padding:14px 16px 0;min-height:100%;box-sizing:border-box;display:flex;flex-direction:column}
.top{display:flex;align-items:center;gap:8px;min-height:38px}.dots{display:flex;gap:5px;flex:1}.dots i{height:5px;flex:1;border-radius:3px;background:var(--line)}.dots i.on{background:var(--acc)}
.ib{border:0;background:var(--card);width:38px;height:38px;border-radius:19px}
h1{margin:4px 0 0;font-size:28px;font-weight:600}h3{margin:18px 0 8px;font-size:15px}small{color:var(--sub);display:block}.help{color:var(--sub);line-height:1.45}
.body{flex:1}.row{display:flex;align-items:center;gap:8px;background:var(--card);border-radius:16px;padding:10px 12px;margin-bottom:8px}.grow{flex:1;min-width:0}
.row.room{flex-direction:column;align-items:stretch}.head{display:flex;align-items:center;gap:8px}
.arts{display:flex;flex-wrap:wrap;gap:6px}.art{width:76px;padding:4px 2px;background:transparent;border:2px solid transparent;border-radius:12px;font-size:10px;line-height:1.2}.art img{width:100%;height:52px;object-fit:contain;display:block}.art.up{text-align:center;cursor:pointer}.art.up b{display:block;font-size:30px;line-height:52px;font-weight:400}.art.on{border-color:var(--acc);background:var(--bg,transparent)}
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
