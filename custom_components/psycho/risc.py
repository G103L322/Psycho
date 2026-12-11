"""Riscaldamento di Psycho: il motore di Casa Eco (programma settimanale, manuale, finestre, stima gas).

Porta in Python gli script e l'automazione di Casa Eco. Ogni zona ha come chiave il nome del
termostato senza "climate.". Con la programmazione automatica spenta (come parte) non tocca
nulla da solo.
"""
from __future__ import annotations

import re
from datetime import datetime, timedelta

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.event import async_track_time_change
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

WINDOW_DELAY = timedelta(minutes=3)
DAYS = 7


WINDOW_NAME = re.compile(r"finestra|window|fen[eê]tre|fenster", re.I)


def _defaults(zones):
    fasce, orari = {}, {}
    for name, hot in (("Lavoro", 20), ("Tiepido", 19), ("Natale", 20.5)):
        fasce[name] = {"Mattina": {k: hot for k in zones}, "Comfort": {k: hot for k in zones}, "Notte": {k: 16 for k in zones}}
        day = [["00:00", "Notte"], ["06:30", "Mattina"], ["08:30", "Notte"], ["17:00", "Comfort"], ["22:30", "Notte"]]
        orari[name] = [[list(s) for s in day] for _ in range(DAYS)]
    return fasce, orari


class Heating:
    def __init__(self, hass: HomeAssistant, config_store: Store) -> None:
        self.hass = hass
        self._config = config_store
        self._store = Store(hass, 1, "psycho.risc")
        self.data: dict = {}
        self._open_since: dict[str, datetime] = {}

    async def async_load(self) -> None:
        self.data = await self._store.async_load() or {}
        d = self.data
        d.setdefault("stagione", "Lavoro")
        d.setdefault("auto", False)
        d.setdefault("manuali", {})
        d.setdefault("fin", {})
        d.setdefault("gas", {})
        d.setdefault("aggiornato", dt_util.utcnow().isoformat())
        async_track_time_change(self.hass, self._tick, second=0)

    # ---------- zone ----------
    async def zones(self) -> dict[str, dict]:
        cfg = await self._config.async_load() or {}
        out = {}
        for room in cfg.get("rooms", []):
            climate = room.get("climate")
            if not room.get("on") or not climate:
                continue
            windows = [e for e in room.get("openings", []) if self._is_window(e)]
            out[climate.split(".", 1)[1]] = {"climate": climate, "windows": windows}
        return out

    def _is_window(self, e) -> bool:
        """Classe window, oppure sensore "opening" che nel nome dice di essere una finestra."""
        if not (s := self.hass.states.get(e)):
            return False
        dc = s.attributes.get("device_class")
        return dc == "window" or (dc == "opening" and bool(WINDOW_NAME.search(f"{e} {s.name}")))

    async def _ensure(self, zones) -> None:
        d = self.data
        if not d.get("orari"):
            d["fasce"], d["orari"] = _defaults(zones)
        for program in d["fasce"].values():
            for mode, temps in program.items():
                for k in zones:
                    temps.setdefault(k, 16 if mode == "Notte" else 19)

    async def _save(self) -> None:
        self.data["aggiornato"] = dt_util.utcnow().isoformat()
        await self._store.async_save(self.data)

    async def async_get(self) -> dict:
        zones = await self.zones()
        await self._ensure(zones)
        cfg = await self._config.async_load() or {}
        gas = cfg.get("gas") or {}
        return {**self.data, "smc_h": _num(gas.get("smc_h")), "prezzo": _num(gas.get("price"))}

    # ---------- comandi ----------
    async def async_save_program(self, msg, context=None) -> None:
        for key in ("stagione", "fasce", "orari", "manuali"):
            if key in msg:
                self.data[key] = msg[key]
        await self._save()
        await self.async_apply(context)

    async def async_toggle_auto(self, context=None) -> None:
        self.data["auto"] = not self.data["auto"]
        await self._save()
        await self.async_apply(context)

    async def async_bypass(self, k) -> None:
        fin = self.data["fin"]
        fin[k] = "conf" if fin.get(k) == "bypass" else "bypass"
        await self._save()
        await self.async_apply()

    async def async_manual(self, k, temperature, minutes, reach, context=None) -> None:
        zone = (await self.zones()).get(k)
        if zone is None:
            raise ValueError("zona sconosciuta")
        e = zone["climate"]
        state = self.hass.states.get(e)
        if state is None or state.state == "unavailable":
            raise ValueError("termostato non disponibile")
        prev = self.data["manuali"].get(k) or {}
        t = max(7.0, min(25.0, float(temperature)))
        until = dt_util.now() + timedelta(minutes=minutes or (300 if reach else 60))
        man = {
            "t": t,
            "fino": until.isoformat(),
            "pm": prev.get("pm", state.state),
            "pt": prev.get("pt", state.attributes.get("temperature")),
        }
        if reach:
            man["ra"] = True
        self.data["manuali"][k] = man
        await self._save()
        await self._set(e, t, context)

    async def async_cancel(self, k, context=None) -> None:
        man = self.data["manuali"].pop(k, None)
        await self._save()
        if man is None:
            return
        if self.data["auto"]:
            await self.async_apply(context)
            return
        zone = (await self.zones()).get(k)
        if zone is None:
            return
        # come "Torna al programma" a programma spento: rimette il termostato com'era
        e = zone["climate"]
        if man.get("pt") is not None:
            await self._call("set_temperature", {"entity_id": e, "temperature": man["pt"]}, context)
        state = self.hass.states.get(e)
        if state and man.get("pm") not in (None, state.state, "unavailable", "unknown"):
            await self._call("set_hvac_mode", {"entity_id": e, "hvac_mode": man["pm"]}, context)

    # ---------- motore ----------
    async def _call(self, service, data, context=None) -> None:
        await self.hass.services.async_call("climate", service, data, blocking=True, context=context)

    async def _set(self, e, t, context=None) -> None:
        state = self.hass.states.get(e)
        if state is None or state.state == "unavailable":
            return
        if state.state in ("off", "cool", "dry", "fan_only"):
            modes = [m for m in state.attributes.get("hvac_modes", []) if m != "off"]
            if modes:
                await self._call("set_hvac_mode", {"entity_id": e, "hvac_mode": "heat" if "heat" in modes else modes[0]}, context)
        state = self.hass.states.get(e)
        # i termostati con doppia soglia (caldo/freddo) non hanno un obiettivo unico: non si toccano
        if state.attributes.get("temperature") not in (None, t):
            await self._call("set_temperature", {"entity_id": e, "temperature": t}, context)

    def _windows(self, zones) -> bool:
        now, fin, changed = dt_util.utcnow(), self.data["fin"], False
        for k, zone in zones.items():
            is_open = any((s := self.hass.states.get(w)) and s.state == "on" for w in zone["windows"])
            old = fin.get(k, "")
            if not is_open:
                self._open_since.pop(k, None)
                new = ""
            else:
                since = self._open_since.setdefault(k, now)
                new = old if old in ("bypass", "conf", "pausa") else ("pausa" if now - since >= WINDOW_DELAY else "aperta")
            if new != old:
                fin[k] = new
                changed = True
        return changed

    def _slot(self):
        d = self.data
        s = d.get("stagione") or "Spento"
        now = dt_util.now()
        day = (d.get("orari", {}).get(s) or [[]] * DAYS)[now.weekday()]
        mode = None
        for start, name in day:
            if start <= now.strftime("%H:%M"):
                mode = name
        return s, mode

    async def async_apply(self, context=None) -> None:
        if not self.data.get("auto"):
            return
        zones = await self.zones()
        await self._ensure(zones)
        season, mode = self._slot()
        for k, zone in zones.items():
            e = zone["climate"]
            state = self.hass.states.get(e)
            if state is None or state.state == "unavailable" or "heat" not in state.attributes.get("hvac_modes", []):
                continue
            if state.state in ("cool", "dry", "fan_only") and k not in self.data["manuali"]:
                continue  # lo stanno usando per raffrescare: il programma non lo tocca
            paused = self.data["fin"].get(k) in ("pausa", "conf")
            man = self.data["manuali"].get(k)
            if man and dt_util.parse_datetime(man["fino"]) > dt_util.now():
                t = man["t"]
            elif season != "Spento" and mode is not None:
                t = self.data["fasce"].get(season, {}).get(mode, {}).get(k, 16)
            else:
                if state.state != "off":
                    await self._call("set_hvac_mode", {"entity_id": e, "hvac_mode": "off"}, context)
                continue
            await self._set(e, 7.0 if paused else float(t), context)

    async def _expire(self, zones) -> None:
        for k, man in list(self.data["manuali"].items()):
            zone = zones.get(k)
            state = zone and self.hass.states.get(zone["climate"])
            current = state.attributes.get("current_temperature") if state else None
            if dt_util.parse_datetime(man["fino"]) <= dt_util.now() or (man.get("ra") and current is not None and current >= man["t"]):
                await self.async_cancel(k)

    async def _gas(self, zones) -> bool:
        cfg = await self._config.async_load() or {}
        smc_h = _num((cfg.get("gas") or {}).get("smc_h"))
        if not smc_h:
            return False
        heating = [k for k, z in zones.items() if (s := self.hass.states.get(z["climate"])) and s.attributes.get("hvac_action") == "heating"]
        now = dt_util.now()
        day, month = now.strftime("%Y-%m-%d"), now.strftime("%Y-%m")
        season = f"{now.year if now.month >= 9 else now.year - 1}"
        g = self.data["gas"]
        for ref, value, keys in (("giorno_rif", day, ("oggi", "ore_oggi")), ("mese_rif", month, ("mese", "ore_mese")), ("stagione_rif", season, ("stagione", "ore_stagione"))):
            if g.get(ref) != value:
                g[ref] = value
                g[keys[0]], g[keys[1]] = {}, 0
        mesi, storico = g.setdefault("mesi", {}), g.setdefault("storico", {})
        if not heating:
            return False
        share, hour = smc_h / 60 / len(heating), 1 / 60
        for bucket in (g["oggi"], g["mese"], g["stagione"], mesi.setdefault(month, {}), storico.setdefault(day, {})):
            for k in heating:
                bucket[k] = round(bucket.get(k, 0) + share, 5)
        for ref in ("ore_oggi", "ore_mese", "ore_stagione"):
            g[ref] = round(g[ref] + hour, 4)
        mesi[month]["_h"] = g["ore_mese"]
        storico[day]["_h"] = round(storico[day].get("_h", 0) + hour, 4)
        for old in sorted(mesi)[:-24]:
            del mesi[old]
        for old in sorted(storico)[:-14]:
            del storico[old]
        return True

    async def _tick(self, _now) -> None:
        zones = await self.zones()
        if not zones:
            return
        changed = await self._gas(zones)
        # la pausa finestra agisce solo con la programmazione automatica
        changed = self._windows(zones) or changed
        await self._expire(zones)
        if changed:
            await self._store.async_save(self.data)
        await self.async_apply()


def _num(value) -> float:
    try:
        return max(0.0, float(str(value).replace(",", ".")))
    except (TypeError, ValueError):
        return 0.0
