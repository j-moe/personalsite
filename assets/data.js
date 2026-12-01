/* ------------------------------------------------------------------
   Jacob Moe — site content
   Edit this file to add or change works. Each work needs:
     id (used in the URL, letters/digits/hyphens), title, year (display),
     sort (number, for ordering), formats (see FORMATS), role, places.
   Optional: platform, image, text, credits, episodes, venues, links, vimeo.
   ------------------------------------------------------------------ */

window.SITE = {
  name: "Jacob Moe",
  tagline: "Filmmaker, curator and translator working with film, sound and archives in the Aegean.",
  email: "jacobtmoe@icloud.com",
  vimeoChannel: "https://vimeo.com/archipelagonetwork",
  url: "https://jacobmoe.net",        // your domain, no trailing slash. Used for links in search results and share cards.
  domain: "jacobmoe.net",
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
    credits: "Directed by Jacob Moe · Produced by Archipelago Network",
    episodes: [
      { title: "Ioannis Vasiliopoulos", dur: "10:33", image: "img/mt-vasiliopoulos.jpg" },
      { title: "Anthi Arvaniti",        dur: "16:23", image: "img/mt-arvaniti.jpg" },
      { title: "Manolis Zisimopoulos",  dur: "11:22", image: "img/mt-zisimopoulos.jpg" },
      { title: "Nikolaos Vekris",       dur: "17:28", image: "img/mt-n-vekris.jpg" },
      { title: "Michalis Prasinos",     dur: "07:41", image: "img/mt-m-prasinos.jpg" },
      { title: "Kostas Prasinos",       dur: "11:20", image: "img/mt-k-prasinos.jpg" },
      { title: "Stathis Aliprantis",    dur: "16:42", image: "img/mt-aliprantis.jpg" },
      { title: "Ioannis Vekris",        dur: "09:31", image: "img/mt-i-vekris.jpg" },
      { title: "Dimitris Skiadas",      dur: "13:44", image: "img/mt-skiadas.jpg" },
      { title: "Lefteris Prasinos",     dur: "10:17", image: "img/mt-l-prasinos.jpg" },
      { title: "Ioannis Carras",        dur: "15:33", image: "img/mt-carras.jpg" },
    ],
    venues: [
      "PIOP Historical Archive, Athens — “Fishing in Greek Seas” forum, 21 Nov 2025",
      "Athens City Museum — screening and discussion, 9 May 2025",
      "Art Work Gallery / Setouchi Triennale, Tokyo — “Aegean Heritage in Transition”, Nov 2024",
    ],
    links: [
      { label: "Virtual exhibition", url: "https://maritimetrades.archipelagonetwork.org/" },
      { label: "Archipelago Network on Vimeo", url: "https://vimeo.com/archipelagonetwork" },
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
    credits: "Directed by Jacob Moe · Produced by Archipelago Network",
    episodes: [
      { title: "Antonis & Giannis Atsonios", dur: "10:24", image: "img/ps-atsonios-ag.jpg" },
      { title: "Giannis Apostolidis",        dur: "10:32", image: "img/ps-apostolidis.jpg" },
      { title: "Nikos & Giannis Lembesis",   dur: "11:04", image: "img/ps-lembesis.jpg" },
      { title: "Giorgos Exylzes",            dur: "07:44", image: "img/ps-exylzes.jpg" },
      { title: "Antonis K. Kalogirou",       dur: "08:46", image: "img/ps-kalogirou-ak.jpg" },
      { title: "Georgios Atsonios",          dur: "11:43", image: "img/ps-atsonios-g.jpg" },
      { title: "Fratzeskos Lemonis",         dur: "12:07", image: "img/ps-lemonis-f.jpg" },
      { title: "Alexandros Lemonis",         dur: "08:01", image: "img/ps-lemonis-a.jpg" },
      { title: "Kostas Depastas",            dur: "14:12", image: "img/ps-depastas-k.jpg" },
      { title: "Antonis Z. Kalogirou",       dur: "11:04", image: "img/ps-kalogirou-az.jpg" },
      { title: "Giannis Podotas",            dur: "14:10", image: "img/ps-podotas.jpg" },
      { title: "Vasilis Depastas",           dur: "08:08", image: "img/ps-depastas-v.jpg" },
      { title: "Giannis Narlis",             dur: "09:25", image: "img/ps-narlis.jpg" },
    ],
    venues: [
      "Creative Sifnos, Bring Your Chair Festival, Artemonas — 16 Aug 2026",
      "British School at Athens — “Living Traditions, Evolving Crafts”, June 2024",
      "Soil Horizon exhibition, Sifnos — June 2024",
      "Premiere screenings, Sifnos — 2023",
    ],
    links: [
      { label: "Europeana story", url: "https://www.europeana.eu/en/stories/pottery-of-sifnos" },
      { label: "Archipelago Network on Vimeo", url: "https://vimeo.com/archipelagonetwork" },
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
    credits: "Directed by Jacob Moe · Produced by Archipelago Network",
    episodes: [
      { title: "Fouskis Boatyard",            dur: "10:33", image: "img/bb-fouskis.jpg" },
      { title: "Karamolegos Boatyard",        dur: "08:49", image: "img/bb-karamolegos.jpg" },
      { title: "Tarsanas Boatyard",           dur: "10:15", image: "img/bb-tarsanas.jpg" },
      { title: "Vlamis Boatyard",             dur: "08:44", image: "img/bb-vlamis.jpg" },
      { title: "Tsimbas Boatbuilding Carpentry", dur: "06:31", image: "img/bb-tsimbas.jpg" },
      { title: "Minas & Maria Mendrinos",     dur: "02:35", image: "img/bb-mendrinos.jpg" },
      { title: "Nicolaos Zannis",             dur: "02:17", image: "img/bb-zannis.jpg" },
    ],
    venues: [
      "Labyrinth House, Onomichi — “Boatbuilding in the Cyclades”, Nov 2024",
      "Documenting Heritage Festival, Syros — May 2023",
      "Syros International Film Festival — 2022",
    ],
    links: [{ label: "Archipelago Network on Vimeo", url: "https://vimeo.com/archipelagonetwork" }],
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
    summary: "A soundscape, film programme and shared table at the port of Piraeus.",
    text: [
      "A six-hour event at Gate E8 of the port of Piraeus for the Art Explora Festival. A long-form soundscape of Cycladic work and leisure songs, spoken narration, boatyard ambiences and recordings from fishing trips was broadcast simultaneously in Piraeus and on Syros with Aigaio FM 95.8.",
      "Alongside it ran a programme of historic and contemporary films from across the Aegean, and a shared-table meal by chefs Theodoros Kassavetis and Stelios Theodorakis of Lygero, northern Syros."
    ],
    credits: "Conceived by Archipelago Network · Artistic direction Jacob Moe",
    audio: [
      { title: "Soundscape excerpt [to come]", src: "audio/demo-sea.mp3", note: "placeholder audio" },
    ],
    venues: ["Art Explora Festival, Gate E8, Port of Piraeus — 11 Oct 2025"],
    links: [{ label: "Archipelago Network", url: "https://archipelagonetwork.org/echoes-of-the-aegean-at-the-art-explora-festival/" }],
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
    audio: [
      { title: "Locations [episode to come]", src: "audio/demo-drone.mp3", note: "placeholder audio" },
      { title: "Songs [episode to come]", src: "audio/demo-sea.mp3", note: "placeholder audio" },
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
    audio: [
      { title: "Ports of Call [excerpt to come]", src: "audio/demo-sea.mp3", note: "placeholder audio" },
    ],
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
    places: ["Athens", "Cyclades"], platform: "Metamorphoses",
    summary: "Digital work on Cycladic folk tales.",
    text: ["Digital artwork presented in the exhibition Metamorphoses, curated by Miss Dialectic, Athens, January 2023. [Description to come.]"],
    credits: "Jacob Moe",
    venues: ["Metamorphoses, curated by Miss Dialectic, Athens — Jan 2023"],
  },
  {
    id: "peripheral-soundings",
    title: "Peripheral Soundings",
    year: "2020–23", sort: 2023.1,
    formats: ["sound"], role: "Producer and host",
    places: ["Aegean", "Mediterranean"], platform: "Stegi Radio, Onassis Foundation",
    summary: "A web radio programme on place in the Aegean and Mediterranean.",
    text: ["A recurring web radio programme in Greek and English, combining field recordings, archival material and interviews to investigate place in the Aegean and the wider Mediterranean."],
    credits: "Conceived and produced by Jacob Moe for Stegi Radio",
    audio: [
      { title: "Episode 1 [title to come]", src: "audio/demo-sea.mp3", note: "placeholder audio" },
      { title: "Episode 2 [title to come]", src: "audio/demo-drone.mp3", note: "placeholder audio" },
    ],
    venues: ["Stegi Radio, Onassis Foundation, Athens — Dec 2020 – Dec 2023"],
    links: [{ label: "Stegi Radio", url: "https://stegi.radio/podcasts/Peripheral-Soundings" }],
  },
  {
    id: "radio-saracura",
    title: "Radio Saracura",
    year: "2018–19", sort: 2019.4,
    formats: ["sound", "research"], role: "Co-creator",
    places: ["São Paulo"], platform: "UC Santa Cruz, MFA thesis",
    summary: "FM and web radio built with residents around a buried river in Bixiga.",
    text: [
      "A prototype for community radio and participatory archiving in Bixiga, central São Paulo, designed and produced with residents. Broadcasts on FM and the web traced Afro-Brazilian and Indigenous spatial and environmental histories along the course of the buried Saracura river.",
    ],
    credits: "Co-created by Jacob Moe with residents of Bixiga",
    venues: ["Bixiga, São Paulo — 2018–19"],
    related: ["saracura"],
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
      "The first episode featured actor Paulo Betti and music from Orfeu Negro (1959)."
    ],
    credits: "Hosted and produced by Jacob Moe",
    audio: [
      { title: "Episode 1, with Paulo Betti [to come]", src: "audio/demo-drone.mp3", note: "placeholder audio" },
    ],
    venues: ["Rádio USP 93.7 FM, São Paulo — from 5 May 2016, weekly for nine months"],
    links: [{ label: "Jornal da USP", url: "https://jornal.usp.br/cultura/radio-usp-estreia-programa-sobre-cinema-brasileiro/" }],
  },
  {
    id: "touching-bass",
    title: "Touching Bass",
    year: "2012–13", sort: 2012.9,
    formats: ["sound"], role: "Host",
    places: ["Los Angeles"], platform: "KSPC",
    summary: "A weekly radio show on Pomona College's station.",
    text: ["A weekly radio show on KSPC, the Pomona College radio station in Claremont, California."],
    credits: "Hosted by Jacob Moe",
    venues: ["KSPC, Claremont — 2012–13, weekly"],
  },

  /* ---------------- EXHIBITIONS ---------------- */
  {
    id: "crafts-of-the-sea",
    title: "Crafts of the Sea",
    year: "2024", sort: 2024.6,
    formats: ["exhibition"], role: "Co-curator",
    places: ["Amorgos", "Athens", "Paros"], platform: "Archipelago Network",
    summary: "A touring exhibition of film, photography and archives on maritime trades.",
    text: ["A touring multimedia exhibition built from the Maritime Trades of the Cyclades research: video portraits, photographs and archival material on boatbuilding, fishing and seafaring, shown on Amorgos and Paros, where much of the material was gathered, and at the Goethe-Institut in Athens, with guided tours and open-air screenings."],
    credits: "Co-curated by Jacob Moe and Maurizio Borriello · Archipelago Network · With the Professional Fishing Association of Amorgos, Goethe-Institut Athen, Municipality of Paros and the 2024 Kapetaneika regatta · Supported by the Costas M. Lemos Foundation",
    venues: [
      "Goethe-Institut Athen, Athens — 2024",
      "Naoussa Cultural Center, Paros — 2024",
      "Katapola Nautical and Cultural Center, Amorgos — June 2024",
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
      "A Creative Europe project by three island organisations: Archipelago Network (Syros), Providenza (Corsica) and Cherimus (Sardinia). Nine artists spent five weeks in residence across the three islands, making new work on environmental change, island landscapes, myth and Mediterranean music, with public workshops on Syros in each chapter.",
      "The project closed with an exhibition of the artists' work at the Goethe-Institut Athen and a publication."
    ],
    credits: "Exhibition artistic direction Jacob Moe and Eva Vaslamatzi · Artists include Marianne Fahmy, Latent Community, Elke Marhofer, Sarah-Anaïs Desbenoit, Dania Shihab, Amalia Vargas, Maya Aghniadis, Roberto Casti, Lukas De Clerck · Co-funded by the European Union, with the Goethe-Institut Athen and the J.F. Costopoulos Foundation",
    venues: [
      "Exhibition, Goethe-Institut Athen — 10 Oct – 23 Nov 2024",
      "Residency chapters and public workshops, Syros — Sep 2023, May 2024, Sep 2024",
    ],
    links: [{ label: "Project page", url: "https://archipelagonetwork.org/project/communities-between-islands/" }],
  },

  /* ---------------- PROGRAMMES ---------------- */
  {
    id: "siff",
    title: "Syros International Film Festival",
    year: "2013–23", sort: 2023.6,
    formats: ["programme"], role: "Co-founder and artistic director",
    places: ["Syros"], platform: "SIFF", image: "img/siff.jpg",
    summary: "Ten editions of a multi-site outdoor film festival.",
    text: [
      "Co-founded with Cassandra Celestin, SIFF grew over ten editions into a multi-site outdoor festival with an audience of more than 4,500 a year. Screenings were made for places on the island: a dock, a quarry, a drive-in, a historic theatre, and a 2020 restaging of the first film screenings on Syros in 1900.",
      "Programmes, workshops, partnerships with film archives and the anniversary publication 4.924.800 Seconds (2022) are documented here. [Selected programmes to come.]"
    ],
    credits: "Co-founded with Cassandra Celestin · Artistic direction 2013–2023",
    venues: [
      "Found Futures IV: screening programme and closing discussion, SİNEMA TRANSTOPIA, Berlin — Archival Assembly #2, June 2023",
    ],
    links: [
      { label: "syrosfilmfestival.org", url: "https://syrosfilmfestival.org/" },
      { label: "Anniversary catalogue", url: "https://syrosfilmfestival.org/10-years-siff-anniversary-catalogue/" },
    ],
  },
  {
    id: "mostra-cinema-grego",
    title: "Mostra de Cinema Grego",
    year: "2016–19", sort: 2019.8,
    formats: ["programme"], role: "Founder and curator",
    places: ["São Paulo"], platform: "Cinemateca Brasileira, Sesc",
    summary: "Four editions of a Greek film series in São Paulo.",
    text: [
      "Four editions of a festival of Greek cinema in São Paulo, from silent film to the present. The first edition at the Cinemateca Brasileira showed twelve films, opened with director Tassos Boulmetis in person and closed with the silent film Astero (1929) accompanied live by pianist Fábio Luz.",
      "The fourth edition (2019) brought director Nikos Perakis to São Paulo and a focus on eleven women directors."
    ],
    credits: "Founded and curated by Jacob Moe",
    venues: [
      "IV Mostra, Sesc São Paulo — Nov 2019",
      "I Mostra, Cinemateca Brasileira — Oct 2016",
    ],
    links: [{ label: "Sesc: IV Mostra", url: "https://portal.sescsp.org.br/online/artigo/compartilhar/13757_IV+MOSTRA+DE+CINEMA+GREGO" }],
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
    text: ["Amateur films and home movies from the Of the Anonymous and Aigaio Radio & TV archives: a view from below of sixty years on Syros, Naxos, Amorgos and Delos."],
    credits: "Co-presented by Jacob Moe",
    venues: ["Aigaio FM municipal radio station, Ano Syros — 26 Apr 2025"],
    links: [{ label: "Archipelago Network", url: "https://archipelagonetwork.org/amateur-films-from-the-cyclades-screening-and-discussion-in-ano-syros/" }],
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
    text: ["A video installation by Tamer El Said that asks whether we can find stories about ourselves in memories belonging to people we never met."],
    credits: "Directed by Tamer El Said · Associate producer Jacob Moe",
    venues: ["Berlinale Forum Expanded — Feb 2023"],
    links: [{ label: "Berlinale", url: "https://www.berlinale.de/en/2023/programme/202315170.html" }],
  },
  {
    id: "stonethrowers",
    title: "Stonethrowers",
    year: "2026", sort: 2026.6,
    formats: ["production"], role: "Commissioner",
    places: ["Serifos"], platform: "Archipelago Network", image: "img/stonethrowers.jpg",
    summary: "Essay film by Sofia Dona on women in the 1916 Serifos miners' strike.",
    text: ["A multimedia essay film by Sofia Dona reconstructing women's role in the 1916 miners' strike on Serifos, commissioned for Extraction in the Cyclades: Digital Traces."],
    credits: "A film by Sofia Dona · Commissioned by Archipelago Network",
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
    text: ["An open-access, Greek–English database of Cycladic cultural heritage drawing on work across eleven islands and linked to Wikidata. Built through community workshops with WikiEllinisti on Amorgos (Dec 2025), Milos (Mar 2026) and Syros (Apr 2026)."],
    credits: "Archipelago Network · Funded by the Ministry of Culture, Ministry of Digital Governance and the General Secretariat of the Aegean & Island Policy",
    venues: ["Talk: “Digital Cyclades: Building a Community Generated Cultural Commons”, Digital Commons Conference, Athens — 9 Oct 2026"],
    links: [{ label: "Archipelago Network", url: "https://archipelagonetwork.org/introducing-digital-cyclades/" }],
  },
  {
    id: "extraction-in-the-cyclades",
    title: "Extraction in the Cyclades: Digital Traces",
    year: "2024–", sort: 2024.9,
    formats: ["research"], role: "Co-lead researcher",
    places: ["Antiparos", "Milos", "Naxos", "Serifos", "Tinos"], platform: "Archipelago Network", image: "img/extraction-in-the-cyclades.jpg",
    summary: "Mining heritage on five islands: archives, commissions and a public programme.",
    text: ["Research on mineral extraction on Antiparos, Milos, Naxos, Serifos and Tinos from the late nineteenth century to today. The project digitises endangered photographic and audiovisual collections and commissions new work: an essay film by Sofia Dona and a photographic investigation by Ignacio Acosta."],
    credits: "Research co-led by Jacob Moe and Eleni Zaras · Archipelago Network · Supported by the Ministry of Culture",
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
    text: ["A year-long exchange of archival expertise and content between Archipelago Network, UMAM Documentation and Research (Beirut) and Cimatheque – Alternative Film Centre (Cairo), co-funded by the European Union through the Thoulathy programme and implemented by Culture Resource and MitOst."],
    credits: "With Marina Markellou",
    venues: ["18th EUTIC International Conference, Bordeaux — Oct 2023"],
    links: [{ label: "Archipelago Network", url: "https://archipelagonetwork.org/mirrors-project/" }],
  },
  {
    id: "apex-2024",
    title: "APEX 2024: Greece",
    year: "2024", sort: 2024.4,
    formats: ["research"], role: "Host",
    places: ["Athens", "Syros"], platform: "Archipelago Network × NYU MIAP", image: "img/apex-2024.jpg",
    summary: "An audiovisual preservation exchange with NYU's MIAP programme.",
    text: ["Ten days of cataloguing, digitisation and storage work on the Of the Anonymous amateur film archive (Athens) and the Aigaio Radio & TV archive (Syros), with a public magnetic-media workshop and a closing screening with SIFF."],
    credits: "Hosted by Archipelago Network with NYU Moving Image Archiving and Preservation",
    venues: ["Athens and Syros — 22–31 May 2024"],
    links: [{ label: "Archipelago Network", url: "https://archipelagonetwork.org/apex-2024-greece-nyus-miap-program/" }],
  },
  {
    id: "anthemis",
    title: "Anthemis",
    year: "2021–22", sort: 2022.3,
    formats: ["research"], role: "Producer",
    places: ["Syros", "Berlin"], platform: "Archipelago Network", image: "img/anthemis.jpg",
    summary: "A digital herbarium for Syros, with Hypercomf.",
    text: ["A digital herbarium of plant life on Syros. Photo-quadrats record plant communities at seven sites tied to the island's human and plant histories, each entry linked to weather data, species information and audiovisual archives. A field toolkit in a hiking backpack, with a data station built on Syros, lets others add to it."],
    credits: "Concept and realisation Hypercomf and Archipelago Network · Production Jacob Moe and Eleanna Papathanasiadi",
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
    places: ["Berlin"], platform: "Whole Life Academy, HKW",
    summary: "A workshop on the desktop as archive, with eight artists.",
    text: ["A hybrid online and in-person workshop of the Whole Life Academy that treated the computer desktop as an archival site. It resulted in a simplified database of hyperlinks and a poetic game of disorder."],
    credits: "Co-convened by Jacob Moe",
    venues: ["Whole Life Academy, Haus der Kulturen der Welt, Berlin — 2021–22"],
    links: [{ label: "Whole Life Academy", url: "https://wholelife.hkw.de/desktop-shortcuts-databases-simulations/" }],
  },


  {
    id: "price-of-scotch",
    title: "The Price of Scotch",
    year: "TBC", sort: 2014.5,
    formats: ["sound"], role: "Host and producer",
    places: ["Athens"], platform: "Amagi Radio",
    summary: "A radio show on Amagi Radio, Athens. [Details to come.]",
    text: ["A programme for Amagi Radio, an Athens internet radio station that is no longer broadcasting. [Years, format and description to come.]"],
    credits: "Jacob Moe · Amagi Radio, Athens",
    audio: [
      { title: "Episode [to come]", src: "audio/demo-sea.mp3", note: "placeholder audio" },
    ],
    venues: ["Amagi Radio, Athens"],
  },

  /* ---------------- TEXTS ---------------- */
  { id: "islands-of-memory", title: "Islands of Memory: Case Studies in Archival Management", year: "In press", sort: 2026.95, formats: ["text"], role: "Co-author", places: ["Cyclades"], platform: "Cimatheque", image: "img/islands-of-memory.jpg", summary: "With Marina Markellou. In Mirrors: Trans Mediterranean Archive Dialogue." },
  { id: "crafts-of-the-sea-chapter", title: "Crafts of the Sea: Documentation of Maritime Knowledge", year: "2026", sort: 2026.1, formats: ["text"], role: "Author", places: ["Cyclades"], platform: "Archaeopress", summary: "In The Future by the Sea." },
  { id: "seeds-soil-pots", title: "Seeds, Soil and Pots", year: "2024", sort: 2024.5, formats: ["text"], role: "Author", places: ["Sifnos"], platform: "Future Farmers / KIRKI", image: "img/seeds-soil-pots.jpg", summary: "In Seed Journey Pamphlet Series No. 9, Soil Horizon." },
  { id: "pottery-europeana", title: "Pottery of Sifnos: Ceramic Craft in the Greek Cyclades", year: "2023", sort: 2023.4, formats: ["text"], role: "Author", places: ["Sifnos"], platform: "Europeana", summary: "Online story.", links: [{ label: "Europeana", url: "https://www.europeana.eu/en/stories/pottery-of-sifnos" }] },
  { id: "digital-community-heritage", title: "Digital Community Heritage and Open Access", year: "2023", sort: 2023.3, formats: ["text"], role: "Co-author", places: [], platform: "Creative Commons", summary: "With the Creative Commons Open Culture working group.", links: [{ label: "Report", url: "https://cc-digital-community-heritage.pubpub.org/pub/report" }] },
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
  { id: "tr-dertilis", title: "George B. Dertilis, At the Crossroads of Six Empires", year: "2027", sort: 2027, formats: ["translation"], role: "Translator", places: [], platform: "Hurst", summary: "A history of modern and contemporary Greece, 1750–2020. Forthcoming." },
  { id: "tr-mitsora", title: "Maria Mitsora, On My Aunt's Shallow Grave White Roses Have Already Bloomed", year: "2018", sort: 2018.6, formats: ["translation"], role: "Translator", places: [], platform: "Yale University Press", summary: "Selected stories. PEN/Heim Translation Fund grant, 2015." },
  { id: "tr-kostis", title: "Kostas Kostis, History's Spoiled Children", year: "2018", sort: 2018.5, formats: ["translation"], role: "Translator", places: [], platform: "Hurst / Oxford University Press", summary: "A history of the modern Greek state." },
  { id: "tr-penga", title: "Elena Penga, Pornstar", year: "2018", sort: 2018.4, formats: ["translation"], role: "Translator", places: ["Athens"], platform: "Athens Festival", summary: "Play. Premiered at the Athens Festival, June 2018." },
  { id: "tr-varoufakis", title: "Yanis Varoufakis, Talking to My Daughter About the Economy", year: "2017", sort: 2017.5, formats: ["translation"], role: "Translator", places: [], platform: "Bodley Head / Farrar, Straus and Giroux", summary: "" },
  { id: "tr-austerity", title: "Austerity Measures: The New Greek Poetry", year: "2016", sort: 2016.5, formats: ["translation"], role: "Translator (selected poems)", places: [], platform: "Penguin; NYRB 2017", summary: "Edited by Karen Van Dyck." },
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
    "Jacob Moe is a filmmaker, curator and translator whose work moves between documentary film, radio and the archive, with a focus on island communities.",
    "He holds an MFA in Social Documentation from UC Santa Cruz, where his thesis Radio Saracura built a community radio and film project around a buried river in São Paulo. He co-founded and programmed the Syros International Film Festival for ten years, and founded the Mostra de Cinema Grego in São Paulo.",
    "Since 2019 he has led Archipelago Network, directing more than thirty short documentaries on Cycladic maritime trades, boatbuilding and pottery, and curating the touring exhibition Crafts of the Sea. His sound works have been presented at TAVROS, Stegi Radio, Kinono Tinos and the Art Explora Festival.",
    "He translates Modern Greek literature and history into English for Yale University Press, Penguin and Hurst. He is producing Koukitsa, a folk horror feature by Christina Koutsospyrou and Aran Hughes that won the Finos Film Award at Thessaloniki in 2026.",
  ],
  cv: [
    { head: "Positions", items: [
      ["2019–", "Founder and director, Archipelago Network, Cyclades"],
      ["2025", "Fellow, Research Centre for the Humanities, Athens"],
      ["2020–23", "Radio producer, Stegi Radio, Onassis Foundation"],
      ["2019–22", "Co-convener, Whole Life Academy, Haus der Kulturen der Welt, Berlin"],
      ["2013–23", "Co-founder and artistic director, Syros International Film Festival"],
      ["2016–19", "Founder and curator, Mostra de Cinema Grego, São Paulo"],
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
