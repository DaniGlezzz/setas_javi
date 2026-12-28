(function () {
  const PHOTO_CACHE_NAME = 'setas-javi-fotos-v3';
  const MAX_PHOTOS = 4;

  const I18N = {
    es: {
      offlineReady: 'Modo sin conexión listo',
      offlineLoading: 'Preparando modo sin conexión...',
      offlineLocal: 'Modo local',
      safetyStrip: '⚠️ Ninguna aplicación sustituye a un experto antes de consumir setas silvestres.',
      step1Title: 'Fotos de la seta',
      step1Hint: 'Añade entre 1 y 4 fotos desde distintos ángulos para mejorar la precisión.',
      photoTipsTitle: 'Cómo hacer buenas fotos',
      photoTip1: '<strong>Centra la seta y acércate:</strong> el análisis recorta en cuadrado.',
      photoTip2: '<strong>Luz natural sin flash:</strong> evita sombras duras o contraluz.',
      photoTip3: '<strong>Usa varios ángulos (2–4 fotos):</strong> sombrero, debajo (láminas/poros) y pie entero con su base.',
      takePhoto: 'Hacer foto',
      pickGallery: 'Elegir de galería',
      addCamera: 'Añadir con cámara',
      addGallery: 'Añadir de galería',
      changePhoto: 'Cambiar foto',
      clearPhotos: 'Borrar fotos',
      clearOnePhoto: 'Borrar foto',
      photoSlotLabels: ['Sombrero', 'Debajo / Láminas', 'Pie y base', 'Entorno / Extra'],
      angleHint1: '💡 Consejo: añade una 2.ª foto por debajo del sombrero (láminas o poros).',
      angleHint2: '💡 Consejo: añade una 3.ª foto mostrando el pie completo y su base.',
      angleHint3: '💡 Opcional: puedes añadir 1 foto más del entorno o un detalle.',
      angleHintMax: '✓ Máximo de 4 fotos alcanzado. ¡Listo para identificar!',
      step2Title: '4 pistas rápidas (opcional)',
      step2Hint: 'Ayudan a afinar la probabilidad. Si dudas, déjalo en "No sé".',
      q1Label: '¿Qué tiene debajo del sombrero?',
      q2Label: '¿Tiene anillo en el pie?',
      qVolvaLabel: '¿Tiene volva (saco o funda) en la base del pie?',
      q3Label: '¿Dónde ha crecido?',
      qMesLabel: '📅 Mes de la observación (ajuste suave de temporada)',
      mesIgnore: 'Cualquier mes (no aplicar ajuste)',
      mesCurrentSuffix: ' (mes actual)',
      monthLetters: ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'],
      monthShort: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
      monthFull: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'],
      ecoSeasonTitle: '📅 Época del año',
      ecoZoneTitle: '📍 Zonas más frecuentes',
      mapLegendActive: 'Mayor presencia',
      allYear: 'Todo el año',
      fAllZona: 'Zona: cualquiera',
      fAllMes: 'Época: cualquiera',
      fMesNow: '📅 En temporada ahora',
      fSeasonSpring: '🌱 Primavera (Mar–May)',
      fSeasonSummer: '☀️ Verano (Jun–Ago)',
      fSeasonAutumn: '🍂 Otoño (Sep–Nov)',
      fSeasonWinter: '❄️ Invierno (Dic–Feb)',
      zones: {
        pirineo: 'Pirineos y Prepirineo',
        cantabrico: 'Norte / Cornisa Cantábrica',
        mediterraneo: 'Litoral y Bosque Mediterráneo',
        sistemas: 'Sistema Ibérico y Central',
        sur: 'Centro-Sur y Andalucía',
        amplia: 'Toda la Península',
      },
      zonesShort: {
        pirineo: 'Pirineos',
        cantabrico: 'Norte',
        mediterraneo: 'Mediterráneo',
        sistemas: 'S. Ibérico/Central',
        sur: 'Centro-Sur',
        amplia: 'Toda la Península',
      },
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
      btnIdentifyMulti: (n) => `Identificar con ${n} fotos`,
      resultsTitle: 'Posibles especies',
      newScan: '🏠 Volver al inicio',
      backHome: 'Volver al menú de inicio',
      btnHomeShort: 'Inicio',
      rankPrefix: 'Opción',
      certaintyLabel: 'Seguridad de que es esta seta:',
      confLevelAlta: '🟢 Confianza alta',
      confLevelMedia: '🟡 Confianza media',
      confLevelBaja: '🔴 Confianza baja',
      confGapLabel: (gap) => `Ventaja sobre la opción #2: +${gap} pts`,
      confTieNote: '⚖️ Las 2 primeras opciones están muy igualadas: compara bien láminas, pie y hábitat antes de concluir.',
      consensusText: (match, total) => `✓ Coincide en ${match} de ${total} fotos`,
      yourPhotoHint: 'Tus fotos (toca cualquier foto de referencia para comparar)',
      yourPhotoHintSingle: 'Tu foto (toca cualquier foto de referencia para comparar)',
      lowConfTitle: 'Resultado poco fiable',
      lowConfBody: (pct) => `La coincidencia visual es baja (${pct} %). Puede que las fotos estén borrosas, lejos, con poca luz o que no sea una seta. Prueba a añadir fotos más cerca y enfocadas (sombrero y láminas/poros).`,
      toxicAlertTitle: '¡Atención! Riesgo de confusión tóxica',
      toxicAlertBody: 'Entre las especies visualmente más parecidas aparece al menos una seta tóxica o muy tóxica: ',
      toxicConfBody: 'Además, el candidato principal puede confundirse en el campo con: ',
      navIdentify: 'Identificar',
      navGuide: 'Guía',
      searchPlaceholder: 'Buscar en catalán, castellano o latín...',
      fDestacadas: 'Ibéricas clave',
      fTodas: 'Todas',
      fAllHim: 'Debajo: cualquiera',
      fAllHab: 'Hábitat: cualquiera',
      toxMuyBuena: 'Muy buena',
      toxComestible: 'Comestible',
      toxToxica: 'Tóxica',
      toxMuyToxica: 'Muy tóxica',
      toxSinConfirmar: 'Sin confirmar · No consumir',
      noCommonName: 'Sin nombre común registrado',
      confTitle: '⚠️ Cuidado, se puede confundir con:',
      compareTitle: 'Comparación visual',
      yourPhoto: 'Tu foto',
      yourPhotoNum: (idx, total) => (total > 1 ? `Tu foto ${idx + 1} de ${total}` : 'Tu foto'),
      loadMore: 'Mostrar más especies',
      offlinePackTitle: 'Paquete completo de fotos sin cobertura',
      offlinePackState: (saved, total) => `${saved} / ${total} fotos guardadas en el móvil. Pulsa con Wi-Fi para descargar las restantes y consultarlas sin cobertura.`,
      btnDownloadAll: 'Descargar todas',
      btnDownloadRest: (n) => `Descargar restantes (${n})`,
      downloadingPhotos: 'Guardando fotos offline',
      allPhotosReady: (total) => `¡Todas las fotos (${total}) guardadas para usar sin conexión!`,
      stepModelDownload: 'Cargando motor visual local (solo la primera vez)...',
      stepModelInit: 'Preparando análisis en el dispositivo...',
      stepModelReady: 'Motor local listo',
      stepAnalyzing: 'Analizando la foto en local...',
      stepAnalyzingPhoto: (cur, tot) => `Analizando foto ${cur} de ${tot} en local...`,
      stepDone: 'Listo',
      errAnalyze: 'Error al analizar la foto: ',
      shownCount: (a, b) => `Mostrando ${a} de ${b} especies`,
    },
    ca: {
      offlineReady: 'Mode sense connexió a punt',
      offlineLoading: 'Preparant mode sense connexió...',
      offlineLocal: 'Mode local',
      safetyStrip: '⚠️ Cap aplicació substitueix un expert abans de consumir bolets silvestres.',
      step1Title: 'Fotos del bolet',
      step1Hint: 'Afegeix entre 1 i 4 fotos des de diferents angles per millorar la precisió.',
      photoTipsTitle: 'Com fer bones fotos',
      photoTip1: '<strong>Centra el bolet i acosta-t\'hi:</strong> l\'anàlisi retalla en quadrat.',
      photoTip2: '<strong>Llum natural sense flaix:</strong> evita ombres dures o contrallum.',
      photoTip3: '<strong>Usa diversos angles (2–4 fotos):</strong> barret, sota (làmines/porus) i peu sencer amb la base.',
      takePhoto: 'Fer foto',
      pickGallery: 'Triar de la galeria',
      addCamera: 'Afegir amb càmera',
      addGallery: 'Afegir de galeria',
      changePhoto: 'Canviar foto',
      clearPhotos: 'Esborrar fotos',
      clearOnePhoto: 'Esborrar foto',
      photoSlotLabels: ['Barret', 'Sota / Làmines', 'Peu i base', 'Entorn / Extra'],
      angleHint1: '💡 Consell: afegeix una 2a foto per sota del barret (làmines o porus).',
      angleHint2: '💡 Consell: afegeix una 3a foto mostrant el peu sencer i la base.',
      angleHint3: '💡 Opcional: pots afegir 1 foto més de l\'entorn o un detall.',
      angleHintMax: '✓ Màxim de 4 fotos assolit. A punt per identificar!',
      step2Title: '4 pistes ràpides (opcional)',
      step2Hint: 'Ajuden a afinar la probabilitat. Si dubtes, deixa-ho en "No ho sé".',
      q1Label: 'Què té sota el barret?',
      q2Label: 'Té anell al peu?',
      qVolvaLabel: 'Té volva (sac o funda) a la base del peu?',
      q3Label: 'On ha crescut?',
      qMesLabel: "📅 Mes de l'observació (ajust suau de temporada)",
      mesIgnore: 'Qualsevol mes (no aplicar ajust)',
      mesCurrentSuffix: ' (mes actual)',
      monthLetters: ['G', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'],
      monthShort: ['Gen', 'Feb', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Oct', 'Nov', 'Des'],
      monthFull: ['Gener', 'Febrer', 'Març', 'Abril', 'Maig', 'Juny', 'Juliol', 'Agost', 'Setembre', 'Octubre', 'Novembre', 'Desembre'],
      ecoSeasonTitle: "📅 Època de l'any",
      ecoZoneTitle: '📍 Zones més freqüents',
      mapLegendActive: 'Major presència',
      allYear: "Tot l'any",
      fAllZona: 'Zona: qualsevol',
      fAllMes: 'Època: qualsevol',
      fMesNow: '📅 En temporada ara',
      fSeasonSpring: '🌱 Primavera (Mar–Mai)',
      fSeasonSummer: '☀️ Estiu (Jun–Ago)',
      fSeasonAutumn: '🍂 Tardor (Set–Nov)',
      fSeasonWinter: '❄️ Hivern (Des–Feb)',
      zones: {
        pirineo: 'Pirineus i Prepirineu',
        cantabrico: 'Nord / Cornisa Cantàbrica',
        mediterraneo: 'Litoral i Bosc Mediterrani',
        sistemas: 'Sistema Ibèric i Central',
        sur: 'Centre-Sud i Andalusia',
        amplia: 'Tota la Península',
      },
      zonesShort: {
        pirineo: 'Pirineus',
        cantabrico: 'Nord',
        mediterraneo: 'Mediterrani',
        sistemas: 'S. Ibèric/Central',
        sur: 'Centre-Sud',
        amplia: 'Tota la Península',
      },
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
      btnIdentifyMulti: (n) => `Identificar amb ${n} fotos`,
      resultsTitle: 'Possibles espècies',
      newScan: "🏠 Tornar a l'inici",
      backHome: "Tornar al menú d'inici",
      btnHomeShort: 'Inici',
      rankPrefix: 'Opció',
      certaintyLabel: 'Seguretat que és aquest bolet:',
      confLevelAlta: '🟢 Confiança alta',
      confLevelMedia: '🟡 Confiança mitjana',
      confLevelBaja: '🔴 Confiança baixa',
      confGapLabel: (gap) => `Avantatge sobre l'opció #2: +${gap} pts`,
      confTieNote: '⚖️ Les 2 primeres opcions estan molt igualades: compara bé làmines, peu i hàbitat abans de concloure.',
      consensusText: (match, total) => `✓ Coincideix en ${match} de ${total} fotos`,
      yourPhotoHint: 'Les teves fotos (toca qualsevol foto de referència per comparar)',
      yourPhotoHintSingle: 'La teva foto (toca qualsevol foto de referència per comparar)',
      lowConfTitle: 'Resultat poc fiable',
      lowConfBody: (pct) => `La coincidència visual és baixa (${pct} %). Pot ser que les fotos estiguin borroses, lluny, amb poca llum o que no sigui un bolet. Prova d'afegir fotos més a prop i ben enfocades (barret i làmines/porus).`,
      toxicAlertTitle: 'Atenció! Risc de confusió tòxica',
      toxicAlertBody: 'Entre les espècies visualment més semblants hi apareix com a mínim un bolet tòxic o molt tòxic: ',
      toxicConfBody: 'A més, el candidat principal es pot confondre al bosc amb: ',
      navIdentify: 'Identificar',
      navGuide: 'Guia',
      searchPlaceholder: 'Cercar en català, castellà o llatí...',
      fDestacadas: 'Ibèrics clau',
      fTodas: 'Tots',
      fAllHim: 'Sota el barret: qualsevol',
      fAllHab: 'Hàbitat: qualsevol',
      toxMuyBuena: 'Molt bona',
      toxComestible: 'Comestible',
      toxToxica: 'Tòxica',
      toxMuyToxica: 'Molt tòxica',
      toxSinConfirmar: 'Sense confirmar · No consumir',
      noCommonName: 'Sense nom comú registrat',
      confTitle: '⚠️ Compte, es pot confondre amb:',
      compareTitle: 'Comparació visual',
      yourPhoto: 'La teva foto',
      yourPhotoNum: (idx, total) => (total > 1 ? `La teva foto ${idx + 1} de ${total}` : 'La teva foto'),
      loadMore: 'Mostrar més espècies',
      offlinePackTitle: 'Paquet complet de fotos sense cobertura',
      offlinePackState: (saved, total) => `${saved} / ${total} fotos guardades al mòbil. Prem amb Wi-Fi per descarregar les restants i consultar-les sense cobertura.`,
      btnDownloadAll: 'Descarregar totes',
      btnDownloadRest: (n) => `Descarregar restants (${n})`,
      downloadingPhotos: 'Guardant fotos sense connexió',
      allPhotosReady: (total) => `Totes les fotos (${total}) guardades per usar sense connexió!`,
      stepModelDownload: 'Carregant motor visual local (només el primer cop)...',
      stepModelInit: 'Preparant anàlisi al dispositiu...',
      stepModelReady: 'Motor local a punt',
      stepAnalyzing: 'Analitzant la foto en local...',
      stepAnalyzingPhoto: (cur, tot) => `Analitzant foto ${cur} de ${tot} en local...`,
      stepDone: 'Llest',
      errAnalyze: 'Error en analitzar la foto: ',
      shownCount: (a, b) => `Mostrant ${a} de ${b} espècies`,
    },
  };

  const CURRENT_MONTH = new Date().getMonth() + 1;
  let lang = localStorage.getItem('setas_javi_lang') || 'es';
  let offlineState = 'loading';
  let answers = { himeneo: 'desconocido', anillo: 'desconocido', volva: 'desconocido', habitat: 'desconocido', mes: CURRENT_MONTH };
  let lastResult = null;
  let currentFilter = 'destacadas';
  let guideRendered = 0;
  let guideFiltered = [];
  let userPhotos = [];
  let selectedCompareIdx = 0;
  let downloadingPack = false;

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

  function fmtNum(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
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

  function renderOfflineBadge() {
    const t = I18N[lang];
    const badge = $('offlineBadge');
    if (offlineState === 'ready') badge.textContent = '✓ ' + t.offlineReady;
    else if (offlineState === 'local') badge.textContent = t.offlineLocal;
    else badge.textContent = t.offlineLoading;
  }

  function updateAllSpeciesChip() {
    const all = window.SetasMotor.getSpecies();
    const chip = $('chipAllSpecies');
    const lbl = I18N[lang].fTodas;
    chip.textContent = all.length ? `${lbl} (${fmtNum(all.length)})` : lbl;
  }

  async function actualizarEstadoOfflineFotos() {
    if (downloadingPack) return;
    const conFoto = window.SetasMotor.getSpecies().filter((s) => s.img);
    const total = conFoto.length;
    if (!total) return;

    const btn = $('btnOfflinePack');
    const status = $('offlinePackStatus');
    const t = I18N[lang];

    if (!('caches' in window)) {
      status.textContent = t.offlinePackState(0, fmtNum(total));
      btn.classList.add('hidden');
      return;
    }

    try {
      const cache = await caches.open(PHOTO_CACHE_NAME);
      const keys = await cache.keys();
      const fotoUrls = new Set();
      for (const req of keys) {
        if (req.url.includes('/data/fotos/')) fotoUrls.add(req.url);
      }
      const saved = Math.min(fotoUrls.size, total);
      const rest = Math.max(0, total - saved);

      if (rest === 0) {
        status.textContent = t.allPhotosReady(fmtNum(total));
        btn.classList.add('hidden');
      } else {
        status.textContent = t.offlinePackState(fmtNum(saved), fmtNum(total));
        btn.textContent = saved > 0 ? t.btnDownloadRest(fmtNum(rest)) : t.btnDownloadAll;
        btn.classList.remove('hidden');
        btn.disabled = false;
      }
    } catch (_) {
      status.textContent = t.offlinePackState(0, fmtNum(total));
    }
  }

  function populateSeasonAndZoneSelects() {
    const t = I18N[lang];

    // 1. Selector de mes en Paso 2 (Identificar)
    const qMes = $('qMes');
    if (qMes) {
      const prevVal = answers.mes === 'desconocido' ? 'desconocido' : String(answers.mes || CURRENT_MONTH);
      let opts = `<option value="desconocido">${escapeHtml(t.mesIgnore)}</option>`;
      for (let m = 1; m <= 12; m++) {
        const suffix = m === CURRENT_MONTH ? t.mesCurrentSuffix : '';
        opts += `<option value="${m}">${escapeHtml(t.monthFull[m - 1] + suffix)}</option>`;
      }
      qMes.innerHTML = opts;
      qMes.value = prevVal;
    }

    // 2. Selector de Zona en Guia
    const fZona = $('filterZona');
    if (fZona) {
      const prevZ = fZona.value || '';
      const zoneKeys = ['pirineo', 'cantabrico', 'mediterraneo', 'sistemas', 'sur'];
      let zOpts = `<option value="">${escapeHtml(t.fAllZona)}</option>`;
      for (const zk of zoneKeys) {
        zOpts += `<option value="${zk}">${escapeHtml(t.zones[zk])}</option>`;
      }
      fZona.innerHTML = zOpts;
      fZona.value = prevZ;
    }

    // 3. Selector de Epoca/Mes en Guia
    const fMes = $('filterMes');
    if (fMes) {
      const prevM = fMes.value || '';
      let mOpts = `
        <option value="">${escapeHtml(t.fAllMes)}</option>
        <option value="ahora">${escapeHtml(t.fMesNow)} (${escapeHtml(t.monthShort[CURRENT_MONTH - 1])})</option>
        <option value="primavera">${escapeHtml(t.fSeasonSpring)}</option>
        <option value="verano">${escapeHtml(t.fSeasonSummer)}</option>
        <option value="otono">${escapeHtml(t.fSeasonAutumn)}</option>
        <option value="invierno">${escapeHtml(t.fSeasonWinter)}</option>
      `;
      for (let m = 1; m <= 12; m++) {
        mOpts += `<option value="${m}">${escapeHtml(t.monthFull[m - 1])}</option>`;
      }
      fMes.innerHTML = mOpts;
      fMes.value = prevM;
    }
  }

  function formatMonthsCompact(ep) {
    if (!Array.isArray(ep) || ep.length === 0) return '';
    const t = I18N[lang];
    if (ep.length >= 11) return t.allYear;
    const set = new Set(ep);
    // Agrupar meses contiguos (teniendo en cuenta el cruce Dic->Ene si aplica)
    const runs = [];
    let start = null;
    for (let m = 1; m <= 12; m++) {
      if (set.has(m)) {
        if (start === null) start = m;
      } else if (start !== null) {
        runs.push([start, m - 1]);
        start = null;
      }
    }
    if (start !== null) runs.push([start, 12]);
    if (runs.length > 1 && runs[0][0] === 1 && runs[runs.length - 1][1] === 12) {
      const merged = [runs[runs.length - 1][0], runs[0][1]];
      runs.pop();
      runs.shift();
      runs.push(merged);
    }
    return runs
      .map(([a, b]) => (a === b ? t.monthShort[a - 1] : `${t.monthShort[a - 1]}–${t.monthShort[b - 1]}`))
      .join(', ');
  }

  const IBERIA_PATHS = {
    cantabrico: 'M30.2,61.6L29.3,51.3L22.6,37.5L28.4,28.4L45.1,18.7L61.8,22.6L86.4,22.6L108.4,25.6L118.9,24.7L133.8,26.5L154.4,27.2L154.9,42.1L140.0,41.0L118.9,41.0L97.8,41.0L76.7,45.6L59.2,54.7L43.3,60.5Z',
    pirineo: 'M154.4,27.2L171.6,34.1L187.4,41.7L204.1,41.0L216.4,45.6L233.1,47.9L244.0,50.8L241.1,54.7L227.9,57.7L211.2,60.9L193.6,65.1L183.9,62.8L168.1,53.6L154.9,42.1Z',
    mediterraneo: 'M241.1,54.7L238.4,63.9L224.0,72.4L207.7,78.8L200.6,88.0L189.2,100.6L180.1,116.7L188.3,132.7L177.3,142.6L172.5,159.1L153.2,167.1L147.9,158.0L151.4,143.1L157.6,125.9L164.6,112.1L172.5,97.2L183.9,81.1L193.6,65.1L211.2,60.9L227.9,57.7Z M227.0,113.2L234.0,106.8L246.3,109.8L242.8,119.0L232.8,117.4Z M252.8,103.6L261.3,105.0L260.4,108.6L253.4,106.8Z M207.1,127.0L213.8,124.7L212.9,130.4L206.8,130.2Z',
    sistemas: 'M23.1,132.7L19.1,131.6L20.5,119.0L30.2,99.5L33.2,77.7L30.2,61.6L43.3,60.5L59.2,54.7L76.7,45.6L97.8,41.0L118.9,41.0L140.0,41.0L154.9,42.1L168.1,53.6L183.9,62.8L193.6,65.1L183.9,81.1L172.5,97.2L164.6,112.1L157.6,125.9L143.5,122.9L122.4,120.1L94.3,117.4L66.2,119.7L43.3,124.7Z',
    sur: 'M153.2,167.1L147.4,179.3L123.3,178.8L107.5,180.2L92.6,192.4L87.3,195.4L75.3,184.4L64.4,169.4L47.7,172.4L27.9,172.4L31.0,151.1L23.1,132.7L43.3,124.7L66.2,119.7L94.3,117.4L122.4,120.1L143.5,122.9L157.6,125.9L151.4,143.1L147.9,158.0Z',
  };

  function buildIberiaMapHtml(zones) {
    const t = I18N[lang];
    const zSet = new Set(Array.isArray(zones) ? zones : []);
    const isAll = zSet.has('amplia');
    const order = ['cantabrico', 'pirineo', 'sistemas', 'mediterraneo', 'sur'];
    const pathsHtml = order
      .map((zk) => {
        const active = isAll || zSet.has(zk);
        const label = t.zones[zk] || zk;
        return `<path class="iberia-region${active ? ' active' : ''}" d="${IBERIA_PATHS[zk]}"><title>${escapeHtml(label)}</title></path>`;
      })
      .join('');

    return `
      <div class="iberia-map-box">
        <svg class="iberia-map-svg" viewBox="0 0 280 215" role="img" aria-label="${escapeHtml(t.ecoZoneTitle)}">
          ${pathsHtml}
        </svg>
        <div class="iberia-map-legend">
          <span class="iberia-legend-dot"></span>
          <span>${escapeHtml(t.mapLegendActive)}</span>
        </div>
      </div>
    `;
  }

  function buildEcoMetaHtml(seta) {
    const t = I18N[lang];
    const hasMonths = Array.isArray(seta.ep) && seta.ep.length > 0;
    const hasZones = Array.isArray(seta.z) && seta.z.length > 0;
    if (!hasMonths && !hasZones) return '';

    let monthsHtml = '';
    if (hasMonths) {
      const activeSet = new Set(seta.ep);
      const cells = t.monthLetters
        .map((ltr, idx) => {
          const m = idx + 1;
          const cls = `month-cell${activeSet.has(m) ? ' active' : ''}${m === CURRENT_MONTH ? ' now' : ''}`;
          return `<span class="${cls}" title="${escapeHtml(t.monthFull[idx])}">${ltr}</span>`;
        })
        .join('');
      monthsHtml = `
        <div>
          <div class="eco-row-head">
            <span>${escapeHtml(t.ecoSeasonTitle)}</span>
            <span class="eco-range-text">${escapeHtml(formatMonthsCompact(seta.ep))}</span>
          </div>
          <div class="month-strip">${cells}</div>
        </div>
      `;
    }

    let zonesHtml = '';
    if (hasZones) {
      const chips = seta.z
        .map((zk) => `<span class="zone-chip strong">${escapeHtml(t.zones[zk] || zk)}</span>`)
        .join('');
      zonesHtml = `
        <div>
          <div class="eco-row-head"><span>${escapeHtml(t.ecoZoneTitle)}</span></div>
          <div class="eco-geo-wrap">
            ${buildIberiaMapHtml(seta.z)}
            <div class="zone-chips">${chips}</div>
          </div>
        </div>
      `;
    }

    return `<div class="eco-meta-box">${monthsHtml}${zonesHtml}</div>`;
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
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const k = el.getAttribute('data-i18n-html');
      if (typeof t[k] === 'string') el.innerHTML = t[k];
    });

    populateSeasonAndZoneSelects();
    renderOfflineBadge();
    renderPhotoSlots();
    updateAllSpeciesChip();
    actualizarEstadoOfflineFotos();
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

  function comprimirFoto(file) {
    return new Promise((resolve, reject) => {
      const objUrl = URL.createObjectURL(file);
      const tmp = new Image();
      tmp.onload = () => {
        try {
          const maxDim = 1080;
          let w = tmp.naturalWidth || tmp.width;
          let h = tmp.naturalHeight || tmp.height;
          if (w > maxDim || h > maxDim) {
            if (w >= h) {
              h = Math.round((h * maxDim) / w);
              w = maxDim;
            } else {
              w = Math.round((w * maxDim) / h);
              h = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(tmp, 0, 0, w, h);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
          URL.revokeObjectURL(objUrl);
          resolve(dataUrl);
        } catch (err) {
          URL.revokeObjectURL(objUrl);
          reject(err);
        }
      };
      tmp.onerror = () => {
        URL.revokeObjectURL(objUrl);
        reject(new Error('Image load error'));
      };
      tmp.src = objUrl;
    });
  }

  function cargarImagenDesdeDataUrl(dataUrl) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Image decode error'));
      img.src = dataUrl;
    });
  }

  function renderPhotoSlots() {
    const t = I18N[lang];
    const count = userPhotos.length;

    const badge = $('photoCounterBadge');
    if (badge) {
      badge.textContent = `${count} / ${MAX_PHOTOS}`;
      badge.classList.toggle('has-photos', count > 0);
    }

    const gridWrap = $('photoGridWrap');
    const grid = $('photoGrid');
    const hint = $('photoAngleHint');
    const uploadBtns = $('uploadButtons');
    const previewBar = $('previewBar');
    const btnCamLbl = $('btnCameraLabel');
    const btnGalLbl = $('btnGalleryLabel');
    const btnClear = $('btnClearPhotos');
    const btnId = $('btnIdentificar');

    if (count === 0) {
      gridWrap.classList.add('hidden');
      grid.innerHTML = '';
      uploadBtns.classList.remove('hidden', 'compact');
      previewBar.classList.add('hidden');
      btnCamLbl.textContent = t.takePhoto;
      btnGalLbl.textContent = t.pickGallery;
      btnId.disabled = true;
      btnId.querySelector('[data-i18n="btnIdentify"]').textContent = t.btnIdentify;
      return;
    }

    gridWrap.classList.remove('hidden');
    grid.classList.toggle('single-photo', count === 1);
    grid.innerHTML = userPhotos
      .map((dataUrl, idx) => {
        const slotLbl = (t.photoSlotLabels && t.photoSlotLabels[idx]) ? ` · ${t.photoSlotLabels[idx]}` : '';
        return `
          <div class="photo-slot">
            <img src="${dataUrl}" alt="${escapeHtml(t.yourPhotoNum(idx, count))}">
            <span class="photo-slot-badge">${idx + 1}${escapeHtml(slotLbl)}</span>
            <button type="button" class="photo-remove-btn" data-remove-idx="${idx}" aria-label="Eliminar">✕</button>
          </div>
        `;
      })
      .join('');

    if (count === 1) hint.textContent = t.angleHint1;
    else if (count === 2) hint.textContent = t.angleHint2;
    else if (count === 3) hint.textContent = t.angleHint3;
    else hint.textContent = t.angleHintMax;

    if (count < MAX_PHOTOS) {
      uploadBtns.classList.remove('hidden');
      uploadBtns.classList.add('compact');
      btnCamLbl.textContent = t.addCamera;
      btnGalLbl.textContent = t.addGallery;
    } else {
      uploadBtns.classList.add('hidden');
    }

    previewBar.classList.remove('hidden');
    btnClear.textContent = count === 1 ? t.clearOnePhoto : t.clearPhotos;
    btnId.disabled = false;
    btnId.querySelector('[data-i18n="btnIdentify"]').textContent =
      count > 1 ? t.btnIdentifyMulti(count) : t.btnIdentify;
  }

  async function handleFiles(fileList) {
    if (!fileList || fileList.length === 0) return;
    const remaining = MAX_PHOTOS - userPhotos.length;
    if (remaining <= 0) return;

    const files = Array.from(fileList).slice(0, remaining);
    for (const file of files) {
      let dataUrl;
      try {
        dataUrl = await comprimirFoto(file);
      } catch (_) {
        dataUrl = await new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = (ev) => resolve(ev.target.result);
          reader.readAsDataURL(file);
        });
      }
      userPhotos.push(dataUrl);
    }

    $('inputCamera').value = '';
    $('inputGallery').value = '';
    selectedCompareIdx = 0;

    // Colapsar consejos automáticamente tras añadir foto para ganar espacio en móvil
    const tips = $('photoTipsBox');
    if (tips && userPhotos.length > 0) {
      tips.open = false;
    }

    $('resultsSection').classList.add('hidden');
    lastResult = null;
    renderPhotoSlots();
  }

  function removePhotoAt(idx) {
    if (idx < 0 || idx >= userPhotos.length) return;
    userPhotos.splice(idx, 1);
    if (selectedCompareIdx >= userPhotos.length) {
      selectedCompareIdx = Math.max(0, userPhotos.length - 1);
    }
    $('resultsSection').classList.add('hidden');
    $('confidenceLevelBox').classList.add('hidden');
    $('lowConfidenceBox').classList.add('hidden');
    $('toxicAlertBox').classList.add('hidden');
    lastResult = null;
    if (userPhotos.length === 0) {
      const tips = $('photoTipsBox');
      if (tips) tips.open = true;
    }
    renderPhotoSlots();
  }

  function clearAllPhotos() {
    $('inputCamera').value = '';
    $('inputGallery').value = '';
    userPhotos = [];
    selectedCompareIdx = 0;
    lastResult = null;
    $('resultsSection').classList.add('hidden');
    $('confidenceLevelBox').classList.add('hidden');
    $('lowConfidenceBox').classList.add('hidden');
    $('toxicAlertBox').classList.add('hidden');
    const tips = $('photoTipsBox');
    if (tips) tips.open = true;
    renderPhotoSlots();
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

  function formatSpeciesList(arr) {
    return arr
      .map((s) => {
        const nom = lang === 'ca' ? (s.ca || s.es) : (s.es || s.ca);
        return nom ? `${nom} (${s.sci})` : s.sci;
      })
      .join(', ');
  }

  function renderUserPhotosStrip() {
    const strip = $('resultUserPhotos');
    if (!strip) return;
    const t = I18N[lang];
    strip.innerHTML = userPhotos
      .map(
        (url, i) =>
          `<img src="${url}" alt="${escapeHtml(t.yourPhotoNum(i, userPhotos.length))}" data-select-user-photo="${i}" class="${i === selectedCompareIdx ? 'selected-ref' : ''}">`
      )
      .join('');
    const hintEl = $('resultPhotosHint');
    if (hintEl) {
      hintEl.textContent = userPhotos.length > 1 ? t.yourPhotoHint : t.yourPhotoHintSingle;
    }
  }

  function renderResults(res) {
    lastResult = res;
    const t = I18N[lang];
    renderUserPhotosStrip();

    const confBox = $('confidenceLevelBox');
    if (confBox && res.confianzaNivel) {
      const level = res.confianzaNivel;
      const lvlLabel =
        level === 'alta' ? t.confLevelAlta : (level === 'media' ? t.confLevelMedia : t.confLevelBaja);
      const gapHtml =
        typeof res.brechaTop12 === 'number' && res.top3.length >= 2
          ? `<span class="conf-level-gap">${escapeHtml(t.confGapLabel(res.brechaTop12))}</span>`
          : '';
      const tieHtml = res.empateCercano
        ? `<p class="conf-level-note">${escapeHtml(t.confTieNote)}</p>`
        : '';
      confBox.className = `conf-level-box level-${level}`;
      confBox.innerHTML = `
        <div class="conf-level-row">
          <span class="conf-level-pill">${escapeHtml(lvlLabel)}</span>
          ${gapHtml}
        </div>
        ${tieHtml}
      `;
    }

    if (res.bajaConfianza) {
      $('lowConfidenceText').textContent = t.lowConfBody(res.top1VisualPct);
      $('lowConfidenceBox').classList.remove('hidden');
    } else {
      $('lowConfidenceBox').classList.add('hidden');
    }

    const alertas = [];
    if (res.toxicasCercanas && res.toxicasCercanas.length > 0) {
      alertas.push(t.toxicAlertBody + formatSpeciesList(res.toxicasCercanas));
    }
    if (res.confusionesToxicas && res.confusionesToxicas.length > 0) {
      alertas.push(t.toxicConfBody + formatSpeciesList(res.confusionesToxicas));
    }

    if (alertas.length > 0) {
      $('toxicAlertText').textContent = alertas.join('\n');
      $('toxicAlertBox').classList.remove('hidden');
    } else {
      $('toxicAlertBox').classList.add('hidden');
    }

    const totalFotos = res.fotosAnalizadas || userPhotos.length || 1;
    const list = $('resultsList');
    list.innerHTML = res.top3
      .map((item, idx) => {
        const s = item.seta;
        const tm = toxMeta(s.tox);
        const desc = lang === 'ca' ? (s.dc || s.de) : (s.de || s.dc);
        const imgHtml = s.img
          ? `<img class="ref-thumb" src="./data/fotos/${s.id}.webp" alt="${escapeHtml(s.sci)}" data-compare-id="${s.id}" data-compare-title="${escapeHtml(s.ca || s.es || s.sci)}">`
          : `<div class="ref-placeholder">🍄</div>`;

        let consensusHtml = '';
        if (totalFotos > 1 && typeof item.fotosCoinciden === 'number' && item.fotosCoinciden > 0) {
          const isPartial = item.fotosCoinciden < totalFotos;
          consensusHtml = `<div class="consensus-badge ${isPartial ? 'partial' : ''}">${escapeHtml(t.consensusText(item.fotosCoinciden, totalFotos))}</div>`;
        }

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
              ${consensusHtml}
              <div class="prob-bar-bg"><div class="prob-bar-fill" style="width:${item.rango.mid}%"></div></div>
              <div class="result-main">
                ${imgHtml}
                <div class="names-block">${buildNamesHtml(s)}</div>
              </div>
              <p class="desc-text">${escapeHtml(desc)}</p>
              ${buildEcoMetaHtml(s)}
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
      ${buildEcoMetaHtml(seta)}
      ${buildConfHtml(seta)}
    `;
    $('detailModal').classList.remove('hidden');
  }

  function updateCompareUserPhoto(idx) {
    if (!userPhotos.length) return;
    selectedCompareIdx = Math.max(0, Math.min(idx, userPhotos.length - 1));
    const t = I18N[lang];
    $('compareUserImg').src = userPhotos[selectedCompareIdx] || '';
    const cap = $('compareUserCaption');
    if (cap) cap.textContent = t.yourPhotoNum(selectedCompareIdx, userPhotos.length);

    const sel = $('comparePhotoSelector');
    if (sel) {
      sel.querySelectorAll('.compare-thumb-btn').forEach((btn) => {
        btn.classList.toggle('active', Number(btn.dataset.compareUserIdx) === selectedCompareIdx);
      });
    }
    renderUserPhotosStrip();
  }

  function openCompare(id, title) {
    const sel = $('comparePhotoSelector');
    if (sel) {
      if (userPhotos.length > 1) {
        sel.innerHTML = userPhotos
          .map(
            (url, i) => `
              <button type="button" class="compare-thumb-btn ${i === selectedCompareIdx ? 'active' : ''}" data-compare-user-idx="${i}">
                <img src="${url}" alt="Foto ${i + 1}">
                <span class="compare-thumb-num">${i + 1}</span>
              </button>
            `
          )
          .join('');
        sel.classList.remove('hidden');
      } else {
        sel.innerHTML = '';
        sel.classList.add('hidden');
      }
    }
    updateCompareUserPhoto(selectedCompareIdx);
    $('compareRefImg').src = `./data/fotos/${id}.webp`;
    $('compareRefTitle').textContent = title;
    $('compareModal').classList.remove('hidden');
  }

  function matchesMonthFilter(seta, fMes) {
    if (!fMes) return true;
    const ep = Array.isArray(seta.ep) ? seta.ep : [];
    if (!ep.length) return false;
    if (fMes === 'ahora') return ep.includes(CURRENT_MONTH);
    if (fMes === 'primavera') return ep.some((m) => m === 3 || m === 4 || m === 5);
    if (fMes === 'verano') return ep.some((m) => m === 6 || m === 7 || m === 8);
    if (fMes === 'otono') return ep.some((m) => m === 9 || m === 10 || m === 11);
    if (fMes === 'invierno') return ep.some((m) => m === 12 || m === 1 || m === 2);
    const num = Number(fMes);
    return num >= 1 && num <= 12 ? ep.includes(num) : true;
  }

  function renderGuide(reset) {
    const all = window.SetasMotor.getSpecies();
    if (!all.length) return;
    const q = normText($('searchInput').value.trim());
    const fHim = $('filterHimeneo').value;
    const fHab = $('filterHabitat').value;
    const fZona = $('filterZona') ? $('filterZona').value : '';
    const fMes = $('filterMes') ? $('filterMes').value : '';
    const hasExtraFilter = Boolean(q || fHim || fHab || fZona || fMes);

    if (reset) {
      guideFiltered = all.filter((s) => {
        if (currentFilter === 'destacadas' && !hasExtraFilter) {
          if (!s.v && !s.p) return false;
        } else if (currentFilter !== 'todas' && currentFilter !== 'destacadas') {
          if (s.tox !== currentFilter) return false;
        }
        if (fHim && s.h !== fHim) return false;
        if (fHab && (!Array.isArray(s.hb) || !s.hb.includes(fHab))) return false;
        if (fZona) {
          const zs = Array.isArray(s.z) ? s.z : [];
          if (!zs.includes(fZona) && !zs.includes('amplia')) return false;
        }
        if (fMes && !matchesMonthFilter(s, fMes)) return false;
        if (!q) return true;
        return (
          normText(s.sci).includes(q) ||
          normText(s.ca).includes(q) ||
          normText(s.es).includes(q)
        );
      });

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

    const t = I18N[lang];
    const slice = guideFiltered.slice(guideRendered, guideRendered + 40);
    const frag = document.createDocumentFragment();
    for (const s of slice) {
      const tm = toxMeta(s.tox);
      const mainName = lang === 'ca' ? (s.ca || s.es || s.sci) : (s.es || s.ca || s.sci);
      const seasonStr = formatMonthsCompact(s.ep);
      const zoneStr = Array.isArray(s.z) && s.z.length
        ? s.z.slice(0, 2).map((zk) => t.zonesShort[zk] || zk).join(', ') + (s.z.length > 2 ? '…' : '')
        : '';
      const metaParts = [];
      if (seasonStr) metaParts.push(`📅 ${seasonStr}`);
      if (zoneStr) metaParts.push(`📍 ${zoneStr}`);
      const metaHtml = metaParts.length
        ? `<p class="guide-meta-line">${escapeHtml(metaParts.join(' · '))}</p>`
        : '';

      const div = document.createElement('div');
      div.className = 'guide-item';
      div.dataset.id = s.id;
      div.innerHTML = `
        ${s.img ? `<img class="guide-thumb" loading="lazy" src="./data/fotos/${s.id}.webp" alt="${escapeHtml(s.sci)}">` : `<div class="guide-thumb" style="display:flex;align-items:center;justify-content:center;font-size:1.5rem">🍄</div>`}
        <div class="guide-info">
          <p class="guide-title">${escapeHtml(mainName)}</p>
          <p class="guide-sub">${escapeHtml(s.sci)}</p>
          <span class="tox-badge ${tm.cls}" style="font-size:0.72rem;padding:3px 8px">${escapeHtml(tm.label)}</span>
          ${metaHtml}
        </div>
      `;
      div.addEventListener('click', () => openDetail(s));
      frag.appendChild(div);
    }
    $('guideList').appendChild(frag);
    guideRendered += slice.length;

    $('guideCount').textContent = I18N[lang].shownCount(fmtNum(guideRendered), fmtNum(guideFiltered.length));
    $('btnLoadMore').classList.toggle('hidden', guideRendered >= guideFiltered.length);
  }

  async function descargarTodasLasFotosOffline() {
    if (!('caches' in window) || downloadingPack) return;
    downloadingPack = true;
    const btn = $('btnOfflinePack');
    const status = $('offlinePackStatus');
    btn.disabled = true;

    try {
      const cache = await caches.open(PHOTO_CACHE_NAME);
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
        status.textContent = `${I18N[lang].downloadingPhotos}: ${fmtNum(done)} / ${fmtNum(conFoto.length)}`;
      }
    } finally {
      downloadingPack = false;
      await actualizarEstadoOfflineFotos();
    }
  }

  async function initServiceWorker() {
    if (!('serviceWorker' in navigator)) {
      offlineState = 'ready';
      renderOfflineBadge();
      return;
    }
    navigator.serviceWorker.addEventListener('message', (event) => {
      if (event.data && event.data.type === 'PRIORITY_PHOTOS_DONE') {
        actualizarEstadoOfflineFotos();
      }
    });
    try {
      const reg = await navigator.serviceWorker.register('./sw.js');
      await navigator.serviceWorker.ready;
      offlineState = 'ready';
      renderOfflineBadge();
      if (reg.active) {
        reg.active.postMessage({ type: 'CACHE_PRIORITY_PHOTOS' });
      }
    } catch (err) {
      console.warn('SW aviso:', err);
      offlineState = 'local';
      renderOfflineBadge();
    }
  }

  async function init() {
    wirePills('qHimeneo', 'himeneo');
    wirePills('qAnillo', 'anillo');
    wirePills('qVolva', 'volva');
    wirePills('qHabitat', 'habitat');

    const qMesEl = $('qMes');
    if (qMesEl) {
      qMesEl.addEventListener('change', (e) => {
        answers.mes = e.target.value === 'desconocido' ? 'desconocido' : Number(e.target.value);
      });
    }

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
    $('inputCamera').addEventListener('change', (e) => handleFiles(e.target.files));
    $('inputGallery').addEventListener('change', (e) => handleFiles(e.target.files));
    $('btnClearPhotos').addEventListener('click', clearAllPhotos);

    $('photoGrid').addEventListener('click', (e) => {
      const rm = e.target.closest('[data-remove-idx]');
      if (rm) {
        removePhotoAt(Number(rm.dataset.removeIdx));
      }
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
      clearAllPhotos();
      resetPills('qHimeneo', 'himeneo');
      resetPills('qAnillo', 'anillo');
      resetPills('qVolva', 'volva');
      resetPills('qHabitat', 'habitat');
      answers.mes = CURRENT_MONTH;
      if ($('qMes')) $('qMes').value = String(CURRENT_MONTH);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    ['btnNewScan', 'btnBackHomeBottom', 'btnHeaderHome', 'btnModalHome'].forEach((id) => {
      const el = $(id);
      if (el) el.addEventListener('click', volverAlInicio);
    });
    const brandEl = document.querySelector('.brand');
    if (brandEl) brandEl.addEventListener('click', volverAlInicio);

    $('btnIdentificar').addEventListener('click', async () => {
      if (userPhotos.length === 0) return;
      const btn = $('btnIdentificar');
      const wrap = $('modelProgressWrap');
      const bar = $('modelProgressBar');
      const txt = $('modelProgressText');

      btn.disabled = true;
      wrap.classList.remove('hidden');
      bar.style.width = '5%';

      try {
        const imgEls = await Promise.all(userPhotos.map((u) => cargarImagenDesdeDataUrl(u)));
        const res = await window.SetasMotor.identificar(imgEls, answers, (pct, key, meta) => {
          bar.style.width = `${pct}%`;
          const entry = I18N[lang][key];
          if (typeof entry === 'function' && meta) {
            txt.textContent = entry(meta.current, meta.total);
          } else {
            txt.textContent = entry || '';
          }
        });
        renderResults(res);
      } catch (err) {
        console.error(err);
        alert(I18N[lang].errAnalyze + err.message);
      } finally {
        wrap.classList.add('hidden');
        btn.disabled = userPhotos.length === 0;
      }
    });

    document.body.addEventListener('click', (e) => {
      const chip = e.target.closest('.conf-chip');
      if (chip) {
        const found = window.SetasMotor.findBySci(chip.dataset.sci);
        if (found) openDetail(found);
        return;
      }
      const compareUserBtn = e.target.closest('[data-compare-user-idx]');
      if (compareUserBtn) {
        updateCompareUserPhoto(Number(compareUserBtn.dataset.compareUserIdx));
        return;
      }
      const selectStripImg = e.target.closest('[data-select-user-photo]');
      if (selectStripImg) {
        selectedCompareIdx = Number(selectStripImg.dataset.selectUserPhoto);
        renderUserPhotosStrip();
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
      actualizarEstadoOfflineFotos();
    });

    $('searchInput').addEventListener('input', () => renderGuide(true));
    $('filterHimeneo').addEventListener('change', () => renderGuide(true));
    $('filterHabitat').addEventListener('change', () => renderGuide(true));
    if ($('filterZona')) $('filterZona').addEventListener('change', () => renderGuide(true));
    if ($('filterMes')) $('filterMes').addEventListener('change', () => renderGuide(true));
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
    updateAllSpeciesChip();
    renderGuide(true);
    await actualizarEstadoOfflineFotos();
    initServiceWorker();
  }

  window.addEventListener('DOMContentLoaded', init);
})();
