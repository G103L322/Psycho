"""Psycho: dashboard che si popola dalle aree di Home Assistant."""
from pathlib import Path

import voluptuous as vol

from homeassistant.components import frontend, panel_custom, websocket_api
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.storage import Store

from .const import DOMAIN, URL_BASE, VERSION

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)


def _store(hass: HomeAssistant) -> Store:
    return hass.data.setdefault(DOMAIN, Store(hass, 1, DOMAIN))


async def async_setup(hass: HomeAssistant, config) -> bool:
    await hass.http.async_register_static_paths(
        [StaticPathConfig(URL_BASE, str(Path(__file__).parent / "frontend"), False)]
    )
    websocket_api.async_register_command(hass, ws_get)
    websocket_api.async_register_command(hass, ws_save)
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
