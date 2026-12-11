<p align="center"><img src="custom_components/psycho/brand/icon.png" width="110" alt="Psycho"></p>
<h1 align="center">Psycho</h1>
<p align="center"><b>La tua casa in una dashboard, creata da una guida. Senza scrivere codice.</b><br>Per Home Assistant · telefono e computer · Italiano, English, Français, Deutsch · <b>Beta 0.4.1</b><br><a href="README.md">Read in English</a></p>

<p align="center"><img src="media/copertina.png" alt="La stessa casa in quattro look"></p>

<p align="center"><a href="https://paypal.me/fedethole"><img src="https://img.shields.io/badge/%E2%98%95_Offrimi_un_caff%C3%A8-PayPal-ffdd00?style=for-the-badge" alt="Offrimi un caffè"></a></p>

▶️ **[Guarda il giro completo (2 minuti)](media/psycho.mp4)**

## 🏠 La casa a colpo d’occhio

Una card per stanza con temperatura, umidità, luci, finestre e dispositivi. Toccandola si apre il pop-up con la foto della stanza, il termostato, gli slider delle luci, le prese con i consumi, Alexa e TV. Dalla barra in alto apri riscaldamento, finestre aperte, luci, batterie scariche e telecamere.

<table>
<tr><td align="center"><img src="media/screens/home.png" width="250" alt="Home"><br><sub>Home</sub></td><td align="center"><img src="media/screens/room.png" width="250" alt="Pop-up stanza"><br><sub>Pop-up stanza</sub></td><td align="center"><img src="media/screens/lights.png" width="250" alt="Tutte le luci"><br><sub>Tutte le luci</sub></td></tr>
</table>

<p align="center"><img src="media/rooms.gif" width="320" alt="Pop-up stanza"></p>

## 🎨 28 look pronti, e poi li modifichi

Un tocco cambia tutto. Poi regoli forma, riempimento, pulsanti, disposizione, slider, grafici, caratteri, icone, rilievo delle card (argilla, neumorfismo, vetro, brutale, tonale), movimento e colore di accento, con l’anteprima prima di applicare.

<p align="center"><img src="media/themes.gif" width="320" alt="Themes"></p>

<table>
<tr><td align="center"><img src="media/screens/theme-glass.png" width="250" alt="Vetro Frost"><br><sub>Vetro Frost</sub></td><td align="center"><img src="media/screens/theme-gold.png" width="250" alt="Ebano Oro"><br><sub>Ebano Oro</sub></td><td align="center"><img src="media/screens/theme-violet.png" width="250" alt="Skeuo Viola"><br><sub>Skeuo Viola</sub></td></tr>
<tr><td align="center"><img src="media/screens/theme-bento.png" width="250" alt="Bento Chiaro"><br><sub>Bento Chiaro</sub></td><td align="center"><img src="media/screens/theme-blue.png" width="250" alt="Azzurro SOS"><br><sub>Azzurro SOS</sub></td><td align="center"><img src="media/screens/customise.png" width="250" alt="Personalizza"><br><sub>Personalizza</sub></td></tr>
</table>

<p align="center"><img src="media/customise.gif" width="320" alt="Personalizza"></p>

## ✋ Sposta e ridimensiona

Tocca il pulsante con le quattro frecce, trascina le card dove vuoi, tira l’angolo per ridimensionarle e premi **Salva**.

<p align="center"><img src="media/move.gif" width="320" alt="Sposta e ridimensiona"></p>

## 🔥 Riscaldamento: come funziona

*Non devi creare script, automazioni o aiutanti: il motore è già dentro Psycho.*

**1. I programmi.** Ce ne sono tre pronti, *“Lavoro”*, *“Tiepido”* e *“Natale”*, più *“Spento”*. Puoi crearne, duplicarli e rinominarli.

**2. La giornata.** Ogni giorno della settimana è diviso in fasce, e ogni fascia ha una modalità: *“Mattina”*, *“Comfort”* o *“Notte”*.

> *Orari di partenza (li cambi come vuoi): Mattina 06:30–08:30, Comfort 17:00–22:30, Notte nel resto del giorno.*

**3. Le temperature.** Per ogni modalità scegli i gradi di ogni stanza (per esempio camera a 19° e soggiorno a 20° in “Comfort”).

**4. L’accensione.** La *“Programmazione automatica”* parte **spenta**. Quando la accendi, Psycho controlla ogni minuto e regola i termostati.

**5. Il manuale.** Con **−/+**, **+2°** o **“fino a…”** cambi la temperatura per un tempo limitato (*“fino a…”* si ferma appena la stanza ci arriva), poi si torna al programma. A programmazione spenta, il termostato torna com’era prima.

**6. La finestra aperta.** Dopo 3 minuti la stanza va a 7° (*solo con la programmazione automatica accesa*). Con **“Scalda comunque”** ignori la pausa.

**7. Il gas** (*facoltativo, è una stima*). Nella guida inserisci il consumo della caldaia e il prezzo del gas.

> *Da sapere prima di accendere la programmazione automatica:*
> - *se cambi la temperatura dal termostato fisico, il programma la rimette com’era: il manuale va dato da Psycho;*
> - *con il programma “Spento” e l’automatica accesa, i termostati vengono spenti;*
> - *i termostati con doppia soglia (caldo/freddo) non vengono regolati;*
> - *non usarla insieme ad altre automazioni del riscaldamento: si contenderebbero i termostati.*

*Dove si trova: tasto del riscaldamento nella barra in alto → “Modifica programma, fasce e temperature”.*

<p align="center"><img src="media/heating.gif" width="320" alt="Riscaldamento"></p>

<table>
<tr><td align="center"><img src="media/screens/heating.png" width="250" alt="Riscaldamento"><br><sub>Riscaldamento</sub></td><td align="center"><img src="media/screens/until.png" width="250" alt="Fino a…"><br><sub>Fino a…</sub></td><td align="center"><img src="media/screens/week.png" width="250" alt="Settimana"><br><sub>Settimana</sub></td></tr>
<tr><td align="center"><img src="media/screens/editor.png" width="250" alt="Editor programmi"><br><sub>Editor programmi</sub></td><td align="center"><img src="media/screens/move.png" width="250" alt="Sposta e ridimensiona"><br><sub>Sposta e ridimensiona</sub></td></tr>
</table>

## 🧭 Guida in 4 passi

Psycho legge le tue aree e propone le scelte. Per ogni stanza decidi quali entità mostrare, quali icone mettere sulla card e cosa nascondere. La lingua segue Home Assistant e si può cambiare al primo passo. La guida non modifica aree o dispositivi.

Per rifarla: **Aspetto e personalizzazione → Modifica stanze e dispositivi**.

<table>
<tr><td align="center"><img src="media/screens/wizard1.png" width="250" alt="1. La tua casa"><br><sub>1. La tua casa</sub></td><td align="center"><img src="media/screens/wizard2.png" width="250" alt="2. Stanze"><br><sub>2. Stanze</sub></td><td align="center"><img src="media/screens/wizard3.png" width="250" alt="3. Cosa mostrare"><br><sub>3. Cosa mostrare</sub></td></tr>
<tr><td align="center"><img src="media/screens/wizard4.png" width="250" alt="4. Extra"><br><sub>4. Extra</sub></td></tr>
</table>

## 📦 Installazione

Serve Home Assistant **2026.12** o successivo e un account GitHub gratuito. La guida va completata da un amministratore.

1. Fai un backup.
2. Apri **Impostazioni → Marketplace** e scegli **Add from link**.
3. Incolla `https://github.com/G103L322/Psycho`. La prima volta Home Assistant chiede di collegare GitHub.
4. Scarica **Psycho** e riavvia Home Assistant.
5. Vai in **Impostazioni → Dispositivi e servizi → Aggiungi integrazione** e cerca **Psycho**.
6. Apri **Psycho** dal menu e segui la guida.

Prima assegna le entità alle aree: la guida parte da lì.

<p align="center"><a href="https://paypal.me/fedethole"><img src="https://img.shields.io/badge/%E2%98%95_Offrimi_un_caff%C3%A8-PayPal-ffdd00?style=for-the-badge" alt="Offrimi un caffè"></a></p>

## 🌿 Hai un cabinet per le piante?

È in programma una card dedicata con guida piante, in una repository a parte: indicherai le varietà che hai e dove le tieni, per regolare temperatura e umidità.

## 🧪 Beta

È una versione di prova. Se qualcosa non è chiaro o non funziona, apri una [segnalazione](https://github.com/G103L322/Psycho/issues) con uno screenshot, indicando dispositivo e versione di Home Assistant.

## Crediti per le icone

- [Twemoji](https://github.com/jdecked/twemoji), CC BY 4.0
- [OpenMoji](https://openmoji.org), CC BY-SA 4.0
- [Noto Emoji](https://github.com/googlefonts/noto-emoji), Google
- [Lucide](https://lucide.dev), ISC
- [Tabler Icons](https://tabler.io/icons), MIT
- [Phosphor](https://phosphoricons.com), MIT
- [Material Symbols](https://github.com/google/material-design-icons), Apache 2.0

Le schermate sono dell’interfaccia in inglese.

<p align="center"><a href="https://paypal.me/fedethole"><img src="https://img.shields.io/badge/%E2%98%95_Offrimi_un_caff%C3%A8-PayPal-ffdd00?style=for-the-badge" alt="Offrimi un caffè"></a></p>
