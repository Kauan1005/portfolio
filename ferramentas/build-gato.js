// Gera direcao-visual/gato/estados.html com os 6 estados e a comparação de técnicas.
const fs = require('fs');
const path = require('path');
const { cat, POSES } = require('./cat-svg');
const OUT = path.join(__dirname, '..', 'direcao-visual', 'gato');
fs.mkdirSync(OUT, { recursive: true });

const zzz = '<g font-family="JetBrains Mono, monospace" fill="#4ade80" opacity=".8"><text x="176" y="96" font-size="15">z</text><text x="190" y="78" font-size="12" opacity=".7">z</text><text x="201" y="63" font-size="9" opacity=".5">z</text></g>';
const burst = '<g stroke="#f5b454" stroke-width="2.4" stroke-linecap="round"><path d="M168 18l8-8M180 34h11M164 8V-2" transform="translate(0 6)"/><path d="M46 30l-8-8M34 44h-10" /></g>';
const motion = '<g stroke="rgba(255,255,255,.25)" stroke-width="2" stroke-linecap="round"><path d="M14 84h20M8 100h18M16 116h14"/></g>';

const states = [
  ['parado', 'Parado', 'Fica de pé e pisca de vez em quando. A cabeça acompanha o cursor.', ''],
  ['andando', 'Andando', 'Atravessa a página entre seções sem cobrir texto nem botões.', motion],
  ['curioso', 'Curioso', 'Inclina a cabeça quando o cursor chega perto ou para em cima de um card.', ''],
  ['dormindo', 'Dormindo', 'Depois de cerca de 20 s sem interação, deita e dorme. Acorda com o scroll ou o mouse.', zzz],
  ['espreguicando', 'Espreguiçando', 'Ao acordar, espreguiça antes de voltar a andar.', ''],
  ['clique', 'Reagindo ao clique', 'Dá um pulinho com olhos arregalados e orelhas para trás.', burst],
];

const html = `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Gato · estados</title>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../tokens.css">
<style>
  body { padding: 64px 0 96px; }
  .wrap { width: min(100% - 48px, 1200px); margin-inline: auto; }
  h1 { font: 600 40px/1.1 var(--font-sans); letter-spacing: -.03em; margin: 12px 0 8px; }
  .intro { color: var(--muted); max-width: 70ch; margin: 0 0 40px; }
  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
  .st { background: var(--surface-1); border: 1px solid var(--line); border-radius: 28px; padding: 20px 20px 24px; }
  .stage { background: radial-gradient(120% 90% at 50% 100%, #121417, #0b0c0e); border: 1px solid var(--line); border-radius: 20px; display: grid; place-items: center; height: 230px; overflow: hidden; }
  .stage svg { width: 300px; height: auto; overflow: visible; }
  .st h2 { font: 600 19px/1.3 var(--font-sans); margin: 18px 0 6px; letter-spacing: -.01em; }
  .st p { color: var(--muted); font-size: 14.5px; margin: 0; }
  .st .label b { color: var(--accent); }
  .parts { margin-top: 40px; display: grid; grid-template-columns: 360px 1fr; gap: 24px; align-items: center; }
  .parts ul { margin: 0; padding-left: 18px; color: var(--muted); font-size: 14.5px; line-height: 1.8; }
  .parts code { font-family: var(--font-mono); color: var(--accent); font-size: 13px; }
</style></head>
<body><div class="wrap">
  <span class="label"><b>$</b> cat ./gato --estados</span>
  <h1>O gato: 6 estados</h1>
  <p class="intro">Desenho original, montado por partes (corpo, cabeça, orelhas, patas, rabo, olhos). Os olhos brilham no verde de acento. Cada estado reaproveita as mesmas partes, só que movidas e giradas, o que permite animar a transição entre eles.</p>
  <div class="grid">
    ${states.map(([k, t, d, extra], i) => `<article class="st"><div class="stage">${cat(POSES[k], { extra })}</div><h2>${t}</h2><span class="label"><b>0${i + 1}</b> · estado ${k}</span><p style="margin-top:8px">${d}</p></article>`).join('\n    ')}
  </div>
  <div class="parts st">
    <div class="stage" style="height:260px">${cat(POSES.parado)}</div>
    <ul>
      <li><code>.cat-head</code>: gira para seguir o cursor (até ±18°)</li>
      <li><code>.cat-eyes</code>: piscar (escala vertical), olhar e brilho verde</li>
      <li><code>.cat-ears</code>: em pé ou para trás (susto, clique)</li>
      <li><code>.cat-leg--1…4</code>: passada alternada ao andar</li>
      <li><code>.cat-tail</code>: balanço lento parado, ponto de interrogação quando curioso</li>
      <li><code>.cat-body</code> e <code>.cat-shadow</code>: respiração, pulo e sombra que diminui no ar</li>
    </ul>
  </div>
</div></body></html>`;
fs.writeFileSync(path.join(OUT, 'estados.html'), html);
console.log('ok');
