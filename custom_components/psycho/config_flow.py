"""Aggiunta di Psycho da Impostazioni -> Dispositivi e servizi."""
from homeassistant import config_entries

from .const import DOMAIN


class PsychoConfigFlow(config_entries.ConfigFlow, domain=DOMAIN):
    VERSION = 1

    async def async_step_user(self, user_input=None):
        if user_input is None:
            return self.async_show_form(step_id="user")
        return self.async_create_entry(title="Psycho", data={})
