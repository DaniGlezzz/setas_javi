(function () {
  const I18N = {
    es: {
      offlineReady: 'Modo sin conexión listo',
      offlineLoading: 'Preparando modo sin conexión...',
      safetyStrip: '⚠️ Ninguna aplicación sustituye a un experto antes de consumir setas silvestres.',
      step1Title: 'Foto de la seta',
      takePhoto: 'Hacer foto',
      pickGallery: 'Elegir de galería',
      changePhoto: 'Cambiar foto',
      step2Title: '3 pistas rápidas (opcional)',
      step2Hint: 'Ayudan a afinar la probabilidad. Si dudas, déjalo en "No sé".',
      q1Label: '¿Qué tiene debajo del sombrero?',
      q2Label: '¿Tiene anillo en el pie o volva (saco) en la base?',
      q3Label: '¿Dónde ha crecido?',
      optUnknown: 'No sé',
      optLaminas: 'Láminas',
      optPoros: 'Esponja / Poros',
      optPliegues: 'Pliegues',
      optPuas: 'Púas',
      optOtro: 'Otro / Bola / Copa',
      optYes: 'Sí tiene',
      optNo: 'No tiene',
      optPinar: 'Pinar / Coníferas',
      optCaducifolio: 'Encinar / Roble / Haya',
      optPrado: 'Prado / Hierba',
      optMadera: 'Madera / Tronco',
      btnIdentify: 'Identificar seta',
      resultsTitle: 'Posibles especies',
      newScan: '🏠 Volver al inicio',
      backHome: "Volver al menú de inicio",
      btnHomeShort: 'Inicio',
      rankPrefix: 'Opción',
      certaintyLabel: 'Seguridad de que es esta seta:',
      yourPhotoHint: 'Tu foto (toca cualquier foto de referencia para comparar)',
      toxicAlertTitle: '¡Atención! Riesgo de confusión tóxica',
      toxicAlertBody: 'Entre las especies visualmente más parecidas aparece al menos una seta tóxica o muy tóxica: ',
      navIdentify: 'Identificar',
      navGuide: 'Guía',
      searchPlaceholder: 'Buscar en catalán, castellano o latín...',
      fDestacadas: 'Ibéricas clave',
      fTodas: 'Todas',
      toxMuyBuena: 'Muy buena',
      toxComestible: 'Comestible',
      toxToxica: 'Tóxica',
      toxMuyToxica: 'Muy tóxica',
      toxSinConfirmar: 'Sin confirmar · No consumir',
      noCommonName: 'Sin nombre común registrado',
      probLabel: 'Probabilidad estimada',
      confTitle: '⚠️ Cuidado, se puede confundir con:',
      compareTitle: 'Comparación visual',
      yourPhoto: 'Tu foto',
      loadMore: 'Mostrar más especies',
      offlinePackTitle: 'Paquete completo de fotos sin cobertura',
      offlinePackDesc: 'Las 243 fotos principales se guardan automáticamente. Pulsa con Wi-Fi si quieres guardar las 2.681 fotos para ir al bosque sin cobertura.',
      btnDownloadAll: 'Descargar todas (~75 MB)',
      downloadingPhotos: 'Guardando fotos offline',
      allPhotosReady: '¡Todas las fotos guardadas para usar sin conexión!',
      stepModelDownload: 'Cargando motor visual local (solo la primera vez)...',
      stepModelInit: 'Preparando análisis en el dispositivo...',
      stepAnalyzing: 'Analizando la foto en local...',
      stepDone: 'Listo',
      shownCount: (a, b) => `Mostrando ${a} de ${b} especies`,
    },
    ca: {
      offlineReady: 'Mode sense connexió a punt',
      offlineLoading: 'Preparant mode sense connexió...',
      safetyStrip: '⚠️ Cap aplicació substitueix un expert abans de consumir bolets silvestres.',
      step1Title: 'Foto del bolet',
      takePhoto: 'Fer foto',
      pickGallery: 'Triar de la galeria',
      changePhoto: 'Canviar foto',
      step2Title: '3 pistes ràpides (opcional)',
      step2Hint: 'Ajuden a afinar la probabilitat. Si dubtes, deixa-ho en "No ho sé".',
      q1Label: 'Què té sota el barret?',
      q2Label: 'Té anell al peu o volva (sac) a la base?',
      q3Label: 'On ha crescut?',
      optUnknown: 'No ho sé',
      optLaminas: 'Làmines',
      optPoros: 'Esponja / Porus',
      optPliegues: 'Plecs',
      optPuas: 'Pues / Agullons',
      optOtro: 'Altre / Bola / Copa',
      optYes: 'Sí en té',
      optNo: 'No en té',
      optPinar: 'Pineda / Coníferes',
      optCaducifolio: 'Alzinar / Roure / Faig',
      optPrado: 'Prat / Herba',
      optMadera: 'Fusta / Tronc',
      btnIdentify: 'Identificar bolet',
      resultsTitle: 'Possibles espècies',
      newScan: '🏠 Tornar a l\'inici',
      backHome: "Tornar al menú d'inici",
      btnHomeShort: 'Inici',
      rankPrefix: 'Opció',
      certaintyLabel: 'Seguretat que és aquest bolet:',
      yourPhotoHint: 'La teva foto (toca qualsevol foto de referència per comparar)',
      toxicAlertTitle: 'Atenció! Risc de confusió tòxica',
      toxicAlertBody: 'Entre les espècies visualment més semblants hi apareix com a mínim un bolet tòxic o molt tòxic: ',
      navIdentify: 'Identificar',
      navGuide: 'Guia',
      searchPlaceholder: 'Cercar en català, castellà o llatí...',
      fDestacadas: 'Ibèrics clau',
      fTodas: 'Tots',
      toxMuyBuena: 'Molt bona',
      toxComestible: 'Comestible',
      toxToxica: 'Tòxica',
      toxMuyToxica: 'Molt tòxica',
      toxSinConfirmar: 'Sense confirmar · No consumir',
      noCommonName: 'Sense nom comú registrat',
      probLabel: 'Probabilitat estimada',
      confTitle: '⚠️ Compte, es pot confondre amb:',
      compareTitle: 'Comparació visual',
      yourPhoto: 'La teva foto',
      loadMore: 'Mostrar més espècies',
      offlinePackTitle: 'Paquet complet de fotos sense cobertura',
      offlinePackDesc: 'Les 243 fotos principals es guarden automàticament. Prem amb Wi-Fi si vols guardar les 2.681 fotos per anar al bosc sense cobertura.',
      btnDownloadAll: 'Descarregar totes (~75 MB)',
      downloadingPhotos: 'Guardant fotos sense connexió',
      allPhotosReady: 'Totes les fotos guardades per usar sense connexió!',
      stepModelDownload: 'Carregant motor visual local (només el primer cop)...',
      stepModelInit: 'Preparant anàlisi al dispositiu...',
      stepAnalyzing: 'Analitzant la foto en local...',
      stepDone: 'Llest',
      shownCount: (a, b) => `Mostrant ${a} de ${b} espècies`,
    },
  };

  let lang = localStorage.getItem('setas_javi_lang') || 'es';
  let answers = { himeneo: 'desconocido', anillo: 'desconocido', habitat: 'desconocido' };
  let lastResult = null;
  let currentFilter = 'destacadas';
  let guideRendered = 0;
  let guideFiltered = [];
  let userPhotoDataUrl = null;

  const $ = (id) => document.getElementById(id);

  function normText(s) {
    return (s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function toxMeta(tox) {
    const t = I18N[lang];
    switch (tox) {
      case 'Muy buena': return { cls: 'tox-muy-buena', label: '★ ' + t.toxMuyBuena };
      case 'Comestible': return { cls: 'tox-comestible', label: '✓ ' + t.toxComestible };
      case 'Tóxica': return { cls: 'tox-toxica', label: '⚠ ' + t.toxToxica };
      case 'Muy tóxica': return { cls: 'tox-muy-toxica', label: '☠ ' + t.toxMuyToxica };
      default: return { cls: 'tox-sin-confirmar', label: '? ' + t.toxSinConfirmar };
    }
  }

  function applyLang() {
    const t = I18N[lang];
    document.documentElement.lang = lang;
    $('btnLangEs').classList.toggle('active', lang === 'es');
    $('btnLangCa').classList.toggle('active', lang === 'ca');
    $('safetyStrip').textContent = t.safetyStrip;
    $('searchInput').placeholder = t.searchPlaceholder;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (typeof t[k] === 'string') el.textContent = t[k];
    });

    if (lastResult) renderResults(lastResult);
    renderGuide(true);
  }

  function wirePills(containerId, key) {
    const wrap = $(containerId);
    wrap.addEventListener('click', (e) => {
      const btn = e.target.closest('.pill');
      if (!btn) return;
      wrap.querySelectorAll('.pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      answers[key] = btn.dataset.val;
    });
  }

  function handleFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      userPhotoDataUrl = ev.target.result;
      const img = $('previewImg');
      img.onload = () => {
        $('uploadButtons').classList.add('hidden');
        $('previewWrap').classList.remove('hidden');
        $('btnIdentificar').disabled = false;
        $('resultsSection').classList.add('hidden');
      };
      img.src = userPhotoDataUrl;
    };
    reader.readAsDataURL(file);
  }

  function buildNamesHtml(seta) {
    const t = I18N[lang];
    const caHtml = seta.ca
      ? `<span class="name-val">${escapeHtml(seta.ca)}</span>`
      : `<span class="name-missing">${escapeHtml(t.noCommonName)}</span>`;
    const esHtml = seta.es
      ? `<span class="name-val">${escapeHtml(seta.es)}</span>`
      : `<span class="name-missing">${escapeHtml(t.noCommonName)}</span>`;

    return `
      <div class="name-row"><span class="name-tag">CAT</span>${caHtml}</div>
      <div class="name-row"><span class="name-tag">ESP</span>${esHtml}</div>
      <div class="name-row"><span class="name-tag">LAT</span><span class="name-latin">${escapeHtml(seta.sci)}</span></div>
    `;
  }

  function buildConfHtml(seta) {
    if (!seta.cf || seta.cf.length === 0) return '';
    const t = I18N[lang];
    const chips = seta.cf
      .map((sci) => `<button type="button" class="conf-chip" data-sci="${escapeHtml(sci)}">${escapeHtml(sci)}</button>`)
      .join('');
    return `
      <div class="conf-box">
        <div class="conf-title">${escapeHtml(t.confTitle)}</div>
        <div class="conf-chips">${chips}</div>
      </div>
    `;
  }

  function renderResults(res) {
    lastResult = res;
    const t = I18N[lang];
    $('resultUserPhoto').src = userPhotoDataUrl || '';

    if (res.toxicasCercanas && res.toxicasCercanas.length > 0) {
      const nombres = res.toxicasCercanas
        .map((s) => (s.ca || s.es ? `${s.ca || s.es} (${s.sci})` : s.sci))
        .join(', ');
      $('toxicAlertText').textContent = t.toxicAlertBody + nombres;
      $('toxicAlertBox').classList.remove('hidden');
    } else {
      $('toxicAlertBox').classList.add('hidden');
    }

    const list = $('resultsList');
    list.innerHTML = res.top3
      .map((item, idx) => {
        const s = item.seta;
        const tm = toxMeta(s.tox);
        const desc = lang === 'ca' ? (s.dc || s.de) : (s.de || s.dc);
        const imgHtml = s.img
          ? `<img class="ref-thumb" src="./data/fotos/${s.id}.webp" alt="${escapeHtml(s.sci)}" data-compare-id="${s.id}" data-compare-title="${escapeHtml(s.ca || s.es || s.sci)}">`
          : `<div class="ref-placeholder">🍄</div>`;

        return `
          <article class="result-card ${idx === 0 ? 'rank-1' : ''}">
            <div class="result-top">
              <span class="rank-label">${escapeHtml(t.rankPrefix)} #${idx + 1}</span>
              <span class="tox-badge ${tm.cls}">${escapeHtml(tm.label)}</span>
            </div>
            <div class="result-body">
              <div class="prob-summary">
                <span class="prob-text">${escapeHtml(t.certaintyLabel)}</span>
                <span class="prob-range">${item.rango.low} % – ${item.rango.high} %</span>
              </div>
              <div class="prob-bar-bg"><div class="prob-bar-fill" style="width:${item.rango.mid}%"></div></div>
              <div class="result-main">
                ${imgHtml}
                <div class="names-block">${buildNamesHtml(s)}</div>
              </div>
              <p class="desc-text">${escapeHtml(desc)}</p>
              ${buildConfHtml(s)}
            </div>
          </article>
        `;
      })
      .join('');

    $('resultsSection').classList.remove('hidden');
    $('resultsSection').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function openDetail(seta) {
    if (!seta) return;
    const tm = toxMeta(seta.tox);
    const desc = lang === 'ca' ? (seta.dc || seta.de) : (seta.de || seta.dc);
    const photoHtml = seta.img
      ? `<img class="detail-photo" src="./data/fotos/${seta.id}.webp" alt="${escapeHtml(seta.sci)}">`
      : '';

    $('detailBody').innerHTML = `
      <span class="tox-badge ${tm.cls}">${escapeHtml(tm.label)}</span>
      ${photoHtml}
      <div class="names-block">${buildNamesHtml(seta)}</div>
      <p class="desc-text">${escapeHtml(desc)}</p>
      ${buildConfHtml(seta)}
    `;
    $('detailModal').classList.remove('hidden');
  }

  function openCompare(id, title) {
    $('compareUserImg').src = userPhotoDataUrl || '';
    $('compareRefImg').src = `./data/fotos/${id}.webp`;
    $('compareRefTitle').textContent = title;
    $('compareModal').classList.remove('hidden');
  }

  function renderGuide(reset) {
    const all = window.SetasMotor.getSpecies();
    if (!all.length) return;
    const q = normText($('searchInput').value.trim());

    if (reset) {
      guideFiltered = all.filter((s) => {
        if (currentFilter === 'destacadas' && !q) {
          if (!s.v && !s.p) return false;
        } else if (currentFilter !== 'todas' && currentFilter !== 'destacadas') {
          if (s.tox !== currentFilter) return false;
        }
        if (!q) return true;
        return (
          normText(s.sci).includes(q) ||
          normText(s.ca).includes(q) ||
          normText(s.es).includes(q)
        );
      });

      // Ordenar primero las verificadas / con nombre comun
      guideFiltered.sort((a, b) => {
        if (a.v !== b.v) return a.v ? -1 : 1;
        const aNom = a.ca || a.es ? 1 : 0;
        const bNom = b.ca || b.es ? 1 : 0;
        if (aNom !== bNom) return bNom - aNom;
        return a.sci.localeCompare(b.sci);
      });

      $('guideList').innerHTML = '';
      guideRendered = 0;
    }

    const slice = guideFiltered.slice(guideRendered, guideRendered + 40);
    const frag = document.createDocumentFragment();
    for (const s of slice) {
      const tm = toxMeta(s.tox);
      const mainName = lang === 'ca' ? (s.ca || s.es || s.sci) : (s.es || s.ca || s.sci);
      const div = document.createElement('div');
      div.className = 'guide-item';
      div.dataset.id = s.id;
      div.innerHTML = `
        ${s.img ? `<img class="guide-thumb" loading="lazy" src="./data/fotos/${s.id}.webp" alt="${escapeHtml(s.sci)}">` : `<div class="guide-thumb" style="display:flex;align-items:center;justify-content:center;font-size:1.5rem">🍄</div>`}
        <div class="guide-info">
          <p class="guide-title">${escapeHtml(mainName)}</p>
          <p class="guide-sub">${escapeHtml(s.sci)}</p>
          <span class="tox-badge ${tm.cls}" style="font-size:0.72rem;padding:3px 8px">${escapeHtml(tm.label)}</span>
        </div>
      `;
      div.addEventListener('click', () => openDetail(s));
      frag.appendChild(div);
    }
    $('guideList').appendChild(frag);
    guideRendered += slice.length;

    $('guideCount').textContent = I18N[lang].shownCount(guideRendered, guideFiltered.length);
    $('btnLoadMore').classList.toggle('hidden', guideRendered >= guideFiltered.length);
  }

  async function descargarTodasLasFotosOffline() {
    if (!('caches' in window)) return;
    const btn = $('btnOfflinePack');
    const status = $('offlinePackStatus');
    btn.disabled = true;
    const cache = await caches.open('setas-javi-fotos-v3');
    const conFoto = window.SetasMotor.getSpecies().filter((s) => s.img);
    let done = 0;

    for (let i = 0; i < conFoto.length; i += 12) {
      const lote = conFoto.slice(i, i + 12);
      await Promise.allSettled(
        lote.map(async (s) => {
          const url = `./data/fotos/${s.id}.webp`;
          const hit = await cache.match(url);
          if (!hit) {
            const r = await fetch(url);
            if (r.ok) await cache.put(url, r);
          }
        })
      );
      done += lote.length;
      status.textContent = `${I18N[lang].downloadingPhotos}: ${done} / ${conFoto.length}`;
    }

    status.textContent = I18N[lang].allPhotosReady;
    btn.classList.add('hidden');
  }

  async function initServiceWorker() {
    const badge = $('offlineBadge');
    if (!('serviceWorker' in navigator)) {
      badge.textContent = I18N[lang].offlineReady;
      return;
    }
    try {
      const reg = await navigator.serviceWorker.register('./sw.js');
      await navigator.serviceWorker.ready;
      badge.textContent = '✓ ' + I18N[lang].offlineReady;

      // Precargar silenciosamente las 243 fotos prioritarias en segundo plano
      if (reg.active) {
        reg.active.postMessage({ type: 'CACHE_PRIORITY_PHOTOS' });
      }
    } catch (err) {
      console.warn('SW aviso:', err);
      badge.textContent = 'Local';
    }
  }

  async function init() {
    wirePills('qHimeneo', 'himeneo');
    wirePills('qAnillo', 'anillo');
    wirePills('qHabitat', 'habitat');

    $('btnLangEs').addEventListener('click', () => {
      lang = 'es';
      localStorage.setItem('setas_javi_lang', 'es');
      applyLang();
    });
    $('btnLangCa').addEventListener('click', () => {
      lang = 'ca';
      localStorage.setItem('setas_javi_lang', 'ca');
      applyLang();
    });

    $('btnCamera').addEventListener('click', () => $('inputCamera').click());
    $('btnGallery').addEventListener('click', () => $('inputGallery').click());
    $('inputCamera').addEventListener('change', (e) => handleFile(e.target.files[0]));
    $('inputGallery').addEventListener('change', (e) => handleFile(e.target.files[0]));

    $('btnChangePhoto').addEventListener('click', () => {
      $('inputCamera').value = '';
      $('inputGallery').value = '';
      $('previewWrap').classList.add('hidden');
      $('uploadButtons').classList.remove('hidden');
      $('btnIdentificar').disabled = true;
      $('resultsSection').classList.add('hidden');
    });

    function resetPills(containerId, key) {
      answers[key] = 'desconocido';
      const wrap = $(containerId);
      wrap.querySelectorAll('.pill').forEach((b) => {
        b.classList.toggle('active', b.dataset.val === 'desconocido');
      });
    }

    function volverAlInicio() {
      $('detailModal').classList.add('hidden');
      $('compareModal').classList.add('hidden');
      $('tabIdentificar').classList.add('active');
      $('tabGuia').classList.remove('active');
      $('viewIdentificar').classList.add('active');
      $('viewGuia').classList.remove('active');
      $('btnChangePhoto').click();
      resetPills('qHimeneo', 'himeneo');
      resetPills('qAnillo', 'anillo');
      resetPills('qHabitat', 'habitat');
      lastResult = null;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    $('btnNewScan').addEventListener('click', volverAlInicio);
    const btnHomeBottom = $('btnBackHomeBottom');
    if (btnHomeBottom) btnHomeBottom.addEventListener('click', volverAlInicio);
    const btnHeaderHome = $('btnHeaderHome');
    if (btnHeaderHome) btnHeaderHome.addEventListener('click', volverAlInicio);
    const brandEl = document.querySelector('.brand');
    if (brandEl) brandEl.addEventListener('click', volverAlInicio);
    ['btnGuideHome', 'btnModalHome'].forEach((id) => {
      const el = $(id);
      if (el) el.addEventListener('click', volverAlInicio);
    });

    $('btnIdentificar').addEventListener('click', async () => {
      const btn = $('btnIdentificar');
      const wrap = $('modelProgressWrap');
      const bar = $('modelProgressBar');
      const txt = $('modelProgressText');

      btn.disabled = true;
      wrap.classList.remove('hidden');
      bar.style.width = '5%';

      try {
        const res = await window.SetasMotor.identificar($('previewImg'), answers, (pct, key) => {
          bar.style.width = `${pct}%`;
          txt.textContent = I18N[lang][key] || '';
        });
        renderResults(res);
      } catch (err) {
        console.error(err);
        alert('Error al analizar la foto: ' + err.message);
      } finally {
        wrap.classList.add('hidden');
        btn.disabled = false;
      }
    });

    document.body.addEventListener('click', (e) => {
      const chip = e.target.closest('.conf-chip');
      if (chip) {
        const found = window.SetasMotor.findBySci(chip.dataset.sci);
        if (found) openDetail(found);
        return;
      }
      const thumb = e.target.closest('[data-compare-id]');
      if (thumb) {
        openCompare(thumb.dataset.compareId, thumb.dataset.compareTitle);
      }
    });

    $('tabIdentificar').addEventListener('click', () => {
      $('tabIdentificar').classList.add('active');
      $('tabGuia').classList.remove('active');
      $('viewIdentificar').classList.add('active');
      $('viewGuia').classList.remove('active');
    });
    $('tabGuia').addEventListener('click', () => {
      $('tabGuia').classList.add('active');
      $('tabIdentificar').classList.remove('active');
      $('viewGuia').classList.add('active');
      $('viewIdentificar').classList.remove('active');
    });

    $('searchInput').addEventListener('input', () => renderGuide(true));
    $('filterChips').addEventListener('click', (e) => {
      const ch = e.target.closest('.chip');
      if (!ch) return;
      $('filterChips').querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
      ch.classList.add('active');
      currentFilter = ch.dataset.filter;
      renderGuide(true);
    });
    $('btnLoadMore').addEventListener('click', () => renderGuide(false));
    $('btnOfflinePack').addEventListener('click', descargarTodasLasFotosOffline);

    const closeModals = () => {
      $('detailModal').classList.add('hidden');
      $('compareModal').classList.add('hidden');
    };
    $('detailClose').addEventListener('click', closeModals);
    $('compareClose').addEventListener('click', closeModals);
    document.querySelectorAll('.modal-backdrop').forEach((b) => b.addEventListener('click', closeModals));

    applyLang();
    await window.SetasMotor.cargarDatos();
    renderGuide(true);
    initServiceWorker();
  }

  window.addEventListener('DOMContentLoaded', init);
})();
