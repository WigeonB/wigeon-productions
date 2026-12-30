/**
 * WIGEON PRODUCTIONS — Archivo central de contenido y configuración
 * -----------------------------------------------------------------
 * Martín: puedes editar precios, agregar canciones o actualizar enlaces
 * directamente aquí sin tocar el diseño ni la lógica principal.
 */

window.WIGEON_DATA = {
  contact: {
    brandName: "WIGEON PRODUCTIONS",
    shortName: "WIGEON",
    founder: "Martín",
    phoneDisplay: "+57 312 571 0446",
    phoneRaw: "573125710446",
    whatsappLink: "https://wa.me/573125710446",
    instagramBrand: "https://www.instagram.com/wigeon_productions/",
    instagramFounder: "https://www.instagram.com/wigeonb/",
    youtubeFeatured: "https://www.youtube.com/watch?v=1FONF5wKjoM",
    email: "juanmartinbarreropena@gmail.com",
    locationES: "Zipaquirá · Sabana de Bogotá · Remoto Mundial",
    locationEN: "Zipaquirá, Colombia · Remote Worldwide"
  },

  /**
   * TRACK DESTACADO DEL HERO (Reproductor principal inmediato con disco giratorio)
   */
  heroTrack: {
    id: "milandi-body-and-soul",
    title: "Body and Soul",
    artist: "Milandí",
    badgeES: "ESCUCHA INMEDIATA · JAZZ, BAJO & MEZCLA",
    badgeEN: "INSTANT LISTEN · JAZZ, BASS & MIX",
    cover: "assets/covers/milandi.jpg",
    audio: "assets/audio/body-and-soul.mp3",
    descES: "Grabación en estudio del dúo Milandí, interpretación de bajo eléctrico en vivo y mezcla final respetando la dinámica natural del jazz.",
    descEN: "Studio recording for Duo Milandí, live electric bass performance, and final mixing preserving natural jazz warmth and dynamics."
  },

  /**
   * PORTAFOLIO REAL DE WIGEON PRODUCTIONS
   * mediaType:
   *  - "audio": reproductor nativo estilizado con MP3 local (carga instantánea)
   *  - "youtube": miniatura editorial + reproductor YouTube integrado al clic
   *  - "spotify": reproductor oficial de Spotify embebido
   *  - "drive": vista previa de Google Drive bajo demanda
   *  - "external": proyecto sin audio embebido (ej. transcripción)
   */
  portfolio: [
    {
      id: "milandi-body-and-soul",
      featured: true,
      category: "mixing",
      genreTag: "Jazz · Grabación, Bajo & Mezcla",
      genreTagEN: "Jazz · Recording, Bass & Mix",
      title: "Body and Soul (Cover)",
      artist: "Milandí",
      year: "Studio Session",
      mediaType: "audio",
      cover: "assets/covers/milandi.jpg",
      localAudio: "assets/audio/body-and-soul.mp3",
      externalUrl: "https://drive.google.com/file/d/1j63XdUd_0Yaqi4JbUDl-kvqGTmoRg1Z1/view",
      externalLabelES: "Abrir audio original",
      externalLabelEN: "Open original audio",
      rolesES: ["Ingeniería de Grabación", "Bajo Eléctrico", "Mezcla Final"],
      rolesEN: ["Recording Engineer", "Electric Bass", "Final Mixing"],
      descriptionES: "Grabación en estudio del dúo Milandí, interpretación de bajo eléctrico y mezcla final cuidando la calidez y dinámica orgánica del jazz.",
      descriptionEN: "Studio recording for Duo Milandí, live electric bass performance, and final mixing preserving natural jazz dynamics and warmth."
    },
    {
      id: "wigeon-gtavi-beat",
      featured: true,
      category: "production",
      genreTag: "Future 80's / Funk · YouTube",
      genreTagEN: "Future 80's / Funk · YouTube",
      title: "Beat para la Radio de GTA VI",
      artist: "WIGEON Productions · Instrumental Original",
      year: "YouTube Production",
      mediaType: "youtube",
      youtubeId: "7dmHvioFHzs",
      cover: "assets/youtube-thumbs/GTAVI_FINAL_SonidoGTAVI_Clean.jpg",
      externalUrl: "https://www.youtube.com/watch?v=7dmHvioFHzs",
      externalLabelES: "Ver producción en YouTube",
      externalLabelEN: "Watch production on YouTube",
      rolesES: ["Composición Original", "Bajo Slap en Vivo", "Guitarras Funk", "Mezcla"],
      rolesEN: ["Original Composition", "Live Slap Bass", "Funk Guitars", "Mixing"],
      descriptionES: "Beat original inspirado en la estética Future 80's / Dance de GTA VI (sin IA): sintes ochenteros, batería Beatmaker VICE, bajo eléctrico real con slap, dos guitarras funk y shaker en vivo.",
      descriptionEN: "100% original instrumental inspired by GTA VI's Future 80's / Dance aesthetic (no AI): retro synths, Beatmaker VICE drums, live funk slap bass, dual electric guitars, and live shaker."
    },
    {
      id: "wigeon-disco-house-breakdown",
      featured: true,
      category: "production",
      genreTag: "Disco / Funk House · YouTube",
      genreTagEN: "Disco / Funk House · YouTube",
      title: "El Farsante (Disco House)",
      artist: "WIGEON Productions · Voz: María",
      year: "YouTube Breakdown",
      mediaType: "youtube",
      youtubeId: "1FONF5wKjoM",
      cover: "assets/youtube-thumbs/original_B_house_groove_fabfilter.jpg",
      externalUrl: "https://www.youtube.com/watch?v=1FONF5wKjoM",
      externalLabelES: "Ver breakdown en YouTube",
      externalLabelEN: "Watch breakdown on YouTube",
      rolesES: ["Producción", "Rearmonización Jazz", "Bajo & Percusión", "Mezcla"],
      rolesEN: ["Production", "Jazz Reharmonization", "Live Bass & Perc", "Mixing"],
      descriptionES: "Desglose completo de cómo convertir un clásico urbano en Disco / Funk House real (sin IA): Rhodes jazzero, bajo eléctrico funk, guitarras, bongó y producción vocal con María.",
      descriptionEN: "Full breakdown of turning a Latin hit into organic Disco / Funk House (no AI): jazzy Rhodes reharmonization, live funk bass, guitars, bongos, and vocal production with María."
    },
    {
      id: "paco-planetas-quiereme",
      featured: true,
      category: "production",
      genreTag: "Pop / Indie · Producción",
      genreTagEN: "Pop / Indie · Production",
      title: "Quiéreme",
      artist: "Paco Planetas",
      year: "YouTube Release",
      mediaType: "youtube",
      youtubeId: "SEzMYd8EGME",
      cover: "https://i.ytimg.com/vi/SEzMYd8EGME/hqdefault.jpg",
      externalUrl: "https://www.youtube.com/watch?v=SEzMYd8EGME",
      externalLabelES: "Ver en YouTube",
      externalLabelEN: "Watch on YouTube",
      rolesES: ["Producción", "Composición", "Arreglos"],
      rolesEN: ["Production", "Composition", "Arrangement"],
      descriptionES: "Producción y composición musical: construcción de ideas melódicas, arreglos y base instrumental completa para el sencillo.",
      descriptionEN: "Music production and composition: melodic development, arrangements, and full instrumental foundation."
    },
    {
      id: "confuzze-cuerda-floja",
      featured: true,
      category: "production",
      genreTag: "Pop / Funk-Rock · Demo de Banda",
      genreTagEN: "Pop / Funk-Rock · Band Demo",
      title: "Cuerda Floja (Demo)",
      artist: "Confuzze",
      year: "Band Production",
      mediaType: "audio",
      cover: "assets/studio-real-bass.jpg",
      localAudio: "assets/audio/cuerda-floja.mp3",
      rolesES: ["Producción", "Teclados", "Guitarras", "Bajo Eléctrico"],
      rolesEN: ["Production", "Keyboards", "Guitars", "Electric Bass"],
      descriptionES: "Demo producida para mi banda Confuzze. Producción integral, arreglo rítmico-armónico y grabación de teclados, guitarras y bajo eléctrico.",
      descriptionEN: "Demo produced for my band Confuzze. Full production, arrangement, and tracking of keyboards, guitars, and electric bass."
    },
    {
      id: "confuzze-yo-te-esperaba",
      featured: true,
      category: "production",
      genreTag: "Pop / Funk Groove · Demo de Banda",
      genreTagEN: "Pop / Funk Groove · Band Demo",
      title: "Yo Te Esperaba (Demo)",
      artist: "Confuzze",
      year: "Band Production",
      mediaType: "audio",
      cover: "assets/martin/martin-2.jpg",
      localAudio: "assets/audio/yo-te-esperaba.mp3",
      rolesES: ["Producción", "Teclados", "Guitarras", "Bajo Eléctrico"],
      rolesEN: ["Production", "Keyboards", "Guitars", "Electric Bass"],
      descriptionES: "Groove de Pop y Funk con energía de banda en vivo para Confuzze. Encargado de la producción y grabación de teclados, guitarras y bajo eléctrico.",
      descriptionEN: "Groovy Pop-Funk production for my band Confuzze, handling production alongside recorded keyboards, guitars, and electric bass."
    },
    {
      id: "swey-some-love",
      featured: false,
      category: "production",
      genreTag: "Pop / R&B · Producción",
      genreTagEN: "Pop / R&B · Production",
      title: "Some Love (Fragmento)",
      artist: "Swey",
      year: "Production Excerpt",
      mediaType: "audio",
      cover: "assets/covers/swey.jpg",
      localAudio: "assets/audio/some-love.mp3",
      externalUrl: "https://drive.google.com/file/d/1R2tcn-GqTsFbY4t2_J8eoqQCvxBxNoNj/view",
      externalLabelES: "Abrir fragmento",
      externalLabelEN: "Open excerpt",
      rolesES: ["Pre-producción", "Arreglos", "Producción", "Grabación"],
      rolesEN: ["Pre-production", "Arrangement", "Production", "Recording"],
      descriptionES: "Producción completa abarcando pre-producción, diseño del arreglo instrumental y sesiones de grabación.",
      descriptionEN: "Complete production spanning pre-production, instrumental arrangement, and recording sessions."
    },
    {
      id: "paula-bail-para-ti",
      featured: false,
      category: "production",
      genreTag: "Pop · Producción Completa",
      genreTagEN: "Pop · Full Production",
      title: "Para Ti (Fragmento)",
      artist: "Paula Bail",
      year: "Production Excerpt",
      mediaType: "audio",
      cover: "assets/covers/paula-bail.jpg",
      localAudio: "assets/audio/para-ti.mp3",
      externalUrl: "https://drive.google.com/file/d/1lS874wCPHzPPxwaB7cVusNyu4nUTA4yW/view",
      externalLabelES: "Abrir fragmento",
      externalLabelEN: "Open excerpt",
      rolesES: ["Producción Completa", "Arreglos", "Grabación", "Mezcla"],
      rolesEN: ["Full Production", "Arrangement", "Recording", "Mixing"],
      descriptionES: "Producción completa desde el concepto sonoro hasta los arreglos, grabación, edición detallada y mezcla.",
      descriptionEN: "Full song production from sonic direction and arrangement through recording, detailed editing, and mixing."
    },
    {
      id: "genfest-bonds-of-hope",
      featured: false,
      category: "production",
      genreTag: "2.º Lugar GENFEST 2023",
      genreTagEN: "2nd Place GENFEST 2023",
      title: "Bonds of Hope",
      artist: "Canción Original · GENFEST 2023",
      year: "Award · 2nd Place",
      mediaType: "drive",
      cover: "assets/covers/bonds-of-hope.jpg",
      driveId: "1cBoH26b__kA-DXJV14WpEpE6r1r5asxQ",
      externalUrl: "https://drive.google.com/file/d/1cBoH26b__kA-DXJV14WpEpE6r1r5asxQ/view",
      externalLabelES: "Abrir fragmento",
      externalLabelEN: "Open excerpt",
      rolesES: ["Composición", "Letra", "Producción", "Mezcla & Master"],
      rolesEN: ["Composition", "Lyrics", "Production", "Mix & Master"],
      descriptionES: "Obra original ganadora del 2.º lugar en la convocatoria oficial GENFEST 2023. Participación integral en música, letra, producción, grabación, mezcla y mastering.",
      descriptionEN: "Original song awarded 2nd place in the official GENFEST 2023 competition. Full involvement across music, lyrics, production, recording, mixing, and mastering."
    },
    {
      id: "mayele-amazonas",
      featured: false,
      category: "mixing",
      genreTag: "Ensamble Acústico · Grabación",
      genreTagEN: "Acoustic Ensemble · Recording",
      title: "Amazonas en Llamas (Joropo)",
      artist: "Mayelé",
      year: "Unreleased Recording",
      mediaType: "audio",
      cover: "assets/covers/mayele.jpg",
      localAudio: "assets/audio/amazonas-en-llamas.mp3",
      externalUrl: "https://drive.google.com/file/d/1aLqiOVLEUp7i0NWdxP5YpVZZAKI652mh/view",
      externalLabelES: "Abrir fragmento",
      externalLabelEN: "Open excerpt",
      rolesES: ["Grabación en Estudio", "Microfonía Acústica"],
      rolesEN: ["Studio Recording", "Acoustic Miking"],
      descriptionES: "Captura en estudio de ensamble de joropo cuidando la naturalidad tímbrica, el balance acústico y la energía de la interpretación en vivo.",
      descriptionEN: "Studio capture of a traditional Joropo ensemble focusing on natural timbre, acoustic balance, and live performance energy."
    },
    {
      id: "swey-el-honor",
      featured: false,
      category: "production",
      genreTag: "Pop · Producción",
      genreTagEN: "Pop · Production",
      title: "El Honor (Fragmento)",
      artist: "Swey",
      year: "Production Excerpt",
      mediaType: "drive",
      cover: "assets/covers/swey.jpg",
      driveId: "1nO8D4p0TeXSk5SjPq0TdPMtP-dwNBfNS",
      externalUrl: "https://drive.google.com/file/d/1nO8D4p0TeXSk5SjPq0TdPMtP-dwNBfNS/view",
      externalLabelES: "Abrir fragmento",
      externalLabelEN: "Open excerpt",
      rolesES: ["Pre-producción", "Arreglos", "Producción", "Grabación"],
      rolesEN: ["Pre-production", "Arrangement", "Production", "Recording"],
      descriptionES: "Desarrollo musical completo desde la pre-producción y estructura armónica hasta la grabación.",
      descriptionEN: "Complete musical development from pre-production and harmonic structure through recording."
    },
    {
      id: "paula-bail-5-minutos",
      featured: false,
      category: "production",
      genreTag: "Pop · Lanzamiento Spotify",
      genreTagEN: "Pop · Spotify Release",
      title: "5 Minutos Más",
      artist: "Paula Bail",
      year: "Spotify Release",
      mediaType: "spotify",
      spotifyTrackId: "5onWCv4FoqZCsAH7SjItfY",
      externalUrl: "https://open.spotify.com/track/5onWCv4FoqZCsAH7SjItfY",
      externalLabelES: "Abrir en Spotify",
      externalLabelEN: "Open on Spotify",
      rolesES: ["Producción Completa", "Dirección Creativa", "Arreglos", "Mezcla"],
      rolesEN: ["Full Production", "Creative Direction", "Arrangement", "Mixing"],
      descriptionES: "Desarrollo integral de la canción: dirección creativa, arreglos instrumentales, grabación, edición final y mezcla orientada a plataformas de streaming.",
      descriptionEN: "End-to-end production including creative direction, instrumental arrangement, recording, final editing, and streaming-ready mixing."
    },
    {
      id: "wigeon-percusion-latina",
      featured: false,
      category: "mixing",
      genreTag: "Percusión Latina · Sesión en Vivo",
      genreTagEN: "Latin Percussion · Live Tracking",
      title: "Loop Salsa (Percusión en Vivo)",
      artist: "WIGEON Session Demo",
      year: "Live Percussion",
      mediaType: "audio",
      cover: "assets/martin/studio-banner-mixing.jpg",
      localAudio: "assets/audio/loop-salsa-percusion.mp3",
      rolesES: ["Bongó", "Maracas de Salsa", "Campana", "Shaker"],
      rolesEN: ["Bongos", "Salsa Maracas", "Handbell", "Shaker"],
      descriptionES: "Muestra de grabación de percusión latina orgánica en home studio: bongó, maracas, campana de mano y shaker disponibles para dar vida a producciones Pop, Funk, House o Latin.",
      descriptionEN: "Live home-studio tracking sample of organic Latin percussion—bongos, salsa maracas, handbell, and shaker—available to bring groove and warmth to Pop, Funk, House, or Latin tracks."
    },
    {
      id: "joseg-el-tunel-rojo",
      featured: false,
      category: "transcription",
      genreTag: "Álbum Completo · Derechos de Autor",
      genreTagEN: "Full Album · Copyright Registration",
      title: "Álbum \"El Túnel Rojo\"",
      artist: "Joseg",
      year: "Full Album Transcription",
      mediaType: "external",
      cover: "assets/covers/joseg.jpg",
      externalUrl: "https://www.instagram.com/josegsoy/",
      externalLabelES: "Visitar a @josegsoy",
      externalLabelEN: "Visit @josegsoy",
      rolesES: ["Transcripción Completa", "Partituras PDF", "Documentación Legal"],
      rolesEN: ["Full Transcription", "Sheet Music PDF", "Copyright Documentation"],
      descriptionES: "Transcripción integral y documentación musical en partitura de un álbum completo de rock para el registro y protección de derechos de autor (DNDA).",
      descriptionEN: "Complete transcription and professional sheet-music documentation of a full rock album for copyright registration and protection."
    }
  ],

  /**
   * PAQUETES PRINCIPALES DE PRODUCCIÓN (Precios en COP y USD)
   */
  packages: [
    {
      id: "instrumental",
      featured: false,
      badgeES: "Base a Medida",
      badgeEN: "Custom Foundation",
      nameES: "Producción Instrumental",
      nameEN: "Custom Instrumental Production",
      priceCOP: 420000,
      priceUSD: 130,
      turnaroundES: "7–10 días hábiles",
      turnaroundEN: "7–10 business days",
      idealES: "Ideal para cantantes que ya tienen melodía/letra y graban sus voces aparte.",
      idealEN: "Ideal for vocalists who already have a melody/lyrics and record vocals separately.",
      featuresES: [
        "Arreglo original a medida (Pop, R&B, Funk, Jazz o House)",
        "Bajo eléctrico real, teclados y capas armónicas con identidad",
        "Programación de batería con pocket + percusión orgánica opcional",
        "Mezcla instrumental + stems separados (WAV 24-bit)",
        "2 rondas de revisiones incluidas"
      ],
      featuresEN: [
        "Custom original arrangement (Pop, R&B, Funk, Jazz, or House)",
        "Live electric bass, keys & rich harmonic layering",
        "Groove-focused drums + optional live Latin percussion",
        "Mixed instrumental + separated stems (24-bit WAV)",
        "2 rounds of revisions included"
      ]
    },
    {
      id: "full-production",
      featured: true,
      badgeES: "Más Elegido",
      badgeEN: "Most Popular",
      nameES: "Producción Completa",
      nameEN: "Full Release-Ready Production",
      priceCOP: 750000,
      priceUSD: 240,
      turnaroundES: "10–14 días hábiles",
      turnaroundEN: "10–14 business days",
      idealES: "De una nota de voz o maqueta acústica a canción terminada lista para Spotify.",
      idealEN: "From a voice memo or acoustic demo to a finished track ready for Spotify.",
      featuresES: [
        "Pre-producción, estructura y diseño sonoro personalizado",
        "Producción instrumental completa + instrumentos reales grabados",
        "Dirección y grabación vocal (remota o en home studio en Zipaquirá)",
        "Edición, afinación vocal natural, mezcla y mastering comercial",
        "Entrega de Master WAV, versión instrumental, acapella y stems",
        "3 rondas de revisiones incluidas"
      ],
      featuresEN: [
        "Pre-production, song structure & custom sonic direction",
        "Complete instrumental production + live tracked instruments",
        "Vocal direction & tracking (remote or in-studio in Zipaquirá)",
        "Vocal editing, natural tuning, detailed mix & commercial master",
        "Final WAV Master, instrumental, acapella & full stems",
        "3 rounds of revisions included"
      ]
    },
    {
      id: "mix-master",
      featured: false,
      badgeES: "Post-Producción",
      badgeEN: "Post-Production",
      nameES: "Mezcla & Mastering",
      nameEN: "Mixing & Mastering",
      priceCOP: 180000,
      priceUSD: 65,
      turnaroundES: "4–6 días hábiles",
      turnaroundEN: "4–6 business days",
      idealES: "Para artistas y bandas que ya tienen sus pistas grabadas y buscan sonido comercial.",
      idealEN: "For artists and bands with recorded multitracks seeking clarity, punch, and depth.",
      featuresES: [
        "Limpieza, balance, dinámica, color y profundidad profesional",
        "Edición básica y afinación vocal natural",
        "Mastering optimizado para Spotify, Apple Music y YouTube",
        "Entrega en WAV 24-bit + MP3 320 kbps",
        "2 rondas de revisiones incluidas"
      ],
      featuresEN: [
        "Cleanup, tonal balance, punch, warmth & stereo depth",
        "Basic timing cleanup & natural vocal pitch correction",
        "Mastering optimized for Spotify, Apple Music & YouTube",
        "24-bit WAV + 320 kbps MP3 deliverables",
        "2 rounds of revisions included"
      ]
    }
  ],

  /**
   * ADD-ONS OPCIONALES
   */
  addons: [
    {
      id: "session-drums",
      nameES: "Batería acústica real (baterista de sesión)",
      nameEN: "Live acoustic drums (session drummer)",
      descES: "Si tu canción de Funk, Jazz o Pop pide batería acústica real, coordino grabación multipista con baterista profesional.",
      descEN: "When your Funk, Jazz, or Pop track calls for live acoustic drums, I coordinate multitrack recording with a pro session drummer.",
      priceCOP: 280000,
      priceUSD: 95
    },
    {
      id: "dnda-transcription",
      nameES: "Partitura profesional en PDF (Registro DNDA / Copyright)",
      nameEN: "Professional Sheet Music PDF (Copyright / Lead Sheet)",
      descES: "Transcripción limpia en software de notación lista para registrar tu obra musical sin complicaciones.",
      descEN: "Clean notation-software PDF lead sheet ready for copyright registration or live musicians.",
      priceCOP: 70000,
      priceUSD: 25
    },
    {
      id: "studio-vocals",
      nameES: "Sesión presencial de voces en Zipaquirá",
      nameEN: "In-person vocal session (Zipaquirá / Bogotá area)",
      descES: "Grabación guiada de voces, guitarras o bajo en mi home studio en Zipaquirá (Sabana de Bogotá).",
      descEN: "Guided vocal, guitar, or bass tracking session at my home studio in Zipaquirá (near Bogotá).",
      priceCOP: 100000,
      priceUSD: 35
    }
  ],

  /**
   * SERVICIOS TÉCNICOS COMPLEMENTARIOS
   */
  secondaryServices: [
    {
      num: "I",
      titleES: "Grabación de Sesión por Pista",
      titleEN: "Session Instrument Tracking",
      descES: "Grabación profesional a distancia de bajo eléctrico, teclados/piano o percusión latina en vivo (bongó, maracas de salsa, campana de mano y shaker) entregados en WAV 24-bit listos para tu mezcla.",
      descEN: "Remote studio tracking for live electric bass, keyboards/piano, or live Latin percussion (bongos, salsa maracas, handbell, and shaker) delivered as clean 24-bit WAV stems.",
      startingCOP: "Desde $80.000 COP / pista",
      startingEN: "From $30 USD / track"
    },
    {
      num: "II",
      titleES: "Transcripción Musical & Partituras",
      titleEN: "Music Transcription & Sheet Music",
      descES: "Transcripción fiel de canciones o álbumes completos a PDF profesional (melodía, armonía, letra o arreglos) para registro de derechos de autor (DNDA) o montaje en vivo.",
      descEN: "Accurate transcription of singles or full albums into clean PDF sheet music (melody, chords, lyrics, or parts) for copyright registration or live bands.",
      startingCOP: "Desde $70.000 COP / canción",
      startingEN: "From $25 USD / song"
    },
    {
      num: "III",
      titleES: "Diseño Sonoro",
      titleEN: "Sound Design",
      descES: "Creación, edición y procesamiento de texturas, identidades sonoras y audio para piezas audiovisuales, podcasts, comerciales y proyectos creativos.",
      descEN: "Creation, editing, and processing of sonic textures, audio branding, and sound design for film, podcasts, commercials, and creative media.",
      startingCOP: "Cotización según proyecto",
      startingEN: "Custom project quote"
    },
    {
      num: "IV",
      titleES: "Diagnóstico & Calibración de Sistemas",
      titleEN: "Audio System Measurement & Calibration",
      descES: "Medición acústica, análisis y ajuste técnico de sistemas de sonido para home studios, bares con música en vivo, iglesias y salas (presencial en Sabana de Bogotá y Bogotá).",
      descEN: "Acoustic measurement, diagnostics, and system tuning for home studios, live music venues, churches, and spaces (on-site in Bogotá / Sabana area).",
      startingCOP: "Desde $280.000 COP",
      startingEN: "On-site (Colombia) / Remote Studio Consult $60 USD"
    }
  ],

  /**
   * GALERÍA DE MARTÍN Y HOME STUDIO
   */
  martinGallery: [
    {
      src: "assets/martin/martin-avatar-2026.jpg",
      pos: "center 20%",
      tagES: "MARTÍN · FUNDADOR DE WIGEON",
      tagEN: "MARTÍN · FOUNDER OF WIGEON",
      captionES: "Ingeniero de sonido, multiinstrumentista y productor musical",
      captionEN: "Sound engineer, multi-instrumentalist & music producer"
    },
    {
      src: "assets/martin/studio-banner-production.jpg",
      pos: "center 25%",
      tagES: "EN SESIÓN · PRODUCCIÓN",
      tagEN: "IN SESSION · PRODUCTION",
      captionES: "Teclados, armonía y arreglos en el home studio",
      captionEN: "Keys, harmony & custom arrangements in the studio"
    },
    {
      src: "assets/studio-real-overhead.jpg",
      pos: "center center",
      tagES: "HOME STUDIO · ZIPAQUIRÁ",
      tagEN: "HOME STUDIO · ZIPAQUIRÁ",
      captionES: "Setup WIGEON · Monitoreo, DAW y Keystation 88",
      captionEN: "WIGEON Setup · Studio monitors, DAW & Keystation 88"
    },
    {
      src: "assets/martin/martin-3.jpg",
      pos: "center 18%",
      tagES: "EN VIVO · BAJO & GUITARRA",
      tagEN: "LIVE STAGE · BASS & GUITAR",
      captionES: "Interpretación en vivo y musicalidad real",
      captionEN: "Live performance & real musicianship"
    },
    {
      src: "assets/studio-real-bass.jpg",
      pos: "center 60%",
      tagES: "INSTRUMENTOS & GROOVE",
      tagEN: "INSTRUMENTS & GROOVE",
      captionES: "Bajo eléctrico real y teclas en el estudio",
      captionEN: "Live electric bass & keys in-studio"
    },
    {
      src: "assets/martin/martin-2.jpg",
      pos: "center 25%",
      tagES: "ARMONÍA & CONFUZZE",
      tagEN: "HARMONY & CONFUZZE",
      captionES: "Teclados, composición y producción junto a Confuzze",
      captionEN: "Keyboards, songwriting & production with Confuzze"
    },
    {
      src: "assets/martin/martin-4.jpg",
      pos: "center 25%",
      tagES: "GRABACIÓN EN ESTUDIO",
      tagEN: "STUDIO RECORDING",
      captionES: "Sesión de grabación con ensamble acústico",
      captionEN: "Acoustic ensemble studio recording session"
    }
  ],

  /**
   * PREGUNTAS FRECUENTES
   */
  faqs: [
    {
      qES: "¿Cómo funciona trabajar a distancia si estoy en otra ciudad o país?",
      aES: "Es súper fluido: me envías tu nota de voz o maqueta junto con 1–2 canciones de referencia. Hacemos una breve videollamada o chat para alinear el enfoque, te envío avances por etapas para aprobar groove y estructura, grabas tus voces con mi guía (o en tu estudio local) y te entrego la mezcla y el máster final listo para subir a Spotify.",
      qEN: "How does remote production work if I'm in another city or country?",
      aEN: "It's seamless: you send me your voice memo or rough demo plus 1–2 Spotify references. We align on direction via a short call or chat, I share milestone bounces so you approve the groove and arrangement, you record vocals with my guidance, and I deliver the final release-ready mix and master."
    },
    {
      qES: "¿Qué pasa si mi canción de Funk, Jazz o Pop necesita batería acústica real?",
      aES: "Para Pop, R&B y House moderno trabajo con baterías híbridas y programación con pocket orgánico que suenan a estándar comercial (además de percusión latina real grabada en vivo: bongó, maracas, campana y shaker). Y si tu tema pide batería acústica viva, coordino grabación multipista con un baterista profesional de sesión como extra opcional.",
      qEN: "What if my Funk, Jazz, or Pop song needs live acoustic drums?",
      aEN: "For modern Pop, R&B, and House I build organic, pocket-driven hybrid drums (plus live recorded Latin percussion: bongos, maracas, handbell, and shaker). Whenever a track calls for a live acoustic drum kit, I bring in a vetted session drummer for multitrack live drum recording as an optional add-on."
    },
    {
      qES: "¿Cómo son los pagos, tiempos y revisiones?",
      aES: "Trabajamos con 50% de anticipo para reservar agenda e iniciar, y 50% contra aprobación final antes de liberar los archivos WAV definitivos. En Colombia acepto transferencia (Bancolombia/Nequi) y tarjeta; para clientes internacionales recibo pagos en USD (Wise, Payoneer, DolarApp o PayPal). Cada paquete incluye 2 a 3 rondas de revisiones.",
      qEN: "How do payments, timelines, and revisions work?",
      aEN: "Projects start with a 50% deposit to lock studio time, with the remaining 50% due upon final approval before final WAV delivery. International payments are accepted in USD (Wise, Payoneer, ACH, or PayPal), and local payments in COP. Each package includes 2–3 revision rounds."
    },
    {
      qES: "¿Puedo grabar mis voces o instrumentos presencialmente contigo?",
      aES: "¡Sí! Si estás en Zipaquirá, Chía, Cajicá o Bogotá, podemos agendar sesiones presenciales de pre-producción y grabación de voces, bajo eléctrico, guitarras o teclados en mi home studio.",
      qEN: "Can I record vocals or instruments with you in person?",
      aEN: "Yes! If you're in Zipaquirá, Chía, Cajicá, or Bogotá (Colombia), we can schedule in-person pre-production and tracking sessions for vocals, electric bass, guitars, or keys at my home studio."
    }
  ]
};
