/* Harness de teste: carrega o núcleo da plataforma fora do navegador. */
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const base = __dirname;

// ambiente mínimo de navegador
const store = {};
const sandbox = {
  console,
  Math, Date, JSON, Object, Array, String, Number, Boolean, Error, RegExp, isFinite, parseInt, parseFloat,
  setInterval: () => 0, clearInterval: () => {}, setTimeout: () => 0,
  localStorage: {
    getItem: k => (k in store ? store[k] : null),
    setItem: (k, v) => { store[k] = String(v); },
    removeItem: k => { delete store[k]; }
  },
  addEventListener: () => {}, scrollTo: () => {},
  document: { readyState: 'complete', addEventListener: () => {} }
};
sandbox.window = sandbox;
sandbox.global = sandbox;
vm.createContext(sandbox);

const arquivos = [
  'js/data/edital.js',
  'js/core/store.js',
  'js/core/bank.js',
  'js/core/selector.js',
  'js/core/exam.js',
  'js/data/q-lp-medio.js',
  'js/data/q-lp-superior.js',
  'js/data/q-mrl.js',
  'js/data/q-info.js',
  'js/data/q-esp-gcm.js',
  'js/data/q-esp-aa.js',
  'js/data/q-esp-as.js'
];

for (const f of arquivos) {
  const code = fs.readFileSync(path.join(base, f), 'utf8');
  try {
    vm.runInContext(code, sandbox, { filename: f });
  } catch (e) {
    console.error('ERRO DE SINTAXE em ' + f + ':\n  ' + e.message);
    process.exit(1);
  }
}

const { Bank, EDITAL, Exam, Selector, Store } = sandbox;
Bank.finalizar();

const r = Bank.resumo();
console.log('=== BANCO ===');
console.log('Total de questões: ' + r.total);
console.log('Por pool:', r.porPool);
const pc = k => r.total ? (r.dificuldade[k] / r.total * 100).toFixed(1) : '0.0';
console.log(`Dificuldade: fácil ${r.dificuldade.facil} (${pc('facil')}%) | média ${r.dificuldade.media} (${pc('media')}%) | difícil ${r.dificuldade.dificil} (${pc('dificil')}%)`);
console.log('Erros: ' + r.erros + ' | Alertas: ' + r.alertas);

const probs = Bank.problemas();
const erros = probs.filter(p => p.gravidade === 'erro');
if (erros.length) {
  console.log('\n=== ERROS BLOQUEANTES ===');
  erros.forEach(p => console.log(`  [${p.pool}/${p.id}] ${p.mensagem}`));
}
const alertas = probs.filter(p => p.gravidade === 'alerta' && !/Assunto sem nenhuma questão/.test(p.mensagem));
if (alertas.length) {
  console.log('\n=== ALERTAS (fora lacunas de cobertura) ===');
  alertas.forEach(p => console.log(`  [${p.pool}/${p.id}] ${p.mensagem}`));
}

console.log('\n=== RODÍZIO POR CARGO ===');
EDITAL.ORDEM_CARGOS.forEach(c => {
  const rod = Bank.rodizio(c);
  console.log(`${EDITAL.CARGOS[c].nomeCurto}: ${EDITAL.totalQuestoes(c)} questões/prova, ${rod.provas} provas sem repetir`);
  rod.detalhe.forEach(d => console.log(`   - ${d.disciplina}: ${d.disponivel}/${d.meta} no banco, ${d.porProva} por prova => ${d.provas} provas`));
});

console.log('\n=== SIMULAÇÃO DE PROVA ===');
EDITAL.ORDEM_CARGOS.forEach(c => {
  const res = Exam.novoSimulado(c);
  if (res.erro) {
    console.log(`${c}: NÃO É POSSÍVEL GERAR — faltam ` +
      res.faltas.map(f => `${f.disciplina} (${f.tem}/${f.precisa})`).join(', '));
    return;
  }
  const s = res.sessao;
  // confere distribuição
  const cont = {};
  s.itens.forEach(it => { const q = Bank.porId(it.id); cont[q.disciplina] = (cont[q.disciplina] || 0) + 1; });
  const esperado = {};
  EDITAL.CARGOS[c].distribuicao.forEach(d => { esperado[d.disciplina] = d.qtd; });
  const ok = JSON.stringify(cont) === JSON.stringify(esperado);
  // confere que não há id repetido
  const ids = new Set(s.itens.map(i => i.id));
  // confere que o índice "correta" aponta mesmo para a alternativa certa após embaralhar
  let gabaritoOk = true;
  s.itens.forEach(it => {
    const q = Bank.porId(it.id);
    const textoCorretoOriginal = q.alternativas[q.correta];
    const textoNaPosicaoEmbaralhada = q.alternativas[it.ordem[it.correta]];
    if (textoCorretoOriginal !== textoNaPosicaoEmbaralhada) gabaritoOk = false;
  });
  console.log(`${c}: ${s.total()} questões | distribuição ${ok ? 'OK' : 'ERRADA ' + JSON.stringify(cont)} | ` +
              `ids únicos ${ids.size === s.itens.length ? 'OK' : 'FALHOU'} | gabarito após embaralhar ${gabaritoOk ? 'OK' : 'FALHOU'}`);

  // responde tudo corretamente e finaliza
  s.itens.forEach((it, i) => { s.respostas[i] = it.correta; });
  const fim = s.finalizar();
  console.log(`   prova gabaritada => nota ${fim.nota.toFixed(2)} | habilitado: ${fim.habilitado} | ${fim.classificacao.rotulo}`);
});

console.log('\n=== RODÍZIO REAL: 3 provas seguidas, GCM ===');
sandbox.Store.limparTudo();
const vistos = new Set();
let repetidas = 0;
for (let n = 1; n <= 3; n++) {
  const res = Exam.novoSimulado('gcm');
  if (res.erro) { console.log('  não foi possível gerar prova ' + n); break; }
  const s = res.sessao;
  s.itens.forEach(it => { if (vistos.has(it.id)) repetidas++; vistos.add(it.id); });
  // erra metade de propósito
  s.itens.forEach((it, i) => { s.respostas[i] = i % 2 === 0 ? it.correta : (it.correta + 1) % 5; });
  const fim = s.finalizar();
  console.log(`  prova ${n}: nota ${fim.nota.toFixed(2)}, ${fim.acertos} acertos, questões inéditas acumuladas: ${vistos.size}`);
}
console.log('  questões repetidas entre as 3 provas: ' + repetidas);
console.log('  pendentes (erradas não recuperadas): ' + Store.idsPendentes().length);

const rev = Exam.novaRevisaoErradas('gcm', 10);
console.log('  revisão de erradas monta sessão de ' + (rev.sessao ? rev.sessao.total() : 0) + ' questões');

const tr = Exam.novoTreino('gcm', { disciplina: 'matematica' }, 10, 'Treino');
console.log('  treino de matemática monta sessão de ' + (tr.sessao ? tr.sessao.total() : 0) + ' questões');

console.log('\n=== HISTÓRICO PERSISTIDO ===');
console.log('  simulados salvos para gcm: ' + Store.simulados('gcm').length);
console.log('  localStorage gravado: ' + (Object.keys(store).length > 0 ? 'sim' : 'não'));
