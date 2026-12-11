"""Psycho: dashboard che si popola dalle aree di Home Assistant."""
from pathlib import Path

import voluptuous as vol

from homeassistant.components import frontend, panel_custom, websocket_api
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.storage import Store

from .const import DOMAIN, URL_BASE, VERSION
from .risc import Heating

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)


def _store(hass: HomeAssistant) -> Store:
    return hass.data.setdefault(DOMAIN, Store(hass, 1, DOMAIN))


async def async_setup(hass: HomeAssistant, config) -> bool:
    await hass.http.async_register_static_paths(
        [StaticPathConfig(URL_BASE, str(Path(__file__).parent / "frontend"), False)]
    )
    websocket_api.async_register_command(hass, ws_get)
    websocket_api.async_register_command(hass, ws_save)
    heating = hass.data[f"{DOMAIN}_risc"] = Heating(hass, _store(hass))
    await heating.async_load()
    websocket_api.async_register_command(hass, ws_risc)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=DOMAIN,
        webcomponent_name="psycho-panel",
        sidebar_title="Psycho",
        sidebar_icon="mdi:home-heart",
        module_url=f"{URL_BASE}/psycho.js?v={VERSION}",
    )
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    frontend.async_remove_panel(hass, DOMAIN)
    return True


async def async_remove_entry(hass: HomeAssistant, entry: ConfigEntry) -> None:
    await _store(hass).async_remove()


@websocket_api.websocket_command({vol.Required("type"): "psycho/get"})
@websocket_api.async_response
async def ws_get(hass, connection, msg):
    connection.send_result(msg["id"], {"config": await _store(hass).async_load()})


@websocket_api.require_admin
@websocket_api.websocket_command(
    {vol.Required("type"): "psycho/save", vol.Required("config"): dict}
)
@websocket_api.async_response
async def ws_save(hass, connection, msg):
    await _store(hass).async_save(msg["config"])
    connection.send_result(msg["id"])



@websocket_api.websocket_command(
    {
        vol.Required("type"): "psycho/risc",
        vol.Required("op"): vol.In(["get", "save", "auto", "bypass", "manual", "cancel"]),
        vol.Optional("zona"): str,
        vol.Optional("temperatura"): vol.Coerce(float),
        vol.Optional("minuti"): vol.All(vol.Coerce(int), vol.Range(min=5, max=480)),
        vol.Optional("raggiungi", default=False): bool,
        vol.Optional("stagione"): str,
        vol.Optional("fasce"): dict,
        vol.Optional("orari"): dict,
        vol.Optional("manuali"): dict,
    }
)
@websocket_api.async_response
async def ws_risc(hass, connection, msg):
    heating = hass.data[f"{DOMAIN}_risc"]
    context = connection.context(msg)
    op = msg["op"]
    try:
        if op == "save":
            await heating.async_save_program(msg, context)
        elif op == "auto":
            await heating.async_toggle_auto(context)
        elif op == "bypass":
            await heating.async_bypass(msg["zona"])
        elif op == "manual":
            await heating.async_manual(msg["zona"], msg["temperatura"], msg.get("minuti"), msg["raggiungi"], context)
        elif op == "cancel":
            await heating.async_cancel(msg["zona"], context)
    except (KeyError, ValueError, HomeAssistantError) as err:
        connection.send_error(msg["id"], "failed", str(err))
        return
    connection.send_result(msg["id"], await heating.async_get())
