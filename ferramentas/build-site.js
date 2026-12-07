// Gera o portfólio em PT (index.html) e EN (en.html) a partir de um único modelo.
// Uso: node build-site.js
const fs = require('fs');
const path = require('path');

const SITE = path.join(__dirname, '..', 'portfolio');
const CV_DIR = path.join(__dirname, '..', 'curriculo');

const EMAIL = 'kauanribalmeida@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/kauan-ribeiro';
const GITHUB = 'https://github.com/Kauan1005';
const T_SITE = 'https://tonsorium.netlify.app';
const T_CODE = 'https://github.com/Kauan1005/tonsorium-admin';
const A_SITE = 'https://acrilife.com.br';

const ext = 'target="_blank" rel="noopener noreferrer"';
const arrow = '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';
const icon = (id, alt, size = 24) => `<img class="ic ic-${size}" src="assets/icons/${id}.svg" alt="${alt}" width="${size}" height="${size}" loading="lazy">`;
const DB_GLYPH = '<svg class="ic ic-svg ic-24" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg>';

const L = {
  pt: {
    lang: 'pt-BR', file: 'index.html', other: 'en.html', otherLabel: 'English', otherLang: 'en',
    title: 'Kauan Ribeiro Almeida: desenvolvedor júnior de automação e IA',
    desc: 'Desenvolvedor júnior em Osasco, SP. Automação de dados com KNIME, SQL e Python, integração de APIs e sistemas web com Supabase e React.',
    nav: ['Projetos', 'Automação', 'Habilidades', 'Experiência'],
    main: 'Enviar e-mail',
    mailSubject: 'Vaga júnior de automação e IA',
    cv: 'Baixar currículo',
    cvFile: 'cv/Kauan-Ribeiro-Almeida-CV-PT.pdf',
    menu: 'Menu',
    kicker: 'Osasco, SP · aberto a vagas júnior, remoto ou híbrido',
    h1: 'Desenvolvedor júnior de automação e IA',
    lead: 'Fluxos em KNIME, SQL e Python que disparam campanhas por API todo dia útil, e dois sistemas web entregues com Supabase e React.',
    heroAlt: 'Tela de agendamento do Tonsorium: escolha de serviço, barbeiro, dia e horário livre',
    floatRow: ['Tonsorium', 'no ar'],
    floatTitle: 'Agenda em tempo real, 61 testes de segurança',
    t: {
      h2: 'Tonsorium, agenda online para barbearia.', h2m: 'Freelance, 2026.',
      rows: [
        ['Problema', 'O dono dependia de agenda manual e de um site estático que não conseguia atualizar.'],
        ['Solução', 'Site com agendamento em tempo real e painel com 3 perfis de acesso para dono e barbeiros.'],
        ['Stack', 'React, TypeScript, Supabase, Edge Functions e GitHub Actions.'],
        ['Resultado', '21 tabelas com RLS, login com 2FA e 61 testes automatizados. Entregue e em implantação.'],
      ],
      site: 'Abrir o site', code: 'Ver o código no GitHub',
      alt: 'Lista de serviços e preços do site Tonsorium',
    },
    a: {
      h2: 'Acrilife, catálogo de produtos em acrílico.', h2m: 'Negócio familiar, 2025.',
      line: 'Catálogo com orçamento pelo WhatsApp e painel em que os donos cadastram produtos sem código. JavaScript, Supabase e Netlify.',
      site: 'Abrir o site',
      alt1: 'Página inicial do site Acrilife',
      alt2: 'Galeria de produtos com filtro por categoria no site Acrilife',
    },
    k: {
      h2: 'Automação de cobrança na ML Gomes.', h2m: 'Desde 09/2026.',
      rows: [
        ['5 fluxos KNIME', 'Cerca de 1.700 nós: extração em SQL Server, limpeza de CPF, CNPJ e telefone, segmentação por atraso.'],
        ['Disparo por API REST', 'Campanhas de WhatsApp e RCS criadas e enviadas por API, sem upload manual.'],
        ['Trava em T-SQL', 'Bloqueia contato repetido no momento do envio e registra o motivo.'],
        ['Relatório em Python', 'Painel de custo e economia por canal, gerado todo dia útil às 9h.'],
      ],
      dgAlt: 'A base do SQL Server passa pelos fluxos KNIME e sai em três canais: WhatsApp, RCS e o relatório diário em Excel.',
      dg: { in: 'SQL Server', inSub: 'Base do dia', core: 'KNIME', l1: 'WhatsApp', l1s: 'API', l2: 'RCS', l2s: 'API', l3: 'Relatório', l3s: 'Python' },
    },
    s: {
      h2: 'Ferramentas do dia a dia.', h2m: 'E os 61 testes do Tonsorium.',
      g1: 'No trabalho', g2: 'Nos projetos',
      tools: [
        ['knime', 'KNIME', 'ETL e disparos', 0],
        ['db', 'SQL Server', 'Consultas em T-SQL', 0],
        ['python', 'Python', 'Relatórios diários', 0],
        ['whatsapp', 'APIs REST', 'WhatsApp e RCS', 0],
        ['claude-code', 'Claude Code', 'IA no desenvolvimento', 0],
        ['supabase', 'Supabase', 'Banco, login e arquivos', 1],
        ['postgres', 'PostgreSQL', 'RLS, triggers e funções', 1],
        ['react', 'React', 'Painel do Tonsorium', 1],
        ['typescript', 'TypeScript', 'Tipagem estrita', 1],
        ['github-actions', 'GitHub Actions', 'Backup diário do banco', 1],
      ],
    },
    e: {
      h2: 'Experiência e formação.', h2m: 'Do atendimento à automação.',
      rows: [
        ['Assistente de Planejamento', 'ML Gomes · automação de dados e disparos por API', '09/2026 – atual'],
        ['Operador de Atendimento', 'ML Gomes · negociação com clientes e registro em sistema', '09/2024 – 09/2026'],
        ['Jovem Aprendiz', 'Siry Global · controle de estoque e relatórios em Excel', '07/2024 – 09/2024'],
        ['Análise e Desenvolvimento de Sistemas', 'UNIFIEO · tecnólogo', '06/2026'],
        ['Idiomas', 'Português nativo · inglês intermediário, leitura técnica', ''],
      ],
      cvLink: 'Baixar o currículo completo em PDF',
      cvAlt: 'Primeira página do currículo de Kauan Ribeiro Almeida',
      cvTitle: 'Currículo, 1 página',
    },
    c: {
      h2: 'Vamos conversar sobre a sua vaga',
      line: 'Busco vaga júnior em automação, dados ou IA, remota ou híbrida na Grande São Paulo.',
      lede: 'Automação, dados e sistemas web.',
      also: 'Também estou no', and: 'e no',
      cols: { p: 'Projetos', w: 'Trabalho', c: 'Contato', cv: 'Currículo' },
      cvPt: 'PDF em português', cvEn: 'PDF em inglês',
      legal: 'Nomes e logos de produtos são marcas de seus donos.',
    },
  },
  en: {
    lang: 'en', file: 'en.html', other: 'index.html', otherLabel: 'Português', otherLang: 'pt-BR',
    title: 'Kauan Ribeiro Almeida: junior developer for automation and AI',
    desc: 'Junior developer in Osasco, Brazil. Data automation with KNIME, SQL and Python, API integration and web systems with Supabase and React.',
    nav: ['Projects', 'Automation', 'Skills', 'Experience'],
    main: 'Send an email',
    mailSubject: 'Junior automation and AI role',
    cv: 'Download CV',
    cvFile: 'cv/Kauan-Ribeiro-Almeida-CV-EN.pdf',
    menu: 'Menu',
    kicker: 'Osasco, Brazil · open to junior roles, remote or hybrid',
    h1: 'Junior developer for automation and AI',
    lead: 'KNIME, SQL and Python workflows that send campaigns through APIs every business day, and two web systems delivered with Supabase and React.',
    heroAlt: 'Tonsorium booking screen: pick a service, a barber, a day and a free time slot',
    floatRow: ['Tonsorium', 'live'],
    floatTitle: 'Real-time booking, 61 security tests',
    t: {
      h2: 'Tonsorium, online booking for a barbershop.', h2m: 'Freelance, 2026.',
      rows: [
        ['Problem', 'The owner relied on a paper schedule and a static site he could not update.'],
        ['Solution', 'A site with real-time booking and an admin panel with 3 access roles for the owner and barbers.'],
        ['Stack', 'React, TypeScript, Supabase, Edge Functions and GitHub Actions.'],
        ['Result', '21 tables with RLS, 2FA login and 61 automated tests. Delivered and being rolled out.'],
      ],
      site: 'Open the site', code: 'See the code on GitHub',
      alt: 'Tonsorium services and prices list',
    },
    a: {
      h2: 'Acrilife, a catalogue of acrylic products.', h2m: 'Family business, 2025.',
      line: 'A catalogue with WhatsApp quote requests and a panel where the owners add products without code. JavaScript, Supabase and Netlify.',
      site: 'Open the site',
      alt1: 'Acrilife home page',
      alt2: 'Acrilife product gallery with category filter',
    },
    k: {
      h2: 'Collection automation at ML Gomes.', h2m: 'Since 09/2026.',
      rows: [
        ['5 KNIME workflows', 'About 1,700 nodes: SQL Server extraction, ID and phone cleansing, segmentation by days past due.'],
        ['REST API delivery', 'WhatsApp and RCS campaigns created and sent through APIs, with no manual upload.'],
        ['T-SQL guard', 'Blocks repeat contacts at send time and logs the reason.'],
        ['Python report', 'Cost and savings dashboard per channel, generated every business day at 9 a.m.'],
      ],
      dgAlt: 'The SQL Server base goes through the KNIME workflows and out to three channels: WhatsApp, RCS and the daily Excel report.',
      dg: { in: 'SQL Server', inSub: 'Daily base', core: 'KNIME', l1: 'WhatsApp', l1s: 'API', l2: 'RCS', l2s: 'API', l3: 'Report', l3s: 'Python' },
    },
    s: {
      h2: 'Everyday tools.', h2m: 'And the 61 Tonsorium tests.',
      g1: 'At work', g2: 'In projects',
      tools: [
        ['knime', 'KNIME', 'ETL and campaigns', 0],
        ['db', 'SQL Server', 'T-SQL queries', 0],
        ['python', 'Python', 'Daily reports', 0],
        ['whatsapp', 'REST APIs', 'WhatsApp and RCS', 0],
        ['claude-code', 'Claude Code', 'AI-assisted coding', 0],
        ['supabase', 'Supabase', 'Database, auth, storage', 1],
        ['postgres', 'PostgreSQL', 'RLS, triggers, functions', 1],
        ['react', 'React', 'Tonsorium admin panel', 1],
        ['typescript', 'TypeScript', 'Strict typing', 1],
        ['github-actions', 'GitHub Actions', 'Daily database backup', 1],
      ],
    },
    e: {
      h2: 'Experience and education.', h2m: 'From customer service to automation.',
      rows: [
        ['Planning Assistant', 'ML Gomes · data automation and API campaigns', '09/2026 – present'],
        ['Customer Service Agent', 'ML Gomes · customer negotiation and system records', '09/2024 – 09/2026'],
        ['Apprentice', 'Siry Global · inventory control and Excel reports', '07/2024 – 09/2024'],
        ['Systems Analysis and Development', 'UNIFIEO · associate degree', '06/2026'],
        ['Languages', 'Portuguese native · English intermediate, technical reading', ''],
      ],
      cvLink: 'Download the full CV as PDF',
      cvAlt: 'First page of Kauan Ribeiro Almeida’s CV',
      cvTitle: 'CV, one page',
    },
    c: {
      h2: 'Let’s talk about your opening',
      line: 'I am looking for a junior role in automation, data or AI, remote or hybrid in Greater São Paulo.',
      lede: 'Automation, data and web systems.',
      also: 'You can also find me on', and: 'and',
      cols: { p: 'Projects', w: 'Work', c: 'Contact', cv: 'CV' },
      cvPt: 'PDF in Portuguese', cvEn: 'PDF in English',
      legal: 'Product names and logos are trademarks of their owners.',
    },
  },
};


// Terminal: saída real de `npm run test:db` do Tonsorium (61 ok, 0 falhas, 3,23 s medidos em 09/11/2026).
const TERMINAL = (c) => {
  const en = c.lang === 'en';
  const tick = '<svg class="ui-term__tick" viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.4 2.8 2.8 6.2-6.4"/></svg>';
  const step = (t) => `<div class="ui-term__ln ui-term__log" data-term-out data-term-step>${tick}<span class="ui-term__path">${t}</span><span class="ui-term__n">RLS</span><span class="ui-term__t">ok</span></div>`;
  return `<div class="ui ui-panel ui-term" data-ui="terminal-run" role="img" aria-label="${en ? 'Tonsorium database tests: 61 passed, 0 failed, in 3.23 seconds' : 'Testes do banco do Tonsorium: 61 ok, 0 falhas, em 3,23 segundos'}">
  <div class="ui-term__head">
    <span class="ui-dots" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="ui-term__title">tonsorium/admin</span>
    <span class="ui-meta">bash</span>
    <span class="ui-spacer"></span>
    <span class="ui-chip ui-chip--plain ui-term__branch"><svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="3.5" r="1.5"/><circle cx="5" cy="12.5" r="1.5"/><circle cx="11" cy="5.5" r="1.5"/><path d="M5 5v6M11 7c0 2.6-6 1.8-6 4"/></svg>main</span>
  </div>
  <div class="ui-term__screen" data-term-screen>
    <div class="ui-term__track" data-term-track>
      <div class="ui-term__ln ui-term__cmd"><span class="ui-term__cwd">~/<span class="ui-term__up">tonsorium/</span>admin</span><span class="ui-term__sig">$</span><span class="ui-term__typed" data-term-cmd>npm run test:db</span></div>
      <div class="ui-term__ln ui-term__meter" data-term-out data-term-meter><span class="ui-term__bar" style="--p:1"><i></i></span><span class="ui-term__count" data-term-count>4 ${en ? 'of' : 'de'} 4 ${en ? 'groups' : 'grupos'}</span></div>
      ${step('horário sobreposto recusado')}
      ${step('cliente não vê a agenda')}
      ${step('admin sem 2FA não é admin')}
      ${step('barbeiro vê só a sua agenda')}
      <div class="ui-term__ln ui-term__gap" data-term-out aria-hidden="true"></div>
      <div class="ui-term__ln ui-term__sum" data-term-out><span class="ui-term__key">${en ? 'Tests' : 'Testes'}</span><span class="ui-term__val">61 ok</span><span class="ui-term__dim">(61)</span></div>
      <div class="ui-term__ln ui-term__sum" data-term-out><span class="ui-term__key">${en ? 'Failures' : 'Falhas'}</span><span class="ui-term__val">0</span></div>
      <div class="ui-term__ln ui-term__done" data-term-out data-term-done><span class="ui-term__ok"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.3 2.4 2.4 4.6-5"/></svg></span><b>${en ? 'Done' : 'Concluído'}</b><span class="ui-term__dim">${en ? 'in 3.23s' : 'em 3,23s'}</span></div>
      <div class="ui-term__ln ui-term__cmd" data-term-next><span class="ui-term__cwd">~/<span class="ui-term__up">tonsorium/</span>admin</span><span class="ui-term__sig">$</span><span class="ui-term__typed"></span><i class="ui-term__caret" aria-hidden="true"></i></div>
    </div>
  </div>
</div>`;
};


// Gatinho original em SVG: cabeça e olhos seguem o cursor, pisca, mexe o rabo (kauan-motion.js).
const CAT = (c) => `<div class="km-cat" aria-hidden="true" title="${c.lang === 'en' ? 'Click the cat' : 'Clique no gato'}">
  <svg viewBox="0 0 160 140" width="160" height="140" focusable="false">
    <g class="km-cat__tail"><path d="M112 124c16 2 30-6 34-22 3-12-2-24-12-28" fill="none" stroke="var(--ink)" stroke-width="9" stroke-linecap="round"/></g>
    <path class="km-cat__body" d="M44 132c-6-30 6-58 36-58s42 28 36 58z" fill="var(--ink)"/>
    <ellipse cx="64" cy="132" rx="11" ry="6" fill="var(--ink)"/>
    <ellipse cx="96" cy="132" rx="11" ry="6" fill="var(--ink)"/>
    <g class="km-cat__head">
      <path d="M50 40 46 10l26 20zM110 40l4-30-26 20z" fill="var(--ink)"/>
      <path d="M53 34 51 18l12 10zM107 34l2-16-12 10z" fill="var(--accent)" opacity=".55"/>
      <ellipse cx="80" cy="50" rx="36" ry="30" fill="var(--ink)"/>
      <g class="km-cat__eyes">
        <ellipse cx="66" cy="48" rx="8" ry="9" fill="var(--bg)"/>
        <ellipse cx="94" cy="48" rx="8" ry="9" fill="var(--bg)"/>
        <g class="km-cat__pupils">
          <circle cx="66" cy="49" r="4.5" fill="var(--accent)"/><circle cx="66" cy="49" r="2.2" fill="var(--ink)"/>
          <circle cx="94" cy="49" r="4.5" fill="var(--accent)"/><circle cx="94" cy="49" r="2.2" fill="var(--ink)"/>
        </g>
        <g class="km-cat__lids"><rect x="56" y="38" width="20" height="20" fill="var(--ink)"/><rect x="84" y="38" width="20" height="20" fill="var(--ink)"/></g>
      </g>
      <path d="M77 60h6l-3 4z" fill="var(--accent)"/>
      <path d="M80 64c-2 3-6 3-7 1M80 64c2 3 6 3 7 1" fill="none" stroke="var(--bg)" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>
      <path d="M56 60 38 57M56 64 39 66M104 60l18-3M104 64l17 2" stroke="var(--bg)" stroke-width="1.2" stroke-linecap="round" opacity=".55"/>
    </g>
  </svg>
</div>`;

const ids = ['tonsorium', 'automacao', 'habilidades', 'experiencia'];

function diagram(k) {
  const spec = {
    layout: 'lanes', alt: k.dgAlt, ground: 'none', motion: { cycle: 3.2 },
    input: { label: k.dg.in, icon: 'ui:database', sub: k.dg.inSub },
    core: { label: k.dg.core, icon: 'knime' },
    lanes: [
      { label: k.dg.l1, icon: 'whatsapp', done: true, sub: k.dg.l1s },
      { label: k.dg.l2, icon: 'ui:message-square', done: true, sub: k.dg.l2s },
      { label: k.dg.l3, icon: 'xlsx', done: true, sub: k.dg.l3s },
    ],
  };
  return `<div class="dg" data-diagram><script type="application/json">${JSON.stringify(spec)}</script></div>`;
}

function page(c) {
  const mail = `mailto:${EMAIL}?subject=${encodeURIComponent(c.mailSubject)}`;
  const navLinks = c.nav.map((w, i) => `<div class="nav__item"><a class="nav__link" href="#${ids[i]}">${w}</a></div>`).join('\n      ');
  const rows = (list) => list.map(([n, p]) => `<li><span class="rows__name">${n}</span><p>${p}</p></li>`).join('\n            ');

  return `<!doctype html>
<html lang="${c.lang}" data-type="service" data-radius="soft" data-buttons="block" data-motion>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${c.title}</title>
<meta name="description" content="${c.desc}">
<meta name="site-kind" content="other">
<meta name="page-type" content="service">
<meta name="theme-color" content="#dedad3">
<meta property="og:type" content="website">
<meta property="og:title" content="${c.title}">
<meta property="og:description" content="${c.desc}">
<meta property="og:image" content="img/tonsorium-servicos-1256.webp">
<link rel="alternate" hreflang="${c.otherLang}" href="${c.other}">
<link rel="alternate" hreflang="${c.lang}" href="${c.file}">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<script>if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('km')</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400..700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/system.css">
<link rel="stylesheet" href="assets/ui/cards.css">
<link rel="stylesheet" href="assets/motion/motion.css">
<link rel="stylesheet" href="assets/layout/layout.css">
<link rel="stylesheet" href="assets/icons/icon.css">
<link rel="stylesheet" href="assets/diagrams/diagram.css">
<link rel="stylesheet" href="assets/ui/base.css">
<link rel="stylesheet" href="assets/ui/terminal-run/fragment.css">
<link rel="stylesheet" href="assets/kauan-motion.css">
<style>
:root {
  --p-bg: #dedad3; --p-surface: #d3cec6; --p-ink: #0a0a0a; --p-muted: #55514c;
  --p-accent: #256f82; --p-accent-ink: #ffffff; --p-action: #256f82; --p-action-ink: #ffffff;
  --p-inv-bg: #0a0a0a; --p-inv-surface: #151515; --p-inv-ink: #dedad3; --p-inv-muted: #84827e;
  --p-inv-accent: #256f82; --p-inv-accent-ink: #ffffff; --p-inv-action: #256f82; --p-inv-action-ink: #ffffff;
  --font-display: "Host Grotesk", system-ui, sans-serif;
  --font-text: "Host Grotesk", system-ui, sans-serif;
  --display-weight: 400;
  --display-tracking: -0.035em;
  --display-tracking-xl: -0.04em;
}
</style>
<style>
  /* page CSS: only inside visuals */
  .shot { aspect-ratio: 4 / 3; }
  .shot > img { width: 100%; height: 100%; object-fit: cover; object-position: top center; display: block; }
  .proj-links { display: flex; flex-wrap: wrap; gap: var(--s-3) var(--s-6); margin-top: var(--s-6); }
  .proj-links .link { display: inline-flex; align-items: center; gap: var(--s-2); min-height: 44px; }
  .proj-links .ic-svg { width: 16px; height: 16px; }
  .tools > li { padding-block: var(--s-3); align-items: center; }
  .tools .rows__value { display: flex; align-items: center; justify-content: flex-end; width: 24px; }
  .tools .rows__value > img { width: 24px; height: 24px; object-fit: contain; }
  .dg-panel, .term-panel { align-self: stretch; }
  .shot picture { display: contents; }
  .tool-meta { font-weight: 400; }
  .term-panel { background: var(--surface); }
  .dg-panel { min-height: 420px; display: grid; }
  .term-panel { min-height: 420px; }
  #acrilife .shot, #experiencia .tile__media { aspect-ratio: 3 / 2; }
  @media (min-width: 640px) and (max-width: 1023px) {
    #acrilife .shot { aspect-ratio: 4 / 5; }
    .dg-panel, .term-panel { min-height: 520px; }
    #tonsorium .shot { aspect-ratio: 4 / 5; }
    .split-tab .section-head .muted { display: none; }
    .split-tab .rows > li { padding-block: var(--s-3); }
    #experiencia .tile__media { aspect-ratio: 4 / 5; }
  }
  @media (min-width: 1024px) {
    .hero--split .hero__text { align-self: stretch; display: flex; flex-direction: column; }
    .hero__text > .km-cat { margin-top: auto; }
  }
  @media (min-width: 720px) and (max-width: 1023px) {
    .split-tab > .span-6 { grid-column: auto / span 6; }
    .split-tab > .span-6.start-7 { grid-column: 7 / span 6; }
  }
  @media (max-width: 639px) {
    .tool-meta { display: none; }
    .g2m .shot, .g2m .tile__media { aspect-ratio: 4 / 5; }
    .g2m .rows > li { padding-block: var(--s-2); }
    .g2m .section-head .muted { display: none; }
    #acrilife .shot { aspect-ratio: 4 / 3; }
    #experiencia .tile__media { aspect-ratio: 1 / 1; }
    .g2m .dg-panel, .g2m .term-panel { min-height: 0; }
  }
  .exp-rows .rows__value { color: var(--muted); }
  @media (max-width: 639px) { .hide-phone { display: none; } .proj-links { flex-direction: column; gap: 0; } }
  @media (min-width: 1024px) and (max-width: 1199px) { .nav__name { display: none; } }
  .lang-switch, .nav__logo { min-height: 44px; display: inline-flex; align-items: center; }
</style>
</head>
<body>
<!-- type: service (portfólio pessoal: a pessoa é contratada)
     deal: hero split (re-dealt: no photograph, the material is UI screenshots), nav nav-split,
     close close-type, footer footer-dark (re-dealt: footer-visit needs a door), rhythm surface-pairs,
     buttons block, mark arc, palette putty-black-teal, type host -->
<header class="nav nav--split">
  <div class="wrap nav__bar">
    <a class="nav__logo" href="#top" aria-label="Kauan Almeida"><span class="mark" data-mark="arc" aria-hidden="true"></span><span class="nav__name">Kauan Almeida</span></a>
    <nav class="nav__links" aria-label="${c.lang === 'en' ? 'Main' : 'Principal'}">
      ${navLinks}
    </nav>
    <div class="nav__actions">
      <a class="nav__link lang-switch" href="${c.other}" hreflang="${c.otherLang}" lang="${c.otherLang}">${c.otherLabel}</a>
      <a class="btn btn--primary" href="${mail}">${c.main}</a>
    </div>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-label="${c.menu}">
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
    </button>
  </div>
</header>

<main id="top">
  <section class="hero hero--split" aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text grid hero__grid">
      <div class="hero__text span-6">
        <p class="t-small muted">${c.kicker}</p>
        <h1 id="hero-h">${c.h1}</h1>
        <p class="hero__lead">${c.lead}</p>
        <div class="btn-row"><a class="btn btn--primary" href="${mail}">${c.main}${arrow}</a><a class="btn btn--secondary" href="${c.cvFile}" download>${c.cv}</a></div>
        ${CAT(c)}
      </div>
      <div class="hero__media span-6 start-7">
        <img src="img/tonsorium-agendamento-1256.webp" srcset="img/tonsorium-agendamento-640.webp 640w, img/tonsorium-agendamento-1256.webp 1256w" sizes="(min-width: 1024px) 628px, 100vw" width="1256" height="1431" alt="${c.heroAlt}" style="--ly-pos: 50% 20%" fetchpriority="high" data-source="client" data-subject="Tonsorium booking">
        <div class="ly-float">
          <div class="ly-float__row"><span class="ly-live">${c.floatRow[0]}</span><span>${c.floatRow[1]}</span></div>
          <div class="ly-float__title">${c.floatTitle}</div>
        </div>
      </div>
    </div></div>
  </section>

  <section class="section g2m" id="tonsorium" aria-labelledby="tonsorium-h">
    <div class="wrap grid split-tab">
      <div class="span-6 group">
          <div class="section-head"><h2 id="tonsorium-h">${c.t.h2} <span class="muted">${c.t.h2m}</span></h2></div>
          <ul class="rows">
            ${rows(c.t.rows)}
          </ul>
          <div class="proj-links">
            <a class="link" href="${T_SITE}" ${ext}>${c.t.site}</a>
            <a class="link" href="${T_CODE}" ${ext}>${c.t.code}</a>
          </div>
        </div>
        <a class="frame frame--photo shot span-6 start-7" href="${T_SITE}" ${ext} aria-label="${c.t.site}: Tonsorium">
          <picture><source media="(max-width: 639px)" srcset="img/tonsorium-mobile-400.webp 400w, img/tonsorium-mobile-780.webp 780w" sizes="100vw"><img class="frame__img" src="img/tonsorium-servicos-1256.webp" srcset="img/tonsorium-servicos-640.webp 640w, img/tonsorium-servicos-1256.webp 1256w" sizes="(min-width: 1024px) 628px, 100vw" width="1256" height="942" alt="${c.t.alt}" loading="lazy" data-source="client" data-subject="Tonsorium services"></picture>
        </a>
    </div>
  </section>

  <section class="section ground-surface" id="acrilife" aria-labelledby="acrilife-h">
    <div class="wrap">
      <div class="section-head">
        <h2 id="acrilife-h">${c.a.h2} <span class="muted">${c.a.h2m}</span></h2>
        <p>${c.a.line} <a class="link" href="${A_SITE}" ${ext}>${c.a.site}</a></p>
      </div>
      <div class="grid split-tab">
        <a class="frame frame--photo shot span-6" href="${A_SITE}" ${ext} aria-label="${c.a.site}: Acrilife">
          <picture><source media="(max-width: 639px)" srcset="img/acrilife-mobile-400.webp 400w, img/acrilife-mobile-780.webp 780w" sizes="100vw"><img class="frame__img" src="img/acrilife-inicio-1200.webp" srcset="img/acrilife-inicio-640.webp 640w, img/acrilife-inicio-1200.webp 1200w" sizes="(min-width: 1024px) 628px, 100vw" width="1200" height="900" alt="${c.a.alt1}" loading="lazy" data-source="client" data-subject="Acrilife home"></picture>
        </a>
        <a class="frame frame--photo shot span-6 start-7 hide-phone" href="${A_SITE}" ${ext} aria-label="${c.a.site}: Acrilife">
          <img class="frame__img" src="img/acrilife-galeria-1200.webp" srcset="img/acrilife-galeria-640.webp 640w, img/acrilife-galeria-1200.webp 1200w" sizes="(min-width: 1024px) 628px, 100vw" width="1200" height="900" alt="${c.a.alt2}" loading="lazy" data-source="client" data-subject="Acrilife gallery">
        </a>
      </div>
    </div>
  </section>

  <section class="section g2m ground-surface" id="automacao" aria-labelledby="automacao-h">
    <div class="wrap grid split-tab">
      <div class="span-6 group">
          <div class="section-head"><h2 id="automacao-h">${c.k.h2} <span class="muted">${c.k.h2m}</span></h2></div>
          <ul class="rows">
            ${rows(c.k.rows)}
          </ul>
        </div>
        <div class="panel dg-panel span-6 start-7">${diagram(c.k)}</div>
    </div>
  </section>

  <section class="section g2m" id="habilidades" aria-labelledby="habilidades-h">
    <div class="wrap grid split-tab">
      <div class="span-6 group stack-4">
          <div class="section-head"><h2 id="habilidades-h">${c.s.h2} <span class="muted">${c.s.h2m}</span></h2></div>
          <ul class="rows tools">
            ${c.s.tools.map(([id, name, meta]) => `<li><span class="rows__name">${name} <span class="muted tool-meta">${meta}</span></span><span class="rows__value">${icon(id === 'db' ? 'database' : id, name, 24)}</span></li>`).join('')}
          </ul>
        </div>
        <div class="panel term-panel span-6 start-7">
          <div class="stage"><div class="at-rise fit" style="--fit-max:520px;--ax:40px;--ay:40px;--ay-sm:24px" data-ui-loop>
${TERMINAL(c)}
          </div></div>
        </div>
    </div>
  </section>

  <section class="section g2m" id="experiencia" aria-labelledby="experiencia-h">
    <div class="wrap grid split-tab">
      <div class="span-6 group">
          <div class="section-head"><h2 id="experiencia-h">${c.e.h2} <span class="muted">${c.e.h2m}</span></h2></div>
          <ul class="rows exp-rows">
            ${c.e.rows.map(([n, p, v]) => `<li><span class="rows__name">${n}</span><p>${p}</p>${v ? `<span class="rows__value">${v}</span>` : ''}</li>`).join('\n            ')}
          </ul>
        </div>
        <div class="span-6 start-7 stack-5">
        <article class="tile">
          <a class="tile__media" href="${c.cvFile}" download aria-label="${c.e.cvLink}">
            <img src="img/cv-${c.lang === 'en' ? 'en' : 'pt'}-1256.webp" srcset="img/cv-${c.lang === 'en' ? 'en' : 'pt'}-640.webp 640w, img/cv-${c.lang === 'en' ? 'en' : 'pt'}-1256.webp 1256w" sizes="(min-width: 1024px) 628px, 100vw" width="1256" height="942" alt="${c.e.cvAlt}" loading="lazy" data-source="client" data-subject="CV">
          </a>
          <div class="tile__head"><h3>${c.e.cvTitle}</h3></div>
        </article>
        <div class="btn-row"><a class="btn btn--secondary" href="${c.cvFile}" download>${c.cv}</a></div>
        </div>
    </div>
  </section>
</main>

<footer class="footer closing footer--dark ground-inverse g2m" id="contato" aria-labelledby="close-h">
  <div class="wrap">
    <div class="closing__cta close--type">
      <div class="section-head">
        <h2 id="close-h">${c.c.h2}</h2>
        <p>${c.c.line}</p>
      </div>
      <a class="btn btn--primary btn--xl btn--wide" href="${mail}">${c.main}${arrow}</a>
    </div>
    <div class="closing__links">
      <div class="grid">
        <div class="span-4 stack-4">
          <a class="nav__logo" href="#top"><span class="mark" data-mark="arc" aria-hidden="true"></span>Kauan Almeida</a>
          <p class="footer__lede">${c.c.lede}</p>
        </div>
        <div class="span-2 footer__col"><h4>${c.c.cols.p}</h4><ul><li><a href="#tonsorium">Tonsorium</a></li><li><a href="#acrilife">Acrilife</a></li></ul></div>
        <div class="span-2 footer__col"><h4>${c.c.cols.w}</h4><ul><li><a href="#automacao">${c.nav[1]}</a></li><li><a href="#habilidades">${c.nav[2]}</a></li><li><a href="#experiencia">${c.nav[3]}</a></li></ul></div>
        <div class="span-2 footer__col"><h4>${c.c.cols.c}</h4><ul><li><a href="${LINKEDIN}" ${ext}>LinkedIn</a></li><li><a href="${GITHUB}" ${ext}>GitHub</a></li><li><a href="${mail}">E-mail</a></li></ul></div>
        <div class="span-2 footer__col"><h4>${c.c.cols.cv}</h4><ul><li><a href="cv/Kauan-Ribeiro-Almeida-CV-PT.pdf" download>${c.c.cvPt}</a></li><li><a href="cv/Kauan-Ribeiro-Almeida-CV-EN.pdf" download>${c.c.cvEn}</a></li></ul></div>
      </div>
      <div class="footer__legal">
        <span>&copy; 2026 Kauan Ribeiro Almeida. ${c.c.legal}</span>
      </div>
    </div>
  </div>
</footer>
<script type="module" src="assets/system.js"></script>
<script type="module" src="assets/motion/motion.js"></script>
<script type="module" src="assets/layout/layout.js"></script>
<script type="module" src="assets/diagrams/mount.js"></script>
<script type="module" src="assets/kauan-motion.js"></script>
</body>
</html>
`;
}

fs.mkdirSync(path.join(SITE, 'cv'), { recursive: true });
for (const f of fs.readdirSync(CV_DIR)) {
  if (f.endsWith('.pdf')) fs.copyFileSync(path.join(CV_DIR, f), path.join(SITE, 'cv', f));
}
fs.writeFileSync(path.join(SITE, 'favicon.svg'),
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="#256f82"/><path fill="#fff" d="M5 19v-6.5a7 7 0 0 1 14 0V19h-4.4v-6.5a2.6 2.6 0 0 0-5.2 0V19z"/></svg>');
for (const c of Object.values(L)) {
  fs.writeFileSync(path.join(SITE, c.file), page(c));
  console.log('ok', c.file);
}
