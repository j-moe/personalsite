/* ------------------------------------------------------------------
   Jacob Moe — site content
   Edit this file to add or change works. Each work needs:
     id (used in the URL, letters/digits/hyphens), title, year (display),
     sort (number, for ordering), formats (see FORMATS), role, places.
   Optional: platform, image, text, credits, episodes, venues, links, vimeo.
   ------------------------------------------------------------------ */

window.SITE = {
  name: "Jacob Moe",
  tagline: "Filmmaker, researcher and translator working with film, sound and archives in the Aegean & beyond.",
  email: "jacobtmoe@icloud.com",
  vimeoChannel: "https://vimeo.com/archipelagonetwork",
  url: "https://jacobmoe.net",        // your domain, no trailing slash. Used for links in search results and share cards.
  domain: "jacobmoe.net",
  audioBase: "https://audio.jacobmoe.net", // Cloudflare R2 bucket on a custom domain; audio entries use src: "r2/<file>.mp3"
  cfAnalytics: "90295cefe0a6434181d61831a5a11a3f", // Cloudflare Web Analytics token (cookieless); "" to turn off              // GitHub Pages serves the site on this domain (writes a CNAME file)
  showInterviews: false,               // interviews are kept in INTERVIEWS below but hidden from the public site
  sameAs: [                            // your profiles elsewhere, so search engines and AI tools can tell they are all you
    "https://www.linkedin.com/in/jacobtmoe/",
    "https://pro.europeana.eu/person/jacob-moe",
    "https://www.rchumanities.gr/en/fellows-2025/jacob-moe/",
    "https://wholelife.hkw.de/jacob-moe/index.html",
  ],
};

window.FORMATS = [
  { key: "film",        label: "Film" },
  { key: "sound",       label: "Sound" },
  { key: "exhibition",  label: "Exhibition" },
  { key: "programme",   label: "Programme" },
  { key: "production",  label: "Production" },
  { key: "research",    label: "Research" },
  { key: "text",        label: "Text" },
  { key: "translation", label: "Translation" },
];

window.WORKS = [

  /* ---------------- FILMS ---------------- */
  {
    id: "maritime-trades",
    title: "Maritime Trades of the Cyclades",
    year: "2023–25", sort: 2025.3,
    formats: ["film", "research"], role: "Director",
    places: ["Amorgos", "Koufonisia", "Paros", "Santorini", "Syros"], platform: "Archipelago Network",
    image: "img/maritime-trades.jpg",
    summary: "Eleven video portraits of fishers, boatbuilders, captains and historians.",
    text: [
      "A series of eleven video portraits recording the working knowledge of the Cyclades' maritime trades: wooden boatbuilding, small-scale fishing and seafaring. Interviews filmed at work sit beside photographs, slides and documents kept by the people filmed.",
      "The series is the core of Maritime Trades of the Cyclades, Archipelago Network's 2023–24 research project on five islands: Amorgos, Koufonisia, Paros, Santorini and Syros. The project also produced thousands of documentary photographs, dozens of hours of field and archival sound, 3D models of woodworking tools, more than 500 digitised archival photographs and documents, an open-access interactive map, and public programmes on each island. It was supported by the Ministry of Culture."
    ],
    showcase: "https://vimeo.com/showcase/10956899",
    credits: "Directed by Jacob Moe · Produced by Archipelago Network",
    episodes: [
      { title: "Ioannis Vasiliopoulos", dur: "10:33", image: "img/mt-vasiliopoulos.jpg", url: "https://vimeo.com/showcase/10956899?video=1063206524" },
      { title: "Anthi Arvaniti",        dur: "16:23", image: "img/mt-arvaniti.jpg", url: "https://vimeo.com/showcase/10956899?video=895824847" },
      { title: "Manolis Zisimopoulos",  dur: "11:22", image: "img/mt-zisimopoulos.jpg", url: "https://vimeo.com/showcase/10956899?video=895871012" },
      { title: "Nikolaos Vekris",       dur: "17:28", image: "img/mt-n-vekris.jpg", url: "https://vimeo.com/showcase/10956899?video=897180354" },
      { title: "Michalis Prasinos",     dur: "07:41", image: "img/mt-m-prasinos.jpg", url: "https://vimeo.com/showcase/10956899?video=897173373" },
      { title: "Kostas Prasinos",       dur: "11:20", image: "img/mt-k-prasinos.jpg", url: "https://vimeo.com/showcase/10956899?video=895839023" },
      { title: "Stathis Aliprantis",    dur: "16:42", image: "img/mt-aliprantis.jpg", url: "https://vimeo.com/showcase/10956899?video=895817412" },
      { title: "Ioannis Vekris",        dur: "09:31", image: "img/mt-i-vekris.jpg", url: "https://vimeo.com/showcase/10956899?video=1063199819" },
      { title: "Dimitris Skiadas",      dur: "13:44", image: "img/mt-skiadas.jpg", url: "https://vimeo.com/showcase/10956899?video=1033014275" },
      { title: "Lefteris Prasinos",     dur: "10:17", image: "img/mt-l-prasinos.jpg", url: "https://vimeo.com/showcase/10956899?video=1063203595" },
      { title: "Ioannis Carras",        dur: "15:33", image: "img/mt-carras.jpg", url: "https://vimeo.com/showcase/10956899?video=1063227366" },
    ],
    venues: [
      "PIOP Historical Archive, Athens — “Fishing in Greek Seas” forum, 21 Nov 2025",
      "Athens City Museum — screening and discussion, 9 May 2025",
      "Art Work Gallery / Setouchi Triennale, Tokyo — “Aegean Heritage in Transition”, Nov 2024",
    ],
    links: [{ label: "Watch the series on Vimeo (11 films)", url: "https://vimeo.com/showcase/10956899" }, 
      { label: "Virtual exhibition", url: "https://maritimetrades.archipelagonetwork.org/" },
    ],
  },
  {
    id: "potters-of-sifnos",
    title: "Potters of Sifnos",
    year: "2022–24", sort: 2024.2,
    formats: ["film", "research"], role: "Director, lead archival researcher",
    places: ["Sifnos"], platform: "Archipelago Network",
    image: "img/potters-of-sifnos.jpg",
    summary: "Thirteen video portraits of Sifnos's pottery workshops.",
    text: [
      "Interweaving observational footage, archival materials and in-depth interviews, thirteen video portraits trace the multigenerational histories and present activity of thirteen pottery workshops on Sifnos.",
      "The films belong to Pottery of Sifnos, an Archipelago Network research project under the auspices of the Ministry of Culture, made with the Sifnos Potters' Union and the working group for a Sifnos Pottery Museum. It digitised photographs, documents, films and music recordings from about 1943 to 1995, including the Cosmas Xenakis Crafts Collection, with contributions from Lydia Matthews and Ioanna Theocharopoulou."
    ],
    showcase: "https://vimeo.com/showcase/10792998",
    credits: "Directed by Jacob Moe · Produced by Archipelago Network",
    episodes: [
      { title: "Antonis & Giannis Atsonios", dur: "10:24", image: "img/ps-atsonios-ag.jpg", url: "https://vimeo.com/showcase/10792998?video=824682984" },
      { title: "Giannis Apostolidis",        dur: "10:32", image: "img/ps-apostolidis.jpg", url: "https://vimeo.com/showcase/10792998?video=839435799" },
      { title: "Nikos & Giannis Lembesis",   dur: "11:04", image: "img/ps-lembesis.jpg", url: "https://vimeo.com/showcase/10792998?video=824718197" },
      { title: "Giorgos Exylzes",            dur: "07:44", image: "img/ps-exylzes.jpg", url: "https://vimeo.com/showcase/10792998?video=835310512" },
      { title: "Antonis K. Kalogirou",       dur: "08:46", image: "img/ps-kalogirou-ak.jpg", url: "https://vimeo.com/showcase/10792998?video=824705886" },
      { title: "Georgios Atsonios",          dur: "11:43", image: "img/ps-atsonios-g.jpg", url: "https://vimeo.com/showcase/10792998?video=835324856" },
      { title: "Fratzeskos Lemonis",         dur: "12:07", image: "img/ps-lemonis-f.jpg", url: "https://vimeo.com/showcase/10792998?video=839969285" },
      { title: "Alexandros Lemonis",         dur: "08:01", image: "img/ps-lemonis-a.jpg", url: "https://vimeo.com/showcase/10792998?video=840157231" },
      { title: "Kostas Depastas",            dur: "14:12", image: "img/ps-depastas-k.jpg", url: "https://vimeo.com/showcase/10792998?video=839974574" },
      { title: "Antonis Z. Kalogirou",       dur: "11:04", image: "img/ps-kalogirou-az.jpg", url: "https://vimeo.com/showcase/10792998?video=839971637" },
      { title: "Giannis Podotas",            dur: "14:10", image: "img/ps-podotas.jpg", url: "https://vimeo.com/showcase/10792998?video=839456832" },
      { title: "Vasilis Depastas",           dur: "08:08", image: "img/ps-depastas-v.jpg", url: "https://vimeo.com/showcase/10792998?video=856859616" },
      { title: "Giannis Narlis",             dur: "09:25", image: "img/ps-narlis.jpg", url: "https://vimeo.com/showcase/10792998?video=839485552" },
    ],
    venues: [
      "Creative Sifnos, Bring Your Chair Festival, Artemonas — 16 Aug 2026",
      "British School at Athens — “Living Traditions, Evolving Crafts”, June 2024",
      "Soil Horizon exhibition, Sifnos — June 2024",
      "Premiere screenings, Sifnos — 2023",
    ],
    links: [{ label: "Watch the series on Vimeo (13 films)", url: "https://vimeo.com/showcase/10792998" }, 
      { label: "Europeana story", url: "https://www.europeana.eu/en/stories/pottery-of-sifnos" },
    ],
  },
  {
    id: "boatbuilding-on-syros",
    title: "Boatbuilding on Syros",
    year: "2021–22", sort: 2022.1,
    formats: ["film", "research"], role: "Director",
    places: ["Syros"], platform: "Archipelago Network",
    image: "img/boatbuilding-on-syros.jpg",
    summary: "Seven video portraits from the island's wooden boatyards.",
    text: [
      "Shot on location in November 2021, seven video portraits look at the lives, working environments and techniques of the boatbuilders continuing the tradition of wooden boatbuilding on Syros.",
      "The films are part of Boatbuilding on Syros Today, Archipelago Network's first project, which also digitised photographs, sketches and plans from six boatyards and workshops (1830s–2016) and commissioned a photo essay by Maurizio Borriello and an essay by Iris Lykourioti. The portraits were made with the Friends of the Museum of Aegean Boatbuilding and Maritime Crafts and also appear on woodenboats.gr."
    ],
    showcase: "https://vimeo.com/showcase/10793010",
    credits: "Directed by Jacob Moe · Produced by Archipelago Network",
    episodes: [
      { title: "Fouskis Boatyard",            dur: "10:33", image: "img/bb-fouskis.jpg", url: "https://vimeo.com/showcase/10793010?video=676210516" },
      { title: "Karamolegos Boatyard",        dur: "08:49", image: "img/bb-karamolegos.jpg", url: "https://vimeo.com/showcase/10793010?video=676211594" },
      { title: "Tarsanas Boatyard",           dur: "10:15", image: "img/bb-tarsanas.jpg", url: "https://vimeo.com/showcase/10793010?video=676211800" },
      { title: "Vlamis Boatyard",             dur: "08:44", image: "img/bb-vlamis.jpg", url: "https://vimeo.com/showcase/10793010?video=676212518" },
      { title: "Tsimbas Boatbuilding Carpentry", dur: "06:31", image: "img/bb-tsimbas.jpg", url: "https://vimeo.com/showcase/10793010?video=939999864" },
      { title: "Minas & Maria Mendrinos",     dur: "02:35", image: "img/bb-mendrinos.jpg", url: "https://vimeo.com/showcase/10793010?video=712092904" },
      { title: "Nicolaos Zannis",             dur: "02:17", image: "img/bb-zannis.jpg", url: "https://vimeo.com/showcase/10793010?video=712084302" },
    ],
    venues: [
      "Labyrinth House, Onomichi — “Boatbuilding in the Cyclades”, Nov 2024",
      "Documenting Heritage Festival, Syros — May 2023",
      "Syros International Film Festival — 2022",
    ],
    links: [{ label: "Watch the series on Vimeo (7 films)", url: "https://vimeo.com/showcase/10793010" }],
  },
  {
    id: "saracura",
    title: "Saracura",
    year: "2019", sort: 2019.5,
    formats: ["film"], role: "Director",
    places: ["São Paulo", "Santa Cruz"], platform: "UC Santa Cruz, MFA thesis",
    image: "img/saracura.jpg",
    summary: "A poetic short tracing the first broadcasts of Radio Saracura, a community radio in São Paulo's Bixiga neighbourhood.",
    text: [
      "Radio Saracura is a community radio and archival project in Bixiga, in central São Paulo, celebrating the neighbourhood's overlapping Afro-Brazilian and Indigenous ecological and spatial resonances. It began in September 2018 with the Goethe-Institut São Paulo's “Goethe na Vila” residency, and continued in 2019 with a second transmission period focused on local ecologies.",
      "Tracing the station's first cycle of broadcasts, this short film is a poetic exploration of interviews, spaces and sounds from Bixiga, a neighbourhood built over the buried Saracura river.",
      "MFA thesis in Social Documentation, University of California, Santa Cruz, supervised by Rick Prelinger, Guillermo Delgado and Anna Friz."
    ],
    credits: "Concept, sound, image and edit: Jacob Moe · 20 min",
    venues: [
      "Community screening, Bixiga, São Paulo — Aug 2019",
      "13th SocDoc Exhibition, Del Mar Theater, Santa Cruz — premiere, 12 June 2019",
    ],
    vimeo: "https://vimeo.com/339180335",
    links: [{ label: "Watch on Vimeo", url: "https://vimeo.com/339180335" }],
    related: ["radio-saracura"],
  },

  /* ---------------- SOUND ---------------- */
  {
    id: "echoes-of-the-aegean",
    title: "Echoes of the Aegean",
    year: "2025", sort: 2025.8,
    formats: ["sound", "exhibition", "programme"], role: "Artistic director",
    places: ["Piraeus", "Syros"], platform: "Archipelago Network", image: "img/echoes-of-the-aegean.jpg",
    summary: "A radio soundscape, archival film programme and shared table of kakavia at the port of Piraeus, broadcast live to Syros.",
    text: [
      "An evening of sounds, images and flavours from the Cyclades, made for the Art Explora Festival’s first stop in Greece and celebrating the captains, fishers and boatbuilders of the islands. For six hours, from late afternoon to midnight, Gate E8 of the port of Piraeus became a shared table, a radio station and an open-air cinema.",
      "A long-form soundscape of island work and leisure songs, interviews with seafarers, boatyard ambiences and recordings from fishing trips played across the quay. It was broadcast at the same time on Syros by Aigaio FM 95.8, in a version cut into 27-minute segments with narration. After dark, a screening programme drew on Archipelago Network’s digitised archives: silent archival and amateur film of fishing and boatbuilding on Syros, Paros, Amorgos and Santorini from 1950 to 1988, accompanied by the soundscape, followed by video portraits from Maritime Trades of the Cyclades.",
      "At sunset, chefs Theodoros Kassavetis and Stelios Theodorakis, from Lygero in northern Syros, served kakavia, the fishermen’s soup of the Aegean, with other dishes from Cycladic land and sea, at long tables on the dock.",
      "The evening drew on more than five years of research with island partners: the Amorgos Professional Fishing Association, boatyards on Syros, Paros and Koufonisia, and local folklore museums and archives across the region. The films and recordings have since been used in advocacy to Greek ministries, against the subsidised destruction of wooden fishing boats and for the rights of Cycladic fishing communities.",
    ],
    credits: "Conceived by Archipelago Network · Artistic direction Jacob Moe · Commissioned by Art Explora · Chefs Theodoros Kassavetis and Stelios Theodorakis · Broadcast partner Aigaio FM 95.8, Syros · Event photographs Pinelopi Gerasimou / Art Explora Festival",
    photos: [
      { src: "img/echoes-of-the-aegean/01-long-tables.jpg", caption: "Long tables on the quay at Gate E8" },
      { src: "img/echoes-of-the-aegean/02-fish.jpg", caption: "Fish prepared on the quay" },
      { src: "img/echoes-of-the-aegean/03-shared-table.jpg", caption: "At the shared table" },
      { src: "img/echoes-of-the-aegean/04-bowl.jpg", caption: "Kakavia" },
      { src: "img/echoes-of-the-aegean/05-dusk.jpg", caption: "Dusk at Gate E8" },
      { src: "img/echoes-of-the-aegean/06-introduction.jpg", caption: "Introducing the evening" },
      { src: "img/echoes-of-the-aegean/07-screening.jpg", caption: "The archival film programme after dark" },
    ],
    venues: ["Art Explora Festival, Gate E8, Port of Piraeus — 11 Oct 2025"],
    links: [{ label: "Archipelago Network", url: "https://archipelagonetwork.org/echoes-of-the-aegean-at-the-art-explora-festival/" }, { label: "Art Explora Festival", url: "https://www.artexplora.org/en/festival/performance/echoes-of-the-aegean--gr" }],
    related: ["maritime-trades", "boatbuilding-on-syros", "crafts-of-the-sea"],
    audio: [{"title":"Echoes of the Aegean, radio part 1","src":"r2/echoes-of-the-aegean/part-1.mp3","dur":"1:30:09","note":"Aigaio FM 95.8"},{"title":"Echoes of the Aegean, radio part 2","src":"r2/echoes-of-the-aegean/part-2.mp3","dur":"1:34:09","note":"Aigaio FM 95.8"}],
  },
  {
    id: "radio-komi",
    title: "Radio Komi",
    year: "2022", sort: 2022.4,
    formats: ["sound"], role: "Concept and realisation",
    places: ["Tinos"], platform: "Kinono Tinos Art Gathering", image: "img/radio-komi.jpg",
    summary: "A week-long internet radio station in a village on Tinos.",
    text: [
      "An internet radio station that broadcast around the clock from Komi, a farming village on Tinos, for one week. Episodes were made on site and grouped as Locations (sound investigations of places in and around the village), Recipes (the social history of local culinary and medicinal recipes) and Songs (the island's traditional songs and natural soundscape).",
      "Between shows, field recordings of Komi and Tinos played on a loop. The week included sound walks, tributes and a live pop-up event in the village square. The station was based at Komi's Centre of Creative Activities for Children."
    ],
    credits: "Concept and realisation Jacob Moe · Kinono Tinos Art Gathering with the Local Community of Komi, Skalados, Krokos and Perastra and Tinos Municipality · Contributors include Hypercomf (Paola Palavidi, Ioannis Koliopoulos), Christos Fonsos, Alekos Florakis, Maria Denekaria",
    audio: [{"title":"Markos Vidalis and Mathaios Bousetil","src":"r2/radio-komi/vidalis-bousetil.mp3","dur":"1:00:00","note":"1 May 2022"},{"title":"Myrsini choir","src":"r2/radio-komi/myrsini-choir.mp3","dur":"22:14","note":"6 May 2022"},{"title":"Christos Fonsos on winemaking and cultivating in the Komi valley","src":"r2/radio-komi/fonsos-mixdown.mp3","dur":"47:41","note":"7 May 2022"},{"title":"Giorgos Vidos on music-making and village life in Pirgos","src":"r2/radio-komi/vidos.mp3","dur":"1:08:20","note":"7 May 2022"},{"title":"Tribute to Petros Panorios","src":"r2/radio-komi/petros-panorios-tribute.mp3","dur":"1:20:40","note":"6 May 2022"}],
    photos: [
      { src: "img/radio-komi/01-sound-walk.jpg", caption: "Recording a sound walk above Komi, May 2022" },
    ],
    venues: ["Komi, Tinos — 1–7 May 2022 (live and online); episodes archived as podcasts"],
    links: [{ label: "Kinono: Radio Komi", url: "https://en.kinono.gr/radiokomi.php" }],
  },
  {
    id: "ports-of-call",
    title: "Ports of Call",
    year: "2022", sort: 2022.8,
    formats: ["sound", "exhibition"], role: "Artist",
    places: ["Athens", "Syros", "Aegean"], platform: "TAVROS",
    image: "img/ports-of-call.jpg",
    summary: "A two-channel soundscape on the boatbuilding traditions of Syros and the diasporic musical routes linking it to the Aegean, for The Sea Around Us at TAVROS.",
    text: [
      "For millennia, boats have connected the ports of the Aegean, carrying goods, people and ideas. Wooden boatbuilding, a living craft still practised in the region, flourished on Syros in the early nineteenth century, when refugees from the Dodecanese, Smyrna and other regional ports arrived in search of a safe haven, bringing with them maritime traditions and expertise as well as a diverse musical repertoire.",
      "Ports of Call is a two-channel soundscape resonating with the boatbuilding traditions of Syros and the broader network of diasporic, musical routes connecting it with the Aegean and beyond. It weaves together songs from private collections across the South Aegean, interviews with boatbuilders and musicians, and field recordings in Hermoupolis and other Cycladic ports.",
      "Commissioned for The Sea Around Us at TAVROS, Athens, curated by Maria-Thalia Carras, where it offered a latent soundscape for the exhibition: an alternative timeline built not on fixed localities but on itinerant movement echoing from port to port. The work was installed with a postcard sent from Hermoupolis to Istanbul.",
      "Other artists in the exhibition: Nikos Markou, Hira Nabi, Eftihis Patsourakis, Georges Salameh and Lena-Maria Thüring."
    ],
    credits: "Jacob Moe · Two-channel sound installation with archival postcard · The Sea Around Us, curated by Maria-Thalia Carras, exhibition text by Manto Psarelli, TAVROS, Athens 2022–23",
    audio: [{"title":"Ports of Call, channel 2","src":"r2/ports-of-call/chapter-2.mp3","dur":"16:16","note":"2022"}],
    venues: [
      "The Sea Around Us, TAVROS, Athens — 14 Oct 2022 – 18 Jan 2023",
      "Talk: “Technogeographies of Wooden Boatbuilding: Syros”, with Iris Lykourioti, TAVROS — 18 Jan 2023",
    ],
    links: [{ label: "TAVROS", url: "https://tavros.space/projects/the-sea-around-us/" }],
    related: ["boatbuilding-on-syros", "engraved-ships", "echoes-of-the-aegean"],
  },
  {
    id: "kykladika-paramythia",
    title: "Kykladika Paramythia",
    year: "2023", sort: 2023.05,
    formats: ["sound", "exhibition"], role: "Artist",
    places: ["Athens", "Cyclades"], platform: "Metamorphoses, miss dialectic",
    image: "img/kykladika-paramythia.jpg",
    summary: "Cycladic folk tales as a downloadable research folder: a story told in nested folders, with narrations, recordings and archives.",
    text: [
      "A digital artwork on the folk tales of the Cyclades, commissioned by the curatorial team miss dialectic for Metamorphoses (Μεταμορφώσεις). The programme of exhibitions and events took the fairy tale and its afterlives in contemporary art as its subject, and ran in Athens from December 2022 to March 2023 with the support of NEON. The work was shown in the programme’s sixth and final episode, at A FOREST in Exarchia.",
      "The work is a research folder, Κυκλαδίτικα_παραμύθια.zip, shared online for anyone to download. Its first level is a tale told through the file system. The opening sentences of a story from Syros (“Once upon a time there was a village. Below the village was a town, and it had a king…”) become seven folders, each nested inside the last, until the seventh opens onto two images: the dragon and the bull that had to be killed.",
      "Around it sit the materials of the research: transcribed narrations from Andros, Syros and Tinos; field recordings from Naxos and Syros; scans of Adamantios Adamantiou’s Tiniaka: Tales of Tinos (1897) and other printed collections; and a recorded conversation with the folklorist Marianthi Kaplanoglou on Greek folk tales. The sources include an oral narration by the ethnologist Alekos Florakis, excerpts from the oral history project “From Generation to Generation” (Από γενιά σε γενιά), tales collected by Georgios Dorizas, a village schoolteacher on Syros, and material from local public archives. The tales end as they are told on the islands: “and they lived well, and we lived better.”",
    ],
    credits: "Jacob Moe · Commissioned by miss dialectic (Klea Charitou, Eleanna Papathanasiadi, Kelly Tsipni-Kolaza) for Metamorphoses · Supported by NEON and the Hellenic Ministry of Culture · With Marianthi Kaplanoglou and Alekos Florakis",
    photos: [
      { src: "img/kykladika-paramythia/02-transcriptions.jpg", caption: "Transcribed narrations from Andros and Syros" },
      { src: "img/kykladika-paramythia/05-ending.jpg", caption: "“And they lived well, and we lived better”: the closing formula" },
      { src: "img/kykladika-paramythia/03-gero-sorokos.jpg", caption: "“O Gero-Sorokos”, from a printed collection of folk tales" },
      { src: "img/kykladika-paramythia/04-tiniaka.jpg", caption: "Adamantios Adamantiou, Tiniaka: Tales of Tinos, Athens 1897" },
    ],
    venues: ["Metamorphoses, Episode 6, A FOREST, Kallidromiou 40, Athens — 1–4 Mar 2023"],
    links: [{ label: "NEON: Transformations", url: "https://neon.org.gr/en/exhibition/transformations/" }],
    related: ["peripheral-soundings", "radio-komi"],
    audio: [{"title":"Conversation with Marianthi Kaplanoglou on Greek folk tales","src":"r2/kykladika-paramythia/kaplanoglou-conversation.mp3","dur":"22:37","note":"in Greek"}],
  },
  {
    id: "peripheral-soundings",
    title: "Peripheral Soundings",
    year: "2020–22", sort: 2022.5,
    formats: ["sound"], role: "Producer and host",
    places: ["Syros", "Cyclades", "Mediterranean"], platform: "Movement Radio / stegi.radio, Onassis Foundation",
    image: "img/peripheral-soundings.jpg",
    summary: "Twelve hours of music, field recordings, archives and conversation on place, from Syros to the wider Mediterranean.",
    text: [
      "A show of music, field recordings, archival material and conversation, investigating place from the island of Syros out to the wider Mediterranean basin. Peripheral Soundings ran as a roughly monthly residency on Movement Radio (now stegi.radio) at the Onassis Foundation, broadcast from Ermoupolis between December 2020 and June 2022: twelve hour-long episodes in English and Greek.",
      "Most episodes open a single archive. The Kounadis Archive’s 78 rpm records of Greek emigrants, including Giorgos Katsaros, who left Amorgos for New York in 1915 with a guitar in stowage; the digitised 78s of the Biblioteca Digital Hispánica; Alan Lomax’s 1962 recordings in the Lesser Antilles; the music collection of the Ursuline Monastery in Loutra, Tinos. Others are conversations with the people who keep these collections, among them ethnologist and poet Alekos Florakis on Tinos, Yiannis Tritsibidas of the Cyclos audiovisual archive on Paros, and Panos Liaropoulos on the traditional music of Amorgos and the Small Cyclades.",
      "Between these sit commissions and collages: Cycladic field recordings run through Detroit producer Jo Rad Silver’s synthesizers; an hour-long adaptation of Ian Nagoski’s soundtrack for Cheirographon, made for the Syros International Film Festival; and, for Movement Radio’s Exploring Mediterranean Futures festival, a pastiche of live FM transmissions from around the basin set against radio and tape archives. The first episode gathered unreleased live sets from SIFF 2017–2020, by Rashad Becker, Nadah El Shazly, Giorgos Xylouris and others.",
    ],
    credits: "Conceived, produced and hosted by Jacob Moe · Movement Radio (stegi.radio), Onassis Foundation · 12 episodes, 60 min each",
    embeds: [
      { title: "1. SIFF 2017–2020 Live · 30 Dec 2020 · 60 min", src: "https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&light=1&feed=%2Fmovement_radio%2Fperipheral-soundings-w-jacob-moe-30122020%2F", url: "https://www.mixcloud.com/movement_radio/peripheral-soundings-w-jacob-moe-30122020/" },
      { title: "2. Somewhere, Beyond the Sea · 26 Jan 2021 · 60 min", src: "https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&light=1&feed=%2Fmovement_radio%2Fperipheral-soundings-w-jacob-moe-26012021%2F", url: "https://www.mixcloud.com/movement_radio/peripheral-soundings-w-jacob-moe-26012021/" },
      { title: "3. Cycladic Elements feat. Jo Rad Silver · 25 Feb 2021 · 60 min", src: "https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&light=1&feed=%2Fmovement_radio%2Fperipheral-soundings-cycladic-elements-feat-jo-rad-silver-w-jacob-moe-25022021%2F", url: "https://www.mixcloud.com/movement_radio/peripheral-soundings-cycladic-elements-feat-jo-rad-silver-w-jacob-moe-25022021/" },
      { title: "4. Traditional Music of Amorgos feat. Panos Liaropoulos (in Greek) · 25 Mar 2021 · 60 min", src: "https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&light=1&feed=%2Fmovement_radio%2Fperipheral-soundings-traditional-music-of-amorgos-feat-p-liaropoulos-w-jacob-moe-24032021%2F", url: "https://www.mixcloud.com/movement_radio/peripheral-soundings-traditional-music-of-amorgos-feat-p-liaropoulos-w-jacob-moe-24032021/" },
      { title: "5. Faraway · 22 Apr 2021 · 60 min", src: "https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&light=1&feed=%2Fmovement_radio%2Fperipheral-soundings-faraway-w-jacob-moe-22042021%2F", url: "https://www.mixcloud.com/movement_radio/peripheral-soundings-faraway-w-jacob-moe-22042021/" },
      { title: "6. Cyclos Audiovisual Archives feat. Yiannis Tritsibidas (in Greek) · 27 May 2021 · 60 min", src: "https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&light=1&feed=%2Fmovement_radio%2Fcyclos-audiovisual-archives-feat-yiannis-tritsibidas-w-jacob-moe-27052021%2F", url: "https://www.mixcloud.com/movement_radio/cyclos-audiovisual-archives-feat-yiannis-tritsibidas-w-jacob-moe-27052021/" },
      { title: "7. Cheirographon feat. Ian Nagoski · 24 Jun 2021 · 60 min", src: "https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&light=1&feed=%2Fmovement_radio%2Fperipheral-soundings-cheirographon-feat-ian-nagoski-w-jacob-moe-24062021%2F", url: "https://www.mixcloud.com/movement_radio/peripheral-soundings-cheirographon-feat-ian-nagoski-w-jacob-moe-24062021/" },
      { title: "8. Tinian Ethnologies feat. Alekos Florakis · 24 Oct 2021 · 60 min", src: "https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&light=1&feed=%2Fmovement_radio%2Fperipheral-soundings-tinian-ethnologies-feat-alekos-florakis-24102021%2F", url: "https://www.mixcloud.com/movement_radio/peripheral-soundings-tinian-ethnologies-feat-alekos-florakis-24102021/" },
      { title: "9. The Open Boat · Holiday Special · 26 Dec 2021 · 60 min", src: "https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&light=1&feed=%2Fmovement_radio%2Fperipheral-soundings-the-open-boat-holiday-special-w-jacob-moe-26122021%2F", url: "https://www.mixcloud.com/movement_radio/peripheral-soundings-the-open-boat-holiday-special-w-jacob-moe-26122021/" },
      { title: "10. MED Futures · Frequency Modulation · 17 Feb 2022 · 60 min", src: "https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&light=1&feed=%2Fmovement_radio%2Fmed-futures-frequency-modulation-w-jacob-moe-17022022%2F", url: "https://www.mixcloud.com/movement_radio/med-futures-frequency-modulation-w-jacob-moe-17022022/" },
      { title: "11. Wartime Elegiac · 30 Apr 2022 · 60 min", src: "https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&light=1&feed=%2Fmovement_radio%2Fperipheral-soundings-spring-elegiac-w-jacob-moe-30042022%2F", url: "https://www.mixcloud.com/movement_radio/peripheral-soundings-spring-elegiac-w-jacob-moe-30042022/" },
      { title: "12. Mood Music feat. the Ursuline Monastery of Tinos · 26 Jun 2022 · 60 min", src: "https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&light=1&feed=%2Fmovement_radio%2Fperipheral-soundings-mood-music-feat-the-ursuline-monastery-w-jacob-moe-26062022%2F", url: "https://www.mixcloud.com/movement_radio/peripheral-soundings-mood-music-feat-the-ursuline-monastery-w-jacob-moe-26062022/" },
    ],
    venues: ["Movement Radio / stegi.radio, Onassis Foundation — Dec 2020 – Jun 2022"],
    links: [{ label: "Show page on stegi.radio", url: "https://stegi.radio/podcasts/Peripheral-Soundings" }, { label: "All episodes on Mixcloud", url: "https://www.mixcloud.com/movement_radio/" }],
    related: ["siff", "radio-saracura", "price-of-scotch"],
  },
  {
    id: "radio-saracura",
    title: "Radio Saracura",
    year: "2018–19", sort: 2019.4,
    formats: ["sound", "research"], role: "Co-founder and presenter",
    places: ["São Paulo"], platform: "Goethe-Institut São Paulo (Goethe na Vila) · Prince Claus Fund",
    image: "img/radio-saracura.jpg",
    summary: "Community FM and web radio around a buried river in Bixiga: 77 programmes across two cycles, 2018–19.",
    text: [
      "A community radio station and audiovisual archive in Bixiga, central São Paulo, co-founded with Augusto Aneas and made with the neighbourhood’s residents, collectives and organisations. Its programming takes its cue from the Saracura, a river now buried under Avenida 9 de Julho, and from the Indigenous, Afro-Brazilian and ecological memory of the streets above it. Broadcasts went out on FM from a mobile radio cart and live on the web: conversations, radio documentaries, field recordings and workshops.",
      "The first cycle began in September 2018 as a month-long residency in Goethe na Vila, the Goethe-Institut São Paulo’s project space in Casa 8 of the Vila Itororó. In the residency and the months after, it produced 36 programmes, some 35 hours in all. The first FM transmission joined the city’s Jornada do Patrimônio on the Black territories of the Saracura and Vai-Vai quilombos. The station recorded the Porancy Tupinambá rite, a Vai-Vai rehearsal for its 2019 carnival theme, “O Quilombo do Futuro”, and samba and caruru at the Casa Mestre Ananias. There were cantina conversations with Walter Taverna and Antônio Gianotti, walks along Rua Major Diogo and down the Saracura valley, and talks on cosmopolitics with Renato Sztutman, Marina Vanzolini and Suely Rolnik, and on the right to the city with Raquel Rolnik and David Harvey. The first live web broadcast was given to the housing movements MSTC and FLM.",
      "A second cycle, “Novas Ecologias”, ran from 17 August to 21 September 2019 with support from the Prince Claus Fund and the Goethe-Institut, from a studio in Casa 8: 41 recordings and about 30 hours of tape. It opened with an expedition to the river’s springs with the Salve Saracura collective and moved through Yoruba culture and a candomblé terreiro’s songs for Oxum, a bird census of Bixiga with biologist Marta Argel, the Rights of Mother Earth and the idea of the Saracura, Itororó and Bixiga rivers as legal subjects, Oreme Ikpeng on reforesting the Xingu, Tania Stolze Lima on the Belo Monte dam and Daniel Caballero’s Cerrado Infinito. Students from the Colégio Vital Brazil turned the microphones on the hosts. The cycle closed with the first meeting of community radios in Bixiga, joined by Rádio Comcom, Rádio Comunidade and Rádio Heliópolis.",
      "The mobile transmitter cart, with wooden and laminate panels, was refined with FabLab Livre SP at the Vila Itororó. The project formed part of an MFA in Social Documentation at UC Santa Cruz.",
    ],
    credits: "Created and presented by Augusto Aneas and Jacob Moe · Interns Julia Sant’Ana, Italo Higor (2018), Ivan Sato, Giovanna Alborghetti (2019) · Video Guilherme Destro · Communications Carol Ramos · Web Marcos Xavier Dias, Juliana Suzuki, Fernando Seiki Ito",
    venues: [
      "Cycle II, “Novas Ecologias” — Casa 8, Vila Itororó and across Bixiga, 17 Aug – 21 Sep 2019 · 41 recordings",
      "Cycle I — Goethe na Vila, Casa 8, Vila Itororó, from Sep 2018 · 36 programmes",
    ],
    photos: [
      { src: "img/radio-saracura/01-territorios-negros.jpg", caption: "First FM transmission, on the Territórios Negros walk for the Jornada do Patrimônio, 2018" },
      { src: "img/radio-saracura/02-arena-bela-vista.jpg", caption: "Live from the Arena Bela Vista, under the Viaduto Júlio de Mesquita" },
      { src: "img/radio-saracura/03-teatro-oficina.jpg", caption: "The radio cart at the Teatro Oficina" },
      { src: "img/radio-saracura/04-on-air.jpg", caption: "On air from the cart, Expedição Salve Saracura, 17 Aug 2019" },
      { src: "img/radio-saracura/05-capoeira.jpg", caption: "Roda de capoeira at the Casa Mestre Ananias" },
      { src: "img/radio-saracura/06-herbs.jpg", caption: "Talking medicinal plants with the healer Denúsia Pedreira Bastos, 2018" },
      { src: "img/radio-saracura/07-studio.jpg", caption: "The studio in Casa 8, Vila Itororó" },
    ],
    venuesLabel: "Cycles",
    links: [{ label: "saracura.net", url: "http://saracura.net/" }],
    related: ["saracura"],
    audio: [{"title": "Cycle I: Arena Bela Vista", "src": "r2/radio-saracura/cycle-1-bela-vista.mp3", "dur": "1:06:10", "note": "2018", "desc": "With Antônio Carlos and Gilson Santos, who run the Arena Bela Vista social football project. At the end, coach Antônio calls a match live for the radio."}, {"title": "Cycle I: Vai-Vai", "src": "r2/radio-saracura/cycle-1-vai-vai.mp3", "dur": "35:12", "note": "2018", "desc": "Rehearsal night at the Vai-Vai samba school, preparing its 2019 carnival theme, “Vai-Vai: O Quilombo do Futuro”, by carnavalescos Roberto Monteiro and Hermani Siqueira."}, {"title": "Cycle I: Teatro Oficina, Aqui, Agora", "src": "r2/radio-saracura/cycle-1-oficina.mp3", "dur": "56:42", "note": "2018", "desc": "In a time of political transition, as dissident art and ways of life come under attack, an enchanted theatre seeks the flow of life in the face of a new neoliberal assault."}, {"title": "Cycle I: Suely Rolnik", "src": "r2/radio-saracura/cycle-1-suely.mp3", "dur": "1:04:23", "note": "2018", "desc": "A psychoanalytic encounter with Suely Rolnik, setting her new book, Esferas da Insurreição: Notas para uma vida não cafetinada, alongside the creative drives of Radio Saracura."}, {"title": "Cycle I: Paulo Tavares", "src": "r2/radio-saracura/cycle-1-tavares.mp3", "dur": "44:39", "note": "2018", "desc": "On the power of community radio and its roots in place, and the parallels between the struggle over the electromagnetic spectrum and the struggle for land."}, {"title": "Cycle I: Casé Angatu Xukurú Tupinambá", "src": "r2/radio-saracura/cycle-1-case.mp3", "dur": "1:26:17", "note": "2018", "desc": "Connections between the Indigenous struggle and the territory of Bixiga: ancestral rights to land, the sacred ritual of struggle, and the desire for free, autonomous territories."}, {"title": "Cycle II: Roda de capoeira at Casa Mestre Ananias", "src": "r2/radio-saracura/cycle-2-2019-08-27.mp3", "dur": "1:02:08", "note": "27 Aug 2019", "desc": "Field recording from one of the traditional capoeira circles at Casa Mestre Ananias, with berimbau, atabaque and pandeiro, and conversation and play between the songs."}, {"title": "Cycle II: Instituto Bixiga on children's culture in Bixiga", "src": "r2/radio-saracura/cycle-2-2019-09-11-instituto-bixiga.mp3", "dur": "1:24:50", "note": "11 Sep 2019", "desc": "A reading of sociologist Florestan Fernandes's research on youth culture in Bixiga, begun in 1940: the repression of children through the “culture of work”, and the autonomy and pacts children made through their own songs and games."}, {"title": "Cycle II: Marta Argel, Birds of Bixiga", "src": "r2/radio-saracura/cycle-2-2019-09-12-marta-argel.mp3", "dur": "56:26", "note": "12 Sep 2019", "desc": "With biologist Marta Argel after a walk from Praça Dom Orione to Praça Una along the Saracura river basin: a map of the neighbourhood's birds and a new way of hearing the city."}],
  },
  {
    id: "cinema-brasileiro-sotaque",
    title: "Cinema Brasileiro, mas com Sotaque",
    year: "2016", sort: 2016.4,
    formats: ["sound"], role: "Host and producer",
    places: ["São Paulo"], platform: "Rádio USP 93.7 FM", image: "img/cinema-brasileiro-sotaque.jpg",
    summary: "A weekly radio show on Brazilian cinema and its soundtracks.",
    text: [
      "“Brazilian Cinema, but with an Accent”: a weekly hour on Brazilian films and their music, built on long interviews and soundtrack listening. It aired on Thursday evenings for nine months.",
      "The first episode featured actor Paulo Betti and music from Orfeu Negro (1959).",
      "Rádio USP has been on air since 1977 as the University of São Paulo's public, cultural and educational station, broadcasting on 93.7 FM across greater São Paulo, with a sister station in Ribeirão Preto on 107.9 since 2004. It carries no advertising, and its mix of university journalism, debate and music from jazz and samba to classical won the São Paulo Art Critics' Association (APCA) award for best music programming in 2000. Its audience is a city-wide public of students, academics and listeners looking for what the commercial dial doesn't play."
    ],
    credits: "Hosted and produced by Jacob Moe",
    audio: [{"title":"5 May 2016","src":"r2/cinema-brasileiro/2016-05-05.mp3","dur":"55:42","note":"first episode"},{"title":"12 May 2016","src":"r2/cinema-brasileiro/2016-05-12.mp3","dur":"53:00"},{"title":"26 May 2016","src":"r2/cinema-brasileiro/2016-05-26.mp3","dur":"56:36"},{"title":"23 June 2016: Glauber Rocha","src":"r2/cinema-brasileiro/2016-06-23-glauber-rocha.mp3","dur":"56:23"}],
    venues: ["Rádio USP 93.7 FM, São Paulo — from 5 May 2016, weekly for nine months"],
    links: [{ label: "Jornal da USP", url: "https://jornal.usp.br/cultura/radio-usp-estreia-programa-sobre-cinema-brasileiro/" }],
  },
  {
    id: "touching-bass",
    title: "Touching Bass",
    year: "2012–13", sort: 2012.9,
    formats: ["sound"], role: "Host; Director of World Music",
    places: ["Los Angeles"], platform: "KSPC 88.7 FM, Pomona College",
    image: "img/touching-bass.jpg",
    summary: "A weekly show on KSPC 88.7 FM, the Pomona College station, where he was also Director of World Music.",
    text: [
      "A weekly radio show on KSPC 88.7 FM, the Pomona College station in Claremont, California, broadcasting to the eastern Los Angeles basin. In 2012–13 Jacob Moe was also the station's Director of World Music.",
      "KSPC first signed on in February 1956 as a 10-watt student station. It grew out of an AM carrier-current station that the FCC had shut down because its unlicensed signal was too strong. It moved to 88.7 in 1963, adopted an alternative format in 1981, and has broadcast around the clock ever since. It is non-commercial, student-run, and committed to music and talk that are hard to find elsewhere on Los Angeles radio. In 2012 the station moved its antenna and transmitter off campus, gaining about a thousand feet of height."
    ],
    credits: "Hosted by Jacob Moe · KSPC 88.7 FM, Claremont · Director of World Music, 2012–13",
    venues: ["KSPC 88.7 FM, Claremont — 2012–13, weekly"],
    links: [{ label: "KSPC", url: "https://kspc.org/" }],
  },

  /* ---------------- EXHIBITIONS ---------------- */
  {
    id: "crafts-of-the-sea",
    title: "Crafts of the Sea",
    year: "2024", sort: 2024.6,
    formats: ["exhibition"], role: "Co-curator",
    places: ["Amorgos", "Athens", "Paros"], platform: "Archipelago Network", image: "img/crafts-of-the-sea.jpg",
    summary: "A touring exhibition of film, photography and archives on maritime trades.",
    text: [
      "A touring multimedia exhibition built from the Maritime Trades of the Cyclades research: video portraits, photographs, sound and archival material on present-day boatbuilding, fishing and seafaring communities on five islands, and on what links them in trade, craft and culture. It favours the knowledge of working people over monuments, gathered and kept by the communities themselves.",
      "On Amorgos, at the Katapola Nautical and Cultural Center, it opened with the island's annual Fishers' Feast and looked at its four fishing harbours, Aegiali, Katapola, Agia Anna and Kalotaritissa, through photographic archival installations by Jacob Moe and documentary photographs by Maurizio Borriello, with a screening of fishing and boatbuilding films with the Amorgos Cinema Club in Vroutsi.",
      "At the Goethe-Institut Athen, its first Athens presentation, the show brought together objects, landscapes, boats and portraits from the Tarsanas boatyard on Syros, Ai Giannis bay on Paros, the Armeni boatyard on Santorini and the fishing ports of Amorgos and Koufonisia, with material from the Othon Kaparis Collection of the Historical Folklore Museum of Naoussa and private collections, and two evenings of archival, ethnographic and narrative short films. It closed at the Naoussa Cultural Center on Paros."
    ],
    credits: "Co-curated by Jacob Moe and Maurizio Borriello · Archipelago Network · With the Professional Fishing Association of Amorgos, Goethe-Institut Athen and the Municipality of Paros · Supported by the Costas M. Lemos Foundation and Archipelago Network's benefactors' circle",
    photos: [
      { src: "img/crafts-of-the-sea/01-am038.jpg", caption: "Amorgos: the Katapola Nautical and Cultural Center, June 2024" },
      { src: "img/crafts-of-the-sea/02-am061.jpg", caption: "Amorgos: visitors in the exhibition" },
      { src: "img/crafts-of-the-sea/03-am077.jpg", caption: "Amorgos: a hook and line in the display" },
      { src: "img/crafts-of-the-sea/04-at003.jpg", caption: "Athens: installation view, Goethe-Institut Athen (photo Stathis Mamalakis)" },
      { src: "img/crafts-of-the-sea/05-at011.jpg", caption: "Athens: photographs on the wall (photo Stathis Mamalakis)" },
      { src: "img/crafts-of-the-sea/06-at028.jpg", caption: "Athens: archival photographs (photo Stathis Mamalakis)" },
      { src: "img/crafts-of-the-sea/07-at020.jpg", caption: "Athens: projection (photo Stathis Mamalakis)" },
      { src: "img/crafts-of-the-sea/08-at043.jpg", caption: "Athens: opening talk (photo Vangelis Patsialos)" },
      { src: "img/crafts-of-the-sea/09-at060.jpg", caption: "Athens: the exhibition guide (photo Vangelis Patsialos)" },
      { src: "img/crafts-of-the-sea/10-pa005.jpg", caption: "Paros: works on the stone wall, Naoussa" },
      { src: "img/crafts-of-the-sea/11-pa012.jpg", caption: "Paros: visitors at the opening" },
      { src: "img/crafts-of-the-sea/12-pa013.jpg", caption: "Paros: looking at the photographs" },
      { src: "img/crafts-of-the-sea/13-pa014.jpg", caption: "Paros: open-air screening, Naoussa" },
    ],
    venues: [
      "Goethe-Institut Athen, Athens — 4 Jul – 21 Sep 2024",
      "Naoussa Cultural Center, Paros — 17–21 Sep 2024",
      "Katapola Nautical and Cultural Center, Amorgos — 14–22 Jun 2024",
    ],
    links: [{ label: "Exhibition series", url: "https://archipelagonetwork.org/crafts-of-the-sea-exhibition-series/" }],
    related: ["maritime-trades"],
  },
  {
    id: "communities-between-islands",
    title: "Communities Between Islands",
    year: "2023–24", sort: 2024.8,
    formats: ["exhibition", "programme"], role: "Artistic co-director, exhibition",
    places: ["Syros", "Athens"], platform: "Archipelago Network, Providenza, Cherimus",
    summary: "Residencies on Syros, Corsica and Sardinia, closing with an exhibition in Athens.",
    text: [
      "A Creative Europe project by three island organisations: Archipelago Network (Syros), Providenza (Corsica) and Cherimus (Sardinia). Between September 2023 and the end of 2024, nine artists spent five weeks in residence across the three islands in three chapters, each with a visit to Syros and public workshops there.",
      "Chapter one, Untraced Passages (Sep 2023, curated on Syros by Eva Vaslamatzi), took on the environmental crisis through time-based media: Marianne Fahmy on water structures past and present, Latent Community on repurposing military sonic and imaging technologies for ecological care, and Elke Marhofer on traditional ecological knowledge, from Corsican chestnuts to Syros's dry-stone terraces. Chapter two, Woven by the Currents (May 2024), linked landscapes, stories and traditions: Dania Shihab's field-recording composition on displacement and island music, Amalia Vargas's sculptures from objects found on the shore, and Sarah-Anaïs Desbenoit's video on local myths about women. Chapter three, …and so we'll end up singing (Sep 2024), turned to Mediterranean music and time, with Maya Aghniadis (Flugen), Lukas De Clerck's reconstructed aulos reeds and Roberto Casti's song to be completed later by island participants.",
      "The project closed with an exhibition at the Goethe-Institut Athen, with artistic direction by Jacob Moe and Eva Vaslamatzi, of documentary and fictional work in analogue and digital media by six of the artists, and with a publication."
    ],
    credits: "Exhibition artistic direction Jacob Moe and Eva Vaslamatzi · Artists: Marianne Fahmy, Latent Community (Sotiris Tsiganos, Ionian Bisai), Elke Marhofer, Dania Shihab, Amalia Vargas, Sarah-Anaïs Desbenoit, Maya Aghniadis, Lukas De Clerck, Roberto Casti · Exhibition photos: Vangelis Patsialos · With FRAC Corse, Museo Nivola, SIFF and the municipalities of Bastia, Perdaxius and Syros-Ermoupoli · Co-funded by the European Union (Creative Europe), with the Goethe-Institut Athen and the J.F. Costopoulos Foundation",
    venues: [
      "Exhibition, Goethe-Institut Athen, Athens — 10 Oct – 23 Nov 2024",
      "Residency chapters and public workshops, Syros — Sep 2023, May 2024, Sep 2024",
    ],
    photosLabel: "Residencies and exhibition",
    photos: [
      { src: "img/communities-between-islands/01-latent-community.jpg", caption: "Latent Community recording in the hills of Syros, Chapter I, 2023. Photo: Jacob Moe" },
      { src: "img/communities-between-islands/02-dusk-gathering.jpg", caption: "Residents and guests gathering at dusk, Syros, Chapter I" },
      { src: "img/communities-between-islands/03-ermoupoli-waterfront.jpg", caption: "Residents walking the Ermoupoli waterfront, Chapter I" },
      { src: "img/communities-between-islands/04-reed-pipes.jpg", caption: "Cane pipes and reeds laid out for a music session, Chapter III, 2024" },
      { src: "img/communities-between-islands/05-entrance.jpg", caption: "Opening night at the Goethe-Institut Athen, 10 Oct 2024. Photo: Vangelis Patsialos" },
      { src: "img/communities-between-islands/06-textiles.jpg", caption: "Woven works in the exhibition. Photo: Vangelis Patsialos" },
      { src: "img/communities-between-islands/07-video-installation.jpg", caption: "Video installation in the exhibition. Photo: Vangelis Patsialos" },
    ],
    links: [{ label: "Project page", url: "https://archipelagonetwork.org/project/communities-between-islands/" }],
    image: "img/communities-between-islands.jpg",
  },

  /* ---------------- PROGRAMMES ---------------- */
  {
    id: "siff",
    title: "Syros International Film Festival",
    year: "2013–23", sort: 2023.6,
    formats: ["programme"], role: "Co-founder and director", venuesLabel: "Editions",
    places: ["Syros"], platform: "SIFF", image: "img/siff.jpg",
    summary: "Eleven editions of a summer film festival in traditional and repurposed sites across Syros, 2013–2023.",
    text: [
      "Founded in 2013 with Cassandra Celestin, the Syros International Film Festival shows a wide spectrum of cinema in traditional and repurposed sites across the island. It sits in the middle of the Aegean summer, away from the usual demands and hierarchies of the film industry, and folds its programmes into the island itself: experimental and narrative, recent and retrospective, Greek and international, with workshops and expanded cinema performance.",
      "The festival returns to Ermoupoli's own claim on cinema. Greece's first organised film screening took place here, at the summer theatre Orpheus, on 29 July 1900; SIFF restaged it with Edison films 120 years later. Over eleven editions it has screened in the Apollon Theater and the Pallas cinema, in the Tarsanas shipyard and a quarry, at a drive-in and in an empty swimming pool, with an audience of more than 4,500 a year.",
      "Each edition takes a theme. Guests have included Miguel Gomes, Jem Cohen, Johan Grimonprez, Martha Colburn, Pip Chodorov, Corneliu Porumboiu and Jürgen Reble, alongside labs for young filmmakers and residencies on the island. The first ten years are gathered in the publication 4.924.800 Seconds (2022)."
    ],
    credits: "Co-founded with Cassandra Celestin · Partners have included the Onassis Foundation, the Stavros Niarchos Foundation, the Schwarz Foundation, the Goethe-Institut Athen, EYE Filmmuseum, Cimatheque Cairo, the Municipality of Syros-Ermoupoli and the Hellenic Ministry of Culture",
    venues: [
      "2013 · Travel — First edition: Pallas, Tarsanas, Ano Syros, the Archive",
      "2014 · Borders — Silent double bill with live piano at the Apollon; A WAR E show",
      "2015 · Where? Cinemas of Place — First drive-in; Moana with sound in the shipyard; Porumboiu",
      "2016 · Revision — Metamkine opening; Pip Chodorov carte blanche; Tony Conrad night",
      "2017 · Cracking Up — Martha Colburn lab; Yves Tumor live score at the Quarry",
      "2018 · Is It Real? — Miguel Gomes in focus; Johan Grimonprez; Jürgen Reble",
      "2019 · Overexposure — Jem Cohen and Giorgos Xylouris; Eva Stefani's teen doc lab",
      "2020 · Off-Season (I) — Edison films, 120 years on; Lazaretto residency; Athens nights",
      "2021 · Off-Season (II) — Peripheral Vision lab; NAIAS archive; a score in an empty pool",
      "2022 · Topos — Tenth anniversary; Syros: Transtopia talks; the publication 4.924.800 Seconds",
      "2023 · Passage — Opens the second decade: Apollon, Pallas, Tarsanas, drive-in",
      "Found Futures IV: screening programme and closing discussion, SİNEMA TRANSTOPIA, Berlin — Archival Assembly #2, June 2023",
    ],
    links: [
      { label: "syrosfilmfestival.org", url: "https://syrosfilmfestival.org/" },
      { label: "Anniversary catalogue", url: "https://syrosfilmfestival.org/10-years-siff-anniversary-catalogue/" },
    ],
    photosLabel: "From the festival",
    photos: [
      { src: "img/siff/01-programme-2023.jpg", caption: "The programme for Passage, 2023" },
      { src: "img/siff/02-seafront-screening-2023.jpg", caption: "Seafront screening, 2023" },
      { src: "img/siff/03-boat-bar-2023.jpg", caption: "The festival bar, built on a boat, 2023" },
      { src: "img/siff/04-shipyard-crowd-2023.jpg", caption: "Night crowd in the shipyard, 2023" },
      { src: "img/siff/05-ano-syros-night.jpg", caption: "Ermoupoli and Ano Syros at night. Photo: M. Croizier" },
      { src: "img/siff/06-harbour-projection.jpg", caption: "Projection on a harbour wall. Photo: M. Croizier" },
      { src: "img/siff/07-courtyard-screening.jpg", caption: "Courtyard screening, Ermoupoli" },
      { src: "img/siff/09-shipyard-screening.jpg", caption: "Screening in the Tarsanas shipyard" },
      { src: "img/siff/10-topos-banner.jpg", caption: "Festival banner for Topos, the tenth anniversary, 2022" },
      { src: "img/siff/11-drive-in-dusk.jpg", caption: "The drive-in at dusk" },
      { src: "img/siff/12-topos-screen.jpg", caption: "The main screen at Topos, 2022" },
      { src: "img/siff/15-poster.jpg", caption: "Alexandra Saliba, New Archive of Syros: Humans and Stories" },
    ],
    related: ["4924800-seconds"],
  },
  {
    id: "mostra-cinema-grego",
    title: "Greek Film Series – São Paulo",
    year: "2016–19", sort: 2019.8,
    formats: ["programme"], role: "Founder and curator", venuesLabel: "Editions", pagesLabel: "From the catalogues",
    places: ["São Paulo"], platform: "Cinemateca Brasileira, Sesc", image: "img/mostra-cinema-grego.jpg",
    summary: "Four editions of São Paulo's Greek film series, from silent cinema to the Greek weird wave, in partnership with the Greek Film Archive and the Cinemateca Brasileira.",
    text: [
      "The Mostra de Cinema Grego was São Paulo's first Greek film series, founded in 2016 as a partnership between the Greek Film Archive and the Cinemateca Brasileira, with the Consulate General of Greece and the Greek Community of São Paulo. Each edition drew a portrait of Greece across nine decades of cinema, set alongside a festival of Greek food, music and dance, and closed with an outdoor screening.",
      "The first edition (October 2016) showed twelve films over ten days, from the silent Astero (Dimitris Gaziadis, 1929) with live piano by Fábio Luz and Nikos Koundouros's The Ogre of Athens to Pantelis Voulgaris's Happy Day, Roviros Manthoulis's Face to Face and Constantine Giannaris's From the Edge of the City. It opened with Tassos Boulmetis presenting Mythopathy in person, and more than 6,000 people attended.",
      "The second (November 2017) ranged from Stelios Tatasopoulos's lost-and-found silent Social Decay (1931) and Tornes and Sfikas's Theraic Dawn to Megara, the documentary of resistance against the junta, Voulgaris's Little England, Evangelia Kranioti's Exotica, Erotica, Etc., Eva Stefani's Bathers and Maria Kourkouta and Niki Giannari's Spectres Are Haunting Europe, filmed at Idomeni. The third (November 2018) set Jules Dassin's Never on Sunday, Gregg Tallas's The Barefoot Battalion, Alexis Damianos's Until the Ship Sails and Tonia Marketaki's The Price of Love beside Yorgos Lanthimos's Kinetta, Panos Koutras's Xenia and Argyris Papadimitropoulos's Suntan.",
      "The fourth edition (November 2019) moved across two venues, CineSesc and the Cinemateca, with a focus on eleven women directors working in Greek cinema today, among them Athina Rachel Tsangari, Elina Psikou and Sofia Exarchou, and two programmes of short films selected by Geli Mademli. Nikos Perakis came to São Paulo to present his cult comedies Loafing and Camouflage and Sirens in the Aegean, alongside Lanthimos's The Killing of a Sacred Deer, Michael Cacoyannis's The Trojan Women and Theo Angelopoulos's The Beekeeper."
    ],
    credits: "Founded, programmed and organised by Jacob Moe · Catalogues: I–III Mostra de Cinema Grego, 2016–18 · In partnership with the Greek Film Archive and the Cinemateca Brasileira · Under the auspices of the Consulate General of Greece in São Paulo · With the Greek Community of São Paulo",
    venues: [
      "I Mostra · Cinemateca Brasileira — 6–16 Oct 2016 · 12 films",
      "II Mostra · Cinemateca Brasileira — 2–12 Nov 2017 · 12 films",
      "III Mostra · Cinemateca Brasileira — 1–11 Nov 2018 · 11 films",
      "IV Mostra · CineSesc and Cinemateca Brasileira — 7–17 Nov 2019 · focus on women directors, guest Nikos Perakis",
    ],
    pages: ["scans/mostra-01.jpg","scans/mostra-02.jpg","scans/mostra-03.jpg","scans/mostra-04.jpg","scans/mostra-05.jpg","scans/mostra-06.jpg","scans/mostra-07.jpg","scans/mostra-08.jpg","scans/mostra-09.jpg"],
    links: [{ label: "Sesc: IV Mostra", url: "https://portal.sescsp.org.br/online/artigo/compartilhar/13757_IV+MOSTRA+DE+CINEMA+GREGO" }],
    related: ["city-symphonies"],
  },
  {
    id: "city-symphonies",
    title: "City Symphonies",
    year: "2015–16", sort: 2016.3,
    formats: ["programme"], role: "Curator, director",
    places: ["São Paulo", "Sorocaba", "Tatuí", "Athens"], platform: "Cinema antigo com piano ao vivo",
    image: "img/city-symphonies.jpg",
    summary: "Silent films of interwar Athens with live piano by Fábio Luz, touring the state of São Paulo.",
    text: [
      "A touring programme of early Greek silent cinema with live piano accompaniment by Fábio Luz, presented in Brazil as Cinema antigo com piano ao vivo. Both films are portraits of Athens as much as stories set there: The Adventures of Villar (Joseph Hepp, 1927), a slapstick two-reeler in which Nikos Sfakianos's Chaplinesque Villar stumbles through the city's streets, cafés and ancient sites; and The Magician of Athens (Achilleas Madras, 1931), a melodrama assembled from footage begun in 1922 as The Gypsy of Athens, shot on location across the city and partly hand-coloured.",
      "The programme toured the state of São Paulo in April 2015, where Fábio Luz paired the films with piano works by Ernesto Nazareth, Heitor Villa-Lobos and Edmundo Villani-Côrtes, and returned to the Centro Cultural São Paulo in 2016."
    ],
    credits: "Curated and directed by Jacob Moe · Piano: Fábio Luz · Image: The Adventures of Villar (Joseph Hepp, 1927)",
    venues: [
      "Sala Fundec, Sorocaba — 10 Apr 2015",
      "Teatro Procópio Ferreira, Tatuí — 23 Apr 2015",
      "Centro Cultural São Paulo — April 2016",
    ],
    links: [{ label: "Listing in Concerto, April 2015 (PDF)", url: "https://concerto.com.br/sites/default/files/abril-2015_site.pdf" }],
    related: ["mostra-cinema-grego"],
  },
  {
    id: "amateur-films-cyclades",
    title: "Amateur Films from the Cyclades",
    year: "2025", sort: 2025.3,
    formats: ["programme"], role: "Co-presenter",
    places: ["Syros", "Naxos", "Amorgos", "Delos"], platform: "Archipelago Network",
    summary: "Home movies from sixty years of island life, shown at the island's radio station.",
    text: [
      "What if the story of the Cyclades was told from the bottom up? A screening of amateur films and home movies from the Of the Anonymous archive and the Aigaio Radio & TV collection, offering a view from below of sixty years on Syros, Naxos, Amorgos and Delos.",
      "The screening, held at the Aigaio FM municipal radio station across from the Markos Vamvakaris Museum in Ano Syros, followed on from APEX 2024, when NYU's MIAP faculty and students worked with Archipelago Network to catalogue and preserve both collections. It was introduced by Juana Suárez of NYU MIAP, with Nikos Mitrogiannopoulos of Of the Anonymous and the amateur-film scholars Karianne Fiorini and Gianmarco Torri, and followed by a discussion of amateur filmmaking and of documenting everyday life from residents' own point of view."
    ],
    credits: "Archipelago Network with Aigaio Radio & TV, Of the Anonymous and NYU Moving Image Archiving and Preservation · Supported by Culture Moves Europe",
    venues: ["Aigaio FM municipal radio station, Ano Syros — 26 Apr 2025"],
    links: [{ label: "Archipelago Network", url: "https://archipelagonetwork.org/amateur-films-from-the-cyclades-screening-and-discussion-in-ano-syros/" }],
    related: ["apex-2024"],
    image: "img/amateur-films-cyclades.jpg",
  },

  /* ---------------- PRODUCTION ---------------- */
  {
    id: "koukitsa",
    title: "Koukitsa",
    year: "2026–", sort: 2026.9,
    formats: ["production"], role: "Producer",
    places: ["Mykonos"], platform: "Archipelago Network", image: "img/koukitsa.jpg",
    summary: "A folk horror feature by Christina Koutsospyrou and Aran Hughes. In development.",
    text: [
      "Mykonos, 1907. When Koukitsa, the priest's daughter, takes her own life, the villagers declare her death an accident. When a man is bitten by a black dog and falls gravely ill, the village becomes convinced that she has returned from the grave.",
      "Drawing on historical accounts of the vrykolakas in the Cyclades, the first fully scripted feature by Christina Koutsospyrou and Aran Hughes (To the Wolf, Berlinale Forum 2013) looks at how fear and repression shape the stories communities tell about what they cannot explain."
    ],
    credits: "Directed by Christina Koutsospyrou & Aran Hughes · Produced by Jacob Moe, Archipelago Network",
    venues: ["Finos Film Award, Agora Crossroads Co-production Forum, 67th Thessaloniki International Film Festival — Nov 2026"],
    links: [
      { label: "Thessaloniki Film Festival", url: "https://filmfestival.gr/en/newsroom/news/ta-brabeia-toy-67oy-festibal-kinhmatografoy-8essalonikhs/" },
      { label: "Cineuropa", url: "https://cineuropa.org/en/newsdetail/497459" },
    ],
  },
  {
    id: "borrowing-a-family-album",
    title: "Borrowing a Family Album",
    year: "2023", sort: 2023.15,
    formats: ["production"], role: "Associate producer",
    places: ["Berlin", "Cairo", "Syros"], platform: "", image: "img/borrowing-a-family-album.jpg",
    summary: "Video installation by Tamer El Said. Berlinale Forum Expanded.",
    text: [
      "A video installation by Tamer El Said that asks whether we can find stories about ourselves in memories belonging to people we never met.",
      "El Said starts from a childhood memory of his sister Eman, who vanished from his family's life, and from his doubt that the memory is true. He then turns to the Rigopoulos family collection: amateur footage shot mostly by Georgios Rigopoulos in Athens and the Cyclades between 1966 and 1968, held by the Historical Archive of Syros. Could images of places he never saw help him recover what he lost?",
      "A 25-minute black-and-white work without dialogue, it premiered in the Berlinale Forum Expanded exhibition in 2023."
    ],
    credits: "Directed, edited and produced by Tamer El Said · Cinematography Georgios Rigopoulos (archival) · Sound design Youssra El Hawary · Associate producer Jacob Moe · Line producer Mikaela Popovic · Research Hanin Tarek, Hana Al Bayaty · Egypt, 2023, 25 min",
    venues: ["Berlinale Forum Expanded — Feb 2023"],
    links: [{ label: "Berlinale", url: "https://www.berlinale.de/en/2023/programme/202315170.html" }],
    related: ["siff","amateur-films-cyclades"],
  },
  {
    id: "stonethrowers",
    title: "Stonethrowers",
    year: "2026", sort: 2026.6,
    formats: ["production"], role: "Commissioner",
    places: ["Serifos"], platform: "Archipelago Network", image: "img/stonethrowers.jpg",
    summary: "Essay film by Sofia Dona on women in the 1916 Serifos miners' strike.",
    text: [
      "A multimedia essay film by Sofia Dona on the 1916 miners' strike at the iron mines of Mega Livadi on Serifos, and on the women at its centre, above all Aikaterini Valsamaki. The strike left nine dead and dozens injured or persecuted, and led to the first application of the eight-hour working day in Greece.",
      "Built from image research, local photographs, recorded oral histories and visual reconstructions of key sites and people, the film opens onto wider questions of collective memory, labour and the gendered telling of history. Dona made it during a winter 2025 residency on Serifos with Kotoki Art Space, as one of two commissions for Extraction in the Cyclades: Digital Traces.",
      "The Cycladic premiere took place at Mega Livadi on 21 August 2026, the 110th anniversary of the strike, with the Association of Mega Livadi and a Q&A with the artist."
    ],
    credits: "A film by Sofia Dona · 27 min, colour · Commissioned by Archipelago Network for Extraction in the Cyclades: Digital Traces · Residency with Kotoki Art Space, Serifos",
    venues: ["Cycladic premiere, Mega Livadi, Serifos — 21 Aug 2026"],
    links: [{ label: "Archipelago Network", url: "https://archipelagonetwork.org/stonethrowers-by-sofia-dona-cycladic-premiere-in-serifos/" }],
    related: ["extraction-in-the-cyclades"],
  },

  /* ---------------- RESEARCH ---------------- */
  {
    id: "digital-cyclades",
    title: "Digital Cyclades",
    year: "2025–", sort: 2026.2,
    formats: ["research"], role: "Director",
    places: ["Amorgos", "Milos", "Syros"], platform: "Archipelago Network",
    summary: "An open, bilingual database of Cycladic heritage built with island communities.",
    text: [
      "An open-access, Greek–English database of Cycladic cultural heritage that gathers, for the first time, the audiovisual collections from all of Archipelago Network's projects across eleven islands, and opens them to local, vernacular and community knowledge. Records are linked to Wikidata and the wider Wikipedia ecosystem, connecting island heritage to the global digital commons.",
      "The collection grows through free participatory workshops, each a day of hands-on training followed by online documentation sessions, run with WikiEllinisti: on Amorgos (Dec 2025), the photographic archive of the Chozoviotissa Professional Fishing Association, with the Ioannideos Municipal Library; on Milos (Mar 2026), photographs and films of the island's mining history, with the Milos Labour Centre and the Milos Mining Museum; and on Syros (Apr 2026), boatbuilding archives with the University of the Aegean's Department of Product and Systems Design Engineering."
    ],
    credits: "Archipelago Network · With WikiEllinisti, the Ioannideos Municipal Library of Amorgos, the Milos Labour Centre, the Milos Mining Museum and the University of the Aegean · Under the auspices of the Ministry of Culture, with support from the Ministry of Digital Governance and the General Secretariat of the Aegean & Island Policy",
    venues: ["Talk: “Digital Cyclades: Building a Community Generated Cultural Commons”, Digital Commons Conference, Athens — 9 Oct 2026"],
    links: [{ label: "Archipelago Network", url: "https://archipelagonetwork.org/introducing-digital-cyclades/" }],
    image: "img/digital-cyclades.jpg",
    photosLabel: "From the collections",
    photos: [{"src":"img/digital-cyclades/05-vekris.jpg","caption":"Ioannis Vekris showing a picture of his father's caique. Courtesy Maurizio Borriello"},{"src":"img/digital-cyclades/02-aegiali-caique.jpg","caption":"Fishing caique in Aegiali bay, Amorgos. Michalis Vekris collection"},{"src":"img/digital-cyclades/03-tarsanas.jpg","caption":"Wooden boatbuilding at the Tarsanas shipyard, Syros. Photo: Kostas Damianidis"},{"src":"img/digital-cyclades/04-atsonios.jpg","caption":"Giannis Atsonios drying cookware, c. 1965. Atsonios Pottery, Sifnos"},{"src":"img/digital-cyclades/06-naoussa-slides.jpg","caption":"Photographs of Paros's maritime heritage at the Naoussa Folklore Museum. Photo: Maurizio Borriello"},{"src":"img/digital-cyclades/07-milos-mining.jpg","caption":"Photographs of Milos's mining heritage, digitised by Archipelago Network"},{"src":"img/digital-cyclades/01-santorini.jpg","caption":"Northern coast of Santorini. Photo: Maurizio Borriello"}],
  },
  {
    id: "extraction-in-the-cyclades",
    title: "Extraction in the Cyclades: Digital Traces",
    year: "2024–", sort: 2024.9,
    formats: ["research"], role: "Co-lead researcher",
    places: ["Antiparos", "Milos", "Naxos", "Serifos", "Tinos"], platform: "Archipelago Network", image: "img/extraction-in-the-cyclades.jpg",
    summary: "Mining heritage on five islands: archives, commissions and a public programme.",
    text: [
      "Research on the history and present of mineral extraction on five islands, from the late nineteenth century to today: emery mining in the villages of Naxos, sulphur mining and labour organising on Milos, iron mining on Antiparos and Serifos, and the marble quarries of northern Tinos. Jacob Moe and Eleni Zaras lead the field research and the digitisation of endangered photographic, audiovisual and oral-history collections held by local museums, associations and companies.",
      "The project also commissions new work: an essay film by Sofia Dona on women in the 1916 Serifos miners' strike (Stonethrowers, 2026) and a photographic investigation by Ignacio Acosta of mining infrastructure and memorial sites on all five islands. Selected archival material and the artists' works are being made available open-access, and presented on the islands through a public programme."
    ],
    credits: "Research co-led by Jacob Moe and Eleni Zaras · Archipelago Network · Commissions Sofia Dona, Ignacio Acosta · Local partners: Manolis D. Manolas Ecomuseum of Koronos-Naxos, Megalo Livadi Association of Serifos, Kotoki Art Space, Theotikos Sotiros Greek Marble, Dionyssomarble, Imerys Industrial Minerals Greece, Milos Mining Museum · Under the auspices of and supported by the Ministry of Culture",
    venues: [
      "5th International Cycladological Conference, Milos — 17 Sep 2025",
      "Archaeological Dialogues, Rethymno — 30 May 2025",
      "Symposium “Serifos: From Perseus to the Present”, Athens University History Museum — 24 May 2025",
    ],
    links: [{ label: "Archipelago Network", url: "https://archipelagonetwork.org/extraction-in-the-cyclades-digital-traces/" }],
    related: ["stonethrowers"],
  },
  {
    id: "mirrors",
    title: "Mirrors: Trans-Mediterranean Archive Dialogue",
    year: "2022–23", sort: 2023.0,
    formats: ["research"], role: "Researcher",
    places: ["Syros", "Beirut", "Cairo"], platform: "Archipelago Network, UMAM D&R, Cimatheque", image: "img/mirrors.jpg",
    summary: "An exchange on archival practice between Syros, Beirut and Cairo.",
    text: [
      "A year-long exchange of archival expertise and content between three organisations on the Mediterranean coast: Archipelago Network (Syros), UMAM Documentation and Research (Beirut) and Cimatheque – Alternative Film Centre (Cairo). Beginning in November 2022, the partners exchanged expertise on archival practice and shared content between their collections.",
      "Co-funded by the European Union through Thoulathy, a programme for collaboration between cultural organisations in the global North and South, implemented by Culture Resource and MitOst. The exchange led to the case study Islands of Memory, written with Marina Markellou for the project's publication, and was presented at the 18th EUTIC International Conference in Bordeaux in October 2023."
    ],
    credits: "With Marina Markellou",
    venues: ["18th EUTIC International Conference, Bordeaux — Oct 2023"],
    links: [{ label: "Archipelago Network", url: "https://archipelagonetwork.org/mirrors-project/" }],
    related: ["islands-of-memory"],
  },
  {
    id: "apex-2024",
    title: "APEX 2024: Greece",
    year: "2024", sort: 2024.4,
    formats: ["research"], role: "Host",
    places: ["Athens", "Syros"], platform: "Archipelago Network × NYU MIAP", image: "img/apex-2024.jpg",
    summary: "An audiovisual preservation exchange with NYU's MIAP programme, on two community archives in Athens and Syros.",
    text: [
      "Archipelago Network hosted the 2024 Audiovisual Preservation Exchange (APEX), the international programme of New York University's Moving Image Archiving and Preservation (MIAP) course, for ten days in May 2024. Archivists, MIAP students and local participants split into two working groups, each on a community-scale collection.",
      "In Athens, one group worked on cataloguing and access policies for Of the Anonymous, an archive of Greek and international amateur films on Super 8 and 16mm. On Syros, the other catalogued, partly digitised and set up storage for the archive of Aigaio Radio & TV, the public-access station founded in Ano Syros in 1988, whose shelves hold thousands of regional radio and television broadcasts, much of it on VHS. The Athens group joined the Syros team for the final days.",
      "Two public events opened the work up. A crash course in preserving magnetic media, on digitising and organising VHS tapes, ran as part of the 2nd Documenting Heritage Festival in Ano Syros. The exchange closed with a presentation of the cataloguing and digitisation at the Cultural Center of Ermoupoli, co-hosted with SIFF, and a screening of Aigaio broadcasts from the mid and late 1990s: local community events and news."
    ],
    credits: "Hosted by Archipelago Network with NYU Tisch Moving Image Archiving and Preservation · Athens group: Kim Tarr, Juliana Principe, Julia Delgadillo, Clara Sanchez, Nikos Mitrogiannopoulos, Orfeas Anastasiadis · Syros group: Shahed Dowlatshahi, Mona Jimenez, Charlie Norbury, Matt Yang, Neil Brydon, Syrina Nuemah, Fin Hatfield, Petros Freris, Xeni Kottaki, Thodoris Panagos · With the NYU Martin Scorsese Department of Cinema Studies, Elías Querejeta Zine Eskola, AVP, Urbanski, the Image Permanence Institute, the Municipality of Syros-Ermoupoli and SIFF",
    venues: [
      "Cataloguing and access, Of the Anonymous, Athens — 22–25 May 2024",
      "Cataloguing, digitisation and storage, Aigaio Radio & TV, Ano Syros — 22–31 May 2024",
      "Preserving Magnetic Media: Crash Course, 2nd Documenting Heritage Festival, Ano Syros — 26 May 2024",
      "Presentation and screening with SIFF, Cultural Center of Ermoupoli — 31 May 2024",
    ],
    photosLabel: "Photos",
    photos: [
      { src: "img/apex-2024/01-aigaio-sign.jpg", caption: "The Ano Syros cultural centre, home of Aigaio FM" },
      { src: "img/apex-2024/02-cataloguing-table.jpg", caption: "The Syros working group cataloguing tapes" },
      { src: "img/apex-2024/03-handling-tapes.jpg", caption: "Inspecting tapes from the Aigaio archive" },
      { src: "img/apex-2024/04-vhs-stacks.jpg", caption: "VHS broadcasts sorted for cataloguing" },
      { src: "img/apex-2024/05-labels.jpg", caption: "Accession labels for the Aigaio collection" },
      { src: "img/apex-2024/06-vcr.jpg", caption: "Inside a VHS deck during digitisation" },
      { src: "img/apex-2024/07-audio-cassettes.jpg", caption: "Audio cassettes from the station's shelves" },
      { src: "img/apex-2024/08-station-photos.jpg", caption: "Photographs of the station over the years, on the studio wall" },
      { src: "img/apex-2024/09-aigaio-poster.jpg", caption: "A poster from Aigaio 96 MHz" },
      { src: "img/apex-2024/10-workflow.jpg", caption: "Talking through the digitisation workflow" },
      { src: "img/apex-2024/11-sound-projector.jpg", caption: "A sound projector for small-gauge film" },
      { src: "img/apex-2024/12-film-reels.jpg", caption: "Small-gauge film reels and boxes" },
    ],
    links: [{ label: "Archipelago Network", url: "https://archipelagonetwork.org/apex-2024-greece-nyus-miap-program/" }],
    related: ["amateur-films-cyclades", "siff"],
  },
  {
    id: "anthemis",
    title: "Anthemis",
    year: "2021–22", sort: 2022.3,
    formats: ["research"], role: "Producer",
    places: ["Syros", "Berlin"], platform: "Archipelago Network", image: "img/anthemis.jpg",
    summary: "A digital herbarium for Syros, with Hypercomf.",
    text: [
      "A digital herbarium of plant life on Syros. Photo-quadrats record plant communities at seven sites tied to the island's human and plant histories: Aerolithos, Ferekydis's Cave, Kyperousa, Amerikanou, Panavlies, Pagos and the old Lazaretto. Each entry is linked to weather data, species information and audiovisual archives.",
      "Every photo is tagged with its geolocation and the conditions at the moment it was taken, so a site can be found again and compared across seasons; walkers are asked to record at least nine quadrats per location. The online platform pairs each quadrat with species notes from a resident scientific team, the botanist Nikos Kailis and the ecologist and forester Konstantinos Katagas, and with local sayings and stories about the plants.",
      "The field toolkit fits in a waterproof backpack: a collapsible four-part quadrat frame, an action camera, a notebook for a hike diary and a data hub with sensors for position, air pressure, temperature, humidity and soil moisture, read through a phone. The hub was built by Kudzu Technologies, in a case designed by Adamantia Alexopoulou and printed at the University of the Aegean's Department of Products and Systems Design Engineering on Syros. Anyone can borrow it, or add plant portraits, notes, recordings and stories to the archive."
    ],
    credits: "Concept and realisation Hypercomf and Archipelago Network · Production Jacob Moe and Eleanna Papathanasiadi · Species identification Nikos Kailis and Konstantinos Katagas · Data hub Kudzu Technologies; case design Adamantia Alexopoulou, University of the Aegean",
    photos: [
      { src: "img/anthemis/01-kyperousa-terraces.jpg", caption: "Terraces at Kyperousa, one of the seven sites" },
      { src: "img/anthemis/02-field-walk.jpg", caption: "Walking a site with the field toolkit" },
      { src: "img/anthemis/03-field-map.jpg", caption: "Planning a field walk on a map of Syros" },
      { src: "img/anthemis/04-quadrat.jpg", caption: "A photo-quadrat over an inscription at the Lazaretto" },
      { src: "img/anthemis/05-flowers.jpg", caption: "Anthemis rigida in flower" },
      { src: "img/anthemis/06-quadrat-page.jpg", caption: "Nine quadrats from the Lazaretto" },
      { src: "img/anthemis/07-website.jpg", caption: "A quadrat entry on the online herbarium, Kyperousa, October 2021" },
    ],
    venues: [
      "Educational Seminar in Digital Tools for Culture, Syros — May 2022",
      "“Anthemis: Methods, Process”, Whole Life Academy, HKW Berlin — 26 Mar 2022",
    ],
    links: [{ label: "Herbarium", url: "https://anthemis.archipelagonetwork.org/" }, { label: "HKW Mediathek", url: "https://mediathek.hkw.de/en/video/anthemis--methods--process" }],
  },
  {
    id: "desktop-shortcuts",
    title: "Desktop Shortcuts",
    year: "2021–22", sort: 2022.2,
    formats: ["research"], role: "Co-convener",
    places: ["Berlin"], platform: "The Whole Life Academy, HKW",
    image: "img/desktop-shortcuts.jpg",
    summary: "A six-month online workshop on the desktop as an archival site and method, co-convened for HKW's Whole Life Academy.",
    text: [
      "The desktop began as a flat surface for completing a task, often a collective one: a fixed meeting place around which different people gather. Desktop Shortcuts took the word's migration into computing as more than a metaphor, and asked what it means to treat the computer desktop as an archival site and an archival method.",
      "Co-convened with Geli Mademli and Marie Schamboeck for the second edition of the Whole Life Academy at Haus der Kulturen der Welt, the workshop met online from October 2021 to March 2022 with seven artists and researchers: Lawrence Alexander, Shobun Baile, Stella N. Christou, Rosemary Grennan, Andi Johnson, Felix Mittelberger and Erik Stein. Sessions moved between Harun Farocki, Aby Warburg, a visit to the Vilém Flusser Archive and the participants' own screens.",
      "It ended in two outputs. Erik Stein and Rosemary Grennan built an autonomously hosted, deliberately simple database of the links and references behind each participant's practice. Stella N. Christou's ABOULOmania, made with Field—Effect Transistors, is a poetic game of disorder: a simulated desktop where shortcuts become the things needed for dinner, after Nikola Tesla's rituals at the table, in a process that leads to everything except eating."
    ],
    credits: "Convened by Geli Mademli, Jacob Moe and Marie Schamboeck · Participants: Lawrence Alexander, Shobun Baile, Stella N. Christou, Rosemary Grennan, Andi Johnson, Felix Mittelberger, Erik Stein · Image: ABOULOmania, courtesy of Stella N. Christou",
    venues: ["The Whole Life Academy, Haus der Kulturen der Welt, Berlin (online) — Oct 2021 – Mar 2022"],
    links: [{ label: "Workshop findings on The Whole Life", url: "https://wholelife.hkw.de/desktop-shortcuts-databases-simulations/" }],
    related: ["desktop-digital-culture", "archive-and-its-double"],
  },


  {
    id: "price-of-scotch",
    title: "The Price of Scotch",
    year: "2014", sort: 2014.8,
    formats: ["sound"], role: "Host, producer",
    places: ["Athens"], platform: "Amagi Radio",
    image: "img/price-of-scotch.jpg",
    summary: "A themed Friday-night broadcast out of Athens on Amagi Radio: lounge, future sound, interviews and audio play.",
    text: [
      "“Friday nights out of Athens live with AMAGI RADIO, a signature malt blend.” The Price of Scotch was a themed weekly broadcast on Amagi Radio, an Athens internet station, running from October to December 2014. Each two-hour show moved through lounge, jazz, house and future sound, mixing interviews, live poetry and audio play, with segments called in from Berlin, Los Angeles and Miami.",
      "Themes ranged from Duchamp and Jasper Johns to cinemascope, cumbia and a descent to the earth's core, and the season closed with a three-part audio sermon, best heard in a cathedral."
    ],
    credits: "Hosted and produced by Jacob Moe · Amagi Radio, Athens · Oct–Dec 2014 · 8 broadcasts (9 recordings)",
    embeds: [
      { title: "10.24 Broadcast: Bossa, New Brazil and Jasper Johns · 24 Oct 2014 · 2:00:53", src: "https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&light=1&feed=%2FTheAthensBroadcast%2F1024-broadcast-bossa-new-brazil-and-jasper-johns%2F", url: "https://www.mixcloud.com/TheAthensBroadcast/1024-broadcast-bossa-new-brazil-and-jasper-johns/" },
      { title: "10.10 Broadcast: Smooth Glitch, Future Sound, Duchamp · 10 Oct 2014 · 2:00:53", src: "https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&light=1&feed=%2FTheAthensBroadcast%2F1010-broadcast-smooth-glitch-future-sound-duchamp%2F", url: "https://www.mixcloud.com/TheAthensBroadcast/1010-broadcast-smooth-glitch-future-sound-duchamp/" },
      { title: "10.3 Broadcast: Dettman, Live Poetry, Sailing · 3 Oct 2014 · 2:00:20", src: "https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&light=1&feed=%2FTheAthensBroadcast%2F103-broadcast-dettman-live-poetry-sailing%2F", url: "https://www.mixcloud.com/TheAthensBroadcast/103-broadcast-dettman-live-poetry-sailing/" },
      { title: "31.10 Broadcast: Raoül Dukes, Ether, Debussy in Japan · 31 Oct 2014, part 1 · 58:43", src: "https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&light=1&feed=%2FTheAthensBroadcast%2F3110-broadcast-rao%C3%BCl-dukes-ether-debussy-in-japan%2F", url: "https://www.mixcloud.com/TheAthensBroadcast/3110-broadcast-rao%C3%BCl-dukes-ether-debussy-in-japan/" },
      { title: "Babylon · 31 Oct 2014, part 2 · 59:44", src: "https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&light=1&feed=%2FTheAthensBroadcast%2Fbabylon-22%2F", url: "https://www.mixcloud.com/TheAthensBroadcast/babylon-22/" },
      { title: "Scotch ’n Film: Marilyn Monroe, Italian Canticles, Pina Bausch, Replicants · Nov 2014 · 2:00:18", src: "https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&light=1&feed=%2FTheAthensBroadcast%2Fscotch-n-film-marilyn-monroe-italian-canticles-pina-bausch-replicants%2F", url: "https://www.mixcloud.com/TheAthensBroadcast/scotch-n-film-marilyn-monroe-italian-canticles-pina-bausch-replicants/" },
      { title: "Scotch ’n Soothe: Cumbia, Jurassic, Nu Disco, Pharoah Sanders · Nov 2014 · 1:59:00", src: "https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&light=1&feed=%2FTheAthensBroadcast%2Fscotch-n-soothe-cumbia-jurassic-live-segment-nu-disco-pharaoh-sanders%2F", url: "https://www.mixcloud.com/TheAthensBroadcast/scotch-n-soothe-cumbia-jurassic-live-segment-nu-disco-pharaoh-sanders/" },
      { title: "Journey to the Molten Earth’s Core · Dec 2014 · 1:55:54", src: "https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&light=1&feed=%2FTheAthensBroadcast%2Fthe-price-of-scotch-journey-to-the-molten-earths-core%2F", url: "https://www.mixcloud.com/TheAthensBroadcast/the-price-of-scotch-journey-to-the-molten-earths-core/" },
      { title: "The Last Sip: The Final 2014 Scotch · Dec 2014 · 2:00:10", src: "https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&light=1&feed=%2FTheAthensBroadcast%2Fthe-last-sip-the-final-2014-scotch%2F", url: "https://www.mixcloud.com/TheAthensBroadcast/the-last-sip-the-final-2014-scotch/" },
    ],
    venues: ["Amagi Radio, Athens — Fridays, Oct–Dec 2014"],
    links: [{ label: "All shows on Mixcloud", url: "https://www.mixcloud.com/TheAthensBroadcast/" }],
  },

  /* ---------------- TEXTS ---------------- */
  { id: "islands-of-memory", title: "Islands of Memory: Case Studies in Archival Management", year: "In press", sort: 2026.95, formats: ["text"], role: "Co-author", places: ["Cyclades"], platform: "Cimatheque", image: "img/islands-of-memory.jpg", summary: "With Marina Markellou. In Mirrors: Trans Mediterranean Archive Dialogue.",
    text: [
      "A case study written with Marina Markellou for the publication of Mirrors: Trans-Mediterranean Archive Dialogue, on archival management at Archipelago Network and its work with community collections in the Cyclades."
    ],
    related: ["mirrors"],
  },
  { id: "crafts-of-the-sea-chapter", title: "Crafts of the Sea: Documentation of Maritime Knowledge", year: "2026", sort: 2026.1, formats: ["text"], role: "Author", places: ["Cyclades"], platform: "Archaeopress", summary: "In The Future by the Sea.",
    text: [
      "A chapter on the documentation of maritime knowledge in the Cyclades, drawing on the Maritime Trades of the Cyclades research and the Crafts of the Sea exhibitions, in The Future by the Sea: Engaging with Maritime Archaeological Research during the Climate Emergency, edited by Katerina Velentza and Brandon Braun (Archaeopress Access Archaeology, 2026). The volume gathers projects worldwide that record, monitor and protect maritime heritage threatened by climate change; it is free to download."
    ],
    links: [{ label: "Archaeopress", url: "https://www.archaeopress.com/Archaeopress/Products/9781805832942" }],
    related: ["crafts-of-the-sea","maritime-trades"],
    image: "img/crafts-of-the-sea-chapter.jpg",
  },
  { id: "seeds-soil-pots", title: "Seeds, Soil and Pots", year: "2024", sort: 2024.5, formats: ["text"], role: "Author", places: ["Sifnos"], platform: "Future Farmers / KIRKI", image: "img/seeds-soil-pots.jpg", summary: "In Seed Journey Pamphlet Series No. 9, Soil Horizon.",
    text: [
      "A text for Seed Journey Pamphlet Series No. 9, published by Future Farmers and KIRKI for Soil Horizon on Sifnos in 2024, where the Potters of Sifnos films were also shown."
    ],
    related: ["potters-of-sifnos"],
  },
  { id: "pottery-europeana", title: "Pottery of Sifnos: Ceramic Craft in the Greek Cyclades", year: "2023", sort: 2023.4, formats: ["text"], role: "Author", places: ["Sifnos"], platform: "Europeana", summary: "A Europeana story on Sifnos's pottery workshops, told through the potters' own words and four of the thirteen films.", links: [{ label: "Europeana", url: "https://www.europeana.eu/en/stories/pottery-of-sifnos" }],
    text: [
      "Sifnos has been synonymous with pottery in the Cyclades for centuries. Clay good enough for heat-proof cookware, long sunny days to dry it and brush to fire the island's wood kilns sustained a production of everyday objects and techniques that has evolved since the early eighteenth century; more than fifteen workshops still work in the island's bays and inland villages.",
      "Written for Europeana's CRAFTED project, which promoted traditional and contemporary crafts, the story traces how Archipelago Network's research began at the urging of islanders hoping to found a pottery museum, and was carried out with the Sifnos Potters' Union. It brings together digitised photographs and documents with four of the thirteen workshop films, and with the voices of potters Giannis Lembesis, Giorgos Exylzes, Antonis K. Kalogirou and Antonis Atsonios, on learning, on tradition, and on a craft facing a tourism economy. As Atsonios, a fourth-generation potter in Vathi, puts it: “Crafts don't fade away that easily.”"
    ],
    related: ["potters-of-sifnos"],
    image: "img/pottery-europeana.jpg",
    credits: "Written by Jacob Moe (Archipelago Network) · Europeana, published 7 July 2023 · CRAFTED project",
  },
  { id: "digital-community-heritage", title: "Digital Community Heritage and Open Access", year: "2022", sort: 2022.9, formats: ["text"], role: "Contributor", places: [], platform: "Creative Commons", summary: "A report mapping how open digital community heritage projects are, for the Creative Commons Open Culture Platform.", links: [{ label: "Report", url: "https://cc-digital-community-heritage.pubpub.org/pub/report" }],
    text: [
      "Throughout 2022 the Creative Commons Open Culture Platform ran six working groups proposed and voted on by its members. This multilingual report sets out the research of the Digital Community Heritage group, which mapped the openness of initiatives where communities contribute to a shared heritage cause, collected international cases, and identified good practice and common challenges.",
      "Through a public survey and desk research the group gathered 52 initiatives and selected 27, from Fortepan and Topotheque to Wikimedia Nigeria and SUCHO, among them Archipelago Network. Each was classed as community-driven, community-fuelled or community-oriented, placed in a ten-part typology from crowdsourcing and folksonomy to community archiving and participatory data governance, and graded on how far it allows public contribution, uses open licences that permit creative reuse, and builds on open-source tools. The data and visualisations are published openly with the report."
    ],
    credits: "By Mariana Ziku and Bettina Fabos, with Alhassan Mohammed Awal, Marie-Claire Dangerfield, Maria Drabczyk, Revekka Kefalea, Jacob Moe, Ngozi Osuchukwu and María R. Osuna Alarcón · CC Open Culture Working Group · Published 30 Nov 2022 · DOI 10.21428/9eb74dbf.0c46e6be",
  },
  {
    id: "4924800-seconds",
    title: "4.924.800 Seconds",
    year: "2022", sort: 2022.6,
    formats: ["text"], role: "Author, translator",
    places: ["Syros"], platform: "SIFF",
    image: "img/4924800-seconds.jpg",
    summary: "The ten-year publication of the Syros International Film Festival, with photographs, commissioned texts and an index of every event and location since 2013.",
    text: [
      "4.924.800 Seconds captures the Syros International Film Festival's first ten years through a series of photographs, commissioned texts and an extensive index of every Festival event since its inception in 2013, together with documentation of each location used across the island.",
      "Jacob Moe contributed texts, including “Ten Frames” with Cassandra Celestin and Aaron Khandros, and worked on the translation and proofreading of the bilingual edition with Geli Mademli."
    ],
    credits: "Editor: Eva Vaslamatzi · Texts: James Bridle, Cassandra Celestin, Aaron Khandros, Geli Mademli, Jacob Moe, Eva Stefani · Photographs: Myrto Tzima, Alexandros Petrakis · Graphic design: OGUST · Printing: Future Format · Syros, July 2022, edition of 500",
    pages: ["scans/siff-book-01.jpg","scans/siff-book-02.jpg","scans/siff-book-03.jpg"],
    links: [{ label: "Catalogue", url: "https://syrosfilmfestival.org/10-years-siff-anniversary-catalogue/" }, { label: "“Ten Frames” (PDF)", url: "https://www.arsenal-berlin.de/assets/Archiv_Distribution/Text/Ten_Frames_SyrosInternationalFilmFestival.pdf" }],
    related: ["siff"],
  },
  {
    id: "engraved-ships",
    title: "Engraved Ships, Living Traditions",
    year: "2022", sort: 2022.55,
    formats: ["text"], role: "Author",
    places: ["Syros"], platform: "Shipped, Pink House Press",
    image: "img/engraved-ships.jpg",
    summary: "An essay on boatbuilding, memory and tradition on Syros, from the ship engravings of Kastri to the lofting floor of the Tarsanas shipyard.",
    text: [
      "Written for Shipped, a 16-page magazine on the industrial, maritime and artistic histories of Syros, published by Pink House Press for the Young Patrons of the Cycladic Museum's summer weekend in Ermoupolis, May 2022. The essay draws on fieldwork for the Archipelago Network's research on traditional boatbuilding on Syros.",
      "From the essay:",
      "“It is a difficult craft to learn,” Makis tells me. “You need several years just to learn the names of all the tools involved.” We walk through the workshop as he pulls dusty tools and pieces of wood down from the rafters, using them to illustrate the three traditional methods of boatbuilding passed experientially from generation to generation: the half-model, the ingenious single mold, and finally the lofting floor, the most advanced and precise method of all. At first glance, the lofting floor resembles a massive, multicolored kinetic painting: hundreds of lines, red, blue, green and yellow, arranged in closely woven, intersecting curves. Makis continues: “Each one represents a specific part of a particular boat. When the floor filled up with lines, we would paint it over and start again. And they always used to tell the kids working here to leave the workshop when my uncle designed using the lofting floor. It was a closely guarded family secret.”"
    ],
    credits: "Jacob Moe · In Shipped (PHp n. 102), Pink House Press, Syros 2022 · Design by Ersi Varveri and Gijs Waterschoot · 30 × 25 cm, 16 pp., edition of 300",
    venues: ["Young Patrons of the Cycladic Museum summer weekend, Ermoupolis — May 2022"],
    pages: ["scans/shipped-01.jpg","scans/shipped-02.jpg","scans/shipped-03.jpg","scans/shipped-04.jpg","scans/shipped-05.jpg","scans/shipped-06.jpg","scans/shipped-07.jpg","scans/shipped-08.jpg","scans/shipped-09.jpg"],
    links: [{ label: "Pink House Press", url: "https://pinkhousepress.org/shipped/" }],
    related: ["boatbuilding-on-syros", "crafts-of-the-sea"],
  },
  {
    id: "desktop-digital-culture",
    title: "Desktop as Digital Culture: A Conversation with Dragan Espenschied",
    year: "2022", sort: 2022.5,
    formats: ["text"], role: "Author",
    places: ["Berlin"], platform: "HKW, Whole Life Academy",
    image: "img/desktop-digital-culture.jpg",
    summary: "A conversation with artist and digital preservationist Dragan Espenschied on how to archive the desktop, opening Proximities: Folded Readings on the Archival (HKW, 2022).",
    text: [
      "The opening contribution to Proximities: Folded Readings on the Archival, a publication by Haus der Kulturen der Welt drawing on the research of the Whole Life Academy, an interdisciplinary and collaborative programme on archival positions, infrastructures and materialities.",
      "Starting from the question of how one should archive a desktop, the conversation moves from Rhizome's emulation of Cory Arcangel's Bomb Iraq and Vilém Flusser's computer, through artists' desktops as places of expression, to downloading as a gesture of trust and the customised desktop as a form of digital folklore.",
      "From the conversation:",
      "JM: Lastly, I was wondering about this term “digital folklore” you've written about. What does it mean in the context of the desktop?",
      "DE: I think of projects where artists are consciously designing desktops and using them as an expressive device. They also relate to restrictions that were imposed over time. If you are a fan of desktops, you will have noticed that your customization options have been shrinking. […] What we now have left is this exciting dark mode [laughs]. […] If you take a look at the classic Macintosh customization software Kaleidoscope, you have all these options for choosing the style for everything, including user designed skins for windows, flamboyant icon sets, the look of every checkbox. So if you would use this one, your OK buttons would look like this and an elephant would be on top of all the windows on your computer. It would look super cool science fiction chrome-ey, or resemble mid-nineties tech aesthetics [laughs], and here we have friendly tech and oh, here's one that looks like robotic fish. I believe there is an incredible desire to design your desktop, to appropriate it, make it yours. I would definitely call this folklore because, by any standards of workplace efficiency, these customizations fail dramatically."
    ],
    credits: "Jacob Moe with Dragan Espenschied · In Proximities: Folded Readings on the Archival, ed. Priyanka Basu, Naz Cuguoğlu, Ann Harezlak, Lama El Khatib, Sonja Mattes, Marie Schamboeck and Ting Tsou · Haus der Kulturen der Welt, Berlin 2022 · 16 pp., folded paperback with insert · ISBN 978-3-00-071818-2",
    links: [{ label: "HKW publication page", url: "https://archiv.hkw.de/en/media/publikationen/2022_publikationen/publikation_proximities_folded_readings_on_the_archival.php" }],
    related: ["archive-and-its-double", "desktop-shortcuts"],
  },
  {
    id: "archive-and-its-double",
    title: "The Archive and Its Double",
    year: "2021", sort: 2021.75,
    formats: ["text"], role: "Co-author",
    places: ["Berlin", "São Paulo"], platform: "The Whole Life Academy, HKW",
    image: "img/archive-and-its-double.jpg",
    summary: "An essay on Vilém Flusser's mirrored archives in Berlin, Cologne and São Paulo, with a speculative glossary, written with Geli Mademli and Marie Schamboeck.",
    text: [
      "Vilém Flusser's papers exist three times over: originals in Cologne and Berlin, and an entirely digital “mirror” collection in São Paulo. Following a visit to the Vilém Flusser Archive in Berlin, the essay reads this dispersed archive through the logic of the double, asking what a digital twin is, how such copies might be read as images or symbols, and how a mirrored archive becomes a distributed memorial.",
      "It closes with a speculative glossary, Imageism, Surfile and Techno-imagined Communities, which borrows and bends Flusser's own concepts as a way of unlearning canonical ideas of the archive. Published as part of the Whole Life Academy workshop Desktop Shortcuts.",
      "From the essay:",
      "“Still it seems to be far less fruitful to investigate ‘originals’ than to construe the locations that host and archive Flusser’s work in one form or another, establishing a kind of distributed memorial that provides global access whilst researching locally in parallel. Additionally, the ‘mirror’ collection in São Paulo introduces a certain terminological allure.",
      "A mirror cannot but react.",
      "Whatever is newly digitized in Berlin will be transmitted to São Paulo as well, and findings are planned to be shared. A dialogue that brings us back to the table, our desktop, where we gather, exchange, reflect, mirror, and learn from each other.”"
    ],
    credits: "Geli Mademli, Jacob Moe and Marie Schamboeck · The Whole Life: An Archive Project, Haus der Kulturen der Welt, 1 October 2021 · Photos of the Vilém Flusser Archive, Berlin: Laura Fiorio",
    links: [{ label: "Read on The Whole Life", url: "https://wholelife.hkw.de/the-archive-and-its-double/" }],
    related: ["desktop-shortcuts", "desktop-digital-culture"],
  },
  {
    id: "redefining-documentary",
    title: "Redefining a Documentary Practice",
    year: "2020", sort: 2020.5,
    formats: ["text"], role: "Author",
    places: ["Athens"], platform: "ARTWORKS",
    image: "img/redefining-documentary.jpg",
    summary: "An essay on casting, copying and restaging in the work of three ARTWORKS fellows: Anastasia Douka, Stella Dimitrakopoulou and Orestis Mavroudis.",
    text: [
      "Written as an ARTWORKS mentor for the 2nd SNF Artist Fellowship Program, the essay starts from John Grierson's 1926 review of Robert Flaherty's Moana, often cited as the first use of the word “documentary”, and follows the term's contested claim to the real beyond cinema: into Anastasia Douka's paper casts of Athenian monuments, Stella Dimitrakopoulou's copied choreography in Frauen danst Frauen, and Orestis Mavroudis's invented anniversary for a vanished monolith in the Italian Alps.",
      "From the essay:",
      "“On February 8, 1926, filmmaker John Grierson reviewed Robert J. Flaherty’s Moana, an early docufiction film shot on the Samoan island of Savai’i, in the New York Sun. ‘Being a visual account of events in the daily life of a Polynesian youth and his family, [the film] has documentary value,’ he declared. This phrase is often cited as the first usage of the term ‘documentary’ in relation to a filmic work, and has since then been most closely associated with the medium of film. But the ambiguities surrounding this term — its claim to reality, its license for the ‘creative treatment of actuality,’ in Grierson’s words — resonate far beyond the realm of cinema to a range of mediums and techniques.",
      "[…] Through their inherent frictions, these practices of casting, copying and restaging point towards a form of documentary practice premised on mediation and complexity. In the movement from sculpture to sculpture, from gesture to moving image, from memory to event, actuality is molded, improvised and renegotiated. Far from the traditional concerns of documentary film, these artists nonetheless assert and expand the field’s contested claim to the real.”"
    ],
    credits: "Jacob Moe · ARTWORKS Readings, 2 September 2020 · Image: Stella Dimitrakopoulou, stills from Frauen danst Frauen and Rosas danst Rosas, courtesy of the artist",
    links: [{ label: "Read on ARTWORKS", url: "https://art-works.gr/readings/anastasia-douka-stella-dimitrakopoulou-orestis-mavroudis-redefining-a-documentary-practice/" }],
  },

  /* ---------------- TRANSLATIONS ---------------- */
  { id: "tr-dertilis", title: "George B. Dertilis, At the Crossroads of Six Empires", year: "2027", sort: 2027, formats: ["translation"], role: "Translator", places: [], platform: "Hurst", summary: "A history of modern and contemporary Greece, 1750–2020. Forthcoming.",
    text: [
      "George B. Dertilis's history of modern and contemporary Greece from 1750 to 2020, translated from the Greek. Forthcoming from Hurst."
    ],
  },
  { id: "tr-mitsora", title: "Maria Mitsora, On My Aunt's Shallow Grave White Roses Have Already Bloomed", year: "2018", sort: 2018.6, formats: ["translation"], role: "Translator", places: [], platform: "Yale University Press", summary: "Selected stories. PEN/Heim Translation Fund grant, 2015.",
    text: [
      "Stories by Maria Mitsora, who since the 1970s has refracted modern Greek life through the lens of its mythological past. The translation received a 2015 PEN/Heim Translation Fund grant."
    ],
  },
  { id: "tr-kostis", title: "Kostas Kostis, History's Spoiled Children", year: "2018", sort: 2018.5, formats: ["translation"], role: "Translator", places: [], platform: "Hurst / Oxford University Press", summary: "A history of the modern Greek state.",
    text: [
      "Kostas Kostis's history of how a small Ottoman province became a modern European state, from the eighteenth century to the debt crisis. The title echoes Spyridon Zambelios's nineteenth-century remark that the Greeks were history's spoiled children. A bestseller in Greece on its publication in 2013, it appeared in Jacob Moe's English translation from Hurst in 2018, and in North America from Oxford University Press."
    ],
  },
  { id: "tr-penga", title: "Elena Penga, Pornstar", year: "2018", sort: 2018.4, formats: ["translation"], role: "Translator", places: ["Athens"], platform: "Athens Festival", summary: "Play. Premiered at the Athens Festival, June 2018.",
    text: [
      "Elena Penga's play, inspired by two short stories by Roberto Bolaño, looks behind the façade of the sex industry in contemporary Athens without stereotype or judgement. It was staged by Konstantinos Rigos at the Athens & Epidaurus Festival in 2018, and translated into English by Jacob Moe."
    ],
  },
  { id: "tr-varoufakis", title: "Yanis Varoufakis, Talking to My Daughter About the Economy", year: "2017", sort: 2017.5, formats: ["translation"], role: "Translator", places: [], platform: "Bodley Head / Farrar, Straus and Giroux", summary: "Letters from Greece's former finance minister to his daughter on how capitalism works, and how it fails.",
    text: [
      "Yanis Varoufakis's short book, first published in Greek in 2013, explains the economy to his young daughter through memories of her childhood and familiar stories, from Oedipus and Faust to Frankenstein and The Matrix. Translated from the Greek by Jacob Moe with the author, it was published by The Bodley Head in 2017 and by Farrar, Straus and Giroux in 2018, later in paperback as Talking to My Daughter: A Brief History of Capitalism."
    ],
  },
  { id: "tr-austerity", title: "Austerity Measures: The New Greek Poetry", year: "2016", sort: 2016.5, formats: ["translation"], role: "Translator (selected poems)", places: [], platform: "Penguin; NYRB 2017", summary: "Edited by Karen Van Dyck.",
    text: [
      "Karen Van Dyck's bilingual anthology of the Greek poetry that came out of the crisis years, from literary poets to spoken-word and online poets, published by Penguin in 2016 and in the NYRB Poets series in 2017. Jacob Moe translated a selection of the poems."
    ],
  },
];

window.EVENTS = [
  { date: "16 Aug 2026",  title: "Creative Sifnos: panel on Sifnian pottery (moderator) and screening of seven Potters of Sifnos films", venue: "Bring Your Chair Festival, Artemonas, Sifnos", link: "https://www.bringyourchairfestival.com/en/events/creative-sifnos/" },
  { date: "9 Oct 2026",  title: "Digital Cyclades: Building a Community Generated Cultural Commons", venue: "Digital Commons Conference, Athens", link: "https://digicommons.org/programme/" },
  { date: "17 May 2026", title: "ALPHA MISSION – ΔELOS 2026: The Pulse of Life", venue: "Ancient Theatre of Delos", link: "https://www.demokritos.gr/ncsr-demokritos-joins-alpha-mission-delos-2026-the-pulse-of-life-reconnecting-personal-and-planetary-health-mykonos-delos-may-16-17-2026/" },
  { date: "21 Nov 2025", title: "Fishing in the Cyclades, 20th century–today: community archives and oral history", venue: "Piraeus Bank Group Cultural Foundation, Athens", link: "https://archipelagonetwork.org/an-at-the-piraeus-bank-group-cultural-foundation/" },
  { date: "17 Sep 2025", title: "Extraction in the Cyclades: Digital Traces", venue: "5th International Cycladological Conference, Milos", link: "https://archipelagonetwork.org/5th-international-cycladological-conference/" },
  { date: "Aug 2025",    title: "Voices from the Cyclades", venue: "Visible Evidence XXXI, Philadelphia" },
  { date: "30 May 2025", title: "Extraction in the Cyclades: Digital Traces", venue: "Archaeological Dialogues, Rethymno", link: "https://archipelagonetwork.org/archaeological-dialogues-2025-rethymno-crete/" },
  { date: "24 May 2025", title: "Extraction in the Cyclades: Archival and Artistic Research in Serifos", venue: "Athens University History Museum", link: "https://archipelagonetwork.org/presentation-at-the-symposium-serifos-from-perseus-to-the-present/" },
  { date: "9 May 2025",  title: "Maritime Trades of the Cyclades: screening and discussion", venue: "Athens City Museum", link: "https://archipelagonetwork.org/maritime-trades-of-the-cyclades-screening-discussion-athens-city-museum/" },
  { date: "Nov 2024",    title: "Aegean Heritage in Transition", venue: "Art Work Gallery / Setouchi Triennale, Tokyo", link: "https://www.youtube.com/watch?v=BxUxAiH0bGs" },
  { date: "Nov 2024",    title: "Boatbuilding in the Cyclades", venue: "Labyrinth House, Onomichi" },
  { date: "June 2024",   title: "Pottery of Sifnos: Living Traditions, Evolving Crafts", venue: "British School at Athens", link: "https://www.bsa.ac.uk/events/living-traditions-evolving-crafts-documenting-the-pottery-of-sifnos-island/" },
  { date: "Jan 2024",    title: "Cultural Heritage Law from Below: Community Archives and Human Rights (with Adamantia Rachovitsa)", venue: "University of Bologna, Forlì" },
  { date: "Nov 2023",    title: "Cycladic Maritime Trades", venue: "Future by the Sea Symposium, University of Helsinki (online)", link: "https://traditionalwatercraftaegeansea.wordpress.com/symposium-2023/" },
  { date: "Nov 2023",    title: "Sifnian Pottery and Environmental Heritage", venue: "FLEA Symposium, Sifnos" },
  { date: "Oct 2023",    title: "The Value of Open Access for Empowering Archival Communities (with Marina Markellou and Adamantia Rachovitsa)", venue: "EUTIC Conference, Bordeaux" },
  { date: "June 2023",   title: "Syros International Film Festival: Site Specific Cinema", venue: "Archival Assembly #2, Arsenal, Berlin" },
  { date: "June 2023",   title: "Pottery of Sifnos: Community-Based Archival Methods", venue: "Eye International Conference, Amsterdam" },
  { date: "26 Apr 2023", title: "Archipelago Network: Cycladic Material Knowledge", venue: "Institute for Mediterranean Studies (IMS-FORTH), Rethymno", link: "https://ims.forth.gr/en/news-item/view?id=1525" },
  { date: "18 Jan 2023", title: "Technogeographies of Wooden Boatbuilding: Syros (with Iris Lykourioti)", venue: "TAVROS, Athens", link: "https://tavros.space/projects/the-sea-around-us-3/" },
  { date: "May 2022",    title: "Anthemis: A Digital Herbarium for Syros", venue: "Educational Seminar in Digital Tools for Culture, Syros" },
  { date: "26 Mar 2022", title: "Anthemis: Methods, Process (with Hypercomf and Geli Mademli)", venue: "Whole Life Academy, HKW, Berlin" },
  { date: "12 June 2019", title: "Saracura: premiere", venue: "13th SocDoc Exhibition, Del Mar Theater, Santa Cruz", link: "https://film.ucsc.edu/node/2232" },
];

window.INTERVIEWS = [
  { date: "Aug 2026",    outlet: "Voice of Greece (ERT), “Αποτύπωμα”", by: "Fouli Zavitsanou", lang: "GR", title: "Ιστορίες από πηλό και σίδηρο", kind: "Radio", link: "https://www.onvolos.gr/istories-apo-pilo-kai-sidiro-provoles/" },
  { date: "30 June 2026", outlet: "OW.GR", by: "Paris Kormaris", lang: "GR", title: "Ο Jacob Moe ξέρει τις Κυκλάδες καλύτερα από σένα", kind: "Print", link: "https://www.ow.gr/empnefsi/o-jacob-moe-xerei-tis-kiklades-kalitera-apo-sena/" },
  { date: "17 Nov 2025", outlet: "Elculture", by: "Pepi Nikolopoulou", lang: "EN", title: "Mapping the Cyclades at a time of rapid change", kind: "Print", link: "https://elculture.com/elcmagazine/jacob-moe-mapping-the-cyclades-before-they-change-forever/" },
  { date: "9 Nov 2024",  outlet: "Voice of Greece (ERT), “Καλές θάλασσες – Βάρδια Σαββάτου”", by: "Antonis Karagiannakis", lang: "GR", title: "Director of Archipelago Network", kind: "Radio", link: "https://vog.ert.gr/ondemand/Jacob-Moe-director-of-the-Archipelago-network-on-Saturday-Shift-09-Nov-2024/?lang=en" },
  { date: "11 July 2024", outlet: "Voice of Greece (ERT), “Αποτύπωμα”", by: "Fouli Zavitsanou", lang: "GR", title: "On Crafts of the Sea at the Goethe-Institut", kind: "Radio", link: "https://vog.ert.gr/ondemand/Jacob-Moe-on-oImprint-11-July-2024/?lang=en" },
  { date: "2024",        outlet: "Archisearch, The Paper Ed. 6", by: "Tina Marinaki", lang: "EN", title: "Now and Then, in the Cycladic Archipelago", kind: "Print", link: "https://www.archisearch.gr/interviews/now-and-then-in-the-cycladic-archipelago-a-talk-with-jacob-moe-interview-by-tina-marinaki/" },
  { date: "July 2023",   outlet: "Cyclades24", by: "Giorgos Solaris", lang: "GR", title: "Ο έρωτας του Jacob Moe για τη Σύρο", kind: "Print", link: "https://cyclades24.gr/2023/07/o-erotas-tou-jacob-moe-gia-ti-syro-synentefxi-tou-kallitechnikou-diefthynti-tou-siff/" },
  { date: "28 July 2022", outlet: "Monopoli.gr", by: "", lang: "GR", title: "Ποια είναι η σχέση του κινηματογράφου με τη Σύρο;", kind: "Print", link: "https://www.monopoli.gr/2022/07/28/festival/599296/poia-einai-i-sxesi-tou-kinimatografou-me-ti-syro-o-kallitexnikos-dieythyntis-tou-siff-jacob-moe-mas-apanta/" },
  { date: "20 July 2022", outlet: "OLAFAQ", by: "Christiana Stylianou", lang: "GR", title: "Η παιδική αγάπη του Jacob Moe για τη Σύρο κρατάει για πάντα", kind: "Print", link: "https://olafaq.gr/people/interviews/jacob-moe-syros-interview/" },
  { date: "2021",        outlet: "Culturenow.gr", by: "", lang: "GR", title: "Cassandra Celestin & Jacob Moe: Το SIFF συνεχίζει να διατηρεί έναν προσωπικό χαρακτήρα", kind: "Print", link: "https://www.culturenow.gr/cassandra-celestin-jacob-moe-to-siff-synexizei-na-diatirei-enan-prosopiko-xaraktira/" },
  { date: "2015",        outlet: "YouTube", by: "Lucie Rochette-Montalieu, Marion Biet", lang: "EN", title: "Jacob Moe, managing director of SIFF", kind: "Video", link: "https://www.youtube.com/watch?v=pS3yT7slfWM" },
  { date: "2013",        outlet: "LiFO", by: "Eva Kekou", lang: "GR", title: "Ο 22χρονος Αμερικανός που αγάπησε τη Σύρο", kind: "Print", link: "https://www.lifo.gr/node/261033" },
];

window.ABOUT = {
  bio: [
    "Jacob Moe is a filmmaker, researcher and translator whose work moves between documentary film, radio and the archive, with a focus on island communities.",
    "He holds an MFA in Social Documentation from UC Santa Cruz, where his thesis Radio Saracura built a community radio and film project around a buried river in São Paulo. He co-founded and programmed the Syros International Film Festival for ten years, and founded the Greek Film Series (Mostra de Cinema Grego) in São Paulo.",
    "Since 2019 he has led Archipelago Network, directing more than thirty short documentaries on Cycladic maritime trades, boatbuilding and pottery, and curating the touring exhibition Crafts of the Sea. His sound works have been presented at TAVROS, Stegi Radio, Kinono Tinos and the Art Explora Festival.",
    "He translates Modern Greek literature and history into English for Yale University Press, Penguin and Hurst. He is producing Koukitsa, a folk horror feature by Christina Koutsospyrou and Aran Hughes that won the Finos Film Award at Thessaloniki in 2026.",
  ],
  cv: [
    { head: "Experience", items: [
      ["2019–", "Founder and director, Archipelago Network, Cyclades"],
      ["2020–23", "Radio producer, Stegi Radio, Onassis Foundation"],
      ["2019–22", "Co-convener, Whole Life Academy, Haus der Kulturen der Welt, Berlin"],
      ["2013–23", "Co-founder and artistic director, Syros International Film Festival"],
      ["2016–19", "Founder and curator, Greek Film Series (Mostra de Cinema Grego), São Paulo"],
      ["2012–13", "Director of World Music, KSPC 88.7 FM, Pomona College"],
    ]},
    { head: "Education", items: [
      ["2017–19", "MFA Social Documentation, University of California, Santa Cruz"],
      ["2013–14", "Certificate in Translation of Modern Greek, Academy of Athens"],
      ["2009–13", "BA Politics, Pomona College"],
    ]},
    { head: "Awards and fellowships", items: [
      ["2026", "Finos Film Award, Agora Crossroads, Thessaloniki (Koukitsa, as producer)"],
      ["2025", "Research Centre for the Humanities fellowship"],
      ["2016", "Fulbright study and research fellowship, ECA-USP, São Paulo"],
      ["2015", "PEN/Heim Translation Fund grant"],
      ["2013–14", "Ourani / Petros Haris Foundation translation fellowship"],
      ["2010–12", "Pomona College Scholar"],
    ]},
    { head: "Languages", items: [
      ["", "English (native), Greek and Italian (fluent), Portuguese (advanced), French (intermediate), Spanish (basic)"],
    ]},
  ],
};
