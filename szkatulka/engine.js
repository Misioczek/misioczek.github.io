// Kolory, zasady stylizacji i dobór biżuterii. Bez dostępu do strony, więc da się to sprawdzić osobno.
const E = {};

// klucz: [nazwa, hex, neutralny, złoto, srebro, różowe złoto]  (0–10: jak metal wygląda przy kolorze)
E.PAL = {
  bialy: ['biały', '#ffffff', 1, 8, 9, 8], kremowy: ['kremowy', '#f4e8cf', 1, 9, 5, 9],
  bezowy: ['beżowy', '#cfb08c', 1, 9, 5, 9], brazowy: ['brązowy', '#6b4027', 1, 9, 4, 7],
  szary: ['szary', '#8d8f94', 1, 5, 10, 8], czarny: ['czarny', '#17161a', 1, 9, 9, 7],
  granatowy: ['granatowy', '#1b2a52', 1, 9, 9, 8], czerwony: ['czerwony', '#cf1d2c', 0, 9, 6, 5],
  bordowy: ['bordowy', '#6a1428', 0, 10, 5, 8], koralowy: ['koralowy', '#f57a62', 0, 9, 5, 7],
  pomaranczowy: ['pomarańczowy', '#ee7a1c', 0, 9, 4, 6], zolty: ['żółty', '#f3cb35', 0, 6, 7, 4],
  rozowy: ['różowy', '#e5488c', 0, 7, 8, 9], pudrowy: ['pudrowy róż', '#eab9bd', 0, 8, 7, 10],
  fioletowy: ['fioletowy', '#6b3a94', 0, 8, 8, 7], lawendowy: ['lawendowy', '#b6a2d8', 0, 5, 9, 8],
  sliwkowy: ['śliwkowy', '#74466a', 0, 8, 8, 8], niebieski: ['niebieski', '#2660c4', 0, 6, 9, 6], blekitny: ['błękitny', '#a3cbea', 0, 5, 10, 7],
  turkusowy: ['turkusowy', '#1fa5a5', 0, 7, 9, 5], zielony: ['zielony', '#2f9550', 0, 9, 6, 6],
  butelkowy: ['butelkowa zieleń', '#0f4b3a', 0, 10, 6, 7], oliwkowy: ['oliwkowy', '#74763a', 0, 10, 4, 7],
  zloty: ['złoty', '#c9a044', 1, 10, 3, 6], srebrny: ['srebrny', '#c5c8ce', 1, 3, 10, 5]
};
E.STONES = {
  brak: ['bez kamieni', ''], perla: ['perły', '#f6efe4'], krysztal: ['kryształ', '#e2eef6'],
  ...Object.fromEntries(['czarny', 'czerwony', 'bordowy', 'koralowy', 'zolty', 'brazowy', 'rozowy', 'pudrowy', 'fioletowy', 'granatowy', 'niebieski', 'blekitny', 'turkusowy', 'zielony', 'butelkowy']
    .map(k => [k, [E.PAL[k][0], E.PAL[k][1]]]))
};
E.CLOTH = { sukienka: 'Sukienka', gora: 'Bluzka / góra', okrycie: 'Marynarka / okrycie', dol: 'Spódnica / spodnie' };
E.JEWEL = { kolczyki: 'Kolczyki', naszyjnik: 'Naszyjnik', broszka: 'Broszka', bransoletka: 'Bransoletka', zegarek: 'Zegarek', pierscionek: 'Pierścionek', torebka: 'Torebka', buty: 'Buty' };
E.plain = t => t === 'torebka' || t === 'buty'; // dodatki opisane kolorem, a nie metalem i kamieniem
E.SHOE = { szpilki: 'Na obcasie', plaskie: 'Płaskie / baleriny', sandaly: 'Sandały', sportowe: 'Sportowe', botki: 'Botki / kozaki' };
E.BAG = { 1: 'Mała / kopertówka', 2: 'Średnia', 3: 'Duża' };
E.HAIR = { rozpuszczone: 'Rozpuszczone', loki: 'Loki', polupiete: 'Półupięte', kucyk: 'Kucyk', warkocz: 'Warkocz', kok: 'Niski kok', wysoki: 'Wysoki kok', bob: 'Bob', krotkie: 'Krótkie' };
E.NECK = { okragly: 'Okrągły', v: 'W serek (V)', lodka: 'Odkryte ramiona', golf: 'Golf / pod szyję', koszula: 'Kołnierzyk', brak: 'Nie dotyczy' };
E.METAL = { zlote: 'Złoto', srebrne: 'Srebro', rozowe: 'Różowe złoto', mix: 'Mieszany', brak: 'Bez metalu' };
E.SIZE = { 1: 'Delikatna', 2: 'Średnia', 3: 'Wyrazista' };
E.LEN = { krotki: 'Przy szyi', sredni: 'Do obojczyków', dlugi: 'Długi' };
E.OCC = { codzien: 'Na co dzień', praca: 'Do pracy', elegancko: 'Elegancko', wieczor: 'Wieczór' };

const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const lab = ([r, g, b]) => {
  const f = v => { v /= 255; return v > .04045 ? ((v + .055) / 1.055) ** 2.4 : v / 12.92; };
  r = f(r); g = f(g); b = f(b);
  const t = v => v > .008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116;
  const x = t((.4124 * r + .3576 * g + .1805 * b) / .9505), y = t(.2126 * r + .7152 * g + .0722 * b), z = t((.0193 * r + .1192 * g + .9505 * b) / 1.089);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
};
const LABS = Object.entries(E.PAL).filter(([k]) => k !== 'zloty' && k !== 'srebrny').map(([k, v]) => [k, lab(rgb(v[1]))]);
E.nearest = c => { const L = lab(c); let b = 'szary', m = 1e9; for (const [k, p] of LABS) { const d = .5 * (L[0] - p[0]) ** 2 + (L[1] - p[1]) ** 2 + (L[2] - p[2]) ** 2; if (d < m) { m = d; b = k; } } return b; };
const hue = h => { const [r, g, b] = rgb(h).map(v => v / 255), M = Math.max(r, g, b), d = M - Math.min(r, g, b); if (!d) return 0; const x = M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4; return x * 60; };
const avg = a => a.reduce((s, x) => s + x, 0) / (a.length || 1);

E.context = (clothes, occ, hair = '') => {
  const colors = [...new Set(clothes.flatMap(c => c.colors || []))].filter(k => E.PAL[k]);
  const top = ['sukienka', 'gora', 'okrycie'].map(t => clothes.find(c => c.type === t && c.neck && c.neck !== 'brak')).find(Boolean);
  return { colors, neck: top ? top.neck : 'brak', pattern: clothes.some(c => c.pattern), occ, hair };
};

const NECK = { v: [6, 10, 5], okragly: [5, 8, 7], lodka: [10, 7, 4], golf: [1, 3, 10], koszula: [5, 8, 7], brak: [7, 7, 7] };
const NECKTXT = {
  v: 'układa się równo z dekoltem w serek', okragly: 'dobra długość do okrągłego dekoltu', lodka: 'wypełnia odkrytą szyję i ramiona',
  golf: 'długi naszyjnik dobrze wygląda na golfie', koszula: 'mieści się przy kołnierzyku', brak: ''
};
const BAGOCC = { codzien: [6, 9, 9], praca: [4, 8, 10], elegancko: [10, 6, 2], wieczor: [10, 6, 2] };
const SHOEOCC = { codzien: { szpilki: 5, plaskie: 9, sandaly: 8, sportowe: 10, botki: 9 }, praca: { szpilki: 8, plaskie: 9, sandaly: 5, sportowe: 4, botki: 8 }, elegancko: { szpilki: 10, plaskie: 7, sandaly: 7, sportowe: 1, botki: 4 }, wieczor: { szpilki: 10, plaskie: 6, sandaly: 8, sportowe: 2, botki: 7 } };
const SIZEOCC = { codzien: [9, 8, 4], praca: [9, 7, 2], elegancko: [7, 9, 7], wieczor: [4, 7, 10] };

const neckScore = (j, c) => NECK[c.neck][{ krotki: 0, sredni: 1, dlugi: 2 }[j.len] ?? 1];
// fryzura: do dekoltu i okazji. Kolejność: rozpuszczone, loki, polupiete, kucyk, warkocz, kok, wysoki, bob, krotkie
const HK = Object.keys(E.HAIR), HN = { v: [9, 9, 9, 7, 7, 8, 7, 8, 8], okragly: [7, 7, 8, 9, 8, 8, 8, 8, 8], lodka: [6, 7, 7, 8, 8, 10, 9, 8, 9], golf: [4, 4, 6, 9, 7, 9, 10, 7, 9], koszula: [7, 6, 8, 9, 7, 9, 7, 8, 8], brak: [7, 7, 7, 7, 7, 7, 7, 7, 7] };
const HO = { codzien: [9, 7, 8, 9, 8, 7, 8, 8, 8], praca: [7, 5, 8, 9, 6, 10, 7, 9, 9], elegancko: [7, 8, 9, 7, 7, 10, 8, 8, 8], wieczor: [8, 10, 8, 7, 6, 8, 9, 8, 8] };
const HT = { v: 'dekolt w serek dobrze wygląda z włosami przy twarzy', okragly: 'przy okrągłym dekolcie warto odsłonić szyję', lodka: 'odkryte ramiona wyglądają najlepiej przy upiętych włosach', golf: 'przy golfie upięte włosy wydłużają szyję', koszula: 'kołnierzyk lubi porządek, więc lepiej zebrać włosy' };
E.hair = (k, c) => { const i = HK.indexOf(k), n = HN[c.neck][i], o = HO[c.occ][i]; return { s: n * .6 + o * .4, good: n >= 8 && HT[c.neck] ? HT[c.neck] : o >= 9 ? 'pasuje do tej okazji' : '', bad: n < 5 ? 'włosy giną na golfie, lepiej je upiąć' : o < 6 ? 'trochę zbyt swobodna na tę okazję' : '' }; };
E.bestHair = c => HK.filter(k => k !== 'bob' && k !== 'krotkie').sort((a, b) => E.hair(b, c).s - E.hair(a, c).s)[0]; // bob i krótkie to strzyżenia, nie da się ich doradzić na dziś

// torebka i buty: kolor, a do okazji wielkość albo fason
const fitBag = (j, c, add) => {
  const k = E.PAL[j.color] ? j.color : 'czarny', n = E.PAL[k][0], loud = c.colors.filter(x => !E.PAL[x][2]);
  if (!c.colors.length) add(.4, 7);
  else if (c.colors.includes(k)) add(.4, c.pattern ? 9.5 : 8, `w kolorze ubrania (${n})`);
  else if (E.PAL[k][2]) add(.4, 8, `spokojny kolor (${n}) pasuje do wszystkiego`);
  else if (!loud.length) add(.4, 8.8, `kolor (${n}) ożywia spokojne ubranie`);
  else { const h = hue(E.PAL[k][1]), d = Math.min(...loud.map(x => { const q = Math.abs(h - hue(E.PAL[x][1])); return Math.min(q, 360 - q); })); if (d < 35) add(.4, 8, `podobny ton (${n})`); else if (d > 145 && !c.pattern) add(.4, 7, `mocny kontrast (${n})`); else add(.4, 3, '', `kolor (${n}) gryzie się z ubraniem`); }
  if (j.type === 'buty') { const f = E.SHOE[j.form] ? j.form : 'plaskie'; return add(.35, SHOEOCC[c.occ][f], 'fason w sam raz na tę okazję', f === 'sportowe' ? 'sportowe buty nie pasują na tę okazję' : f === 'szpilki' ? 'obcas to za dużo na tę okazję' : 'fason nie na tę okazję'); }
  const s = BAGOCC[c.occ][(+j.size || 2) - 1]; add(.35, s, 'wielkość w sam raz na tę okazję', +j.size === 1 ? 'za mała na tę okazję' : 'za duża na tę okazję, lepsza będzie kopertówka');
};
// ocena jednej sztuki: suma 0–10 oraz powody
E.fit = (j, c) => {
  const parts = [], add = (w, s, good, bad) => parts.push({ w, s, good, bad });
  const names = c.colors.map(k => E.PAL[k][0]), col = names[0] || '';
  if (E.plain(j.type)) fitBag(j, c, add); else {
  const mi = { zlote: 3, srebrne: 4, rozowe: 5 }[j.metal];
  if (mi && c.colors.length) {
    const s = avg(c.colors.map(k => E.PAL[k][mi])), m = { zlote: 'złoto', srebrne: 'srebro', rozowe: 'różowe złoto' }[j.metal];
    add(.3, s, `${m} pasuje do koloru: ${col}`, `${m} gaśnie przy kolorze: ${col}`);
  } else add(.3, 7);
  const st = j.stone && j.stone !== 'brak' ? j.stone : null;
  if (!st || !c.colors.length) add(.2, 7);
  else {
    const n = E.STONES[st] ? E.STONES[st][0] : st;
    if (c.colors.includes(st)) add(.2, 10, `kamień powtarza kolor ubrania (${n})`);
    else if (st === 'perla' || st === 'krysztal' || st === 'czarny') add(.2, 7.5, st === 'perla' ? 'perły pasują do każdego koloru' : `${n} nie kłóci się z kolorem`);
    else if (c.colors.every(k => E.PAL[k][2])) add(.2, 8.5, `kamień (${n}) ożywia spokojny kolor`);
    else {
      const h = hue(E.PAL[st][1]), ds = c.colors.filter(k => !E.PAL[k][2]).map(k => { const d = Math.abs(h - hue(E.PAL[k][1])); return Math.min(d, 360 - d); }), d = Math.min(...ds);
      if (d < 35) add(.2, 8, `kamień w podobnym tonie (${n})`);
      else if (d > 145) add(.2, c.pattern ? 5 : 7.5, `kamień (${n}) mocno kontrastuje`, `za dużo kontrastu: ${n}`);
      else add(.2, 3, '', `kamień (${n}) gryzie się z kolorem: ${col}`);
    }
  }
  const sz = +j.size || 2, loose = c.hair === 'rozpuszczone' || c.hair === 'loki', up = ['kok', 'wysoki', 'kucyk', 'krotkie'].includes(c.hair);
  if (j.type === 'kolczyki' && c.hair) {
    if (loose || c.hair === 'bob') add(.18, [4, 7, 9][sz - 1], 'widać je mimo włosów przy twarzy', 'znikną pod włosami');
    else if (up) add(.18, [7, 9, 9][sz - 1], 'odsłonięte uszy dobrze je pokażą');
  }
  if (j.type === 'naszyjnik' && c.hair && j.len === 'krotki') { if (loose) add(.12, 5.5); else if (up) add(.12, 9, 'odsłonięta szyja go podkreśli'); }
  if (j.type === 'naszyjnik') {
    const s = neckScore(j, c);
    add(.25, s, NECKTXT[c.neck], c.neck === 'golf' ? 'ginie na golfie, lepszy jest długi albo same kolczyki' : 'długość kłóci się z dekoltem');
  } else if (j.type === 'kolczyki' && (c.neck === 'golf' || c.neck === 'lodka')) {
    add(.15, sz === 1 ? 6 : 9, c.neck === 'golf' ? 'przy golfie kolczyki grają główną rolę' : 'odkryta szyja lubi widoczne kolczyki');
  }
  add(.15, SIZEOCC[c.occ][sz - 1], sz === 3 ? 'mocny akcent na tę okazję' : sz === 1 ? 'dyskretna, w sam raz na tę okazję' : 'wielkość w sam raz na tę okazję', sz === 3 ? 'za mocna na tę okazję' : 'trochę zbyt skromna na tę okazję');
  if (c.pattern) add(.15, [9, 6, 2][sz - 1], 'nie konkuruje ze wzorem ubrania', 'konkuruje ze wzorem ubrania');
  }
  const oc = j.occ || [];
  add(.15, !oc.length ? 7 : oc.includes(c.occ) ? 10 : 3, oc.length ? `oznaczona jako: ${E.OCC[c.occ].toLowerCase()}` : '', 'oznaczona na inne okazje');
  const W = parts.reduce((s, p) => s + p.w, 0), s = parts.reduce((t, p) => t + p.w * p.s, 0) / W;
  const good = parts.filter(p => p.s >= 7.4 && p.good).sort((a, b) => b.w * b.s - a.w * a.s).slice(0, 2).map(p => p.good);
  const bad = parts.filter(p => p.s < 5 && p.bad).sort((a, b) => a.s - b.s).slice(0, 1).map(p => p.bad);
  return { s, good, bad };
};

// ocena całego kompletu: średnia sztuk plus to, jak grają razem
E.setScore = (set, c) => {
  if (!set.length) return { s: 0, notes: [] };
  let s = avg(set.map(j => j._s ?? E.fit(j, c).s)); const notes = [];
  for (const j of set) if (j.type === 'naszyjnik') { const q = neckScore(j, c); s -= q < 4 ? 1.5 : q < 5 ? .4 : 0; } // zła długość psuje cały komplet
  const metals = [...new Set(set.map(j => j.metal).filter(m => m && m !== 'mix' && m !== 'brak'))];
  if (metals.length === 1 && set.filter(j => j.metal === metals[0]).length > 1) { s += .8; notes.push({ ok: 1, t: `Wszystko w jednym metalu: ${E.METAL[metals[0]].toLowerCase()}.` }); }
  if (metals.length > 1) { s -= 1.3 * (metals.length - 1); notes.push({ ok: 0, t: `Mieszają się metale: ${metals.map(m => E.METAL[m].toLowerCase()).join(' i ')}.` }); }
  const big = set.filter(j => !E.plain(j.type) && +j.size === 3).length;
  if (big === 1 && set.length > 1) { s += .4; notes.push({ ok: 1, t: 'Jeden mocny akcent, reszta spokojna.' }); }
  if (big > 1) { s -= 1.2 * (big - 1); notes.push({ ok: 0, t: `${big} wyraziste sztuki naraz konkurują ze sobą.` }); }
  const stones = [...new Set(set.map(j => j.stone).filter(x => x && !['brak', 'perla', 'krysztal'].includes(x)))];
  if (stones.length > 1) { s -= .7 * (stones.length - 1); notes.push({ ok: 0, t: `Różne kolory kamieni: ${stones.map(k => E.STONES[k][0]).join(', ')}.` }); }
  const bag = set.find(j => j.type === 'torebka'), sho = set.find(j => j.type === 'buty');
  if (bag && sho) { const a = E.PAL[bag.color], b = E.PAL[sho.color]; if (a && a === b) { s += .5; notes.push({ ok: 1, t: `Torebka i buty w jednym kolorze: ${a[0]}.` }); } else if (a && b && !a[2] && !b[2]) { s -= .8; notes.push({ ok: 0, t: `Torebka (${a[0]}) i buty (${b[0]}) to dwa różne mocne kolory.` }); } }
  const n = set.filter(j => j.type === 'naszyjnik').map(j => j.len);
  if (n.length > 1) { if (new Set(n).size < n.length) { s -= 1; notes.push({ ok: 0, t: 'Naszyjniki tej samej długości będą się plątać.' }); } else { s += .4; notes.push({ ok: 1, t: 'Naszyjniki o różnych długościach ładnie się warstwują.' }); } }
  return { s: Math.max(0, Math.min(10, s)), notes };
};
E.label = s => s >= 8.2 ? 'Świetnie pasuje' : s >= 6.8 ? 'Pasuje dobrze' : s >= 5.4 ? 'Ujdzie, ale szału nie ma' : 'Słabo pasuje';

const combos = (a, k) => k === 0 ? [[]] : a.length < k ? [] : [...combos(a.slice(1), k - 1).map(r => [a[0], ...r]), ...combos(a.slice(1), k)];

// najlepsze komplety dla zadanych ilości; locked = sztuki, które muszą zostać
E.propose = (jewels, c, counts, locked = new Set(), metal = '', max = 6) => {
  const all = jewels.map(j => ({ ...j, _s: E.fit(j, c).s }));
  const short = [];
  let beam = [[]];
  for (const t of Object.keys(E.JEWEL)) {
    const mine = all.filter(j => j.type === t).sort((a, b) => b._s - a._s);
    const keep = mine.filter(j => locked.has(j.id));
    const pool = mine.filter(j => !locked.has(j.id) && (!metal || j.metal === metal || j.metal === 'mix' || j.metal === 'brak'));
    const want = Math.max(counts[t] || 0, keep.length), k = Math.min(want - keep.length, pool.length);
    if (keep.length + k < want) short.push({ t, want, have: keep.length + k });
    const cs = combos(pool.slice(0, Math.max(7, k)), k).map(x => [...keep, ...x]);
    beam = beam.flatMap(b => cs.map(x => [...b, ...x])).map(set => ({ set, s: E.setScore(set, c).s })).sort((a, b) => b.s - a.s).slice(0, 70).map(x => x.set);
  }
  const out = [];
  for (const strict of [true, false]) for (const set of beam) { // najpierw wyraźnie różne komplety, potem różniące się jedną sztuką
    if (!set.length || out.length >= (strict ? max : 4)) break;
    const need = strict ? Math.min(Math.ceil(set.length / 3), set.filter(j => !locked.has(j.id)).length) : 1;
    if (out.every(o => set.filter(j => !o.includes(j.id)).length >= Math.max(1, need))) out.push(set.map(j => j.id));
  }
  return { sets: out, short };
};
if (typeof module !== 'undefined') module.exports = E;
