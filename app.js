(function () {
  const PHOTO_CACHE_NAME = 'setas-javi-fotos-v3';
  const MAX_PHOTOS = 4;

  const I18N = {
    es: {
      offlineReady: 'Modo sin conexión listo',
      offlineReadyPhotos: (total) => `Modo sin conexión listo (${total} fotos)`,
      offlineSyncingPhotos: (saved, total) => `Sincronizando fotos (${saved}/${total})...`,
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
      btnCrop: '✂️ Encuadrar',
      cropTitle: 'Encuadrar la seta',
      cropHint: 'Arrastra la imagen y ajusta el zoom para centrar la seta dentro del cuadrado.',
      cropReset: 'Restablecer',
      cropApply: '✓ Aplicar encuadre',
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
      ecoZoneTitle: '📍 Distribución real en España (GBIF)',
      mapLegendFreq: 'Frecuente',
      mapLegendOcc: 'Ocasional',
      mapNoGbif: 'Sin citas registradas',
      mapSourceFootnote: 'Ubicación y meses detectados: GBIF (Infraestructura Mundial de Información en Biodiversidad — España).',
      mapTapHint: 'Toca una provincia para ver su nombre',
      allYear: 'Todo el año',
      zoneSearchPlaceholder: 'Buscar provincia o zona...',
      fAllZona: 'Zona / Provincia: todas',
      fGroupZonas: 'Zonas ibéricas',
      fGroupProvs: 'Por provincia (España)',
      fAllMes: 'Estación: cualquiera',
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
      offlineReadyPhotos: (total) => `Mode sense connexió a punt (${total} fotos)`,
      offlineSyncingPhotos: (saved, total) => `Sincronitzant fotos (${saved}/${total})...`,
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
      btnCrop: '✂️ Enquadrar',
      cropTitle: 'Enquadrar el bolet',
      cropHint: 'Arrossega la imatge i ajusta el zoom per centrar el bolet dins del quadrat.',
      cropReset: 'Restablir',
      cropApply: '✓ Aplicar enquadrament',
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
      ecoZoneTitle: '📍 Distribució real a Espanya (GBIF)',
      mapLegendFreq: 'Freqüent',
      mapLegendOcc: 'Ocasional',
      mapNoGbif: 'Sense cites registrades',
      mapSourceFootnote: "Ubicació i mesos detectats: GBIF (Infraestructura Mundial d'Informació en Biodiversitat — Espanya).",
      mapTapHint: "Toca una província per veure'n el nom",
      allYear: "Tot l'any",
      zoneSearchPlaceholder: 'Cercar província o zona...',
      fAllZona: 'Zona / Província: totes',
      fGroupZonas: 'Zones ibèriques',
      fGroupProvs: 'Per província (Espanya)',
      fAllMes: 'Estació: qualsevol',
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
  let photoSyncState = { saved: 0, total: 0, done: false };
  let answers = { himeneo: 'desconocido', anillo: 'desconocido', volva: 'desconocido', habitat: 'desconocido', mes: CURRENT_MONTH };
  let lastResult = null;
  let currentFilter = 'todas';
  let guideRendered = 0;
  let guideFiltered = [];
  let userPhotos = [];
  let selectedCompareIdx = 0;
  let provincesMapData = null;
  let provinceByCode = new Map();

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

  function updateAllSpeciesChip() {
    const all = window.SetasMotor.getSpecies();
    const chip = $('chipAllSpecies');
    const lbl = I18N[lang].fTodas;
    chip.textContent = all.length ? `${lbl} (${fmtNum(all.length)})` : lbl;
  }

  async function cargarMapaProvincias() {
    if (provincesMapData) return provincesMapData;
    try {
      const resp = await fetch('./data/mapa_provincias.json');
      if (!resp.ok) return null;
      provincesMapData = await resp.json();
      provinceByCode = new Map();
      for (const p of provincesMapData.provinces || []) {
        provinceByCode.set(p.c, p);
      }
    } catch (err) {
      console.warn('Mapa provincias aviso:', err);
    }
    return provincesMapData;
  }

  function populateIdentifyMonthSelect() {
    const t = I18N[lang];
    const qMes = $('qMes');
    if (!qMes) return;
    const prevVal = answers.mes === 'desconocido' ? 'desconocido' : String(answers.mes || CURRENT_MONTH);
    let opts = `<option value="desconocido">${escapeHtml(t.mesIgnore)}</option>`;
    for (let m = 1; m <= 12; m++) {
      const suffix = m === CURRENT_MONTH ? t.mesCurrentSuffix : '';
      opts += `<option value="${m}">${escapeHtml(t.monthFull[m - 1] + suffix)}</option>`;
    }
    qMes.innerHTML = opts;
    qMes.value = prevVal;
  }

  function matchesChipAndQuery(s, filterChip, q, hasExtra) {
    if (filterChip === 'destacadas' && !hasExtra) {
      if (!s.v && !s.p) return false;
    } else if (filterChip === 'destacadas' && hasExtra) {
      if (!s.v && !s.p) return false;
    } else if (filterChip !== 'todas') {
      if (s.tox !== filterChip) return false;
    }
    if (!q) return true;
    return (
      normText(s.sci).includes(q) ||
      normText(s.ca).includes(q) ||
      normText(s.es).includes(q)
    );
  }

  function matchesZoneFilter(seta, fZona) {
    if (!fZona) return true;
    if (fZona.startsWith('p:')) {
      const cod = fZona.slice(2);
      const pf = Array.isArray(seta.pf) ? seta.pf : [];
      const po = Array.isArray(seta.po) ? seta.po : [];
      return pf.includes(cod) || po.includes(cod);
    }
    const zs = Array.isArray(seta.z) ? seta.z : [];
    if (zs.includes('amplia')) return true;
    if (fZona.startsWith('z:')) {
      return zs.includes(fZona.slice(2));
    }
    return zs.includes(fZona);
  }

  function matchesZoneText(seta, zQuery) {
    if (!zQuery) return true;
    const zoneKeys = ['pirineo', 'cantabrico', 'mediterraneo', 'sistemas', 'sur'];
    const matchedZones = zoneKeys.filter(
      (zk) => normText(I18N.es.zones[zk]).includes(zQuery) || normText(I18N.ca.zones[zk]).includes(zQuery)
    );
    const matchedProvCodes = [];
    if (provincesMapData && Array.isArray(provincesMapData.provinces)) {
      for (const p of provincesMapData.provinces) {
        if (normText(p.es).includes(zQuery) || normText(p.ca).includes(zQuery)) {
          matchedProvCodes.push(p.c);
        }
      }
    }
    if (!matchedZones.length && !matchedProvCodes.length) return false;
    for (const cod of matchedProvCodes) {
      if (matchesZoneFilter(seta, 'p:' + cod)) return true;
    }
    for (const zk of matchedZones) {
      if (matchesZoneFilter(seta, 'z:' + zk)) return true;
    }
    return false;
  }

  function matchesAnyLocation(seta, fZona, zQuery) {
    if (fZona) return matchesZoneFilter(seta, fZona);
    if (zQuery) return matchesZoneText(seta, zQuery);
    return true;
  }

  function populateGuideFiltersWithCounts() {
    const t = I18N[lang];
    const all = window.SetasMotor.getSpecies();
    const q = normText($('searchInput').value.trim());
    const fHab = $('filterHabitat') ? $('filterHabitat').value : '';
    const fZona = $('filterZona') ? $('filterZona').value : '';
    const zQuery = $('filterZonaSearch') ? normText($('filterZonaSearch').value.trim()) : '';
    const fMes = $('filterMes') ? $('filterMes').value : '';

    // Base filtrada por chip y texto de busqueda
    const baseList = all.filter((s) => matchesChipAndQuery(s, currentFilter, q, true));

    // 1. Habitat (respetando zona/provincia y estacion)
    const habEl = $('filterHabitat');
    if (habEl) {
      const pool = baseList.filter(
        (s) => matchesAnyLocation(s, fZona, zQuery) && matchesMonthFilter(s, fMes)
      );
      const habOpts = [
        ['', t.fAllHab, pool.length],
        ['pinar', t.optPinar, pool.filter((s) => Array.isArray(s.hb) && s.hb.includes('pinar')).length],
        ['caducifolio', t.optCaducifolio, pool.filter((s) => Array.isArray(s.hb) && s.hb.includes('caducifolio')).length],
        ['prado', t.optPrado, pool.filter((s) => Array.isArray(s.hb) && s.hb.includes('prado')).length],
        ['madera', t.optMadera, pool.filter((s) => Array.isArray(s.hb) && s.hb.includes('madera')).length],
      ];
      habEl.innerHTML = habOpts
        .map(([val, lbl, cnt]) => `<option value="${val}">${escapeHtml(lbl)} (${fmtNum(cnt)})</option>`)
        .join('');
      habEl.value = fHab;
    }

    // 2. Zona / Provincia (respetando habitat y estacion, y acotado si hay texto en filterZonaSearch)
    const zonaEl = $('filterZona');
    if (zonaEl) {
      const pool = baseList.filter(
        (s) =>
          (!fHab || (Array.isArray(s.hb) && s.hb.includes(fHab))) &&
          matchesMonthFilter(s, fMes)
      );
      const zoneKeys = ['pirineo', 'cantabrico', 'mediterraneo', 'sistemas', 'sur'].filter(
        (zk) =>
          !zQuery ||
          normText(I18N.es.zones[zk]).includes(zQuery) ||
          normText(I18N.ca.zones[zk]).includes(zQuery)
      );
      const zGroupHtml = zoneKeys.length
        ? `<optgroup label="${escapeHtml(t.fGroupZonas)}">${zoneKeys
            .map((zk) => {
              const cnt = pool.filter((s) => matchesZoneFilter(s, 'z:' + zk)).length;
              return `<option value="z:${zk}">${escapeHtml(t.zones[zk])} (${fmtNum(cnt)})</option>`;
            })
            .join('')}</optgroup>`
        : '';

      let pGroupHtml = '';
      if (provincesMapData && Array.isArray(provincesMapData.provinces)) {
        const sortedProvs = provincesMapData.provinces
          .filter((p) => !zQuery || normText(p.es).includes(zQuery) || normText(p.ca).includes(zQuery))
          .slice()
          .sort((a, b) => (lang === 'ca' ? a.ca : a.es).localeCompare(lang === 'ca' ? b.ca : b.es, lang));
        if (sortedProvs.length) {
          pGroupHtml = `
            <optgroup label="${escapeHtml(t.fGroupProvs)}">
              ${sortedProvs
                .map((p) => {
                  const pname = lang === 'ca' ? p.ca : p.es;
                  const cnt = pool.filter((s) => matchesZoneFilter(s, 'p:' + p.c)).length;
                  return `<option value="p:${p.c}">${escapeHtml(pname)} (${fmtNum(cnt)})</option>`;
                })
                .join('')}
            </optgroup>
          `;
        }
      }

      const poolCount = zQuery ? pool.filter((s) => matchesZoneText(s, zQuery)).length : pool.length;
      zonaEl.innerHTML = `
        <option value="">${escapeHtml(t.fAllZona)} (${fmtNum(poolCount)})</option>
        ${zGroupHtml}
        ${pGroupHtml}
      `;
      zonaEl.value = fZona;
    }

    // 3. Estaciones del año (sin meses individuales)
    const mesEl = $('filterMes');
    if (mesEl) {
      const pool = baseList.filter(
        (s) =>
          (!fHab || (Array.isArray(s.hb) && s.hb.includes(fHab))) &&
          matchesAnyLocation(s, fZona, zQuery)
      );
      const mesItems = [
        ['', t.fAllMes],
        ['ahora', t.fMesNow],
        ['primavera', t.fSeasonSpring],
        ['verano', t.fSeasonSummer],
        ['otono', t.fSeasonAutumn],
        ['invierno', t.fSeasonWinter],
      ];
      mesEl.innerHTML = mesItems
        .map(([val, lbl]) => {
          const cnt = val ? pool.filter((s) => matchesMonthFilter(s, val)).length : pool.length;
          return `<option value="${val}">${escapeHtml(lbl)} (${fmtNum(cnt)})</option>`;
        })
        .join('');
      mesEl.value = fMes;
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

  function buildIberiaMapHtml(seta) {
    if (!provincesMapData || !Array.isArray(provincesMapData.provinces)) return '';
    const t = I18N[lang];
    const pfSet = new Set(Array.isArray(seta.pf) ? seta.pf : []);
    const poSet = new Set(Array.isArray(seta.po) ? seta.po : []);
    const hasReal = pfSet.size > 0 || poSet.size > 0;

    const pathsHtml = provincesMapData.provinces
      .map((p) => {
        let level = 'none';
        if (pfSet.has(p.c)) level = 'freq';
        else if (poSet.has(p.c)) level = 'occ';
        const pname = lang === 'ca' ? p.ca : p.es;
        const cls = level === 'none' ? 'iberia-prov' : `iberia-prov ${level}`;
        return `<path class="${cls}" d="${p.d}" data-prov-name="${escapeHtml(pname)}"><title>${escapeHtml(pname)}</title></path>`;
      })
      .join('');

    const [bx, by, bw, bh] = provincesMapData.canBox || [4, 202, 70, 38];
    const canBoxHtml = `<rect class="iberia-can-box" x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="4"></rect>`;

    let legendHtml = '';
    if (hasReal) {
      const items = [];
      if (pfSet.size > 0) {
        items.push(`<span class="iberia-legend-item"><span class="iberia-legend-dot"></span>${escapeHtml(t.mapLegendFreq)}</span>`);
      }
      if (poSet.size > 0) {
        items.push(`<span class="iberia-legend-item"><span class="iberia-legend-dot occ"></span>${escapeHtml(t.mapLegendOcc)}</span>`);
      }
      legendHtml = items.join('');
    } else {
      legendHtml = `<span class="iberia-legend-empty">${escapeHtml(t.mapNoGbif)}</span>`;
    }

    return `
      <div class="iberia-map-box">
        <svg class="iberia-map-svg" viewBox="${escapeHtml(provincesMapData.viewBox || '0 0 320 245')}" role="img" aria-label="${escapeHtml(t.ecoZoneTitle)}">
          ${canBoxHtml}
          ${pathsHtml}
        </svg>
        <div class="iberia-map-legend">${legendHtml}</div>
        <div class="iberia-prov-tip">${escapeHtml(t.mapTapHint)}</div>
      </div>
    `;
  }

  function buildEcoMetaHtml(seta) {
    const t = I18N[lang];
    const hasMonths = Array.isArray(seta.ep) && seta.ep.length > 0;
    const hasZones = (Array.isArray(seta.z) && seta.z.length > 0) || (Array.isArray(seta.pf) && seta.pf.length > 0) || (Array.isArray(seta.po) && seta.po.length > 0);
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
      zonesHtml = `
        <div>
          <div class="eco-row-head"><span>${escapeHtml(t.ecoZoneTitle)}</span></div>
          <div class="eco-geo-wrap">
            ${buildIberiaMapHtml(seta)}
            <p class="eco-zone-footnote">${escapeHtml(t.mapSourceFootnote)}</p>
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
    if ($('filterZonaSearch')) $('filterZonaSearch').placeholder = t.zoneSearchPlaceholder;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (typeof t[k] === 'string') el.textContent = t[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const k = el.getAttribute('data-i18n-html');
      if (typeof t[k] === 'string') el.innerHTML = t[k];
    });

    populateIdentifyMonthSelect();
    renderPhotoSlots();
    updateAllSpeciesChip();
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
      .map((item, idx) => {
        const slotLbl = (t.photoSlotLabels && t.photoSlotLabels[idx]) ? ` · ${t.photoSlotLabels[idx]}` : '';
        return `
          <div class="photo-slot">
            <img src="${item.cropped}" data-crop-idx="${idx}" alt="${escapeHtml(t.yourPhotoNum(idx, count))}">
            <span class="photo-slot-badge">${idx + 1}${escapeHtml(slotLbl)}</span>
            <button type="button" class="photo-crop-btn" data-crop-idx="${idx}">${escapeHtml(t.btnCrop)}</button>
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
      userPhotos.push({ orig: dataUrl, cropped: dataUrl });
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

  let cropState = null;
  const CROP_VIEW = 320;

  function clampCropOffsets() {
    if (!cropState || !cropState.img) return;
    const iw = cropState.img.naturalWidth || cropState.img.width;
    const ih = cropState.img.naturalHeight || cropState.img.height;
    const baseScale = Math.max(CROP_VIEW / iw, CROP_VIEW / ih);
    const dispW = iw * baseScale * cropState.zoom;
    const dispH = ih * baseScale * cropState.zoom;
    const maxX = Math.max(0, (dispW - CROP_VIEW) / 2);
    const maxY = Math.max(0, (dispH - CROP_VIEW) / 2);
    cropState.offsetX = Math.max(-maxX, Math.min(maxX, cropState.offsetX));
    cropState.offsetY = Math.max(-maxY, Math.min(maxY, cropState.offsetY));
  }

  function drawCropPreview() {
    if (!cropState || !cropState.img) return;
    clampCropOffsets();
    const canvas = $('cropCanvas');
    const ctx = canvas.getContext('2d');
    const iw = cropState.img.naturalWidth || cropState.img.width;
    const ih = cropState.img.naturalHeight || cropState.img.height;
    const baseScale = Math.max(CROP_VIEW / iw, CROP_VIEW / ih);
    const scale = baseScale * cropState.zoom;
    const dispW = iw * scale;
    const dispH = ih * scale;
    const dx = (CROP_VIEW - dispW) / 2 + cropState.offsetX;
    const dy = (CROP_VIEW - dispH) / 2 + cropState.offsetY;

    ctx.clearRect(0, 0, CROP_VIEW, CROP_VIEW);
    ctx.fillStyle = '#151c17';
    ctx.fillRect(0, 0, CROP_VIEW, CROP_VIEW);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(cropState.img, dx, dy, dispW, dispH);
  }

  async function openCropModal(idx) {
    if (idx < 0 || idx >= userPhotos.length) return;
    try {
      const img = await cargarImagenDesdeDataUrl(userPhotos[idx].orig);
      cropState = {
        idx,
        img,
        zoom: 1,
        offsetX: 0,
        offsetY: 0,
        dragging: false,
        startX: 0,
        startY: 0,
        origOffX: 0,
        origOffY: 0,
      };
      $('cropZoomRange').value = '1';
      $('cropModal').classList.remove('hidden');
      drawCropPreview();
    } catch (err) {
      console.error('Crop error:', err);
    }
  }

  function applyManualCrop() {
    if (!cropState || !cropState.img) return;
    clampCropOffsets();
    const OUT = 960;
    const ratio = OUT / CROP_VIEW;
    const iw = cropState.img.naturalWidth || cropState.img.width;
    const ih = cropState.img.naturalHeight || cropState.img.height;
    const baseScale = Math.max(CROP_VIEW / iw, CROP_VIEW / ih);
    const scale = baseScale * cropState.zoom * ratio;
    const dispW = iw * scale;
    const dispH = ih * scale;
    const dx = (OUT - dispW) / 2 + cropState.offsetX * ratio;
    const dy = (OUT - dispH) / 2 + cropState.offsetY * ratio;

    const outCanvas = document.createElement('canvas');
    outCanvas.width = OUT;
    outCanvas.height = OUT;
    const ctx = outCanvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(cropState.img, dx, dy, dispW, dispH);

    userPhotos[cropState.idx].cropped = outCanvas.toDataURL('image/jpeg', 0.9);
    $('cropModal').classList.add('hidden');
    cropState = null;
    $('resultsSection').classList.add('hidden');
    lastResult = null;
    renderPhotoSlots();
  }

  function renderUserPhotosStrip() {
    const strip = $('resultUserPhotos');
    if (!strip) return;
    const t = I18N[lang];
    strip.innerHTML = userPhotos
      .map(
        (item, i) =>
          `<img src="${item.cropped}" alt="${escapeHtml(t.yourPhotoNum(i, userPhotos.length))}" data-select-user-photo="${i}" class="${i === selectedCompareIdx ? 'selected-ref' : ''}">`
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
    $('compareUserImg').src = (userPhotos[selectedCompareIdx] && userPhotos[selectedCompareIdx].cropped) || '';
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
            (item, i) => `
              <button type="button" class="compare-thumb-btn ${i === selectedCompareIdx ? 'active' : ''}" data-compare-user-idx="${i}">
                <img src="${item.cropped}" alt="Foto ${i + 1}">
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

    if (reset) {
      populateGuideFiltersWithCounts();
      const q = normText($('searchInput').value.trim());
      const fHab = $('filterHabitat') ? $('filterHabitat').value : '';
      const fZona = $('filterZona') ? $('filterZona').value : '';
      const zQuery = $('filterZonaSearch') ? normText($('filterZonaSearch').value.trim()) : '';
      const fMes = $('filterMes') ? $('filterMes').value : '';

      guideFiltered = all.filter((s) => {
        if (!matchesChipAndQuery(s, currentFilter, q, true)) return false;
        if (fHab && (!Array.isArray(s.hb) || !s.hb.includes(fHab))) return false;
        if (!matchesAnyLocation(s, fZona, zQuery)) return false;
        if (fMes && !matchesMonthFilter(s, fMes)) return false;
        return true;
      });

      const provFilterCod = fZona && fZona.startsWith('p:') ? fZona.slice(2) : null;
      guideFiltered.sort((a, b) => {
        if (provFilterCod) {
          const aFreq = Array.isArray(a.pf) && a.pf.includes(provFilterCod) ? 1 : 0;
          const bFreq = Array.isArray(b.pf) && b.pf.includes(provFilterCod) ? 1 : 0;
          if (aFreq !== bFreq) return bFreq - aFreq;
        }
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
      const metaHtml = seasonStr
        ? `<p class="guide-meta-line">📅 ${escapeHtml(seasonStr)}</p>`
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

  async function initServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    const hadController = Boolean(navigator.serviceWorker.controller);
    let swReloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (hadController && !swReloading) {
        swReloading = true;
        window.location.reload();
      }
    });
    navigator.serviceWorker.addEventListener('message', (event) => {
      if (event.data && event.data.type === 'PHOTOS_SYNC_STATUS') {
        photoSyncState = {
          saved: event.data.saved || 0,
          total: event.data.total || 0,
          done: Boolean(event.data.done),
        };
      }
    });
    const triggerAutoCache = async () => {
      try {
        const reg = await navigator.serviceWorker.ready;
        if (reg && reg.active) {
          reg.active.postMessage({ type: 'CACHE_ALL_PHOTOS' });
        }
      } catch (_) {}
    };
    window.addEventListener('online', triggerAutoCache);
    try {
      const reg = await navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' });
      reg.update().catch(() => {});
      await navigator.serviceWorker.ready;
      if (reg.active) {
        reg.active.postMessage({ type: 'CACHE_ALL_PHOTOS' });
      }
    } catch (err) {
      console.warn('SW aviso:', err);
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
        return;
      }
      const cr = e.target.closest('[data-crop-idx]');
      if (cr) {
        openCropModal(Number(cr.dataset.cropIdx));
      }
    });

    // Interaccion del modal de encuadre manual (tactil + raton)
    const cropVp = $('cropViewport');
    if (cropVp) {
      cropVp.addEventListener('pointerdown', (e) => {
        if (!cropState) return;
        cropState.dragging = true;
        cropState.startX = e.clientX;
        cropState.startY = e.clientY;
        cropState.origOffX = cropState.offsetX;
        cropState.origOffY = cropState.offsetY;
        cropVp.setPointerCapture(e.pointerId);
      });
      cropVp.addEventListener('pointermove', (e) => {
        if (!cropState || !cropState.dragging) return;
        const rect = cropVp.getBoundingClientRect();
        const scalePx = CROP_VIEW / Math.max(rect.width, 1);
        cropState.offsetX = cropState.origOffX + (e.clientX - cropState.startX) * scalePx;
        cropState.offsetY = cropState.origOffY + (e.clientY - cropState.startY) * scalePx;
        drawCropPreview();
      });
      const stopDrag = () => {
        if (cropState) cropState.dragging = false;
      };
      cropVp.addEventListener('pointerup', stopDrag);
      cropVp.addEventListener('pointercancel', stopDrag);
    }

    const updateZoom = (val) => {
      if (!cropState) return;
      cropState.zoom = Math.max(1, Math.min(3.5, Number(val) || 1));
      $('cropZoomRange').value = String(cropState.zoom);
      drawCropPreview();
    };
    $('cropZoomRange').addEventListener('input', (e) => updateZoom(e.target.value));
    $('cropZoomIn').addEventListener('click', () => updateZoom((cropState ? cropState.zoom : 1) + 0.25));
    $('cropZoomOut').addEventListener('click', () => updateZoom((cropState ? cropState.zoom : 1) - 0.25));
    $('cropReset').addEventListener('click', () => {
      if (!cropState) return;
      cropState.zoom = 1;
      cropState.offsetX = 0;
      cropState.offsetY = 0;
      $('cropZoomRange').value = '1';
      drawCropPreview();
    });
    $('cropApply').addEventListener('click', applyManualCrop);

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
      $('cropModal').classList.add('hidden');
      cropState = null;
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
        const imgEls = await Promise.all(userPhotos.map((item) => cargarImagenDesdeDataUrl(item.cropped)));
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
      const provPath = e.target.closest('.iberia-prov');
      if (provPath) {
        const box = provPath.closest('.iberia-map-box');
        if (box) {
          box.querySelectorAll('.iberia-prov.selected-prov').forEach((p) => p.classList.remove('selected-prov'));
          provPath.classList.add('selected-prov');
          const tip = box.querySelector('.iberia-prov-tip');
          if (tip) {
            tip.textContent = provPath.dataset.provName || '';
          }
        }
        return;
      }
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
    });

    $('searchInput').addEventListener('input', () => renderGuide(true));
    $('filterHabitat').addEventListener('change', () => renderGuide(true));
    if ($('filterZonaSearch')) {
      $('filterZonaSearch').addEventListener('input', () => {
        if ($('filterZona')) $('filterZona').value = '';
        renderGuide(true);
      });
    }
    if ($('filterZona')) {
      $('filterZona').addEventListener('change', () => {
        if (!$('filterZona').value && $('filterZonaSearch')) {
          $('filterZonaSearch').value = '';
        }
        renderGuide(true);
      });
    }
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

    const closeModals = () => {
      $('detailModal').classList.add('hidden');
      $('compareModal').classList.add('hidden');
      $('cropModal').classList.add('hidden');
      cropState = null;
    };
    $('detailClose').addEventListener('click', closeModals);
    $('compareClose').addEventListener('click', closeModals);
    $('cropClose').addEventListener('click', closeModals);
    document.querySelectorAll('.modal-backdrop').forEach((b) => b.addEventListener('click', closeModals));

    applyLang();
    await Promise.all([
      window.SetasMotor.cargarDatos(),
      cargarMapaProvincias(),
    ]);
    updateAllSpeciesChip();
    renderGuide(true);
    initServiceWorker();
  }

  window.addEventListener('DOMContentLoaded', init);
})();
