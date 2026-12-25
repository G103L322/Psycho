// Lingue di Psycho: le scritte sono in italiano nel codice, qui c'è la versione en / fr / de.
// {} = parte variabile (numero, ora, nome). Una riga: italiano~inglese~francese~tedesco
const DICT = `
Vasca~Bathtub~Baignoire~Badewanne
Soffione doccia~Shower head~Pommeau de douche~Duschkopf
Panca ingresso~Hall bench~Banc d'entrée~Flurbank
Scarpiera~Shoe rack~Meuble à chaussures~Schuhschrank
Serra~Greenhouse~Serre~Gewächshaus
Vino (Cantina)~Wine (cellar)~Vin (cave)~Wein (Keller)
Scatola~Box~Boîte~Kiste
Orsetto~Teddy bear~Ourson~Teddybär
Lettino~Cot~Lit bébé~Gitterbett
Finestre, porte, esterno~Windows, doors, outdoors~Fenêtres, portes, extérieur~Fenster, Türen, draußen
Finestra da tetto~Roof window~Fenêtre de toit~Dachfenster
Armadio chiuso~Wardrobe closed~Armoire fermée~Schrank geschlossen
Armadio aperto~Wardrobe open~Armoire ouverte~Schrank offen
Porta chiusa~Door closed~Porte fermée~Tür geschlossen
Porta aperta~Door open~Porte ouverte~Tür offen
Buca lettere chiusa~Mailbox closed~Boîte aux lettres fermée~Briefkasten geschlossen
Buca lettere aperta~Mailbox open~Boîte aux lettres ouverte~Briefkasten offen
Cancello~Gate~Portail~Tor
Tenda da sole~Awning~Store banne~Markise
Piscina~Pool~Piscine~Pool
Idromassaggio~Hot tub~Jacuzzi~Whirlpool
Frigorifero verde~Fridge (green)~Réfrigérateur vert~Kühlschrank grün
Congelatore~Freezer~Congélateur~Gefrierschrank
Cantinetta vino~Wine cooler~Cave à vin~Weinkühlschrank
Induzione con pentola~Induction hob with pot~Induction avec casserole~Induktion mit Topf
Piano cottura vetro~Glass hob~Plaque en verre~Glaskochfeld
Robot da cucina~Food processor~Robot de cuisine~Küchenmaschine
Cappa~Cooker hood~Hotte~Dunstabzug
Stufetta a olio~Oil heater~Radiateur à bain d'huile~Ölradiator
Stufa a pellet~Pellet stove~Poêle à granulés~Pelletofen
Camino~Fireplace~Cheminée~Kamin
Scaldasalviette~Towel warmer~Sèche-serviettes~Handtuchheizkörper
Caldaia~Boiler~Chaudière~Heizkessel
Pompa di calore~Heat pump~Pompe à chaleur~Wärmepumpe
Unità esterna~Outdoor unit~Unité extérieure~Außengerät
Deumidificatore~Dehumidifier~Déshumidificateur~Luftentfeuchter
Filtro aria~Air filter~Filtre à air~Luftfilter
Ventilatore a stelo~Pedestal fan~Ventilateur sur pied~Standventilator
Ventilatore da tavolo~Desk fan~Ventilateur de table~Tischventilator
Bilancia~Scale~Balance~Waage
Spazzolino~Toothbrush~Brosse à dents~Zahnbürste
Dosatore acqua~Water dispenser~Distributeur d'eau~Wasserspender
Robot e pulizia~Robot and cleaning~Robot et nettoyage~Roboter und Reinigung
Base robot (vuota)~Robot base (empty)~Base du robot (vide)~Roboterstation (leer)
Robot sulla base~Robot on its base~Robot sur sa base~Roboter in der Station
Scopa elettrica~Stick vacuum~Aspirateur balai~Staubsauger
Faretto~Spotlight~Spot~Spot
Sospensione~Pendant light~Suspension~Pendelleuchte
Interruttore 3 tasti~3-button switch~Interrupteur 3 touches~Schalter 3-fach
Presa smart~Smart plug~Prise connectée~Smart-Steckdose
Meteo e clima~Weather and climate~Météo et climat~Wetter und Klima
Sole e nuvole~Sun and clouds~Soleil et nuages~Sonne und Wolken
Pioggia~Rain~Pluie~Regen
Neve~Snow~Neige~Schnee
Fiamma~Flame~Flamme~Flamme
Termostato tondo~Round thermostat~Thermostat rond~Runder Thermostat
Stazione meteo~Weather station~Station météo~Wetterstation
Pluviometro~Rain gauge~Pluviomètre~Regenmesser
Sicurezza e sensori~Security and sensors~Sécurité et capteurs~Sicherheit und Sensoren
Rilevatore fumo~Smoke detector~Détecteur de fumée~Rauchmelder
Rilevatore CO~CO detector~Détecteur de CO~CO-Melder
Telecamera interna~Indoor camera~Caméra intérieure~Innenkamera
Telecamera esterna~Outdoor camera~Caméra extérieure~Außenkamera
Telecamera dome~Dome camera~Caméra dôme~Dome-Kamera
Serratura~Lock~Serrure~Schloss
Serratura su legno~Lock on wood~Serrure sur bois~Schloss auf Holz
Sensore porta/finestra~Door/window sensor~Capteur porte/fenêtre~Tür-/Fenstersensor
Sensore tondo~Round sensor~Capteur rond~Runder Sensor
Sensore disco~Disc sensor~Capteur disque~Scheibensensor
Tastiera allarme~Alarm keypad~Clavier d'alarme~Alarmtastatur
Sirena~Siren~Sirène~Sirene
Tag NFC~NFC tag~Badge NFC~NFC-Tag
Valvola~Valve~Vanne~Ventil
Estintore~Fire extinguisher~Extincteur~Feuerlöscher
Pronto soccorso~First aid~Premiers secours~Erste Hilfe
Energia e consumi~Energy and usage~Énergie et consommation~Energie und Verbrauch
Contatore corrente~Electricity meter~Compteur électrique~Stromzähler
Contatore gas~Gas meter~Compteur de gaz~Gaszähler
Contatore acqua~Water meter~Compteur d'eau~Wasserzähler
Quadro elettrico~Fuse box~Tableau électrique~Sicherungskasten
Caricatore USB~USB charger~Chargeur USB~USB-Ladegerät
Wallbox auto~Car wallbox~Wallbox voiture~Wallbox Auto
Batteria accumulo~Storage battery~Batterie de stockage~Speicherbatterie
Batteria piena~Battery full~Batterie pleine~Batterie voll
Batteria scarica~Battery low~Batterie faible~Batterie schwach
Audio, video e sistema~Audio, video and system~Audio, vidéo et système~Audio, Video und System
Hub con schermo~Hub with screen~Hub avec écran~Hub mit Display
Schermo smart~Smart display~Écran intelligent~Smart Display
TV con mobile~TV with cabinet~TV avec meuble~TV mit Möbel
Disco esterno~External drive~Disque externe~Externe Festplatte
Giradischi~Turntable~Platine vinyle~Plattenspieler
Ventola PC~PC fan~Ventilateur PC~PC-Lüfter
Presenza~Presence~Présence~Anwesenheit
Tavolozza~Palette~Palette~Palette
Giardino e altro~Garden and more~Jardin et autres~Garten und mehr
Irrigatore~Sprinkler~Arroseur~Sprinkler
Rubinetto timer~Tap timer~Programmateur d'arrosage~Bewässerungsuhr
Tagliaerba~Lawn mower~Tondeuse~Rasenmäher
Monopattino~Scooter~Trottinette~Roller
Bidone~Bin~Poubelle~Mülltonne
Bidone giallo~Yellow bin~Poubelle jaune~Gelbe Tonne
Bidone marrone~Brown bin~Poubelle marron~Braune Tonne
Bidone blu~Blue bin~Poubelle bleue~Blaue Tonne
Bidone nero~Black bin~Poubelle noire~Schwarze Tonne
Bidone verde~Green bin~Poubelle verte~Grüne Tonne
Cuccia~Pet bed~Niche~Hundehütte
Distributore cibo animali~Pet feeder~Distributeur de croquettes~Futterautomat
Lettiera~Litter box~Litière~Katzenklo
Lampadina (2)~Light bulb (2)~Ampoule (2)~Glühbirne (2)
Eco nuovo~New Eco~Nouvel Éco~Neues Eco
in pulizia~cleaning~en nettoyage~reinigt
torna alla base~returning to base~retourne à la base~fährt zur Station
in carica~charging~en charge~lädt
fermo~idle~à l'arrêt~steht
errore~error~erreur~Fehler
Soggiorno (2)~Living room (2)~Séjour (2)~Wohnzimmer (2)
Cucina (2)~Kitchen (2)~Cuisine (2)~Küche (2)
Camera (2)~Bedroom (2)~Chambre (2)~Schlafzimmer (2)
Cameretta (2)~Kids' room (2)~Chambre d'enfant (2)~Kinderzimmer (2)
Doccia (2)~Shower (2)~Douche (2)~Dusche (2)
Palestra (2)~Gym (2)~Salle de sport (2)~Fitnessraum (2)
Ingresso (2)~Entrance (2)~Entrée (2)~Eingang (2)
Ripostiglio (2)~Storage (2)~Débarras (2)~Abstellraum (2)
Scarpiera (2)~Shoe rack (2)~Meuble à chaussures (2)~Schuhschrank (2)
Porta (2)~Door (2)~Porte (2)~Tür (2)
Scopa elettrica (2)~Stick vacuum (2)~Aspirateur balai (2)~Staubsauger (2)
Presa smart (2)~Smart plug (2)~Prise connectée (2)~Smart-Steckdose (2)
Tavolozza (2)~Palette (2)~Palette (2)~Palette (2)
Doccia (Bagnetto)~Shower (utility room)~Douche (buanderie)~Dusche (Hauswirtschaftsraum)
Controlla le entità e assegna quelle senza stanza ({})~Check entities and assign those without a room ({})~Vérifier les entités et attribuer celles sans pièce ({})~Entitäten prüfen und solche ohne Raum zuweisen ({})
{} entità senza stanza~{} entities without a room~{} entités sans pièce~{} Entitäten ohne Raum
Di solito non servono sulle card: interruttori di rete, cloud, telecamere, Alexa.~Usually not needed on cards: network, cloud, camera and Alexa switches.~En général inutiles sur les cartes : interrupteurs réseau, cloud, caméras, Alexa.~Auf Karten meist unnötig: Netzwerk-, Cloud-, Kamera- und Alexa-Schalter.
accessorio o impostazione: non compare di default~accessory or setting: hidden by default~accessoire ou réglage : masqué par défaut~Zubehör oder Einstellung: standardmäßig ausgeblendet
{} entità: {}~{} entities: {}~{} entités : {}~{} Entitäten: {}
Dispositivo~Device~Appareil~Gerät
Fatto: {}~Done: {}~Terminé : {}~Fertig: {}
Nessuna entità.~No entities.~Aucune entité.~Keine Entitäten.
Tutte le entità hanno una stanza.~Every entity has a room.~Toutes les entités ont une pièce.~Alle Entitäten haben einen Raum.
Senza stanza ({})~No room ({})~Sans pièce ({})~Ohne Raum ({})
Psycho mostra in ogni stanza solo le entità assegnate a quell'area in Home Assistant. Qui vedi quelle che non ne hanno nessuna e puoi assegnarle: la scelta viene salvata in Home Assistant.~Psycho only shows in each room the entities assigned to that area in Home Assistant. Here you see those with no area and can assign them: your choice is saved in Home Assistant.~Psycho n’affiche dans chaque pièce que les entités attribuées à cette zone dans Home Assistant. Vous voyez ici celles qui n’en ont aucune et pouvez les attribuer : le choix est enregistré dans Home Assistant.~Psycho zeigt in jedem Raum nur die Entitäten, die diesem Bereich in Home Assistant zugewiesen sind. Hier siehst du die ohne Bereich und kannst sie zuweisen: die Wahl wird in Home Assistant gespeichert.
Cambia icone~Change icons~Changer les icônes~Symbole ändern
✓ Salva~✓ Save~✓ Enregistrer~✓ Speichern
Tocca l'icona da cambiare~Tap the icon to change~Touchez l'icône à changer~Tippe auf das Symbol
Seconda umidità~Second humidity~Deuxième humidité~Zweite Luftfeuchtigkeit
Seconda temperatura~Second temperature~Deuxième température~Zweite Temperatur
temperatura~temperature~température~Temperatur
Fatto~Done~Terminé~Fertig
Senza stanza~No room~Sans pièce~Ohne Raum
Assegna~Assign~Attribuer~Zuweisen
Non compaiono in nessuna stanza finché non le assegni.~They won't appear in any room until you assign them.~Elles n'apparaissent dans aucune pièce tant que vous ne les attribuez pas.~Sie erscheinen in keinem Raum, bis du sie zuweist.
Scegli la stanza…~Choose a room…~Choisir une pièce…~Raum wählen…
Entità di ogni stanza~Entities in each room~Entités de chaque pièce~Entitäten jedes Raums
Accessori e impostazioni senza stanza~Accessories and settings without a room~Accessoires et réglages sans pièce~Zubehör und Einstellungen ohne Raum
Controlla le entità e assegna quelle senza stanza~Check entities and assign those without a room~Vérifier les entités et attribuer celles sans pièce~Entitäten prüfen und solche ohne Raum zuweisen
Entità e stanze~Entities and rooms~Entités et pièces~Entitäten und Räume
Stanze, icone e sensori~Rooms, icons and sensors~Pièces, icônes et capteurs~Räume, Symbole und Sensoren
Più grande~Larger~Plus grand~Größer
Più piccola~Smaller~Plus petit~Kleiner
Larghezza intera~Full width~Pleine largeur~Volle Breite
Dimensione originale~Original size~Taille d'origine~Originalgröße
Sposta su~Move up~Monter~Nach oben
Sposta giù~Move down~Descendre~Nach unten
Sposta nella colonna 1~Move to column 1~Déplacer dans la colonne 1~In Spalte 1 verschieben
Sposta nella colonna 2~Move to column 2~Déplacer dans la colonne 2~In Spalte 2 verschieben
Sposta nella colonna 3~Move to column 3~Déplacer dans la colonne 3~In Spalte 3 verschieben
Nascondi~Hide~Masquer~Ausblenden
Mostra di nuovo~Show again~Afficher à nouveau~Wieder anzeigen
Nascoste ({})~Hidden ({})~Masquées ({})~Ausgeblendet ({})
Chiudi nascoste~Close hidden~Fermer les masquées~Ausgeblendete schließen
Cambia entità…~Change entities…~Changer les entités…~Entitäten ändern…
Stanze, icone e sensori…~Rooms, icons and sensors…~Pièces, icônes et capteurs…~Räume, Symbole und Sensoren…
Cambia icona…~Change icon…~Changer l’icône…~Symbol ändern…
Icona più grande~Larger icon~Icône plus grande~Größeres Symbol
Icona più piccola~Smaller icon~Icône plus petite~Kleineres Symbol
Icona originale~Original icon~Icône d’origine~Originalsymbol
Icona cambiata~Icon changed~Icône modifiée~Symbol geändert
Icona non applicata~Icon not applied~Icône non appliquée~Symbol nicht angewendet
Scegli l’icona~Choose the icon~Choisis l’icône~Symbol wählen
Lavatrice~Washing machine~Lave-linge~Waschmaschine
Asciugatrice~Dryer~Sèche-linge~Trockner
Lavastoviglie~Dishwasher~Lave-vaisselle~Geschirrspüler
Frigorifero~Fridge~Réfrigérateur~Kühlschrank
Microonde~Microwave~Micro-ondes~Mikrowelle
Friggitrice~Air fryer~Friteuse~Heißluftfritteuse
Piano a induzione~Induction hob~Plaque à induction~Induktionskochfeld
Ventilatore~Fan~Ventilateur~Ventilator
Stufetta~Heater~Radiateur d’appoint~Heizlüfter
Icona~Icon~Icône~Symbol
Testo~Text~Texte~Text
Card~Card~Carte~Karte
Posizione e misura~Position and size~Position et taille~Position und Größe
Testo più grande~Larger text~Texte plus grand~Größerer Text
Testo più piccolo~Smaller text~Texte plus petit~Kleinerer Text
Carattere normale~Normal font~Police normale~Normale Schrift
Carattere con grazie~Serif font~Police à empattement~Serifenschrift
Carattere monospazio~Monospace font~Police à chasse fixe~Monospace-Schrift
Carattere tondo~Rounded font~Police arrondie~Runde Schrift
Carattere a mano~Handwriting font~Police manuscrite~Handschrift
Testo originale~Original text~Texte d’origine~Originaltext
Senza bordo~No border~Sans bordure~Ohne Rahmen
Bordo sottile~Thin border~Bordure fine~Dünner Rahmen
Bordo spesso~Thick border~Bordure épaisse~Dicker Rahmen
Bordo tratteggiato~Dashed border~Bordure en pointillés~Gestrichelter Rahmen
Bordo originale~Original border~Bordure d’origine~Originalrahmen
Tipo di icone…~Icon style…~Style des icônes…~Symbolstil…
3D originali~Original 3D~3D d'origine~Original-3D
Emoji colorate~Colourful emoji~Emoji colorés~Bunte Emojis
Finestre e porte~Windows and doors~Fenêtres et portes~Fenster und Türen
Luci e prese~Lights and sockets~Lumières et prises~Lichter und Steckdosen
Cabinet~Cabinet~Cabinet~Vitrine
Finestra chiusa~Closed window~Fenêtre fermée~Geschlossenes Fenster
Finestra aperta~Open window~Fenêtre ouverte~Offenes Fenster
Armadio~Wardrobe~Armoire~Schrank
Porta~Door~Porte~Tür
Ventola~Fan unit~Ventilateur de boîtier~Lüftereinheit
TV~TV~TV~TV
Purificatore~Purifier~Purificateur~Luftreiniger
Barra luminosa~Light bar~Barre lumineuse~Leuchtleiste
Striscia LED~LED strip~Bande LED~LED-Streifen
Lampada~Lamp~Lampe~Lampe
Luce rotonda~Round light~Lumière ronde~Runde Leuchte
Luce a sfera~Globe light~Lumière sphérique~Kugelleuchte
Presa~Socket~Prise~Steckdose
Letto~Bed~Lit~Bett
Doccia~Shower~Douche~Dusche
Pianta~Plant~Plante~Pflanze
Libreria~Bookcase~Bibliothèque~Bücherregal
Fuoco~Fire~Feu~Feuer
Goccia~Drop~Goutte~Tropfen
Lampadina~Light bulb~Ampoule~Glühbirne
Termometro~Thermometer~Thermomètre~Thermometer
Stoviglie~Dishes~Vaisselle~Geschirr
Piano cottura~Hob~Plaque de cuisson~Kochfeld
Torcia~Torch~Torche~Taschenlampe
LED~LED~LED~LED
Sfera~Orb~Sphère~Kugel
Piastra~Plate~Plaque~Platte
Telecamera~Camera~Caméra~Kamera
Paralume~Lampshade~Abat-jour~Lampenschirm
Applique~Wall lamp~Applique~Wandlampe
Scrivania~Desk~Bureau~Schreibtisch
Altoparlante~Speaker~Haut-parleur~Lautsprecher
Smart display~Smart display~Écran connecté~Smart Display
Cestino~Bin~Poubelle~Mülleimer
Termosifone~Radiator~Radiateur~Heizkörper
Contatore~Meter~Compteur~Zähler
Batteria~Battery~Batterie~Batterie
Robot~Robot~Robot~Roboter
Protezione~Protection~Protection~Schutz
Router~Router~Routeur~Router
Server~Server~Serveur~Server
Telefono~Phone~Téléphone~Telefon
Orologio~Watch~Montre~Uhr
Verde chiaro~Light green~Vert clair~Hellgrün
Fumetto~Cartoon~Dessin animé~Cartoon
Fumetto colorato~Colourful cartoon~Dessin coloré~Bunter Cartoon
Scuro e oro~Dark and gold~Sombre et or~Dunkel und Gold
Naturale~Natural~Naturel~Natürlich
Stanze e mobili~Rooms and furniture~Pièces et meubles~Räume und Möbel
Casa smart~Smart home~Maison connectée~Smart Home
Tapis roulant~Treadmill~Tapis de course~Laufband
Scaffale~Shelf~Étagère~Regal
Portabottiglie~Wine rack~Porte-bouteilles~Flaschenregal
Finestra~Window~Fenêtre~Fenster
Finestra con tapparella~Window with shutter~Fenêtre avec volet~Fenster mit Rollladen
Forno~Oven~Four~Backofen
Macchina del caffè~Coffee machine~Machine à café~Kaffeemaschine
Bollitore~Kettle~Bouilloire~Wasserkocher
Radiatore a olio~Oil radiator~Radiateur à bain d’huile~Ölradiator
Aspiratore~Extractor fan~Extracteur~Abluftventilator
Robot aspirapolvere~Robot vacuum~Robot aspirateur~Saugroboter
Diffusore di aromi~Aroma diffuser~Diffuseur d’arômes~Aroma-Diffusor
Rotolo LED~LED roll~Rouleau LED~LED-Rolle
Lampadario~Chandelier~Lustre~Kronleuchter
Plafoniera tonda~Round ceiling light~Plafonnier rond~Runde Deckenleuchte
Plafoniera ovale~Oval ceiling light~Plafonnier ovale~Ovale Deckenleuchte
Pannello LED~LED panel~Panneau LED~LED-Panel
Faretti~Spotlights~Spots~Spots
Binario faretti~Track spotlights~Rail de spots~Schienenspots
Sospensione lineare~Linear pendant~Suspension linéaire~Lineare Pendelleuchte
Sospensione ondulata~Wavy pendant~Suspension ondulée~Wellenförmige Pendelleuchte
Lampada da terra~Floor lamp~Lampadaire~Stehlampe
Lampada da tavolo~Table lamp~Lampe de table~Tischlampe
Lampada da scrivania~Desk lamp~Lampe de bureau~Schreibtischlampe
Interruttore~Switch~Interrupteur~Schalter
Barra smart~Smart bar~Barre connectée~Smarte Leiste
Condizionatore~Air conditioner~Climatiseur~Klimaanlage
Videocitofono~Video doorbell~Visiophone~Video-Türklingel
Serratura smart~Smart lock~Serrure connectée~Smartes Schloss
Hub~Hub~Hub~Hub
TV box~TV box~Box TV~TV-Box
Proiettore~Projector~Projecteur~Beamer
Pannello solare~Solar panel~Panneau solaire~Solarpanel
Wallbox~Wallbox~Wallbox~Wallbox
Portone garage~Garage door~Porte de garage~Garagentor
Tagliaerba robot~Robot mower~Tondeuse robot~Mähroboter
Rubinetto smart~Smart tap~Robinet connecté~Smarter Wasserhahn
Rilevatore di fumo~Smoke detector~Détecteur de fumée~Rauchmelder
Distributore crocchette~Pet feeder~Distributeur de croquettes~Futterautomat
Fumetto vivace~Vivid cartoon~Dessin vif~Lebhafter Cartoon
Blueprint~Blueprint~Plan technique~Bauplan
Usa questo stile su tutta la dashboard~Use this style across the whole dashboard~Utiliser ce style sur tout le tableau de bord~Diesen Stil im gesamten Dashboard verwenden
Usa i 3D originali su tutta la dashboard~Use the original 3D across the whole dashboard~Utiliser les 3D d'origine sur tout le tableau de bord~Die Original-3D im gesamten Dashboard verwenden
Segui il tema~Follow the theme~Suivre le thème~Dem Thema folgen
Neumorfico~Neumorphic~Néomorphique~Neumorph
Neon~Neon~Néon~Neon
Legno~Wood~Bois~Holz
Acquerello~Watercolour~Aquarelle~Aquarell
Mattoncini~Bricks~Briques~Bausteine
Bianco e nero~Black and white~Noir et blanc~Schwarzweiß
Segui il tema~Follow the theme~Suivre le thème~Dem Thema folgen
Classico a linea~Classic line~Classique à lignes~Klassische Linien
Aspetto e stile…~Look and style…~Apparence et style…~Aussehen und Stil…
Scegli cosa si vede in alto, quali stanze mostrare, in che ordine e con quale icona.~Choose what shows at the top, which rooms to show, in what order and with which icon.~Choisissez ce qui s'affiche en haut, les pièces, leur ordre et leur icône.~Wähle, was oben erscheint, welche Räume, in welcher Reihenfolge und mit welchem Symbol.
Sulla foto in alto~On the top picture~Sur la photo du haut~Auf dem Bild oben
Dal meteo~From the weather~D'après la météo~Vom Wetter
Media delle stanze~Average of the rooms~Moyenne des pièces~Mittel der Räume
Scegli l'icona di ogni stanza, oppure carica una tua immagine.~Pick an icon for each room, or upload your own image.~Choisissez l'icône de chaque pièce ou importez votre image.~Wähle für jeden Raum ein Symbol oder lade ein eigenes Bild hoch.
Carica immagine~Upload image~Importer une image~Bild hochladen
La tua immagine~Your image~Votre image~Dein Bild
Esterno / giardino~Outdoors / garden~Extérieur / jardin~Außen / Garten
Psycho è stato aggiornato~Psycho has been updated~Psycho a été mis à jour~Psycho wurde aktualisiert
Riavvia Home Assistant per completare l’aggiornamento~Restart Home Assistant to finish the update~Redémarrez Home Assistant pour terminer la mise à jour~Starten Sie Home Assistant neu, um das Update abzuschließen
Ricarica~Reload~Recharger~Neu laden
Ci sono entità nuove~There are new entities~Il y a de nouvelles entités~Es gibt neue Entitäten
Vedi~View~Voir~Ansehen
Temperatura fuori~Outside temperature~Température extérieure~Außentemperatur
Umidità fuori~Outside humidity~Humidité extérieure~Außenluftfeuchtigkeit
Temperatura in casa~Indoor temperature~Température intérieure~Innentemperatur
Umidità in casa~Indoor humidity~Humidité intérieure~Innenluftfeuchtigkeit
Aggiungi entità alle stanze~Add entities to rooms~Ajouter des entités aux pièces~Entitäten zu Räumen hinzufügen
Entità nuove trovate~New entities found~Nouvelles entités trouvées~Neue Entitäten gefunden
Aggiungi alle stanze~Add to rooms~Ajouter aux pièces~Zu Räumen hinzufügen
Vengono aggiunte solo quelle selezionate. Tocca per sceglierle.~Only the selected ones are added. Tap to choose.~Seules les entités sélectionnées sont ajoutées. Touchez pour choisir.~Nur die ausgewählten werden hinzugefügt. Zum Auswählen tippen.
Escluse in precedenza~Previously left out~Écartées auparavant~Zuvor ausgeschlossen
Mostra anche le escluse in precedenza~Also show the ones left out before~Afficher aussi les entités écartées~Auch die ausgeschlossenen anzeigen
Non c'è niente da aggiungere.~There is nothing to add.~Il n'y a rien à ajouter.~Es gibt nichts hinzuzufügen.
Non ora~Not now~Pas maintenant~Nicht jetzt
Aggiungi le selezionate~Add selected~Ajouter la sélection~Ausgewählte hinzufügen
Casa~Home~Maison~Zuhause
Spento~Off~Éteint~Aus
Spenta~Off~Désactivée~Aus
Acceso~On~Allumé~An
Accesa~On~Activée~An
Economico~Saver~Éco~Sparen
Notte~Night~Nuit~Nacht
Mattina~Morning~Matin~Morgen
Via di casa~Away~Absent~Abwesend
Via~Away~Absent~Abwesend
Cucina~Kitchen~Cuisine~Küche
Comfort~Comfort~Confort~Komfort
Comfort Plus~Comfort Plus~Confort Plus~Komfort Plus
Comfort+~Comfort+~Confort+~Komfort+
Sera~Evening~Soirée~Abend
Mattinata~Late morning~Matinée~Vormittag
Pranzo~Lunch~Midi~Mittag
Pomeriggio~Afternoon~Après-midi~Nachmittag
Lunedì~Monday~Lundi~Montag
Martedì~Tuesday~Mardi~Dienstag
Mercoledì~Wednesday~Mercredi~Mittwoch
Giovedì~Thursday~Jeudi~Donnerstag
Venerdì~Friday~Vendredi~Freitag
Sabato~Saturday~Samedi~Samstag
Domenica~Sunday~Dimanche~Sonntag
Lun~Mon~Lun~Mo
Mar~Tue~Mar~Di
Mer~Wed~Mer~Mi
Gio~Thu~Jeu~Do
Ven~Fri~Ven~Fr
Sab~Sat~Sam~Sa
Dom~Sun~Dim~So
Lun–Ven~Mon–Fri~Lun–Ven~Mo–Fr
Sab–Dom~Sat–Sun~Sam–Dim~Sa–So
Tutti~All~Tous~Alle
Tutti i giorni~Every day~Tous les jours~Jeden Tag
gen~Jan~janv~Jan
feb~Feb~févr~Feb
mar~Mar~mars~Mär
apr~Apr~avr~Apr
mag~May~mai~Mai
giu~Jun~juin~Jun
lug~Jul~juil~Jul
ago~Aug~août~Aug
set~Sep~sept~Sep
ott~Oct~oct~Okt
nov~Nov~nov~Nov
dic~Dec~déc~Dez
Lavoro~Work~Travail~Arbeit
Tiepido~Mild~Tiède~Mild
mezza stag.~mid season~mi-saison~Übergang
Natale~Christmas~Noël~Weihnachten
Nome del nuovo programma (copia di "{}~Name of the new programme (copy of "{}~Nom du nouveau programme (copie de « {}~Name des neuen Programms (Kopie von „{}
Esiste già un programma "{}~There is already a programme "{}~Il existe déjà un programme « {}~Es gibt schon ein Programm „{}
Creato il programma "{}~Programme created "{}~Programme créé « {}~Programm erstellt „{}
Nuovo nome per "{}~New name for "{}~Nouveau nom pour « {}~Neuer Name für „{}
Non puoi eliminare l'unico programma~You can't delete the only programme~Impossible de supprimer le seul programme~Das einzige Programm kann nicht gelöscht werden
{}" è il programma attivo: scegline un altro prima di eliminarlo~{}" is the active programme: pick another one before deleting it~{} » est le programme actif : choisissez-en un autre avant de le supprimer~{}“ ist das aktive Programm: erst ein anderes wählen, dann löschen
Eliminare il programma "{}" con tutti i suoi orari e modalità?~Delete programme "{}" with all its times and modes?~Supprimer le programme « {} » avec tous ses horaires et modes ?~Programm „{}“ mit allen Zeiten und Modi löschen?
Nome della nuova modalità (gradi copiati da "{}~Name of the new mode (temperatures copied from "{}~Nom du nouveau mode (températures copiées de « {}~Name des neuen Modus (Temperaturen kopiert von „{}
Creata "{}": toccala sotto Modalità per usarla in questa fascia~Created "{}": tap it under Modes to use it in this slot~Créé « {} » : touchez-le sous Modes pour l'utiliser sur ce créneau~„{}“ erstellt: unter Modi antippen, um ihn in diesem Zeitfenster zu nutzen
Nuovo nome per la modalità "{}~New name for mode "{}~Nouveau nom pour le mode « {}~Neuer Name für den Modus „{}
Esiste già la modalità "{}~Mode already exists "{}~Le mode existe déjà « {}~Modus existiert schon „{}
Non puoi eliminare l'unica modalità~You can't delete the only mode~Impossible de supprimer le seul mode~Der einzige Modus kann nicht gelöscht werden
Eliminare la modalità "{}~Delete mode "{}~Supprimer le mode « {}~Modus löschen „{}
RISC.~HEAT.~CHAUF.~HEIZ.
RISC~HEAT~CHAUF~HEIZ
Modifiche annullate~Changes discarded~Modifications annulées~Änderungen verworfen
Il programma è stato cambiato altrove: premi Annulla e rifai la modifica~The programme was changed elsewhere: press Cancel and redo your edit~Le programme a été modifié ailleurs : appuyez sur Annuler et recommencez~Das Programm wurde woanders geändert: Abbrechen drücken und erneut ändern
Salvato~Saved~Enregistré~Gespeichert
Modifiche non salvate~Unsaved changes~Modifications non enregistrées~Nicht gespeicherte Änderungen
Nessuna modifica da salvare~Nothing to save~Rien à enregistrer~Nichts zu speichern
Salva~Save~Enregistrer~Speichern
Annulla~Cancel~Annuler~Abbrechen
Nessuna modifica: è già come quella salvata~No changes: same as the saved one~Aucun changement : identique à la version enregistrée~Keine Änderung: wie gespeichert
La prima fascia parte a mezzanotte~The first slot starts at midnight~Le premier créneau commence à minuit~Das erste Zeitfenster beginnt um Mitternacht
Fascia troppo corta (minimo 15 minuti)~Slot too short (15 minutes minimum)~Créneau trop court (15 minutes minimum)~Zeitfenster zu kurz (mind. 15 Minuten)
L'ultima fascia finisce a mezzanotte~The last slot ends at midnight~Le dernier créneau finit à minuit~Das letzte Zeitfenster endet um Mitternacht
Fascia troppo corta per dividerla~Slot too short to split~Créneau trop court pour le diviser~Zeitfenster zu kurz zum Teilen
Serve almeno una fascia~At least one slot is needed~Il faut au moins un créneau~Mindestens ein Zeitfenster nötig
Scegli almeno un giorno~Pick at least one day~Choisissez au moins un jour~Mindestens einen Tag wählen
replicata su {}~copied to {}~recopié sur {}~übertragen auf {}
Copiato su {}~Copied to {}~Copié sur {}~Kopiert auf {}
Prima premi Salva o Annulla~Press Save or Cancel first~Appuyez d'abord sur Enregistrer ou Annuler~Erst Speichern oder Abbrechen drücken
Nuovo programma~New programme~Nouveau programme~Neues Programm
Scrivi un nome~Type a name~Saisissez un nom~Namen eingeben
Il nome non può contenere |~The name can't contain |~Le nom ne peut pas contenir |~Der Name darf kein | enthalten
Esiste già un programma con questo nome~A programme with this name already exists~Un programme porte déjà ce nom~Ein Programm mit diesem Namen existiert schon
Il nome è uguale a quello di prima~Same name as before~Même nom qu'avant~Gleicher Name wie vorher
Esiste già una modalità con questo nome~A mode with this name already exists~Un mode porte déjà ce nom~Ein Modus mit diesem Namen existiert schon
Programma creato~Programme created~Programme créé~Programm erstellt
Programma duplicato: ora modifichi la copia~Programme duplicated: you're now editing the copy~Programme dupliqué : vous modifiez la copie~Programm dupliziert: du bearbeitest jetzt die Kopie
Modalità creata come copia di {}~Mode created as a copy of {}~Mode créé comme copie de {}~Modus als Kopie erstellt von {}
È il programma attivo: attiva prima un altro programma~It's the active programme: activate another one first~C'est le programme actif : activez-en un autre d'abord~Das ist das aktive Programm: erst ein anderes aktivieren
Serve almeno un programma~At least one programme is needed~Il faut au moins un programme~Mindestens ein Programm nötig
Programma eliminato~Programme deleted~Programme supprimé~Programm gelöscht
Non si può eliminare: è usata in {}~Can't delete: used in {}~Suppression impossible : utilisé dans {}~Löschen nicht möglich: verwendet in {}
Serve almeno una modalità~At least one mode is needed~Il faut au moins un mode~Mindestens ein Modus nötig
Modalità eliminata~Mode deleted~Mode supprimé~Modus gelöscht
non è usata in nessun orario~not used in any time slot~utilisé dans aucun horaire~in keinem Zeitfenster verwendet
Eliminare «{}»? Non si può annullare.~Delete "{}"? This can't be undone.~Supprimer « {} » ? Action irréversible.~„{}“ löschen? Nicht rückgängig zu machen.
Elimina~Delete~Supprimer~Löschen
Modifica programma~Edit programme~Modifier le programme~Programm bearbeiten
La programmazione automatica è spenta: il programma non sta comandando i termostati.~Automatic programming is off: the programme is not controlling the thermostats.~La programmation automatique est désactivée : le programme ne commande pas les thermostats.~Die Automatik ist aus: das Programm steuert die Thermostate nicht.
Nuovo~New~Nouveau~Neu
Nuova~New~Nouveau~Neu
Duplica~Duplicate~Dupliquer~Duplizieren
Rinomina~Rename~Renommer~Umbenennen
Nome del nuovo programma~Name of the new programme~Nom du nouveau programme~Name des neuen Programms
Nome della copia~Name of the copy~Nom de la copie~Name der Kopie
Nuovo nome~New name~Nouveau nom~Neuer Name
Programma~Programme~Programme~Programm
Programmi~Programmes~Programmes~Programme
Inizio~Start~Début~Beginn
Fine~End~Fin~Ende
Modalità~Mode~Mode~Modus
Temperature~Temperatures~Températures~Temperaturen
Temperature ·~Temperatures ·~Températures ·~Temperaturen ·
Valgono in tutti gli orari dove {}~They apply to every time slot where {}~Valables sur tous les créneaux où {}~Gelten für alle Zeitfenster, in denen {}
è usata:~is used:~est utilisé :~verwendet wird:
Replica questa fascia su~Copy this slot to~Recopier ce créneau sur~Zeitfenster übertragen auf
Replica su~Copy to~Recopier sur~Übertragen auf
+ Aggiungi fascia~+ Add slot~+ Ajouter un créneau~+ Zeitfenster
Elimina fascia~Delete slot~Supprimer le créneau~Zeitfenster löschen
Tocca un blocco della barra per cambiare orario, modalità o temperature.~Tap a block on the bar to change time, mode or temperatures.~Touchez un bloc de la barre pour changer l'horaire, le mode ou les températures.~Tippe auf einen Block, um Zeit, Modus oder Temperaturen zu ändern.
Modalità · tocca per le temperature~Modes · tap for temperatures~Modes · touchez pour les températures~Modi · antippen für Temperaturen
Copia~Copy~Copier~Kopieren
Mezzanotte non si sposta~Midnight can't be moved~Minuit ne se déplace pas~Mitternacht ist fest
Orari ·~Times ·~Horaires ·~Zeiten ·
Orari~Times~Horaires~Zeiten
non è usata di {}~not used on {}~non utilisé le {}~nicht verwendet am {}
Le modifiche valgono in tutti gli orari dove {}~Changes apply to every time slot where {}~Les changements valent pour tous les créneaux où {}~Änderungen gelten für alle Zeitfenster, in denen {}
Nessuna~None~Aucun~Keine
Nessuno~None~Aucun~Keiner
Bosco~Forest~Forêt~Wald
Lino~Linen~Lin~Leinen
Nebbia~Mist~Brume~Nebel
Argilla~Clay~Argile~Ton
Lampo~Bolt~Éclair~Blitz
Brace~Ember~Braise~Glut
Salvia~Sage~Sauge~Salbei
Pesca~Peach~Pêche~Pfirsich
Cielo~Sky~Ciel~Himmel
Fucsia~Fuchsia~Fuchsia~Fuchsia
Ciano~Cyan~Cyan~Cyan
Grafite~Graphite~Graphite~Graphit
Crema~Cream~Crème~Creme
Cacao chiaro~Light cocoa~Cacao clair~Heller Kakao
Cacao~Cocoa~Cacao~Kakao
Caffè~Coffee~Café~Kaffee
Vampiro~Vampire~Vampire~Vampir
Fiordo~Fjord~Fjord~Fjord
Fiordo Neve~Snow fjord~Fjord enneigé~Schneefjord
Passa allo scuro~Switch to dark~Passer au sombre~Zum dunklen Modus
Passa al chiaro~Switch to light~Passer au clair~Zum hellen Modus
Chiaro/scuro~Light/dark~Clair/sombre~Hell/Dunkel
Ottone notte~Brass night~Laiton nuit~Messing Nacht
Ottone~Brass~Laiton~Messing
Notte lino~Linen night~Nuit de lin~Leinennacht
Neon Notte~Neon night~Néon nuit~Neon Nacht
Neon Giorno~Neon day~Néon jour~Neon Tag
Retrò Scuro~Retro dark~Rétro sombre~Retro dunkel
Retrò Chiaro~Retro light~Rétro clair~Retro hell
Pino Rosato~Rosé pine~Pin rosé~Rosé-Kiefer
Alba Rosata~Rosy dawn~Aube rosée~Rosa Morgen
Sole Chiaro~Solar light~Solaire clair~Solar hell
Sole Scuro~Solar dark~Solaire sombre~Solar dunkel
Carbone~Charcoal~Charbon~Kohle
Foresta~Woodland~Sous-bois~Forst
Onda~Wave~Vague~Welle
Codice Scuro~Code dark~Code sombre~Code dunkel
Codice Chiaro~Code light~Code clair~Code hell
Domus Vetro~Glass Domus~Domus verre~Domus Glas
Eco Pastello~Eco pastel~Éco pastel~Eco Pastell
Salvia Minimal~Minimal sage~Sauge minimal~Salbei minimal
Robot Scuro~Dark robot~Robot sombre~Roboter dunkel
Connee Verde~Connee green~Connee vert~Connee Grün
Neumorfismo~Neumorphism~Neumorphisme~Neumorphismus
Aurora Vetro~Aurora glass~Aurore verre~Aurora Glas
Brutalista~Brutalist~Brutaliste~Brutalistisch
Argilla Soft~Soft clay~Argile douce~Weicher Ton
Material Tonale~Tonal material~Material tonal~Material tonal
Essenziale~Essential~Essentiel~Schlicht
Bolla~Bubble~Bulle~Blase
Morbido~Soft~Doux~Weich
Forma~Shape~Forme~Form
Dello stile~From the style~Celle du style~Vom Stil
Morbida~Soft~Douce~Weich
Tonda~Round~Ronde~Rund
Netta~Sharp~Nette~Eckig
Netto~Sharp~Net~Eckig
Riempimento~Fill~Remplissage~Füllung
Neutro~Neutral~Neutre~Neutral
Neutra~Neutral~Neutre~Neutral
Tinta~Tint~Teinte~Tönung
Pieno~Solid~Plein~Voll
Pulsanti e chip~Buttons and chips~Boutons et pastilles~Tasten und Chips
Pillola~Pill~Pilule~Pille
Densità~Density~Densité~Dichte
Compatta~Compact~Compacte~Kompakt
Ampia~Roomy~Aérée~Großzügig
Disposizione card~Card layout~Disposition des cartes~Kartenanordnung
Griglia~Grid~Grille~Raster
Righe~Rows~Lignes~Zeilen
3 colonne~3 columns~3 colonnes~3 Spalten
Slider luci~Light sliders~Curseurs lumière~Lichtregler
Alto~Tall~Haut~Hoch
Sottile~Thin~Fin~Dünn
Navigazione in alto~Top navigation~Navigation en haut~Navigation oben
Schede~Tabs~Onglets~Reiter
Icone~Icons~Icônes~Symbole
Sottolineate~Underlined~Soulignées~Unterstrichen
Solo parole~Words only~Texte seul~Nur Text
Barre e grafici~Bars and charts~Barres et graphiques~Balken und Diagramme
Classico~Classic~Classique~Klassisch
Segmentato~Segmented~Segmenté~Segmentiert
Bagliore~Glow~Halo~Leuchten
Colonne~Columns~Colonnes~Säulen
Gradini~Steps~Marches~Stufen
Banda~Band~Bandeau~Band
Testata~Header~En-tête~Kopfbereich
Immagine~Image~Image~Bild
Carattere~Font~Police~Schrift
Sistema~System~Système~System
Tipo di icone~Icon set~Type d'icônes~Symbolart
3D (attuali)~3D (current)~3D (actuelles)~3D (aktuell)
Elettrodomestici illustrati~Illustrated appliances~Électroménager illustré~Illustrierte Geräte
Google colorate~Google colour~Google couleur~Google farbig
Google monocromo~Google mono~Google monochrome~Google einfarbig
Emoji del telefono~Phone emoji~Émojis du téléphone~Handy-Emojis
Linea pulita~Clean line~Trait épuré~Klare Linie
Linea geometrica~Geometric line~Trait géométrique~Geometrische Linie
Geometrica~Geometric~Géométrique~Geometrisch
Icone delle stanze~Room icons~Icônes des pièces~Raumsymbole
Realistico 3D~Realistic 3D~3D réaliste~Realistisches 3D
Morbido (precedente)~Soft (previous)~Doux (précédent)~Weich (vorher)
Rilievo card~Card relief~Relief des cartes~Kartenrelief
Argilla (panciuto)~Clay (puffy)~Argile (bombé)~Ton (gewölbt)
Vetro~Glass~Verre~Glas
Brutale~Brutal~Brutal~Brutal
Tonale~Tonal~Tonal~Tonal
Filigrana sulle card~Card watermark~Filigrane des cartes~Wasserzeichen auf Karten
Leggera~Light~Léger~Leicht
Marcata~Strong~Marqué~Kräftig
Movimento~Motion~Mouvement~Bewegung
Animazioni attive~Animations on~Animations actives~Animationen an
Ferme~Still~Fixes~Still
Misuratori~Gauges~Jauges~Anzeigen
Quadrante~Dial~Cadran~Zifferblatt
Anello pieno~Full ring~Anneau plein~Voller Ring
Anello sottile~Thin ring~Anneau fin~Dünner Ring
Liquido~Liquid~Liquide~Flüssig
Cornice~Frame~Cadre~Rahmen
A tutto schermo~Full screen~Plein écran~Vollbild
Flottante~Floating~Flottant~Schwebend
Accento~Accent~Accent~Akzent
Della palette~From the palette~De la palette~Aus der Palette
Rosa~Pink~Rose~Rosa
Arancio~Orange~Orange~Orange
Ambra~Amber~Ambre~Bernstein
Verde~Green~Vert~Grün
Acqua~Aqua~Aqua~Aqua
Blu~Blue~Bleu~Blau
Viola~Purple~Violet~Violett
Lampone~Raspberry~Framboise~Himbeere
Ghiaccio~Ice~Glace~Eis
Terra~Earth~Terre~Erde
Sole~Sun~Soleil~Sonne
Pastello~Pastel~Pastel~Pastell
Smeraldo~Emerald~Émeraude~Smaragd
Stanze~Rooms~Pièces~Räume
Le stanze~The rooms~Les pièces~Die Räume
Luci~Lights~Lumières~Licht
Riscaldamento~Heating~Chauffage~Heizung
Grafici~Charts~Graphiques~Diagramme
Stanze e menu: cambiano Forma, Riempimento, Densità, Disposizione, Navigazione, Icone, Filigrana, Carattere~Rooms and menu: affected by Shape, Fill, Density, Layout, Navigation, Icons, Watermark, Font~Pièces et menu : Forme, Remplissage, Densité, Disposition, Navigation, Icônes, Filigrane, Police~Räume und Menü: Form, Füllung, Dichte, Anordnung, Navigation, Symbole, Wasserzeichen, Schrift
Luci e dispositivi: cambiano Disposizione, Slider luci, Forma, Riempimento, Icone~Lights and devices: affected by Layout, Light sliders, Shape, Fill, Icons~Lumières et appareils : Disposition, Curseurs, Forme, Remplissage, Icônes~Licht und Geräte: Anordnung, Lichtregler, Form, Füllung, Symbole
Riscaldamento: cambiano Forma, Riempimento, Pulsanti, Densità~Heating: affected by Shape, Fill, Buttons, Density~Chauffage : Forme, Remplissage, Boutons, Densité~Heizung: Form, Füllung, Tasten, Dichte
Grafici: cambiano Barre e grafici, Misuratori (anche la curva delle temperature)~Charts: affected by Bars and charts, Gauges (also the temperature curve)~Graphiques : Barres et graphiques, Jauges (aussi la courbe des températures)~Diagramme: Balken, Anzeigen (auch die Temperaturkurve)
Camera~Bedroom~Chambre~Schlafzimmer
Cameretta~Kids' room~Chambre d'enfant~Kinderzimmer
Bagno~Bathroom~Salle de bain~Bad
Bagnetto~Small bathroom~Salle d'eau~Gästebad
Lavanderia / bagnetto~Laundry / small bathroom~Buanderie / salle d'eau~Waschraum / Gästebad
Vespa~Scooter~Scooter~Roller
Palestra~Gym~Salle de sport~Fitnessraum
Rifai le scelte automatiche di stanze e dispositivi~Redo the automatic room and device choices~Refaire les choix automatiques des pièces et appareils~Automatische Auswahl der Räume und Geräte wiederholen
Schermo~Screen~Écran~Bildschirm
Vista~View~Affichage~Ansicht
Automatica~Automatic~Automatique~Automatisch
Automatiche~Automatic~Automatiques~Automatisch
Seconda colonna~Second column~Deuxième colonne~Zweite Spalte
Terza colonna~Third column~Troisième colonne~Dritte Spalte
La scelta vale solo per questo dispositivo.~This choice applies to this device only.~Ce choix ne vaut que pour cet appareil.~Diese Wahl gilt nur für dieses Gerät.
Offline~Offline~Hors ligne~Offline
tutto online~all online~tout en ligne~alles online
Aperte~Open~Ouverts~Offen
Valvole che scaldano~Heating valves~Vannes qui chauffent~Heizende Ventile
nessuna sta scaldando~none is heating~aucune ne chauffe~keines heizt
Riscaldamento a riposo~Heating idle~Chauffage au repos~Heizung ruht
nessuna zona sta scaldando~no zone is heating~aucune zone ne chauffe~keine Zone heizt
1 valvola scalda~1 valve heating~1 vanne chauffe~1 Ventil heizt
Luci accese~Lights on~Lumières allumées~Lichter an
Elettrodomestici in funzione~Appliances running~Appareils en marche~Geräte in Betrieb
Dispositivi e altro~Devices and more~Appareils et plus~Geräte und mehr
Stanza~Room~Pièce~Raum
Stanza in colonna~Room in column~Pièce en colonne~Raum in der Spalte
Quale stanza vuoi in questa colonna?~Which room do you want in this column?~Quelle pièce voulez-vous dans cette colonne ?~Welchen Raum möchten Sie in dieser Spalte?
Tutto spento~Everything is off~Tout est éteint~Alles ist aus
Piante~Plants~Plantes~Pflanzen
Ingresso~Entrance~Entrée~Eingang
Ripostiglio~Storage~Débarras~Abstellraum
Cantina~Cellar~Cave~Keller
Soggiorno~Living room~Séjour~Wohnzimmer
Salotto~Lounge~Salon~Wohnzimmer
Dispositivi, piante, clima e ciabatta~Devices, plants, climate and power strip~Appareils, plantes, climat et multiprise~Geräte, Pflanzen, Klima und Steckdosenleiste
Apri o chiudi le prese~Show or hide the sockets~Afficher ou masquer les prises~Steckdosen ein-/ausblenden
Modifica disposizione~Edit layout~Modifier la disposition~Anordnung bearbeiten
Modifica layout~Edit layout~Modifier la disposition~Layout bearbeiten
Ripristina ordine~Reset order~Rétablir l'ordre~Reihenfolge zurücksetzen
Indietro~Back~Retour~Zurück
Indietro di un passo~Undo one step~Annuler d'un pas~Einen Schritt zurück
Azzera pagina~Reset page~Réinitialiser la page~Seite zurücksetzen
Ripristina tutto~Reset everything~Tout réinitialiser~Alles zurücksetzen
Ripristina~Reset~Réinitialiser~Zurücksetzen
Sicuro?~Sure?~Sûr ?~Sicher?
In funzione~Running~En marche~In Betrieb
piante esotiche~exotic plants~plantes exotiques~exotische Pflanzen
luci accese~lights on~lumières allumées~Lichter an
luci spente~lights off~lumières éteintes~Lichter aus
{} luci accese~{} lights on~{} lumières allumées~{} Lichter an
1 luce accesa~1 light on~1 lumière allumée~1 Licht an
Aspetto e personalizzazione~Look and personalisation~Apparence et personnalisation~Aussehen und Anpassung
Aspetto~Look~Apparence~Aussehen
personalizza tutto~customise everything~tout personnaliser~alles anpassen
Buongiorno~Good morning~Bonjour~Guten Morgen
Buon pomeriggio~Good afternoon~Bon après-midi~Guten Tag
Buonasera~Good evening~Bonsoir~Guten Abend
Casa tua, al caldo~Your home, warm~Chez vous, au chaud~Dein Zuhause, schön warm
Casa tua~Your home~Chez vous~Dein Zuhause
La tua casa~Your home~Votre maison~Dein Zuhause
nessuna zona scalda~no zone heating~aucune zone ne chauffe~keine Zone heizt
1 zona scalda~1 zone heating~1 zone chauffe~1 Zone heizt
{} zone scaldano~{} zones heating~{} zones chauffent~{} Zonen heizen
zone scaldano~zones heating~zones chauffent~Zonen heizen
nessuna valvola scalda~no valve heating~aucune vanne ne chauffe~kein Ventil heizt
tutte spente~all off~tout éteint~alle aus
1 con luci accese~1 with lights on~1 avec lumières allumées~1 mit Licht an
{} con luci accese~{} with lights on~{} avec lumières allumées~{} mit Licht an
con luci accese~with lights on~avec lumières allumées~mit Licht an
1 finestra aperta~1 window open~1 fenêtre ouverte~1 Fenster offen
{} finestre aperte~{} windows open~{} fenêtres ouvertes~{} Fenster offen
finestre aperte~windows open~fenêtres ouvertes~Fenster offen
accesa dalle~on since~allumé depuis~an seit
{} valvole scaldano~{} valves heating~{} vannes chauffent~{} Ventile heizen
temperatura~temperature~température~Temperatur
accesa dalle {}~on since {}~allumé depuis {}~an seit {}
accesa da~on for~allumé depuis~an seit
accesa da {}~on for {}~allumé depuis {}~an seit {}
oggi accesa~on today~aujourd'hui~heute an
oggi consumo~used today~conso du jour~heute verbraucht
oggi~today~aujourd'hui~heute
non disponibile~unavailable~indisponible~nicht verfügbar
in funzione~running~en marche~läuft
in standby~standby~en veille~Standby
ultima accensione {}~last on {}~dernier allumage {}~zuletzt an {}
ultima accensione~last on~dernier allumage~zuletzt an
Chiuso~Closed~Fermé~Geschlossen
Chiusa~Closed~Fermée~Geschlossen
Aperto~Open~Ouvert~Offen
Aperta~Open~Ouverte~Offen
mai in 60 gg~never in 60 days~jamais en 60 j~nie in 60 Tagen
velocità giù~speed down~vitesse −~langsamer
velocità su~speed up~vitesse +~schneller
Ciabatta~Power strip~Multiprise~Steckdosenleiste
{} su {} accese{}~{} of {} on{}~{} sur {} allumées{}~{} von {} an{}
{} su {} accese~{} of {} on~{} sur {} allumées~{} von {} an
oltre 24 h~over 24 h~plus de 24 h~über 24 h
Termostato~Thermostat~Thermostat~Thermostat
tra poco pausa~pausing soon~pause imminente~Pause in Kürze
in pausa, verifica~paused, checking~en pause, vérification~pausiert, Prüfung
valvola in pausa~valve paused~vanne en pause~Ventil pausiert
valvola chiusa~valve closed~vanne fermée~Ventil zu
valvola aperta~valve open~vanne ouverte~Ventil offen
sensore sospetto~suspicious sensor~capteur suspect~Sensor verdächtig
scaldo~heating~je chauffe~heize
finestra ignorata~window ignored~fenêtre ignorée~Fenster ignoriert
sta scaldando~heating~chauffe~heizt
sotto obiettivo, in attesa~below target, waiting~sous la consigne, en attente~unter Soll, wartet
in temperatura~at temperature~à température~auf Temperatur
1 ora · {}°~1 hour · {}°~1 heure · {}°~1 Stunde · {}°
1 ora~1 hour~1 heure~1 Stunde
già a {}°~already at {}°~déjà à {}°~schon {}°
fino a {}°~up to {}°~jusqu'à {}°~bis {}°
fino a…~until…~jusqu'à…~bis…
meno mezzo grado~half a degree less~un demi-degré de moins~ein halbes Grad weniger
più mezzo grado~half a degree more~un demi-degré de plus~ein halbes Grad mehr
umidità {} %~humidity {} %~humidité {} %~Feuchte {} %
umidità~humidity~humidité~Feuchte
Umidità~Humidity~Humidité~Feuchtigkeit
scalda sotto~heats below~chauffe sous~heizt unter
raffresca sopra~cools above~refroidit au-dessus~kühlt über
manuale fino alle {}~manual until {}~manuel jusqu'à {}~manuell bis {}
da programma~from programme~du programme~laut Programm
programma {}~programme {}~programme {}~Programm {}
programma~programme~programme~Programm
spegni~off~éteindre~aus
Riattiva la pausa finestra~Re-enable window pause~Réactiver la pause fenêtre~Fensterpause wieder an
Scalda comunque~Heat anyway~Chauffer quand même~Trotzdem heizen
Valvole~Valves~Vannes~Ventile
Relè caldaia~Boiler relay~Relais chaudière~Kesselrelais
offline~offline~hors ligne~offline
tutte chiuse~all closed~toutes fermées~alle zu
stato sconosciuto~unknown state~état inconnu~Status unbekannt
caldaia accesa~boiler on~chaudière allumée~Kessel an
caldaia spenta~boiler off~chaudière éteinte~Kessel aus
caldaia oggi~boiler today~chaudière du jour~Kessel heute
caldaia~boiler~chaudière~Kessel
Gas riscaldamento~Heating gas~Gaz chauffage~Heizgas
gas oggi~gas today~gaz du jour~Gas heute
Stanze del mese~Rooms this month~Pièces du mois~Räume im Monat
Ultimi 14 giorni~Last 14 days~14 derniers jours~Letzte 14 Tage
Mesi precedenti~Previous months~Mois précédents~Vormonate
Settimana~Week~Semaine~Woche
Stagione~Season~Saison~Saison
Mese~Month~Mois~Monat
nessun dato~no data~aucune donnée~keine Daten
obiettivo~target~consigne~Soll
obiettivo · ora~target · now~consigne · actuel~Soll · jetzt
ora~now~actuel~jetzt
adesso~now~maintenant~jetzt
luminosità~brightness~luminosité~Helligkeit
solo accensione~on/off only~marche/arrêt seul~nur Ein/Aus
Dispositivi~Devices~Appareils~Geräte
Elettrodomestici~Appliances~Électroménager~Haushaltsgeräte
TV, Alexa e audio~TV, Alexa and audio~TV, Alexa et audio~TV, Alexa und Audio
Aperture~Openings~Ouvertures~Öffnungen
Altro~Other~Autre~Sonstiges
Spegni la stanza~Turn the room off~Éteindre la pièce~Raum ausschalten
tocca per avviare~tap to start~toucher pour lancer~zum Starten tippen
in attesa~waiting~en attente~wartet
alla base~docked~à la base~in der Station
sta pulendo~cleaning~nettoie~saugt
in riproduzione~playing~lecture en cours~spielt
in pausa~paused~en pause~pausiert
volume {}~volume {}~volume {}~Lautstärke {}
accendi o spegni~turn on or off~allumer ou éteindre~ein- oder ausschalten
riproduci o pausa~play or pause~lecture ou pause~Wiedergabe/Pause
volume giù~volume down~volume −~leiser
volume su~volume up~volume +~lauter
nessun dato in questo periodo~no data in this period~aucune donnée sur la période~keine Daten in diesem Zeitraum
non attivo~not active~inactif~nicht aktiv
(non attivo)~(not active)~(inactif)~(nicht aktiv)
a casa~at home~à la maison~zu Hause
carico lo storico…~loading history…~chargement de l'historique…~Verlauf wird geladen…
tempo aperto~time open~temps ouvert~Zeit offen
tempo acceso~time on~temps allumé~Einschaltdauer
nessun cambio in questo periodo~no changes in this period~aucun changement sur la période~keine Änderung in diesem Zeitraum
Impostazioni in Home Assistant~Settings in Home Assistant~Réglages dans Home Assistant~Einstellungen in Home Assistant
24 ore~24 hours~24 heures~24 Stunden
7 giorni~7 days~7 jours~7 Tage
60 giorni~60 days~60 jours~60 Tage
Varchi~Doors & windows~Accès~Öffnungen
tutto chiuso~all closed~tout fermé~alles zu
1 aperto~1 open~1 ouvert~1 offen
{} aperti~{} open~{} ouverts~{} offen
Batterie~Batteries~Piles~Batterien
nessuna al 30% o meno~none at 30% or less~aucune à 30 % ou moins~keine bei 30 % oder weniger
1 al 30% o meno~1 at 30% or less~1 à 30 % ou moins~1 bei 30 % oder weniger
{} al 30% o meno~{} at 30% or less~{} à 30 % ou moins~{} bei 30 % oder weniger
al 30% o meno~at 30% or less~à 30 % ou moins~bei 30 % oder weniger
da cambiare~replace~à changer~wechseln
in calo~going down~en baisse~sinkend
a posto~fine~OK~in Ordnung
orari e temperature~times and temperatures~horaires et températures~Zeiten und Temperaturen
carico l'editor…~loading editor…~chargement de l'éditeur…~Editor wird geladen…
carico il programma…~loading programme…~chargement du programme…~Programm wird geladen…
Pom.~Aft.~Apr.~Nachm.
Matt.~Morn.~Mat.~Morg.
Temperature per stanza~Temperatures by room~Températures par pièce~Temperaturen je Raum
Programmazione automatica~Automatic programming~Programmation automatique~Automatik
Modifica programma, fasce e temperature~Edit programme, slots and temperatures~Modifier programme, créneaux et températures~Programm, Zeitfenster und Temperaturen bearbeiten
Fascia {} {}–{} · cambia adesso, fino al prossimo orario~Slot {} {}–{} · switches now, until the next time~Créneau {} {}–{} · change maintenant, jusqu'au prochain horaire~Fenster {} {}–{} · wechselt jetzt, bis zur nächsten Zeit
cambia adesso, fino al prossimo orario~switches now, until the next time~change maintenant, jusqu'au prochain horaire~wechselt jetzt, bis zur nächsten Zeit
Fascia {}~Slot {}~Créneau {}~Fenster {}
movimento adesso~motion now~mouvement en cours~Bewegung jetzt
nessun movimento~no motion~aucun mouvement~keine Bewegung
Telecamere~Cameras~Caméras~Kameras
nessuna accesa~none on~aucune allumée~keine an
1 accesa~1 on~1 allumée~1 an
{} accese~{} on~{} allumées~{} an
1 acceso~1 on~1 allumé~1 an
{} accesi~{} on~{} allumés~{} an
Spegni tutte le luci~Turn all lights off~Éteindre toutes les lumières~Alle Lichter aus
Interruttori~Switches~Interrupteurs~Schalter
Ventilatori~Fans~Ventilateurs~Ventilatoren
Orari e temperature della settimana~Weekly times and temperatures~Horaires et températures de la semaine~Wochenzeiten und Temperaturen
Modifica stanze e dispositivi~Edit rooms and devices~Modifier pièces et appareils~Räume und Geräte bearbeiten
24 h fa~24 h ago~il y a 24 h~vor 24 h
12 h fa~12 h ago~il y a 12 h~vor 12 h
Divano~Sofa~Canapé~Sofa
Plafoniera~Ceiling light~Plafonnier~Deckenleuchte
Soffitto~Ceiling~Plafond~Decke
Comodino~Bedside~Chevet~Nachttisch
Placca~Wall switch~Interrupteur mural~Wandschalter
Presa TV~TV socket~Prise TV~TV-Steckdose
Carica~Charging~Charge~Laden
Disco~Disk~Disque~Datenträger
Sblocca~Unlock~Déverrouiller~Entsperren
📌 Fissa~📌 Lock~📌 Verrouiller~📌 Fixieren
Arrotondamento di card e riquadri.~Corner rounding of cards and boxes.~Arrondi des cartes et des cadres.~Eckenrundung der Karten.
Come si colorano le card accese: sfondo neutro, tinta leggera o colore pieno.~How active cards are coloured: neutral, light tint or solid.~Couleur des cartes actives : neutre, teinte légère ou pleine.~Farbe aktiver Karten: neutral, leicht getönt oder voll.
Forma dei pulsanti (Acceso, +2°, fino a…).~Button shape (On, +2°, until…).~Forme des boutons (Allumé, +2°, jusqu'à…).~Tastenform (An, +2°, bis…).
Spazio dentro le card.~Space inside the cards.~Espace dans les cartes.~Abstand in den Karten.
Come sono disposte stanze, luci e dispositivi. Compatta mette 3 card per riga.~How rooms, lights and devices are arranged. Compact puts 3 cards per row.~Disposition des pièces, lumières et appareils. Compacte : 3 cartes par ligne.~Anordnung von Räumen, Licht und Geräten. Kompakt: 3 Karten pro Zeile.
Dove sta lo slider della luminosità nelle card luci.~Where the brightness slider sits on light cards.~Position du curseur de luminosité sur les cartes.~Position des Helligkeitsreglers auf Lichtkarten.
Aspetto dei tasti rapidi in alto (Presenza, Allarme…).~Look of the quick buttons at the top (Presence, Alarm…).~Aspect des boutons rapides en haut (Présence, Alarme…).~Aussehen der Schnelltasten oben (Anwesenheit, Alarm…).
Stile di barre e curva delle temperature.~Style of bars and temperature curve.~Style des barres et de la courbe des températures.~Stil der Balken und Temperaturkurve.
Foto in cima alla Home. Non è in anteprima: si vede nella Home.~Photo at the top of Home. Not previewed: you'll see it on Home.~Photo en haut de l'accueil. Pas d'aperçu : visible sur l'accueil.~Foto oben auf der Startseite. Keine Vorschau: dort sichtbar.
Carattere dei testi.~Text font.~Police des textes.~Schriftart.
Icone di stanze, luci e menu. Le foto delle lampade Hue restano foto.~Icons for rooms, lights and menu. Hue lamp photos stay photos.~Icônes des pièces, lumières et menu. Les photos des lampes Hue restent des photos.~Symbole für Räume, Licht und Menü. Hue-Lampenfotos bleiben Fotos.
Disegno sfumato sul fondo delle card.~Faded drawing behind the cards.~Dessin estompé en fond de carte.~Blasses Motiv im Kartenhintergrund.
Animazioni attive o ferme.~Animations on or off.~Animations actives ou fixes.~Animationen an oder aus.
Forma dei misuratori circolari della pagina Sistema.~Shape of the round gauges on the System page.~Forme des jauges rondes de la page Système.~Form der Rundanzeigen auf der Systemseite.
Cornice della pagina. Non è in anteprima: si vede sulla pagina.~Page frame. Not previewed: you'll see it on the page.~Cadre de la page. Pas d'aperçu : visible sur la page.~Seitenrahmen. Keine Vorschau: auf der Seite sichtbar.
Colore principale al posto di quello della palette.~Main colour instead of the palette one.~Couleur principale à la place de celle de la palette.~Hauptfarbe statt der Palettenfarbe.
Look pronti~Ready-made looks~Looks prêts~Fertige Looks
Layout e foto~Layout and photo~Mise en page et photo~Layout und Foto
2 colonne~2 columns~2 colonnes~2 Spalten
Foto sì~Photo on~Photo oui~Foto an
Foto no~Photo off~Sans photo~Foto aus
Stile card~Card style~Style des cartes~Kartenstil
Colore libero~Custom colour~Couleur libre~Eigene Farbe
Applica~Apply~Appliquer~Anwenden
Tocca ancora~Tap again~Touchez encore~Nochmal tippen
non risponde~not responding~ne répond pas~antwortet nicht
In corso…~Working…~En cours…~Läuft…
Non riuscito:~Failed:~Échec :~Fehlgeschlagen:
Non riuscito~Failed~Échec~Fehlgeschlagen
Applicato ✓~Applied ✓~Appliqué ✓~Angewendet ✓
Ripristinato ✓~Restored ✓~Rétabli ✓~Zurückgesetzt ✓
Chiudi~Close~Fermer~Schließen
Menu~Menu~Menu~Menü
Quali stanze?~Which rooms?~Quelles pièces ?~Welche Räume?
Extra~Extras~Extras~Extras
Come ti salutiamo, che foto vuoi in alto e quali sensori usare. Puoi lasciare tutto com'è.~How to greet you, which photo goes on top and which sensors to use. You can leave everything as it is.~Comment vous saluer, quelle photo en haut et quels capteurs utiliser. Vous pouvez tout laisser tel quel.~Wie wir dich begrüßen, welches Foto oben steht und welche Sensoren genutzt werden. Du kannst alles so lassen.
Accendi le stanze da mostrare, mettile in ordine con le frecce e scegli il disegno.~Switch on the rooms to show, order them with the arrows and pick a picture.~Activez les pièces à afficher, classez-les avec les flèches et choisissez le dessin.~Räume zum Anzeigen einschalten, mit den Pfeilen ordnen und ein Bild wählen.
Quello che è colorato comparirà in Psycho. Tocca per aggiungere o togliere.~Highlighted items will appear in Psycho. Tap to add or remove.~Les éléments colorés apparaîtront dans Psycho. Touchez pour ajouter ou retirer.~Farbig markierte Elemente erscheinen in Psycho. Tippen zum Hinzufügen oder Entfernen.
Telecamere e batterie. Il tema lo scegli dopo, da "Aspetto e personalizzazione".~Cameras and batteries. You pick the theme later, in "Look and personalisation".~Caméras et piles. Le thème se choisit ensuite, dans « Apparence et personnalisation ».~Kameras und Batterien. Das Design wählst du später unter „Aussehen und Anpassung“.
Temperatura~Temperature~Température~Temperatur
Temperatura impostata~Set temperature~Consigne~Solltemperatur
Avviso finestra~Window warning~Alerte fenêtre~Fensterwarnung
Tasto luci~Light button~Bouton lumière~Lichttaste
Serve un amministratore.~An administrator is required.~Un administrateur est requis.~Administrator erforderlich.
Salvataggio non riuscito:~Saving failed:~Échec de l'enregistrement :~Speichern fehlgeschlagen:
Carico…~Loading…~Chargement…~Lädt…
Psycho non risponde: {}~Psycho is not responding: {}~Psycho ne répond pas : {}~Psycho antwortet nicht: {}
La guida va completata da un amministratore.~The setup must be completed by an administrator.~La configuration doit être faite par un administrateur.~Die Einrichtung muss ein Administrator abschließen.
Avanti~Next~Suivant~Weiter
Inizia~Start~Commencer~Los geht's
Nome nel saluto~Name in the greeting~Prénom dans le message d'accueil~Name in der Begrüßung
Foto in alto (facoltativa)~Header photo (optional)~Photo en haut (facultative)~Foto oben (optional)
Meteo~Weather~Météo~Wetter
Qualità dell'aria (PM2.5)~Air quality (PM2.5)~Qualité de l'air (PM2.5)~Luftqualität (PM2.5)
Togli~Remove~Retirer~Entfernen
Disegno~Picture~Dessin~Bild
{} entità~{} entities~{} entités~{} Entitäten
Non ci sono aree. Creale in Impostazioni → Aree, etichette e zone, poi riapri Psycho.~There are no areas. Create them in Settings → Areas, labels & zones, then reopen Psycho.~Aucune pièce. Créez-les dans Paramètres → Pièces, étiquettes et zones, puis rouvrez Psycho.~Keine Bereiche. Lege sie unter Einstellungen → Bereiche, Labels & Zonen an und öffne Psycho neu.
Nessuna stanza scelta.~No room selected.~Aucune pièce choisie.~Kein Raum gewählt.
Stanza {} di {}~Room {} of {}~Pièce {} sur {}~Raum {} von {}
Interruttori delle luci~Light switches~Interrupteurs des lumières~Lichtschalter
Porte e finestre~Doors and windows~Portes et fenêtres~Türen und Fenster
Altre entità della stanza~Other entities in the room~Autres entités de la pièce~Weitere Entitäten im Raum
Icone in più sulla card~Extra icons on the card~Icônes en plus sur la carte~Zusätzliche Symbole auf der Karte
Cosa si vede sulla card~What the card shows~Ce que montre la carte~Was die Karte zeigt
Questa stanza non ha entità: assegnale in Home Assistant.~This room has no entities: assign them in Home Assistant.~Cette pièce n'a pas d'entités : attribuez-les dans Home Assistant.~Dieser Raum hat keine Entitäten: in Home Assistant zuweisen.
Stanza dopo~Next room~Pièce suivante~Nächster Raum
Batterie scariche~Low batteries~Piles faibles~Schwache Batterien
Crea la mia casa~Create my home~Créer ma maison~Mein Zuhause erstellen
Passo {} di {}~Step {} of {}~Étape {} sur {}~Schritt {} von {}
Lingua~Language~Langue~Sprache
Come in Home Assistant~Same as Home Assistant~Comme Home Assistant~Wie in Home Assistant
Caldaia a gas (facoltativo)~Gas boiler (optional)~Chaudière à gaz (facultatif)~Gasheizung (optional)
Consumo caldaia (Smc/ora)~Boiler use (Sm³/hour)~Consommation chaudière (Sm³/heure)~Verbrauch Kessel (Sm³/Stunde)
Prezzo del gas (€/Smc)~Gas price (€/Sm³)~Prix du gaz (€/Sm³)~Gaspreis (€/Sm³)
Servono per stimare gas e spesa. Lascia vuoto se non ti serve.~Used to estimate gas and cost. Leave empty if you don't need it.~Pour estimer gaz et dépense. Laissez vide si inutile.~Zur Schätzung von Gas und Kosten. Leer lassen, wenn nicht nötig.
Buongiorno {}~Good morning {}~Bonjour {}~Guten Morgen {}
Buon pomeriggio {}~Good afternoon {}~Bon après-midi {}~Guten Tag {}
Buonasera {}~Good evening {}~Bonsoir {}~Guten Abend {}
fuori~outside~dehors~draußen
casa~home~maison~Haus
luci~lights~lumières~Lichter
zona~zone~zone~Zone
zone~zones~zones~Zonen
accesi~on~allumés~an
aperto~open~ouvert~offen
aperte~open~ouvertes~offen
{} aperte~{} open~{} ouvertes~{} offen
chiusa~closed~fermée~zu
aperta~open~ouverte~offen
scarica~low~faible~leer
scariche~low~faibles~leer
camere~cameras~caméras~Kameras
valvola~valve~vanne~Ventil
valvole~valves~vannes~Ventile
ferma~idle~à l'arrêt~inaktiv
stimato~estimated~estimé~geschätzt
mese~month~mois~Monat
stagione~season~saison~Saison
Fascia {} {}–{}~Slot {} {}–{}~Créneau {} {}–{}~Fenster {} {}–{}
● = programma attivo~● = active programme~● = programme actif~● = aktives Programm
{} ●~{} ●~{} ●~{} ●
Copia {} su~Copy {} to~Copier {} sur~{} kopieren auf
venerdì~Friday~vendredi~Freitag
lunedì~Monday~lundi~Montag
martedì~Tuesday~mardi~Dienstag
mercoledì~Wednesday~mercredi~Mittwoch
giovedì~Thursday~jeudi~Donnerstag
sabato~Saturday~samedi~Samstag
domenica~Sunday~dimanche~Sonntag
{} giorni~{} days~{} jours~{} Tage
{} replicata su {}~{} copied to {}~{} recopié sur {}~{} übertragen auf {}
spenta~off~éteint~aus
spento~off~éteint~aus
accesa~on~allumé~an
acceso~on~allumé~an
↶ Indietro~↶ Back~↶ Retour~↶ Zurück
☕ Offrimi un caffè~☕ Buy me a coffee~☕ Offrez-moi un café~☕ Spendier mir einen Kaffee
Vetro Frost~Frosted Glass~Verre givré~Milchglas
Utility Scuro~Dark Utility~Utilitaire sombre~Utility dunkel
Azzurro SOS~SOS Blue~Bleu SOS~SOS-Blau
Skeuo Viola~Skeuo Violet~Skeuo violet~Skeuo Violett
Salvia Eco~Eco Sage~Sauge éco~Eco Salbei
Menta Capsula~Mint Capsule~Capsule menthe~Minzkapsel
Gradiente Fresco~Fresh Gradient~Dégradé frais~Frischer Verlauf
Ebano Oro~Ebony Gold~Ébène et or~Ebenholz Gold
Domus Taupe~Taupe Domus~Domus taupe~Domus Taupe
Bento Chiaro~Light Bento~Bento clair~Bento hell
`;

export function psychoI18n(lang) {
  const col = {en:1, fr:2, de:3}[lang];
  const exact = new Map(), rules = [], done = new WeakMap(), cache = new Map();
  if (col) for (const line of DICT.split('\n')) {
    const p = line.split('~');
    if (p.length < 4) continue;
    if (!p[0].includes('{}')) exact.set(p[0], p[col]);
    else rules.push({n:p[0].replace(/\{\}/g, '').length, out:p[col],
      re:new RegExp('^' + p[0].split('{}').map(s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('(.*?)') + '$')});
  }
  rules.sort((a, b) => b.n - a.n);
  function one(s, depth) {
    if (exact.has(s)) return exact.get(s);
    for (const sep of [' · ', ' | ', ', ']) if (s.includes(sep)) {
      const parts = s.split(sep), out = parts.map(x => one(x, depth + 1));
      if (out.some((x, i) => x !== parts[i])) return out.join(sep);
    }
    if (s.startsWith('· ')) return '· ' + one(s.slice(2), depth + 1);
    if (depth < 4) for (const r of rules) {
      const m = s.match(r.re);
      if (m) { let i = 0; return r.out.replace(/\{\}/g, () => { const x = m[++i] ?? ''; return x ? one(x, depth + 1) : x; }); }
    }
    return s;
  }
  function tr(raw) {
    if (!col || !raw) return raw;
    let out = cache.get(raw);
    if (out === undefined) {
      const m = raw.match(/^(\s*)([\s\S]*?)(\s*)$/), core = m[2].replace(/\s+/g, ' ');
      const t = core ? one(core, 0) : core;
      out = t === core ? raw : m[1] + t + m[3];
      if (cache.size > 4000) cache.clear();
      cache.set(raw, out);
    }
    return out;
  }
  const ATTR = ['placeholder', 'title', 'aria-label'];
  function node(n) {
    if (n.nodeType === 3) {
      if (done.get(n) === n.nodeValue) return;
      const t = tr(n.nodeValue);
      done.set(n, t);
      if (t !== n.nodeValue) n.nodeValue = t;
    } else if (n.nodeType === 1 || n.nodeType === 11) {
      if (/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.nodeName) || n.dataset?.noi18n !== undefined) return;
      if (n.nodeType === 1) for (const a of ATTR) if (n.hasAttribute(a)) { const v = n.getAttribute(a), t = tr(v); if (t !== v) n.setAttribute(a, t); }
      for (const c of n.childNodes) node(c);
    }
  }
  return {tr, watch(root) {
    if (!col) return {disconnect() {}};
    node(root);
    const o = new MutationObserver(list => {
      for (const m of list) {
        if (m.type === 'characterData') node(m.target);
        else if (m.type === 'attributes') node(m.target);
        else m.addedNodes.forEach(node);
      }
    });
    o.observe(root, {subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:ATTR});
    return o;
  }};
}
