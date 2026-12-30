// Fryzury: rysunek głowy bez rysów twarzy, żeby było widać włosy, uszy i szyję.
const HAIR_COL = { blond: ['Blond', '#d9b36c', '#b58a42'], braz: ['Brąz', '#6e4427', '#4b2b17'], czarny: ['Czarny', '#2a2226', '#0f0b0d'], rudy: ['Rudy', '#b4512a', '#873513'], siwy: ['Siwy', '#c9c7cc', '#9d9ba3'] };
const drawHair = (k, col) => {
  const [, c, d] = HAIR_COL[col] || HAIR_COL.braz, S = '#f3d9cd', S2 = '#e2bfb0', ear = !['rozpuszczone', 'loki', 'bob'].includes(k);
  const loose = `<path d="M60 17C26 15 25 48 26 74C27 96 21 110 25 126C38 131 46 121 47 100L48 60H72L73 100C74 121 82 131 95 126C99 110 93 96 94 74C95 48 94 15 60 17z" fill="${c}"/><path d="M33 70q-3 30 0 52M87 70q3 30 0 52M41 84q-1 22-4 40M79 84q1 22 4 40" stroke="${d}" stroke-width="2" fill="none"/>`;
  const curls = [[30, 40], [25, 56], [24, 73], [23, 90], [27, 107], [36, 118], [37, 100], [90, 40], [95, 56], [96, 73], [97, 90], [93, 107], [84, 118], [83, 100], [38, 26], [52, 18], [68, 18], [82, 26]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="12" fill="${i % 3 ? c : d}"/>`).join('');
  const parted = `<path d="M60 20C33 18 31 42 34 66C38 52 48 42 60 33C72 42 82 52 86 66C89 42 87 18 60 20z" fill="${c}"/><path d="M60 21v12" stroke="${d}" stroke-width="2"/>`;
  const smooth = `<path d="M60 20C35 18 32 40 35 58Q42 38 60 36Q78 38 85 58C88 40 85 18 60 20z" fill="${c}"/><path d="M44 30Q38 38 37 47M60 24v10M76 30Q82 38 83 47" stroke="${d}" stroke-width="2" fill="none"/>`;
  const back = {
    kucyk: `<path d="M74 24C104 20 112 54 104 92C101 108 90 110 91 94C94 70 92 52 72 44z" fill="${c}"/><path d="M88 34q14 24 9 62" stroke="${d}" stroke-width="2" fill="none"/>`,
    kok: `<ellipse cx="86" cy="82" rx="15" ry="13" fill="${c}"/><path d="M76 82q10-11 20 0M79 88q8-7 15 0" stroke="${d}" stroke-width="2" fill="none"/>`,
    wysoki: `<circle cx="60" cy="13" r="15" fill="${c}"/><path d="M49 13q11-12 22 0M51 19q9-8 18 0" stroke="${d}" stroke-width="2" fill="none"/>`
  }[k] || '';
  const mid = { rozpuszczone: loose, loki: curls, polupiete: `<circle cx="60" cy="14" r="9" fill="${d}"/>` + loose, bob: `<path d="M60 17C26 15 25 48 26 66C27 84 32 92 47 91V60H73V91C88 92 93 84 94 66C95 48 94 15 60 17z" fill="${c}"/><path d="M34 64q-2 14 2 25M86 64q2 14-2 25" stroke="${d}" stroke-width="2" fill="none"/>` }[k] || '';
  const over = k === 'warkocz' ? Array.from({ length: 7 }, (_, i) => `<ellipse cx="${84 - i * .8 + (i % 2 ? 3 : -3)}" cy="${72 + i * 9}" rx="${9 - i * .5}" ry="7" fill="${i % 2 ? d : c}"/>`).join('') + `<path d="M77 134l3 10h5l0-10z" fill="${c}"/>` : '';
  const front = k === 'krotkie' ? `<path d="M60 18C32 15 30 42 35 58Q37 48 42 44Q64 48 80 33Q86 44 85 58C91 40 88 17 60 18z" fill="${c}"/><path d="M46 38q18 2 30-10" stroke="${d}" stroke-width="2" fill="none"/>` : ['rozpuszczone', 'loki', 'bob', 'polupiete'].includes(k) && k !== 'polupiete' ? parted : smooth;
  return `<svg viewBox="8 -4 104 154" aria-hidden="true">${back}<path d="M50 78v24q0 10-20 16q-12 4-15 32h90q-3-28-15-32q-20-6-20-16V78z" fill="${S}"/><path d="M50 88q10 9 20 0v10q-10 9-20 0z" fill="${S2}"/>${mid}${ear ? `<circle cx="36.500" cy="62" r="5.500" fill="${S2}"/><circle cx="83.500" cy="62" r="5.500" fill="${S2}"/>` : ''}<path d="M60 26C42 26 36 42 37 58C38 76 50 88 60 88C70 88 82 76 83 58C84 42 78 26 60 26z" fill="${S}"/>${front}${over}</svg>`;
};
