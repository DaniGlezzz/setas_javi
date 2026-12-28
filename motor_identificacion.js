window.SetasMotor = (function () {
  let session = null;
  let modelConfig = null;
  let speciesList = [];
  let byModelIndex = new Map();
  let bySciLower = new Map();

  async function cargarDatos() {
    if (speciesList.length > 0) return speciesList;
    const [cfgResp, setasResp] = await Promise.all([
      fetch('./data/model_config.json'),
      fetch('./data/setas.json'),
    ]);
    modelConfig = await cfgResp.json();
    speciesList = await setasResp.json();
    byModelIndex = new Map();
    bySciLower = new Map();
    for (const s of speciesList) {
      const idxs = Array.isArray(s.ms) ? s.ms : (s.m !== null && s.m !== undefined ? [s.m] : []);
      for (const idx of idxs) {
        byModelIndex.set(idx, s);
      }
      bySciLower.set(s.sci.toLowerCase(), s);
    }
    return speciesList;
  }

  async function cargarModelo(onProgress) {
    if (session) return session;
    if (typeof ort === 'undefined') {
      throw new Error('ONNX Runtime Web no se ha cargado correctamente.');
    }

    onProgress && onProgress(10, 'stepModelDownload');
    ort.env.wasm.wasmPaths = new URL('./vendor/ort/', window.location.href).href;
    ort.env.wasm.numThreads = 1;
    ort.env.wasm.simd = true;

    const resp = await fetch('./data/modelo_setas.onnx');
    if (!resp.ok) throw new Error('No se pudo cargar modelo_setas.onnx');

    const total = Number(resp.headers.get('content-length') || 0);
    let modelBuffer;

    if (resp.body && total > 0) {
      const reader = resp.body.getReader();
      const chunks = [];
      let loaded = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        loaded += value.length;
        const pct = 10 + Math.round((loaded / total) * 65);
        onProgress && onProgress(pct, 'stepModelDownload');
      }
      modelBuffer = new Uint8Array(loaded);
      let offset = 0;
      for (const ch of chunks) {
        modelBuffer.set(ch, offset);
        offset += ch.length;
      }
    } else {
      modelBuffer = new Uint8Array(await resp.arrayBuffer());
    }

    onProgress && onProgress(82, 'stepModelInit');
    session = await ort.InferenceSession.create(modelBuffer, {
      executionProviders: ['wasm'],
      graphOptimizationLevel: 'all',
    });
    onProgress && onProgress(100, 'stepModelReady');
    return session;
  }

  function preprocesarImagen(imgEl, flipH = false) {
    const [, H, W] = modelConfig.input_size || [3, 384, 384];
    const mean = modelConfig.mean || [0.5, 0.5, 0.5];
    const std = modelConfig.std || [0.5, 0.5, 0.5];

    const sw = imgEl.naturalWidth || imgEl.width;
    const sh = imgEl.naturalHeight || imgEl.height;
    const side = Math.min(sw, sh);
    const sx = Math.floor((sw - side) / 2);
    const sy = Math.floor((sh - side) / 2);

    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    if (flipH) {
      ctx.translate(W, 0);
      ctx.scale(-1, 1);
    }
    // Recorte cuadrado centrado para no deformar la seta
    ctx.drawImage(imgEl, sx, sy, side, side, 0, 0, W, H);

    const rgba = ctx.getImageData(0, 0, W, H).data;
    const area = W * H;
    const floatData = new Float32Array(3 * area);

    for (let i = 0; i < area; i++) {
      const p = i * 4;
      floatData[i] = (rgba[p] / 255.0 - mean[0]) / std[0];
      floatData[area + i] = (rgba[p + 1] / 255.0 - mean[1]) / std[1];
      floatData[2 * area + i] = (rgba[p + 2] / 255.0 - mean[2]) / std[2];
    }

    return new ort.Tensor('float32', floatData, [1, 3, H, W]);
  }

  function softmax(logits) {
    let maxVal = -Infinity;
    for (let i = 0; i < logits.length; i++) {
      if (logits[i] > maxVal) maxVal = logits[i];
    }
    const exps = new Float32Array(logits.length);
    let sum = 0;
    for (let i = 0; i < logits.length; i++) {
      const e = Math.exp(logits[i] - maxVal);
      exps[i] = e;
      sum += e;
    }
    for (let i = 0; i < logits.length; i++) {
      exps[i] /= sum;
    }
    return exps;
  }

  function factorPreguntas(seta, answers) {
    let mult = 1.0;
    let concordancias = 0;
    let contradicciones = 0;

    if (answers.himeneo && answers.himeneo !== 'desconocido' && seta.h && seta.h !== 'desconocido') {
      if (answers.himeneo === seta.h) {
        mult *= 1.28;
        concordancias++;
      } else if (
        (answers.himeneo === 'laminas' && seta.h === 'pliegues') ||
        (answers.himeneo === 'pliegues' && seta.h === 'laminas')
      ) {
        mult *= 0.72;
      } else {
        mult *= 0.25;
        contradicciones++;
      }
    }

    if (answers.anillo && answers.anillo !== 'desconocido' && seta.a && seta.a !== 'desconocido') {
      if (answers.anillo === seta.a) {
        mult *= 1.20;
        concordancias++;
      } else {
        mult *= 0.52;
        contradicciones++;
      }
    }

    if (answers.volva && answers.volva !== 'desconocido' && seta.vo && seta.vo !== 'desconocido') {
      if (answers.volva === 'si') {
        if (seta.vo === 'si') {
          mult *= 1.45;
          concordancias++;
        } else {
          mult *= 0.35;
          contradicciones++;
        }
      } else if (answers.volva === 'no') {
        if (seta.vo === 'no') {
          mult *= 1.12;
          concordancias++;
        } else {
          // Penalizacion moderada por seguridad: en el campo la volva a veces queda enterrada o rota
          mult *= 0.62;
          contradicciones++;
        }
      }
    }

    if (answers.olor && answers.olor !== 'desconocido' && seta.ol && seta.ol !== 'desconocido') {
      if (answers.olor === seta.ol) {
        mult *= 1.25;
        concordancias++;
      } else if (
        (answers.olor === 'suave' && seta.ol === 'afrutado') ||
        (answers.olor === 'afrutado' && seta.ol === 'suave')
      ) {
        mult *= 0.90;
      } else {
        mult *= 0.50;
        contradicciones++;
      }
    }

    if (answers.habitat && answers.habitat !== 'desconocido' && Array.isArray(seta.hb) && seta.hb.length > 0) {
      if (seta.hb.includes(answers.habitat)) {
        mult *= 1.16;
        concordancias++;
      } else {
        mult *= 0.80;
      }
    }

    const mesNum = Number(answers.mes);
    if (mesNum >= 1 && mesNum <= 12 && Array.isArray(seta.ep) && seta.ep.length > 0) {
      const prevM = mesNum === 1 ? 12 : mesNum - 1;
      const nextM = mesNum === 12 ? 1 : mesNum + 1;
      if (seta.ep.includes(mesNum)) {
        mult *= 1.12;
        concordancias++;
      } else if (seta.ep.includes(prevM) || seta.ep.includes(nextM)) {
        mult *= 0.96;
      } else {
        mult *= 0.78;
      }
    }

    return { mult, concordancias, contradicciones };
  }

  function calcularRango(probPct, concordancias, contradicciones, respuestasDadas, fotosAnalizadas, fotosCoinciden) {
    let margen = 6;
    if (probPct >= 82 && contradicciones === 0) margen = 4;
    else if (probPct < 25) margen = 5;
    if (respuestasDadas === 0) margen += 2;
    if (contradicciones > 0) margen += 3;
    if (concordancias >= 2) margen = Math.max(3, margen - 1);
    if (fotosAnalizadas > 1 && fotosCoinciden >= 2) {
      margen = Math.max(3, margen - 1);
    }

    const low = Math.max(1, Math.round(probPct - margen));
    const high = Math.min(99, Math.round(probPct + margen));
    return {
      low,
      high: high <= low ? Math.min(99, low + 2) : high,
      mid: Math.round(probPct),
    };
  }

  async function ejecutarPasoOnnx(sess, imgEl, flipH) {
    const tensor = preprocesarImagen(imgEl, flipH);
    let outMap = null;
    try {
      const inputName = sess.inputNames[0];
      const outputName = sess.outputNames[0];
      outMap = await sess.run({ [inputName]: tensor });
      return new Float32Array(outMap[outputName].data);
    } finally {
      if (tensor && typeof tensor.dispose === 'function') tensor.dispose();
      if (outMap) {
        for (const k of Object.keys(outMap)) {
          if (outMap[k] && typeof outMap[k].dispose === 'function') {
            outMap[k].dispose();
          }
        }
      }
    }
  }

  async function inferirUnaImagen(sess, imgEl) {
    // TTA ligero: promedio de logits entre recorte original y espejo horizontal
    const logitsOrig = await ejecutarPasoOnnx(sess, imgEl, false);
    const logitsFlip = await ejecutarPasoOnnx(sess, imgEl, true);
    const logits = new Float32Array(logitsOrig.length);
    for (let i = 0; i < logitsOrig.length; i++) {
      logits[i] = (logitsOrig[i] + logitsFlip[i]) * 0.5;
    }

    const probs = softmax(logits);
    const byId = new Map();
    for (let i = 0; i < probs.length; i++) {
      const seta = byModelIndex.get(i);
      if (!seta) continue;
      const prev = byId.get(seta.id);
      if (prev) {
        prev.p += probs[i];
      } else {
        byId.set(seta.id, { seta, p: probs[i] });
      }
    }

    const sorted = Array.from(byId.values()).sort((a, b) => b.p - a.p);
    const top1 = sorted.length > 0 ? sorted[0].p : 0;
    const top5Ids = new Set(
      sorted.slice(0, 5).filter((x) => x.p >= 0.03).map((x) => x.seta.id)
    );

    return { byId, top1, top5Ids };
  }

  async function identificar(imgOrImgs, answers, onProgress) {
    const imgs = Array.isArray(imgOrImgs)
      ? imgOrImgs.filter(Boolean)
      : (imgOrImgs ? [imgOrImgs] : []);
    if (imgs.length === 0) {
      throw new Error('No hay ninguna foto para analizar.');
    }

    await cargarDatos();
    const sess = await cargarModelo(onProgress);

    const perPhoto = [];
    for (let idx = 0; idx < imgs.length; idx++) {
      const pct = 84 + Math.round(((idx + 0.3) / imgs.length) * 14);
      if (imgs.length > 1) {
        onProgress && onProgress(pct, 'stepAnalyzingPhoto', { current: idx + 1, total: imgs.length });
      } else {
        onProgress && onProgress(90, 'stepAnalyzing');
      }
      const resFoto = await inferirUnaImagen(sess, imgs[idx]);
      perPhoto.push(resFoto);
    }

    // Fusion ponderada por nitidez/confianza de cada foto
    const weights = perPhoto.map((r) => 0.35 + 0.65 * Math.sqrt(Math.max(0, Math.min(1, r.top1))));
    const totalWeight = weights.reduce((a, b) => a + b, 0) || 1;

    const aggById = new Map();
    for (let k = 0; k < perPhoto.length; k++) {
      const w = weights[k] / totalWeight;
      const r = perPhoto[k];
      for (const [id, entry] of r.byId.entries()) {
        let acc = aggById.get(id);
        if (!acc) {
          acc = { seta: entry.seta, pVis: 0, fotosCoinciden: 0 };
          aggById.set(id, acc);
        }
        acc.pVis += entry.p * w;
        if (r.top5Ids.has(id)) {
          acc.fotosCoinciden += 1;
        }
      }
    }

    const topPool = Array.from(aggById.values())
      .sort((a, b) => b.pVis - a.pVis)
      .slice(0, 60);

    const respuestasDadas = ['himeneo', 'anillo', 'volva', 'olor', 'habitat'].filter(
      (k) => answers[k] && answers[k] !== 'desconocido'
    ).length;

    let masaVisualTop = 0;
    let sumaAjustada = 0;
    const candidatas = [];

    for (const entry of topPool) {
      const { seta, pVis, fotosCoinciden } = entry;
      masaVisualTop += pVis;
      const adj = factorPreguntas(seta, answers);
      const consensusMult = imgs.length > 1 && fotosCoinciden > 1
        ? 1 + 0.10 * (fotosCoinciden - 1)
        : 1.0;
      const rawScore = pVis * adj.mult * consensusMult;
      sumaAjustada += rawScore;
      candidatas.push({ seta, pVis, fotosCoinciden, rawScore, ...adj });
    }

    candidatas.sort((a, b) => b.rawScore - a.rawScore);

    const top1RawVis = topPool.length > 0 ? topPool[0].pVis : 0;
    const maxSingleTop1 = Math.max(...perPhoto.map((r) => r.top1));
    const bajaConfianza =
      (imgs.length === 1 ? top1RawVis < 0.35 : (top1RawVis < 0.30 && maxSingleTop1 < 0.42)) ||
      masaVisualTop < 0.30;
    const masaEscala = Math.min(0.98, Math.max(0.05, masaVisualTop));

    const top5 = candidatas.slice(0, 5).map((c) => {
      const pFinal = sumaAjustada > 0 ? (c.rawScore / sumaAjustada) * masaEscala : c.pVis;
      const pct = Math.max(1, Math.min(98, pFinal * 100));
      const rango = calcularRango(
        pct,
        c.concordancias,
        c.contradicciones,
        respuestasDadas,
        imgs.length,
        c.fotosCoinciden
      );
      return {
        seta: c.seta,
        visualPct: Math.round(c.pVis * 100),
        fotosCoinciden: c.fotosCoinciden,
        contradicciones: c.contradicciones,
        pctExact: pct,
        rango,
      };
    });

    const p1 = top5.length > 0 ? top5[0].pctExact : 0;
    const p2 = top5.length > 1 ? top5[1].pctExact : 0;
    const brechaTop12 = Math.max(0, Math.round(p1 - p2));
    const empateCercano = top5.length >= 2 && brechaTop12 <= 12;
    const top1Contra = top5.length > 0 ? top5[0].contradicciones : 0;

    let confianzaNivel = 'media';
    if (bajaConfianza || p1 < 38 || (top1Contra > 0 && p1 < 55)) {
      confianzaNivel = 'baja';
    } else if (p1 >= 68 && brechaTop12 >= 20 && top1Contra === 0) {
      confianzaNivel = 'alta';
    }

    const toxicasCercanas = top5
      .filter((x) => x.seta.tox === 'Tóxica' || x.seta.tox === 'Muy tóxica')
      .map((x) => x.seta);

    // Tambien comprobar confusiones toxicas/mortales registradas del candidato #1
    const vistasIds = new Set(toxicasCercanas.map((s) => s.id));
    const confusionesToxicas = [];
    if (top5.length > 0 && Array.isArray(top5[0].seta.cf)) {
      for (const sci of top5[0].seta.cf) {
        const ref = bySciLower.get((sci || '').toLowerCase());
        if (ref && (ref.tox === 'Tóxica' || ref.tox === 'Muy tóxica') && !vistasIds.has(ref.id)) {
          vistasIds.add(ref.id);
          confusionesToxicas.push(ref);
        }
      }
    }

    onProgress && onProgress(100, 'stepDone');
    return {
      top3: top5.slice(0, 3),
      toxicasCercanas,
      confusionesToxicas,
      bajaConfianza,
      confianzaNivel,
      brechaTop12,
      empateCercano,
      top1VisualPct: Math.round(top1RawVis * 100),
      fotosAnalizadas: imgs.length,
      ttaAplicado: true,
    };
  }

  return {
    cargarDatos,
    cargarModelo,
    identificar,
    getSpecies: () => speciesList,
    findBySci: (sci) => bySciLower.get((sci || '').toLowerCase()) || null,
  };
})();
