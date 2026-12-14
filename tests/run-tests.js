// Testes do ARA 422 — sem dependências: node tests/run-tests.js
// Carrega src/app.js de verdade num contexto vm com um stub mínimo de DOM
// e exercita demonstração, importação CSV/JSON, seleção e exportação.
'use strict';
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
let passed = 0;
function ok(cond, msg) { assert.ok(cond, msg); passed++; console.log('ok -', msg); }
function eq(a, b, msg) { assert.strictEqual(String(a), String(b), `${msg} (esperado ${b}, veio ${a})`); passed++; console.log('ok -', msg); }

// ---------- stub de DOM ----------
class El {
  constructor(tag) {
    this.tagName = tag || 'div'; this.children = []; this.dataset = {};
    this.style = {}; this._innerHTML = ''; this.textContent = '';
    this.value = ''; this.checked = false; this.disabled = false;
    this.className = ''; this.files = []; this._subs = {}; this._handlers = {};
    const classes = new Set();
    this.classList = {
      add: c => classes.add(c), remove: c => classes.delete(c),
      contains: c => classes.has(c),
      toggle: (c, force) => { if (force === undefined) force = !classes.has(c); force ? classes.add(c) : classes.delete(c); }
    };
  }
  set innerHTML(v) { this._innerHTML = v; if (v === '') this.children = []; }
  get innerHTML() { return this._innerHTML; }
  appendChild(c) { this.children.push(c); return c; }
  addEventListener(ev, fn) { this._handlers[ev] = fn; }
  querySelector(sel) { return this._subs[sel] || (this._subs[sel] = new El(sel)); }
  click() { this.clicked = true; if (this.onclick) this.onclick(); }
}

const byId = {};
let profileInputs = [];
let lastAnchor = null;
let exportedBlob = null;
const documentStub = {
  getElementById: id => byId[id] || (byId[id] = new El(id)),
  createElement: tag => { const el = new El(tag); if (tag === 'a') lastAnchor = el; return el; },
  querySelectorAll: sel => {
    if (sel.includes(':checked')) return profileInputs.filter(i => i.checked);
    if (sel.includes('.profile input')) return profileInputs;
    return [];
  }
};
const sandbox = {
  document: documentStub, console, Blob,
  URL: { createObjectURL: b => { exportedBlob = b; return 'blob:teste'; }, revokeObjectURL: () => {} },
  setTimeout: () => 0, clearTimeout: () => {}
};
sandbox.window = sandbox;
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(root, 'src/app.js'), 'utf8'), sandbox, { filename: 'src/app.js' });
const $ = id => documentStub.getElementById(id);
const fakeFile = (name, text) => ({ name, text: async () => text });

(async () => {
  // ---------- arquivos e privacidade ----------
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const js = fs.readFileSync(path.join(root, 'src/app.js'), 'utf8');
  for (const ref of ['styles.css', 'src/app.js', 'assets/logo.webp'])
    ok(html.includes(ref) && fs.existsSync(path.join(root, ref)), `index.html referencia ${ref} existente`);
  ok(!/(src|href)="https?:\/\//.test(html), 'nenhum recurso externo carregado pelo HTML');
  ok(!/\bfetch\s*\(|XMLHttpRequest|WebSocket/.test(js), 'app.js não faz requisições de rede (análise 100% local)');
  const lic = fs.readFileSync(path.join(root, 'LICENSE'));
  eq(lic.length, 1064, 'LICENSE MIT com 1064 bytes');
  ok(lic.toString().includes('Copyright (c) 2026 allyxzs'), 'LICENSE em nome de allyxzs');
  const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
  ok(readme.indexOf('ara422-demo.gif') > -1 && readme.indexOf('ara422-demo.gif') < readme.indexOf('\n## '),
    'GIF de demonstração no topo do README');
  for (const svg of ['assets/grafico.svg', 'assets/ara422-preview.svg']) {
    const s = fs.readFileSync(path.join(root, svg), 'utf8').trim();
    ok((s.startsWith('<svg') || s.startsWith('<?xml')) && s.endsWith('</svg>'), `${svg} é um SVG completo`);
  }

  // ---------- demonstração ----------
  $('demoBtn').onclick();
  eq($('followers').textContent, '3', 'demo: 3 seguidores');
  eq($('following').textContent, '8', 'demo: 8 seguindo');
  eq($('notBack').textContent, '5', 'demo: 5 não seguem de volta');
  eq($('mutual').textContent, '3', 'demo: 3 mútuos');
  ok($('updated').textContent.includes('@allyson.demo'), 'demo: cabeçalho mostra o usuário fictício');
  eq($('list').children.length, 5, 'demo: lista de revisão com 5 perfis');
  eq($('export').disabled, true, 'demo: exportar começa desabilitado sem seleção');

  // ---------- seleção e exportação CSV ----------
  profileInputs = Array.from({ length: 5 }, (_, i) => { const e = new El('input'); e.dataset.index = String(i); return e; });
  $('selectAll').onclick();
  ok(profileInputs.every(i => i.checked), 'selecionar todos marca os 5 perfis');
  eq($('export').disabled, false, 'exportar habilita com seleção');
  ok($('resultCount').textContent.includes('5 selecionado'), 'contador mostra 5 selecionados');
  $('export').onclick();
  eq(lastAnchor.download, 'ara-422-revisao-manual.csv', 'download nomeado ara-422-revisao-manual.csv');
  const csv = await exportedBlob.text();
  ok(csv.startsWith('username,nome\n'), 'CSV exportado tem cabeçalho username,nome');
  ok(csv.includes('"joao.silva"') && csv.includes('"cafecomcodigo"') && csv.includes('"fotografia.urbana"'),
    'CSV contém os perfis não recíprocos da demo');
  eq(csv.trim().split('\n').length, 6, 'CSV com cabeçalho + 5 linhas');
  $('clearAll').onclick();
  ok(profileInputs.every(i => !i.checked), 'limpar desmarca todos');
  eq($('export').disabled, true, 'exportar desabilita após limpar');

  // ---------- importação CSV ----------
  $('handle').value = 'meu.perfil';
  $('files').files = [
    fakeFile('seguidores.csv', 'username,nome\nana,Ana\nbob,Bob\n'),
    fakeFile('seguindo.csv', 'ana,Ana\ncarol,Carol\ndave,Dave\n')
  ];
  await $('analyze').onclick();
  eq($('followers').textContent, '2', 'CSV: 2 seguidores (cabeçalho ignorado)');
  eq($('following').textContent, '3', 'CSV: 3 seguindo');
  eq($('notBack').textContent, '2', 'CSV: carol e dave não seguem de volta');
  eq($('mutual').textContent, '1', 'CSV: 1 mútuo (ana)');
  ok($('updated').textContent.includes('@meu.perfil'), 'CSV: cabeçalho usa o usuário digitado');

  // ---------- importação JSON (formato de exportação) ----------
  $('files').files = [
    fakeFile('followers.json', JSON.stringify({ relationships_followers: [
      { title: 'Ana', string_list_data: [{ value: 'ANA' }] },
      { title: 'Bob', string_list_data: [{ value: 'bob' }] }
    ] })),
    fakeFile('following.json', JSON.stringify([
      { username: 'ana', name: 'Ana' }, { username: '@carol', name: 'Carol' }
    ]))
  ];
  await $('analyze').onclick();
  eq($('followers').textContent, '2', 'JSON: 2 seguidores via relationships_followers');
  eq($('notBack').textContent, '1', 'JSON: só carol não segue de volta (@ removido)');
  eq($('mutual').textContent, '1', 'JSON: comparação ignora maiúsculas (ANA = ana)');

  // ---------- erros amigáveis ----------
  $('files').files = [fakeFile('seguidores.csv', 'ana,Ana\n')];
  await $('analyze').onclick();
  ok($('toast').textContent.includes('Selecione os dois arquivos'), 'um arquivo só gera aviso claro');
  $('files').files = [fakeFile('a.json', '{quebrado'), fakeFile('b.json', '[]')];
  await $('analyze').onclick();
  ok($('toast').textContent.includes('Não consegui ler'), 'JSON inválido gera aviso, sem quebrar a página');

  console.log(`\nARA 422: ${passed} verificações passaram.`);
})().catch(e => { console.error('FALHOU:', e.message); process.exit(1); });
