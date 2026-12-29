/**
 * WIGEON PRODUCTIONS — Lógica Interactiva & Experiencia de Estudio
 * Bilingüe ES/EN · COP/USD · Reproductor propio con Vinilo · YouTube Facade · Animaciones
 */
(function () {
  const DATA = window.WIGEON_DATA;

  const I18N = {
    es: {
      "nav.portfolio": "Portafolio",
      "nav.packages": "Paquetes",
      "nav.process": "Proceso",
      "nav.about": "Martín",
      "nav.quote": "Cotizar",
      "nav.cta": "Cotizar canción",

      "hero.eyebrow": "Pop · R&B · Funk · Jazz · Disco House",
      "hero.title": "De nota de voz a canción <em>lista para sonar</em> en grande.",
      "hero.lead": "Producción musical, arreglos, bajo y teclados en vivo, y mezcla para artistas de <strong>Pop, R&amp;B, Funk, Jazz y House</strong>. Uno formación en ingeniería de sonido con musicalidad real para que tu música tenga groove, carácter y claridad comercial.",
      "hero.ctaListen": "Escuchar Portafolio",
      "hero.ctaQuote": "Cotizar mi proyecto",
      "hero.metaLocLabel": "Modalidad",
      "hero.metaLocValue": "Remoto Mundial (ES/EN) · Zipaquirá / Bogotá",
      "hero.metaCredLabel": "Trayectoria",
      "hero.metaCredValue": "YouTube · Spotify · 2.º Lugar GENFEST 2023",
      "hero.playerTag": "Escucha inmediata · Jazz, Bajo & Mezcla",
      "hero.quickLabel": "También en el portafolio:",

      "proof.p1Title": "Ingeniería + Musicalidad",
      "proof.p1Desc": "No son loops genéricos reciclados: armonía real, bajo y teclados en vivo, y criterio técnico de ingeniería de sonido.",
      "proof.p2Title": "100% Remoto o Presencial",
      "proof.p2Desc": "Flujo remoto ágil en español e inglés, o sesiones presenciales de voces e instrumentos en Zipaquirá / Sabana de Bogotá.",
      "proof.p3Title": "Batería Híbrida o Acústica Real",
      "proof.p3Desc": "Grooves modernos con pocket orgánico y percusión latina en vivo, más opción de baterista de sesión multipista.",

      "portfolio.kicker": "Trabajos Seleccionados",
      "portfolio.title": "Escucha el <em>Portafolio</em>",
      "portfolio.subtitle": "Reproduce mis producciones, breakdowns en YouTube, grabaciones de estudio y demos de banda directamente aquí.",

      "packages.kicker": "Oferta Clara y Transparente",
      "packages.title": "Paquetes de <em>Producción</em>",
      "packages.subtitle": "Precios orientativos de partida. Cada canción tiene sus propias necesidades: elige un punto de partida y ajustamos el presupuesto exacto a tu proyecto.",
      "packages.currencyLabel": "Moneda",
      "packages.from": "Desde",
      "packages.choose": "Cotizar este paquete",
      "packages.addonsTitle": "Extras opcionales para elevar tu canción",
      "packages.addonsSub": "Agrégalos a cualquier paquete según lo que pida tu producción.",

      "secondary.kicker": "Otras Áreas de WIGEON",
      "secondary.title": "Servicios Técnicos & Complementarios",

      "process.kicker": "Cómo Trabajamos",
      "process.title": "Tu canción en <em>4 pasos</em> simples",
      "process.subtitle": "Un proceso transparente y sin sorpresas para que disfrutes crear tu música y sepas exactamente qué esperar en cada etapa.",
      "process.s1Title": "Maqueta y Referencias",
      "process.s1Desc": "Me envías tu nota de voz, demo en guitarra/piano o pistas, más 1–2 referencias en Spotify. Definimos estética, tempo, tono y cotización exacta.",
      "process.s2Title": "Pre-producción y Groove",
      "process.s2Desc": "Con el 50% de anticipo construyo la estructura, armonía y maqueta de producción para que apruebes el vibe antes de cerrar detalles.",
      "process.s3Title": "Grabación y Producción",
      "process.s3Desc": "Grabamos instrumentos reales (bajo eléctrico, teclados, guitarras, percusión latina) y voces — presencialmente en Zipaquirá o de forma remota con mi guía técnica.",
      "process.s4Title": "Mezcla, Revisiones y Entrega",
      "process.s4Desc": "Hacemos la mezcla y mastering con tus rondas de revisión. Al quedar 100% feliz, completas el 50% restante y recibes todos los WAV y stems listos para lanzar.",

      "about.kicker": "Fundador de WIGEON",
      "about.title": "Hola, soy <em>Martín</em>",
      "about.role": "Ingeniero de Sonido · Músico Multiinstrumentista · Productor Musical",
      "about.p1": "Mi trabajo nace de unir dos mundos que normalmente van separados: la formación técnica como <strong>ingeniero de sonido</strong> y la sensibilidad de toda una vida como <strong>músico multiinstrumentista</strong> (teclados, bajo eléctrico, guitarras y percusión latina).",
      "about.p2": "En WIGEON ayudo a artistas independientes y bandas de <strong>Pop, R&amp;B, Funk, Jazz y House</strong> a llevar sus ideas desde una simple nota de voz hasta canciones con groove auténtico, armonía rica y sonido competitivo para plataformas digitales.",
      "about.p3": "Trabajo desde mi home studio en <strong>Zipaquirá (Sabana de Bogotá)</strong> colaborando tanto presencialmente con artistas de la región como de forma 100% remota con músicos de toda Latinoamérica, Estados Unidos y Europa.",

      "faq.kicker": "Dudas Frecuentes",
      "faq.title": "Antes de <em>empezar</em>",

      "quote.kicker": "Empecemos tu Proyecto",
      "quote.title": "Cotiza tu canción <em>sin compromiso</em>",
      "quote.lead": "Cuéntame qué tienes en mente. Selecciona el paquete y los extras que te interesan para ver un estimado orientativo y enviarme tu resumen directo por WhatsApp en un clic.",
      "quote.ytSub": "Breakdowns & Producción",
      "quote.nameLabel": "Tu nombre o proyecto artístico *",
      "quote.genreLabel": "Género principal",
      "quote.serviceLabel": "¿Qué servicio necesitas?",
      "quote.addonsLabel": "Extras opcionales",
      "quote.demoLabel": "Link a tu maqueta o referencia en Spotify (opcional)",
      "quote.notesLabel": "Cuéntame brevemente sobre tu canción",
      "quote.estimateLabel": "Estimado orientativo",
      "quote.estimateNote": "50% anticipo · 50% entrega final",
      "quote.submitWA": "Enviar cotización por WhatsApp",
      "quote.copyBtn": "Copiar resumen (para Instagram DM o correo)",

      "footer.tagline": "Music & Audio · Pop · R&B · Funk · Jazz · House",

      "filter.all": "Todos",
      "filter.production": "Producción",
      "filter.mixing": "Mezcla & Grabación",
      "filter.transcription": "Transcripción",
      "play.click": "Reproducir muestra aquí",
      "play.sub": "Audio embebido · sin salir de la web",
      "play.transTitle": "Transcripción de álbum completo",
      "play.transSub": "Documentación profesional para derechos de autor",
      "copy.success": "✓ Resumen copiado. Pégalo en tu DM de Instagram o correo.",
      "wa.opening": "Abriendo WhatsApp con el resumen de tu proyecto..."
    },
    en: {
      "nav.portfolio": "Portfolio",
      "nav.packages": "Packages",
      "nav.process": "Process",
      "nav.about": "Martín",
      "nav.quote": "Get a Quote",
      "nav.cta": "Start a Track",

      "hero.eyebrow": "Pop · R&B · Funk · Jazz · Disco House",
      "hero.title": "From voice memo to a track <em>built to stand out</em>.",
      "hero.lead": "Custom music production, arrangements, live bass & keys, and mixing for <strong>Pop, R&amp;B, Funk, Jazz &amp; House</strong> artists. Blending sound engineering precision with real musicianship for groove, warmth, and commercial clarity.",
      "hero.ctaListen": "Listen to Portfolio",
      "hero.ctaQuote": "Quote Your Project",
      "hero.metaLocLabel": "Workflow",
      "hero.metaLocValue": "Remote Worldwide (EN/ES) · Colombia",
      "hero.metaCredLabel": "Credits",
      "hero.metaCredValue": "YouTube · Spotify · 2nd Place GENFEST 2023",
      "hero.playerTag": "Instant Listen · Jazz, Bass & Mix",
      "hero.quickLabel": "Also in the portfolio:",

      "proof.p1Title": "Engineering + Musicianship",
      "proof.p1Desc": "Never recycled loops: real harmony, live bass and keys, and trained sound engineering standards.",
      "proof.p2Title": "Seamless Remote Worldwide",
      "proof.p2Desc": "Smooth bilingual workflow (EN/ES) for international artists, plus in-person vocal/instrument sessions near Bogotá.",
      "proof.p3Title": "Hybrid or Live Acoustic Drums",
      "proof.p3Desc": "Pocket-driven modern drums and live Latin percussion, plus vetted multitrack live session drummer recording.",

      "portfolio.kicker": "Selected Works",
      "portfolio.title": "Listen to the <em>Portfolio</em>",
      "portfolio.subtitle": "Stream my productions, YouTube breakdowns, studio recordings, and band demos right here.",

      "packages.kicker": "Clear & Transparent Pricing",
      "packages.title": "Production <em>Packages</em>",
      "packages.subtitle": "Starting rates to help you plan. Every song is unique — choose a starting point and we'll tailor the exact quote to your track.",
      "packages.currencyLabel": "Currency",
      "packages.from": "Starting at",
      "packages.choose": "Quote this package",
      "packages.addonsTitle": "Optional add-ons to elevate your track",
      "packages.addonsSub": "Add any of these to your production package.",

      "secondary.kicker": "Additional WIGEON Services",
      "secondary.title": "Technical & Specialty Audio",

      "process.kicker": "How It Works",
      "process.title": "Your song in <em>4 simple</em> steps",
      "process.subtitle": "A clear, collaborative workflow with zero guesswork from rough idea to streaming master.",
      "process.s1Title": "Demo & References",
      "process.s1Desc": "Send me your voice memo, guitar/piano demo, or stems plus 1–2 Spotify references. We lock direction, key, tempo, and exact quote.",
      "process.s2Title": "Pre-Production & Groove",
      "process.s2Desc": "With a 50% deposit, I build the structure, harmony, and groove sketch so you approve the musical vibe early.",
      "process.s3Title": "Tracking & Production",
      "process.s3Desc": "We track live electric bass, keys, guitars, organic Latin percussion, and vocals — seamlessly remote or in-studio.",
      "process.s4Title": "Mix, Revisions & Delivery",
      "process.s4Desc": "Detailed mixing & mastering with your revision rounds. Once you love it, complete the final 50% and receive final WAVs & stems.",

      "about.kicker": "Founder of WIGEON",
      "about.title": "Hi, I'm <em>Martín</em>",
      "about.role": "Sound Engineer · Multi-Instrumentalist · Music Producer",
      "about.p1": "My work bridges two worlds that are too often separated: formal training as a <strong>sound engineer</strong> and lifelong instincts as a <strong>multi-instrumentalist musician</strong> (keyboards, electric bass, guitars, and live Latin percussion).",
      "about.p2": "At WIGEON, I help independent artists and bands in <strong>Pop, R&amp;B, Funk, Jazz, and House</strong> turn rough demos into finished tracks with authentic pocket, musical depth, and commercial polish.",
      "about.p3": "Based out of my home studio in <strong>Zipaquirá (Bogotá area, Colombia)</strong>, I collaborate remotely with artists across the US, Europe, and Latin America, as well as in-person with local vocalists and musicians.",

      "faq.kicker": "Common Questions",
      "faq.title": "Before we <em>start</em>",

      "quote.kicker": "Let's Build Your Track",
      "quote.title": "Get a custom <em>quote</em>",
      "quote.lead": "Tell me about your song. Pick a package and any add-ons below to see an instant estimate and send your project brief straight to WhatsApp in one click.",
      "quote.ytSub": "Breakdowns & Production",
      "quote.nameLabel": "Your name or artist project *",
      "quote.genreLabel": "Main genre",
      "quote.serviceLabel": "Which service do you need?",
      "quote.addonsLabel": "Optional add-ons",
      "quote.demoLabel": "Link to your demo or Spotify reference (optional)",
      "quote.notesLabel": "Tell me briefly about your song",
      "quote.estimateLabel": "Estimated starting range",
      "quote.estimateNote": "50% deposit · 50% upon final approval",
      "quote.submitWA": "Send Quote via WhatsApp",
      "quote.copyBtn": "Copy summary (for Instagram DM or email)",

      "footer.tagline": "Music & Audio · Pop · R&B · Funk · Jazz · House",

      "filter.all": "All",
      "filter.production": "Production",
      "filter.mixing": "Mix & Recording",
      "filter.transcription": "Transcription",
      "play.click": "Play audio sample here",
      "play.sub": "Embedded preview · no external tab needed",
      "play.transTitle": "Full album transcription",
      "play.transSub": "Professional copyright & sheet music documentation",
      "copy.success": "✓ Summary copied! Paste it into Instagram DM or email.",
      "wa.opening": "Opening WhatsApp with your project summary..."
    }
  };

  // Idioma inicial por URL (?lang=en) / localStorage / default ES
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get("lang");
  const savedLang = localStorage.getItem("wigeon_lang");
  let currentLang = (urlLang === "en" || urlLang === "es") ? urlLang : (savedLang || "es");
  let currentCurrency = currentLang === "en" ? "USD" : "COP";
  let currentFilter = "all";

  // Control global de audio: solo 1 track suena a la vez
  let activeAudioPlayer = null;

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || key;
  }

  function formatPrice(cop, usd) {
    if (currentCurrency === "USD") {
      return `$${usd.toLocaleString("en-US")} USD`;
    }
    return `$${cop.toLocaleString("es-CO")} COP`;
  }

  function formatTime(secs) {
    if (!Number.isFinite(secs) || secs < 0) return "0:00";
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }

  function syncHeroVisuals(isPlaying) {
    const vinyl = document.getElementById("heroVinylWrap");
    const eq = document.getElementById("heroEqBars");
    if (vinyl) vinyl.classList.toggle("is-playing", isPlaying);
    if (eq) eq.classList.toggle("is-playing", isPlaying);
  }

  function bindStudioPlayers(root = document) {
    root.querySelectorAll("[data-audio-player]").forEach((playerEl) => {
      if (playerEl.dataset.bound === "1") return;
      playerEl.dataset.bound = "1";

      const audio = playerEl.querySelector("audio");
      const btn = playerEl.querySelector(".sp-play-btn");
      const progressWrap = playerEl.querySelector(".sp-progress-wrap");
      const progressFill = playerEl.querySelector(".sp-progress-fill");
      const currentEl = playerEl.querySelector(".sp-current");
      const durationEl = playerEl.querySelector(".sp-duration");
      const isHero = playerEl.dataset.isHero === "true";

      if (!audio || !btn) return;

      const setPlayingState = (playing) => {
        playerEl.classList.toggle("is-playing", playing);
        if (isHero) syncHeroVisuals(playing);
      };

      btn.addEventListener("click", () => {
        if (audio.paused) {
          if (activeAudioPlayer && activeAudioPlayer !== audio) {
            activeAudioPlayer.pause();
          }
          activeAudioPlayer = audio;
          audio.play().catch(() => {});
        } else {
          audio.pause();
        }
      });

      audio.addEventListener("play", () => {
        if (activeAudioPlayer && activeAudioPlayer !== audio) {
          activeAudioPlayer.pause();
        }
        activeAudioPlayer = audio;
        setPlayingState(true);
      });

      audio.addEventListener("pause", () => {
        setPlayingState(false);
      });

      audio.addEventListener("ended", () => {
        setPlayingState(false);
        if (progressFill) progressFill.style.width = "0%";
        if (currentEl) currentEl.textContent = "0:00";
      });

      audio.addEventListener("loadedmetadata", () => {
        if (durationEl && Number.isFinite(audio.duration)) {
          durationEl.textContent = formatTime(audio.duration);
        }
      });

      audio.addEventListener("timeupdate", () => {
        if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
        const pct = Math.min(100, (audio.currentTime / audio.duration) * 100);
        if (progressFill) progressFill.style.width = `${pct}%`;
        if (currentEl) currentEl.textContent = formatTime(audio.currentTime);
        if (progressWrap) progressWrap.setAttribute("aria-valuenow", String(Math.round(pct)));
      });

      if (progressWrap) {
        progressWrap.addEventListener("click", (e) => {
          if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
          const rect = progressWrap.getBoundingClientRect();
          const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
          audio.currentTime = ratio * audio.duration;
        });
      }
    });
  }

  function applyHeroTrackText() {
    const ht = DATA.heroTrack;
    if (!ht) return;
    const badge = document.getElementById("heroPlayerBadge");
    const artist = document.getElementById("heroTrackArtist");
    const title = document.getElementById("heroTrackTitle");
    const desc = document.getElementById("heroTrackDesc");
    if (badge) badge.textContent = currentLang === "en" ? ht.badgeEN : ht.badgeES;
    if (artist) artist.textContent = ht.artist;
    if (title) title.textContent = ht.title;
    if (desc) desc.textContent = currentLang === "en" ? ht.descEN : ht.descES;
  }

  function updateFilterLabels() {
    const counts = {
      all: DATA.portfolio.length,
      production: DATA.portfolio.filter((i) => i.category === "production").length,
      mixing: DATA.portfolio.filter((i) => i.category === "mixing").length,
      transcription: DATA.portfolio.filter((i) => i.category === "transcription").length
    };
    document.querySelectorAll("#portfolioFilters .filter-btn").forEach((btn) => {
      const f = btn.dataset.filter;
      const label = t(`filter.${f}`);
      btn.textContent = `${label} (${counts[f] ?? 0})`;
      btn.classList.toggle("is-active", f === currentFilter);
    });
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (val.includes("<strong>") || val.includes("<em>")) {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });

    applyHeroTrackText();
    updateFilterLabels();

    const nameInput = document.getElementById("artistName");
    const notesInput = document.getElementById("projectNotes");
    if (nameInput) {
      nameInput.placeholder = currentLang === "en" ? "e.g. Alex M. / Band" : "Ej. Sofía M. / Banda";
    }
    if (notesInput) {
      notesInput.placeholder = currentLang === "en"
        ? "I have a voice memo with guitar chords and want a groovy Pop/Funk production..."
        : "Tengo una nota de voz con guitarra y busco un sonido Pop/Funk con bajo real...";
    }

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === currentLang);
    });
    document.querySelectorAll(".curr-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.currency === currentCurrency);
    });
  }

  function renderPortfolio() {
    const grid = document.getElementById("portfolioGrid");
    if (!grid) return;

    const items = DATA.portfolio.filter((item) => currentFilter === "all" || item.category === currentFilter);
    grid.innerHTML = items.map((item) => {
      const genre = currentLang === "en" ? item.genreTagEN : item.genreTag;
      const desc = currentLang === "en" ? item.descriptionEN : item.descriptionES;
      const roles = currentLang === "en" ? item.rolesEN : item.rolesES;
      const extLabel = currentLang === "en" ? item.externalLabelEN : item.externalLabelES;

      let mediaHTML = "";
      if (item.mediaType === "audio" && item.localAudio) {
        const coverHTML = item.cover
          ? `<div class="track-cover-wrap"><img src="${item.cover}" alt="${item.artist} - ${item.title}" class="track-cover" loading="lazy" /></div>`
          : "";
        mediaHTML = `
          ${coverHTML}
          <div class="studio-player" data-audio-player data-src="${item.localAudio}">
            <button type="button" class="sp-play-btn" aria-label="Reproducir ${item.title}">
              <svg class="icon-play" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg>
              <svg class="icon-pause" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>
            </button>
            <div class="sp-track-col">
              <div class="sp-progress-wrap" role="slider" tabindex="0" aria-label="Progreso del audio" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
                <div class="sp-waveform" aria-hidden="true"></div>
                <div class="sp-progress-fill"></div>
              </div>
              <div class="sp-times">
                <span class="sp-current">0:00</span>
                <span class="sp-duration">--:--</span>
              </div>
            </div>
            <audio preload="metadata" src="${item.localAudio}"></audio>
          </div>
        `;
      } else if (item.mediaType === "youtube") {
        const thumbSrc = item.cover || `https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`;
        mediaHTML = `
          <div class="yt-slot" data-yt-slot="${item.youtubeId}">
            <button type="button" class="yt-facade" data-yt-play="${item.youtubeId}" data-yt-title="${item.artist} - ${item.title}" aria-label="Reproducir video ${item.title}">
              <img src="${thumbSrc}" alt="${item.title}" loading="lazy" />
              <span class="yt-facade-overlay">
                <span class="yt-play-pill" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg>
                </span>
              </span>
            </button>
          </div>
        `;
      } else if (item.mediaType === "spotify") {
        mediaHTML = `
          <iframe
            class="spotify-frame"
            src="https://open.spotify.com/embed/track/${item.spotifyTrackId}?utm_source=generator&theme=0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            title="${item.artist} - ${item.title}">
          </iframe>
        `;
      } else if (item.mediaType === "drive") {
        const coverHTML = item.cover
          ? `<div class="track-cover-wrap"><img src="${item.cover}" alt="${item.artist} - ${item.title}" class="track-cover" loading="lazy" /></div>`
          : "";
        mediaHTML = `
          ${coverHTML}
          <div class="inline-audio-box" data-drive-container="${item.driveId}">
            <button type="button" class="inline-play-btn" data-drive-play="${item.driveId}" data-track-title="${item.artist} - ${item.title}">
              <span class="play-circle" aria-hidden="true">▶</span>
              <span class="play-meta">
                <strong>${t("play.click")}</strong>
                <span>${t("play.sub")}</span>
              </span>
            </button>
          </div>
        `;
      } else {
        mediaHTML = `
          ${item.cover ? `<div class="track-cover-wrap"><img src="${item.cover}" alt="${item.artist} - ${item.title}" class="track-cover" loading="lazy" /></div>` : ""}
          <div class="transcription-banner">
            <span class="transcription-icon" aria-hidden="true">🎼</span>
            <div>
              <strong>${t("play.transTitle")}</strong>
              <span>${t("play.transSub")}</span>
            </div>
          </div>
        `;
      }

      const linkHTML = item.externalUrl && extLabel
        ? `<a href="${item.externalUrl}" target="_blank" rel="noopener noreferrer" class="track-link">${extLabel} ↗</a>`
        : "";

      return `
        <article class="track-card spotlight-card ${item.featured ? "is-featured-card" : ""}" id="track-${item.id}">
          <div class="track-top">
            <span class="track-genre">${genre}</span>
            <span class="track-year">${item.year}</span>
          </div>
          <h3 class="track-title">${item.title}</h3>
          <p class="track-artist">${item.artist}</p>
          <div class="track-media">${mediaHTML}</div>
          <p class="track-desc">${desc}</p>
          <div class="role-chips">
            ${roles.map((r) => `<span class="role-chip">${r}</span>`).join("")}
          </div>
          ${linkHTML}
        </article>
      `;
    }).join("");

    // Vincula reproductores nativos estilizados
    bindStudioPlayers(grid);

    // Vincula YouTube Facade (carga iframe con autoplay al clic)
    grid.querySelectorAll("[data-yt-play]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (activeAudioPlayer) activeAudioPlayer.pause();
        const ytId = btn.getAttribute("data-yt-play");
        const title = btn.getAttribute("data-yt-title");
        const slot = btn.closest("[data-yt-slot]");
        if (!slot) return;
        slot.innerHTML = `
          <iframe
            class="yt-embed"
            src="https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
            title="${title}">
          </iframe>
        `;
      });
    });

    // Vincula Drive fallback
    grid.querySelectorAll("[data-drive-play]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (activeAudioPlayer) activeAudioPlayer.pause();
        const driveId = btn.getAttribute("data-drive-play");
        const title = btn.getAttribute("data-track-title");
        const box = btn.closest("[data-drive-container]");
        if (!box) return;
        box.innerHTML = `
          <iframe
            class="drive-preview-frame"
            src="https://drive.google.com/file/d/${driveId}/preview"
            allow="autoplay"
            title="${title}">
          </iframe>
        `;
      });
    });

    bindSpotlights(grid);
  }

  function renderPackages() {
    const grid = document.getElementById("packagesGrid");
    if (!grid) return;

    grid.innerHTML = DATA.packages.map((pkg) => {
      const badge = currentLang === "en" ? pkg.badgeEN : pkg.badgeES;
      const name = currentLang === "en" ? pkg.nameEN : pkg.nameES;
      const ideal = currentLang === "en" ? pkg.idealEN : pkg.idealES;
      const turnaround = currentLang === "en" ? pkg.turnaroundEN : pkg.turnaroundES;
      const features = currentLang === "en" ? pkg.featuresEN : pkg.featuresES;

      return `
        <article class="package-card spotlight-card ${pkg.featured ? "is-featured" : ""}">
          <span class="pkg-badge">${badge}</span>
          <h3 class="pkg-name">${name}</h3>
          <p class="pkg-ideal">${ideal}</p>
          <div class="pkg-price-wrap">
            <span class="pkg-from">${t("packages.from")}</span>
            <div class="pkg-price">${formatPrice(pkg.priceCOP, pkg.priceUSD)}</div>
            <span class="pkg-turnaround">${turnaround}</span>
          </div>
          <ul class="pkg-features">
            ${features.map((f) => `<li>${f}</li>`).join("")}
          </ul>
          <button type="button" class="btn ${pkg.featured ? "btn-primary" : "btn-ghost"} btn-lg btn-full" data-select-pkg="${pkg.id}">
            ${t("packages.choose")}
          </button>
        </article>
      `;
    }).join("");

    grid.querySelectorAll("[data-select-pkg]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pkgId = btn.getAttribute("data-select-pkg");
        const select = document.getElementById("serviceSelect");
        if (select) {
          select.value = pkgId;
          updateEstimate();
        }
        document.getElementById("cotizar")?.scrollIntoView({ behavior: "smooth" });
      });
    });

    bindSpotlights(grid);
  }

  function renderAddons() {
    const grid = document.getElementById("addonsGrid");
    if (grid) {
      grid.innerHTML = DATA.addons.map((a) => `
        <div class="addon-card">
          <div class="addon-top">
            <strong>${currentLang === "en" ? a.nameEN : a.nameES}</strong>
            <span class="addon-price">+${formatPrice(a.priceCOP, a.priceUSD)}</span>
          </div>
          <p>${currentLang === "en" ? a.descEN : a.descES}</p>
        </div>
      `).join("");
    }

    const list = document.getElementById("quoteAddonsList");
    if (list) {
      const checkedIds = Array.from(list.querySelectorAll("input:checked")).map((i) => i.value);
      list.innerHTML = DATA.addons.map((a) => `
        <label class="check-item">
          <span class="check-item-left">
            <input type="checkbox" name="addons" value="${a.id}" ${checkedIds.includes(a.id) ? "checked" : ""} />
            <span>${currentLang === "en" ? a.nameEN : a.nameES}</span>
          </span>
          <span class="addon-price">+${formatPrice(a.priceCOP, a.priceUSD)}</span>
        </label>
      `).join("");
      list.querySelectorAll("input").forEach((inp) => inp.addEventListener("change", updateEstimate));
    }
  }

  function renderSecondaryServices() {
    const grid = document.getElementById("secondaryGrid");
    if (!grid) return;
    grid.innerHTML = DATA.secondaryServices.map((s) => `
      <article class="secondary-card">
        <span class="secondary-num">${s.num}</span>
        <h4>${currentLang === "en" ? s.titleEN : s.titleES}</h4>
        <p>${currentLang === "en" ? s.descEN : s.descES}</p>
        <span class="secondary-price">${currentLang === "en" ? s.startingEN : s.startingCOP}</span>
      </article>
    `).join("");
  }

  function renderFAQ() {
    const list = document.getElementById("faqList");
    if (!list) return;
    list.innerHTML = DATA.faqs.map((f, idx) => `
      <details class="faq-item" ${idx === 0 ? "open" : ""}>
        <summary>${currentLang === "en" ? f.qEN : f.qES}</summary>
        <div class="faq-answer">${currentLang === "en" ? f.aEN : f.aES}</div>
      </details>
    `).join("");
  }

  function renderServiceSelect() {
    const select = document.getElementById("serviceSelect");
    if (!select) return;
    const prevVal = select.value || "full-production";

    const options = [
      ...DATA.packages.map((p) => ({
        id: p.id,
        label: `${currentLang === "en" ? p.nameEN : p.nameES} (${formatPrice(p.priceCOP, p.priceUSD)})`
      })),
      {
        id: "session-tracking",
        label: currentLang === "en"
          ? "Session Instrument Tracking — Bass / Keys / Latin Perc (From $30 USD)"
          : "Grabación de Sesión — Bajo / Teclados / Percusión Latina (Desde $80.000 COP)"
      },
      {
        id: "transcription",
        label: currentLang === "en"
          ? "Music Transcription / Sheet Music PDF (From $25 USD)"
          : "Transcripción Musical / Partitura DNDA (Desde $70.000 COP)"
      },
      {
        id: "calibration",
        label: currentLang === "en"
          ? "Audio System Calibration / Studio Consult (From $60 USD)"
          : "Diagnóstico y Calibración de Sistema de Audio (Desde $280.000 COP)"
      }
    ];

    select.innerHTML = options.map((o) => `<option value="${o.id}">${o.label}</option>`).join("");
    select.value = options.some((o) => o.id === prevVal) ? prevVal : "full-production";
  }

  function computeEstimate() {
    const select = document.getElementById("serviceSelect");
    const selectedId = select ? select.value : "full-production";

    let baseCOP = 0;
    let baseUSD = 0;
    const pkg = DATA.packages.find((p) => p.id === selectedId);
    if (pkg) {
      baseCOP = pkg.priceCOP;
      baseUSD = pkg.priceUSD;
    } else if (selectedId === "session-tracking") {
      baseCOP = 80000;
      baseUSD = 30;
    } else if (selectedId === "transcription") {
      baseCOP = 70000;
      baseUSD = 25;
    } else if (selectedId === "calibration") {
      baseCOP = 280000;
      baseUSD = 60;
    }

    document.querySelectorAll('#quoteAddonsList input[type="checkbox"]:checked').forEach((cb) => {
      const addon = DATA.addons.find((a) => a.id === cb.value);
      if (addon) {
        baseCOP += addon.priceCOP;
        baseUSD += addon.priceUSD;
      }
    });

    return formatPrice(baseCOP, baseUSD);
  }

  function updateEstimate() {
    const el = document.getElementById("estimateValue");
    if (el) el.textContent = computeEstimate();
  }

  function buildBriefText() {
    const name = (document.getElementById("artistName")?.value || "").trim() || (currentLang === "en" ? "(Not provided)" : "(Sin especificar)");
    const genre = document.getElementById("artistGenre")?.value || "";
    const select = document.getElementById("serviceSelect");
    const serviceLabel = select?.options[select.selectedIndex]?.text || "";
    const demo = (document.getElementById("demoLink")?.value || "").trim();
    const notes = (document.getElementById("projectNotes")?.value || "").trim();
    const selectedAddons = Array.from(document.querySelectorAll('#quoteAddonsList input:checked')).map((cb) => {
      const a = DATA.addons.find((item) => item.id === cb.value);
      return a ? (currentLang === "en" ? a.nameEN : a.nameES) : "";
    }).filter(Boolean);
    const estimate = computeEstimate();

    if (currentLang === "en") {
      return [
        "Hi Martín (WIGEON PRODUCTIONS)! I'd like to quote a project:",
        `• Artist / Project: ${name}`,
        `• Main Genre: ${genre}`,
        `• Service: ${serviceLabel}`,
        selectedAddons.length ? `• Add-ons: ${selectedAddons.join(", ")}` : null,
        `• Web Estimate: ${estimate}`,
        demo ? `• Demo / Reference: ${demo}` : null,
        notes ? `• Details: ${notes}` : null
      ].filter(Boolean).join("\n");
    }

    return [
      "¡Hola Martín (WIGEON PRODUCTIONS)! Quiero cotizar un proyecto:",
      `• Artista / Proyecto: ${name}`,
      `• Género principal: ${genre}`,
      `• Servicio: ${serviceLabel}`,
      selectedAddons.length ? `• Extras: ${selectedAddons.join(", ")}` : null,
      `• Estimado orientativo web: ${estimate}`,
      demo ? `• Maqueta / Referencia: ${demo}` : null,
      notes ? `• Detalles: ${notes}` : null
    ].filter(Boolean).join("\n");
  }

  let activeSlide = 0;

  function renderMartinCarousel() {
    const slides = DATA.martinGallery || [];
    if (!slides.length) return;
    const current = slides[activeSlide];
    const img = document.getElementById("carouselMainImg");
    const tag = document.getElementById("carouselTag");
    const cap = document.getElementById("carouselCaption");
    const thumbs = document.getElementById("carouselThumbs");

    if (img) {
      img.src = current.src;
      img.style.objectPosition = current.pos || "center center";
      img.alt = currentLang === "en" ? current.captionEN : current.captionES;
    }
    if (tag) tag.textContent = currentLang === "en" ? current.tagEN : current.tagES;
    if (cap) cap.textContent = currentLang === "en" ? current.captionEN : current.captionES;

    if (thumbs) {
      thumbs.innerHTML = slides.map((s, idx) => `
        <button type="button" class="carousel-thumb ${idx === activeSlide ? "is-active" : ""}" data-slide="${idx}" aria-label="${currentLang === "en" ? s.captionEN : s.captionES}">
          <img src="${s.src}" alt="" loading="lazy" style="object-position:${s.pos || "center center"}" />
        </button>
      `).join("");
      thumbs.querySelectorAll("[data-slide]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeSlide = Number(btn.getAttribute("data-slide"));
          renderMartinCarousel();
        });
      });
    }
  }

  // Efecto Spotlight sutil con el cursor
  function bindSpotlights(root = document) {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    root.querySelectorAll(".spotlight-card").forEach((card) => {
      if (card.dataset.spotBound === "1") return;
      card.dataset.spotBound = "1";
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  // Animación de revelado suave al hacer scroll
  function initScrollReveals() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    els.forEach((el) => io.observe(el));
  }

  // Barra de progreso de lectura + header condensado
  function initScrollChrome() {
    const header = document.querySelector(".site-header");
    const progress = document.getElementById("scrollProgress");
    const onScroll = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle("is-scrolled", y > 24);
      if (progress) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const pct = maxScroll > 0 ? Math.min(100, (y / maxScroll) * 100) : 0;
        progress.style.width = `${pct}%`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function renderAll() {
    applyTranslations();
    renderPortfolio();
    renderPackages();
    renderAddons();
    renderSecondaryServices();
    renderFAQ();
    renderServiceSelect();
    renderMartinCarousel();
    updateEstimate();
  }

  // Controles Carrusel
  document.getElementById("carouselPrev")?.addEventListener("click", () => {
    const len = (DATA.martinGallery || []).length;
    if (!len) return;
    activeSlide = (activeSlide - 1 + len) % len;
    renderMartinCarousel();
  });

  document.getElementById("carouselNext")?.addEventListener("click", () => {
    const len = (DATA.martinGallery || []).length;
    if (!len) return;
    activeSlide = (activeSlide + 1) % len;
    renderMartinCarousel();
  });

  // Cambio de idioma y moneda
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentLang = btn.dataset.lang;
      localStorage.setItem("wigeon_lang", currentLang);
      currentCurrency = currentLang === "en" ? "USD" : "COP";
      renderAll();
    });
  });

  document.querySelectorAll(".curr-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentCurrency = btn.dataset.currency;
      renderAll();
    });
  });

  // Filtros del portafolio
  document.querySelectorAll("#portfolioFilters .filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter;
      updateFilterLabels();
      renderPortfolio();
    });
  });

  document.getElementById("serviceSelect")?.addEventListener("change", updateEstimate);

  document.getElementById("quoteForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const message = buildBriefText();
    const url = `https://wa.me/${DATA.contact.phoneRaw}?text=${encodeURIComponent(message)}`;
    const feedback = document.getElementById("formFeedback");
    if (feedback) feedback.textContent = t("wa.opening");
    window.open(url, "_blank", "noopener,noreferrer");
  });

  document.getElementById("copyBriefBtn")?.addEventListener("click", async () => {
    const message = buildBriefText();
    const feedback = document.getElementById("formFeedback");
    try {
      await navigator.clipboard.writeText(message);
      if (feedback) feedback.textContent = t("copy.success");
    } catch {
      if (feedback) feedback.textContent = message;
    }
  });

  // Menú móvil
  const menuBtn = document.getElementById("mobileMenuBtn");
  const drawer = document.getElementById("mobileDrawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const isOpen = !drawer.hidden;
      drawer.hidden = isOpen;
      menuBtn.setAttribute("aria-expanded", String(!isOpen));
    });
    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.hidden = true;
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Año actual en footer
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Inicialización
  renderAll();
  bindStudioPlayers(document);
  bindSpotlights(document);
  initScrollReveals();
  initScrollChrome();
})();
