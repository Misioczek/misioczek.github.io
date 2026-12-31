// Rozpoznawanie rzeczy ze zdjęcia na samym urządzeniu: mały model (TinyCLIP, licencja MIT) i własne wagi w m/heads.json.
const EYE = (() => {
  let ready = null, heads = null, ses = null, ort = null;
  async function bytes(u, on) {
    const r = await fetch(u); if (!r.ok) throw new Error(u); if (!r.body) return new Uint8Array(await r.arrayBuffer());
    const rd = r.body.getReader(), a = []; let n = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; a.push(value); n += value.length; on && on(n); }
    const o = new Uint8Array(n); let p = 0; for (const x of a) { o.set(x, p); p += x.length; } return o;
  }
  const load = on => ready = ready || (async () => {
    const got = {}, tick = k => n => { got[k] = n; on && on(Object.values(got).reduce((s, x) => s + x, 0) / 23.9e6); };
    const [mod, h, wasm, model] = await Promise.all([import('./m/ort.mjs'), fetch('m/heads3.json').then(r => r.json()), bytes('m/ort.wasm', tick('a')), bytes('m/oko.onnx', tick('b'))]);
    ort = mod.default && mod.default.env ? mod.default : mod; ort.env.wasm.numThreads = 1; ort.env.wasm.wasmBinary = wasm.buffer;
    ses = await ort.InferenceSession.create(model, { executionProviders: ['wasm'] });
    heads = Object.fromEntries(Object.entries(h).map(([k, v]) => { const b = atob(v.w), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return [k, { k: v.k, b: v.b, w: new Float32Array(u.buffer) }]; }));
  })().catch(e => { ready = null; throw e; });
  function tensor(c) { // całe zdjęcie w białym kwadracie 224 × 224
    const k = Math.max(c.width, c.height), pad = 1.06, step = document.createElement('canvas'); step.width = step.height = Math.min(448, Math.max(224, k));
    const g = step.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, step.width, step.width); g.imageSmoothingQuality = 'high'; const s = step.width / (k * pad); g.drawImage(c, (step.width - c.width * s) / 2, (step.width - c.height * s) / 2, c.width * s, c.height * s);
    const o = document.createElement('canvas'); o.width = o.height = 224; const q = o.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(step, 0, 0, 224, 224);
    const d = q.getImageData(0, 0, 224, 224).data, f = new Float32Array(3 * 50176), M = [.48145466, .4578275, .40821073], S = [.26862954, .26130258, .27577711];
    for (let i = 0; i < 50176; i++) for (let j = 0; j < 3; j++) f[j * 50176 + i] = (d[i * 4 + j] / 255 - M[j]) / S[j];
    return new ort.Tensor('float32', f, [1, 3, 224, 224]);
  }
  const head = (n, e) => { const h = heads[n], z = h.k.map((_, i) => { let s = h.b[i]; for (let j = 0; j < 512; j++) s += h.w[i * 512 + j] * e[j]; return s; }), m = Math.max(...z), x = z.map(v => Math.exp(v - m)), t = x.reduce((a, b) => a + b, 0), i = z.indexOf(m); return { v: h.k[i], p: x[i] / t }; };
  async function see(canvas) {
    const r = await ses.run({ pixel_values: tensor(canvas) }), v = r[ses.outputNames[0]].data; let n = 0; for (const x of v) n += x * x; n = Math.sqrt(n); const e = Array.from(v, x => x / n);
    const kind = head('kind', e), type = head(kind.v, e); return { kind: kind.v, type: type.v, sure: kind.p * type.p, metal: head('metal', e), pattern: head('pattern', e), neck: head('neck', e), bag: head('bag', e), shoe: head('shoe', e) };
  }
  return { load, see };
})();
