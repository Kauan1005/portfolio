// Gato original em SVG, montado por partes para animar cada uma depois.
// cat(pose) devolve o <svg>. Cada pose só move/gira as mesmas partes.
const INK = '#1d2024';        // corpo: grafite um tom acima das superfícies
const EDGE = 'rgba(255,255,255,.22)';
const ACC = '#4ade80';
const AMB = '#f5b454';

const leg = (l, i, far) => `<g class="cat-leg cat-leg--${i}" transform="translate(${l.x} ${l.y}) rotate(${l.r || 0})">
  <rect x="-5" y="-4" width="10" height="${l.len || 34}" rx="5" fill="${far ? '#16181b' : INK}" stroke="${EDGE}" stroke-width="1.2"/></g>`;

function eyes(kind) {
  const glow = 'filter="url(#cat-glow)"';
  const pair = (fn) => `${fn(-9)}${fn(9)}`;
  switch (kind) {
    case 'closed': return pair((x) => `<path d="M${x - 4.5} -1q4.5 3.5 9 0" fill="none" stroke="${ACC}" stroke-width="2" stroke-linecap="round" opacity=".75"/>`);
    case 'squint': return pair((x) => `<path d="M${x - 4.5} 0q4.5 -4 9 0" fill="none" stroke="${ACC}" stroke-width="2.2" stroke-linecap="round" ${glow}/>`);
    case 'wide': return pair((x) => `<circle cx="${x}" cy="-1" r="5.6" fill="${ACC}" ${glow}/><circle cx="${x + 1.2}" cy="-2.2" r="2.6" fill="#052e16"/>`);
    case 'look': return pair((x) => `<ellipse cx="${x}" cy="-1" rx="4.4" ry="5.2" fill="${ACC}" ${glow}/><ellipse cx="${x + 1.6}" cy="-2.6" rx="1.4" ry="3.2" fill="#052e16"/>`);
    default: return pair((x) => `<ellipse cx="${x}" cy="-1" rx="4.4" ry="5.2" fill="${ACC}" ${glow}/><ellipse cx="${x}" cy="-1" rx="1.3" ry="3.6" fill="#052e16"/>`);
  }
}

function head(h) {
  const earsUp = '<path d="M-20 -7-16-33-3-17z"/><path d="M3-17 16-33 20-7z"/>';
  const earsBack = '<path d="M-22-3-31-21-8-15z"/><path d="M8-15 31-21 22-3z"/>';
  const inUp = '<path d="M-16-12-14-26-7-17z"/><path d="M7-17 14-26 16-12z"/>';
  const inBack = '<path d="M-20-7-25-17-11-14z"/><path d="M11-14 25-17 20-7z"/>';
  const back = h.ears === 'back';
  return `<g class="cat-head" transform="translate(${h.x} ${h.y}) rotate(${h.r || 0})">
    <g class="cat-ears" fill="${INK}" stroke="${EDGE}" stroke-width="1.2" stroke-linejoin="round">${back ? earsBack : earsUp}</g>
    <g fill="${ACC}" opacity=".18">${back ? inBack : inUp}</g>
    <ellipse rx="24" ry="20" fill="${INK}" stroke="${EDGE}" stroke-width="1.2"/>
    <g class="cat-eyes">${eyes(h.eyes)}</g>
    <path d="M-2.4 6.5h4.8l-2.4 2.8z" fill="${AMB}"/>
    <g stroke="rgba(255,255,255,.22)" stroke-width="1" stroke-linecap="round"><path d="M-9 9-27 7M-9 11-26 14M9 9 27 7M9 11 26 14"/></g>
  </g>`;
}

function cat(p, { id = 'cat', size = 220, extra = '' } = {}) {
  const legs = p.legs || [];
  return `<svg class="cat" viewBox="0 0 220 160" width="${size}" height="${Math.round(size * 160 / 220)}" role="img" aria-label="${p.label || 'gato'}">
  <defs><filter id="cat-glow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
  <ellipse class="cat-shadow" cx="${p.shadow?.x ?? 104}" cy="146" rx="${p.shadow?.rx ?? 58}" ry="5" fill="rgba(0,0,0,.55)"/>
  <g class="cat-all" transform="translate(${p.dx || 0} ${p.dy || 0})">
    <path class="cat-tail" d="${p.tail}" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
    <path d="${p.tail}" fill="none" stroke="${EDGE}" stroke-width="10" stroke-linecap="round" opacity=".0"/>
    ${legs[1] ? leg(legs[1], 2, true) : ''}${legs[3] ? leg(legs[3], 4, true) : ''}
    <g class="cat-body" transform="translate(${p.body.x} ${p.body.y}) rotate(${p.body.r || 0})"><ellipse rx="${p.body.rx || 44}" ry="${p.body.ry || 24}" fill="${INK}" stroke="${EDGE}" stroke-width="1.2"/></g>
    ${legs[0] ? leg(legs[0], 1) : ''}${legs[2] ? leg(legs[2], 3) : ''}
    ${p.paws ? p.paws.map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="5.5" fill="${INK}" stroke="${EDGE}" stroke-width="1.2"/>`).join('') : ''}
    ${head(p.head)}
  </g>
  ${extra}
</svg>`;
}

const TAIL_UP = 'M60 92c-22-2-30-24-20-46';
const POSES = {
  parado: {
    label: 'gato parado, de pé, rabo erguido',
    body: { x: 100, y: 96 }, head: { x: 142, y: 64, eyes: 'open' }, tail: TAIL_UP,
    legs: [{ x: 74, y: 108 }, { x: 86, y: 110 }, { x: 116, y: 110 }, { x: 128, y: 108 }],
  },
  andando: {
    label: 'gato andando, patas em passada',
    body: { x: 100, y: 98, r: 2 }, head: { x: 144, y: 70, r: 4, eyes: 'open' }, tail: 'M60 95c-20 3-34-6-42-22',
    legs: [{ x: 74, y: 110, r: 22 }, { x: 86, y: 112, r: -16 }, { x: 116, y: 112, r: -22 }, { x: 128, y: 110, r: 16 }],
  },
  curioso: {
    label: 'gato curioso, cabeça inclinada, olhando para cima',
    body: { x: 100, y: 96 }, head: { x: 142, y: 62, r: -16, eyes: 'look' }, tail: 'M60 92c-16-6-18-32-2-42 11-7 23 3 14 13',
    legs: [{ x: 74, y: 108 }, { x: 86, y: 110 }, { x: 116, y: 110 }, { x: 128, y: 108 }],
  },
  dormindo: {
    label: 'gato dormindo, enrolado, olhos fechados',
    body: { x: 104, y: 124, rx: 52, ry: 19 }, head: { x: 150, y: 120, r: 12, eyes: 'closed' },
    tail: 'M56 128c-6 12 12 17 42 17s46-3 54-8', paws: [[128, 138], [142, 140]], shadow: { x: 106, rx: 66 },
  },
  espreguicando: {
    label: 'gato se espreguiçando, peito baixo, traseiro alto',
    body: { x: 92, y: 102, r: -15 }, head: { x: 132, y: 110, r: 10, eyes: 'squint' }, tail: 'M52 84c-8-24 2-46 20-54',
    legs: [{ x: 64, y: 98, len: 44 }, { x: 76, y: 102, len: 40 }, { x: 128, y: 128, r: -84, len: 62 }, { x: 132, y: 134, r: -86, len: 66 }],
  },
  clique: {
    label: 'gato reagindo ao clique, pulando com olhos arregalados',
    dy: -26, body: { x: 100, y: 96, r: -6 }, head: { x: 142, y: 62, r: -6, ears: 'back', eyes: 'wide' }, tail: 'M60 92c-20-12-24-34-12-50',
    legs: [{ x: 74, y: 108, r: 38, len: 28 }, { x: 86, y: 110, r: 30, len: 28 }, { x: 116, y: 110, r: -34, len: 28 }, { x: 128, y: 108, r: -40, len: 28 }],
    shadow: { x: 104, rx: 40 },
  },
};

module.exports = { cat, POSES };
