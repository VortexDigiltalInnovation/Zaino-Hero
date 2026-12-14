/* Disegni originali Animali 37-58 (al posto delle emoji). */
(function () {
  const C = (x, y, r, f, e = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
  const O = (x, y, a, b, f, e = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
  const P = (d, f) => `<path d="${d}" fill="${f}"/>`;
  const L = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const eye = (x, y) => C(x, y, 4.6, '#1c1426') + C(x - 1.5, y - 1.7, 1.6, '#fff');
  const eyes = (y = 47, d = 12) => eye(50 - d, y) + eye(50 + d, y);
  const cheeks = (y = 58, d = 20) => C(50 - d, y, 4.5, '#ff7a9a', 'opacity=".45"') + C(50 + d, y, 4.5, '#ff7a9a', 'opacity=".45"');
  const mouth = (y) => L(`M45 ${y}Q50 ${y + 5} 55 ${y}`, '#2a1a22', 1.8);
  const head = (c, rx = 30, ry = 30) => O(50, 92, 26, 16, c) + O(50, 50, rx, ry, c);
  const both = (d, c) => P(d, c) + `<g transform="matrix(-1 0 0 1 100 0)">${P(d, c)}</g>`;
  const muzzle = (c, y = 61) => O(50, y, 15, 11, c) + O(50, y - 4, 4.5, 3.2, '#2a1a22') + mouth(y + 2);
  const beak = (c) => P('M41 55Q50 51 59 55L50 69Z', c);
  const A = {
    37: both('M30 30L25 2L43 24Z', '#f3e3c8') + head('#f3e3c8', 25, 31) + O(50, 24, 16, 10, '#fff') + eyes() + muzzle('#fff', 64) + cheeks(56, 18),
    38: head('#a98b6c', 33, 29) + O(50, 52, 26, 22, '#f1dfc4') + both('M22 44Q34 34 46 46Q36 58 22 52Z', '#6b4f3a') + eyes(48, 14) + muzzle('#f1dfc4', 62),
    39: [[-60, -40], [-35, 0]].length && [12, 30, 50, 70, 88].map((x, i) => { const y = [44, 20, 11, 20, 44][i]; return L(`M50 70L${x} ${y}`, '#0f9d76', 7) + C(x, y, 10, '#14b8a6') + C(x, y, 5, '#1d4ed8') + C(x, y, 2, '#fde047'); }).join('') + O(50, 80, 18, 20, '#2563eb') + C(50, 50, 18, '#2563eb') + eyes(47, 8) + beak('#f59e0b'),
    40: both('M24 36L18 10L42 26Z', '#6b4a3a') + head('#8b6450') + L('M38 24L43 12L49 22L55 11L62 24', '#4a3128', 4) + eyes() + O(50, 63, 16, 11, '#e7a6a0') + O(44, 63, 2.6, 4, '#6b2f2f') + O(56, 63, 2.6, 4, '#6b2f2f') + both('M35 66Q27 66 28 54Q33 62 39 61Z', '#fff'),
    41: C(20, 50, 11, '#c2571b') + C(80, 50, 11, '#c2571b') + head('#d96a24') + O(50, 56, 25, 23, '#f3c08f') + eyes(48, 10) + muzzle('#f8d3ac', 65) + L('M46 20Q50 8 58 14', '#d96a24', 5),
    42: both('M24 34L24 14L42 26Z', '#26222e') + O(80, 68, 14, 30, '#26222e', 'transform="rotate(18 80 68)"') + L('M82 46Q88 68 76 90', '#fff', 6) + head('#26222e') + P('M45 20H55L53 56H47Z', '#fff') + eye(37, 48) + C(37, 48, 6, 'none', 'stroke="#fff" stroke-width="1.5"') + eye(63, 48) + C(63, 48, 6, 'none', 'stroke="#fff" stroke-width="1.5"') + muzzle('#fff', 66),
    43: C(25, 27, 9, '#8a5530') + C(75, 27, 9, '#8a5530') + head('#a8683a') + eyes() + muzzle('#eac49a') + '<path d="M43 68H57V80H50V70V80H43Z" fill="#fff" stroke="#c9b9a0"/>' + cheeks(),
    44: C(25, 27, 10, '#33303a') + C(75, 27, 10, '#33303a') + head('#f4f2f0') + both('M27 27Q42 22 43 52L36 68Q20 54 27 27Z', '#33303a') + eyes(47, 14) + muzzle('#fff', 63),
    45: head('#65c24a', 31, 27) + [30, 40, 50, 60, 70].map((x) => P(`M${x - 6} 27L${x} 14L${x + 6} 27Z`, '#2f8f3a')).join('') + C(34, 45, 10, '#d9f99d') + C(66, 45, 10, '#d9f99d') + eyes(45, 16) + L('M32 64Q50 76 68 64', '#1f5c27', 2.5) + P('M48 70Q50 88 44 92Q56 92 53 70Z', '#fb7185'),
    46: head('#9fb4c7', 29, 28) + P('M50 24Q40 6 56 10Q52 16 58 14Q56 22 50 24Z', '#e2e8f0') + eyes(43, 13) + P('M38 52Q50 46 62 52Q72 70 58 82Q56 70 46 70Q38 66 38 52Z', '#f2c14e') + P('M58 82Q68 78 64 66Q60 74 54 72Z', '#c2410c'),
    47: L('M36 26L24 6M29 14L16 14M64 26L76 6M71 14L84 14', '#7a4a20', 5) + O(20, 42, 13, 7, '#c6813f', 'transform="rotate(20 20 42)"') + O(80, 42, 13, 7, '#c6813f', 'transform="rotate(-20 80 42)"') + head('#c6813f', 25, 30) + C(44, 29, 2.5, '#fff') + C(56, 29, 2.5, '#fff') + C(50, 35, 2.5, '#fff') + eyes() + muzzle('#f8e1c0', 66) + cheeks(56, 18),
    48: both('M20 42L20 6L45 24Z', '#7b8494') + both('M26 30L26 17L37 25Z', '#f1b7c0') + head('#8d96a6') + P('M20 54Q32 48 50 58Q68 48 80 54Q72 80 50 80Q28 80 20 54Z', '#eef1f5') + eyes(45, 13) + O(50, 60, 6, 4, '#2a1a22') + mouth(68),
    49: O(50, 84, 36, 13, '#3f9e45') + O(50, 74, 27, 11, '#55b84a') + C(50, 45, 26, '#6cc956') + eyes(40, 11) + cheeks(50, 17) + mouth(54) + L('M50 60V70L45 76M50 70L55 76', '#e11d48', 2.6) + [34, 50, 66].map((x) => C(x, 84, 3, '#fde047')).join(''),
    50: both('M28 30Q14 16 28 14Q38 18 38 28Z', '#c99352') + head('#d9a560', 24, 29) + P('M38 24Q44 10 50 20Q58 10 62 24Z', '#9a6a34') + eyes(44, 11) + L('M34 38H43M57 38H66', '#7a5228', 3) + O(50, 66, 20, 15, '#efd09c') + O(43, 61, 2, 3, '#7a5228') + O(57, 61, 2, 3, '#7a5228') + mouth(70),
    51: O(50, 86, 26, 18, '#c2410c') + C(50, 50, 28, '#fff4dc') + C(40, 22, 8, '#e11d48') + C(50, 16, 9, '#e11d48') + C(61, 22, 8, '#e11d48') + eyes(45, 12) + beak('#f59e0b') + O(50, 74, 6, 9, '#e11d48') + cheeks(),
    52: head('#ffd93d', 29, 28) + L('M50 23Q48 10 58 12', '#eab308', 4) + eyes(44, 12) + O(50, 61, 17, 8, '#fb923c') + L('M36 61Q50 66 64 61', '#c2410c', 1.8) + cheeks(56, 22),
    53: [[50, 24], [30, 31], [70, 31], [21, 50], [79, 50], [27, 70], [73, 70], [50, 78]].map(([x, y]) => C(x, y, 15, '#fff', 'stroke="#d9d4cc" stroke-width="1"')).join('') + O(19, 46, 11, 6, '#e8b9a4') + O(81, 46, 11, 6, '#e8b9a4') + O(50, 54, 22, 25, '#f2c9b4') + C(42, 30, 9, '#fff') + C(56, 29, 10, '#fff') + eyes(50, 10) + mouth(66) + cheeks(60, 15),
    54: L('M38 26Q30 4 18 10M62 26Q70 4 82 10', '#b8a27a', 6) + O(18, 48, 15, 7, '#e9e1d3', 'transform="rotate(22 18 48)"') + O(82, 48, 15, 7, '#e9e1d3', 'transform="rotate(-22 82 48)"') + head('#f5efe4', 25, 29) + eyes() + muzzle('#fff', 64) + P('M43 76H57L50 94Z', '#cbbd9f'),
    55: both('M32 56L2 30Q4 54 10 66Q18 58 22 70Q28 64 36 72Z', '#5b3a86') + both('M30 36L28 8L46 28Z', '#7c55ad') + O(50, 55, 27, 29, '#7c55ad') + eyes(48, 11) + mouth(62) + P('M43 63L46 70L49 64ZM51 64L54 70L57 63Z', '#fff') + cheeks(58, 18),
    56: L('M40 28Q34 8 22 10M60 28Q66 8 78 10M32 74L14 82M68 74L86 82M36 86L24 98M64 86L76 98', '#5c2318', 4) + C(22, 10, 5, '#b9452e') + C(78, 10, 5, '#b9452e') + O(50, 84, 19, 16, '#9f3a26') + C(50, 48, 27, '#c4503a') + eyes(45, 11) + mouth(60) + cheeks(56, 17),
    57: C(64, 58, 29, '#c8763a') + L('M64 58Q74 54 72 64Q66 74 54 66Q46 50 62 41Q82 38 86 58', '#8a4a1f', 4) + P('M10 88Q12 56 28 54Q42 56 42 76Q70 88 90 84Q84 94 60 94H20Z', '#a8d977') + L('M22 58L16 34M34 58L40 34', '#8cc25a', 4) + C(16, 32, 6, '#fff') + C(40, 32, 6, '#fff') + C(16, 33, 3, '#1c1426') + C(40, 33, 3, '#1c1426') + L('M22 70Q28 76 34 70', '#2a1a22', 1.8),
    58: both('M30 66Q2 56 4 30Q14 46 20 40Q22 52 30 48Q32 56 38 58Z', '#6b3f22') + O(50, 84, 24, 18, '#6b3f22') + C(50, 47, 28, '#fff') + P('M30 40L45 45M70 40L55 45', 'none') + L('M30 37L44 42M70 37L56 42', '#8a6a4a', 3) + eyes(49, 12) + P('M41 57Q50 52 59 57Q60 70 50 76Q52 66 41 64Z', '#fbbf24')
  };
  const Z = window.ZH_ANIMALS || (window.ZH_ANIMALS = {});
  const dst = typeof ZH_ANIMALS !== 'undefined' ? ZH_ANIMALS : Z;
  Object.entries(A).forEach(([n, body]) => {
    dst['an' + n] = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 100 100">${body}</svg>`);
  });
})();
