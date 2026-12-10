/* =============================================================================
   exam.js — Sessão de prova
   Controla cronômetro, respostas, finalização e apuração.
   O gabarito só é calculado na finalização. A única exceção é a questão
   que o candidato confirma durante a prova: a resposta fica travada e a
   tela passa a mostrar o gabarito e a explicação daquela questão.
   ========================================================================== */
(function (global) {
  'use strict';

  function agora() { return Date.now(); }

  function Sessao(config) {
    this.cargoId = config.cargoId;
    this.modo = config.modo;                 // 'simulado' | 'treino' | 'erradas'
    this.rotulo = config.rotulo || 'Simulado';
    this.itens = config.itens;               // [{ id, ordem, correta }]
    this.respostas = config.respostas || this.itens.map(function () { return null; });
    this.confirmadas = config.confirmadas || this.itens.map(function () { return false; });
    this.indice = config.indice || 0;
    this.duracaoSeg = config.duracaoSeg || 0; // 0 = sem limite
    this.iniciadoEm = config.iniciadoEm || agora();
    this.decorridoSalvo = config.decorridoSalvo || 0;
    this.finalizada = false;
    this.resultado = null;
    this._tick = null;
  }

  Sessao.prototype.total = function () { return this.itens.length; };

  Sessao.prototype.questaoAtual = function () {
    return this.questaoEm(this.indice);
  };

  /** Devolve a questão com as alternativas já na ordem embaralhada. */
  Sessao.prototype.questaoEm = function (i) {
    var it = this.itens[i];
    if (!it) return null;
    var q = global.Bank.porId(it.id);
    if (!q) return null;
    return {
      indice: i,
      id: q.id,
      disciplina: q.disciplina,
      bloco: q.bloco,
      assunto: q.assunto,
      dificuldade: q.dificuldade,
      enunciado: q.enunciado,
      alternativas: it.ordem.map(function (o) { return q.alternativas[o]; }),
      referencia: q.referencia,
      explicacao: q.explicacao,
      _correta: it.correta
    };
  };

  Sessao.prototype.responder = function (alt) {
    if (this.finalizada || this.confirmadas[this.indice]) return;
    // clicar de novo na mesma alternativa desmarca
    this.respostas[this.indice] = (this.respostas[this.indice] === alt) ? null : alt;
    this.salvar();
  };

  /** Trava a resposta da questão atual e libera o gabarito dela. */
  Sessao.prototype.confirmarResposta = function () {
    if (this.finalizada || this.respostas[this.indice] === null) return;
    this.confirmadas[this.indice] = true;
    this.salvar();
  };

  Sessao.prototype.confirmada = function (i) {
    return !!this.confirmadas[i === undefined ? this.indice : i];
  };

  Sessao.prototype.irPara = function (i) {
    if (i < 0 || i >= this.itens.length) return;
    this.indice = i;
    this.salvar();
  };

  Sessao.prototype.proxima = function () { this.irPara(this.indice + 1); };
  Sessao.prototype.anterior = function () { this.irPara(this.indice - 1); };

  Sessao.prototype.respondidas = function () {
    return this.respostas.filter(function (r) { return r !== null; }).length;
  };

  Sessao.prototype.decorridoSeg = function () {
    return this.decorridoSalvo + Math.floor((agora() - this.iniciadoEm) / 1000);
  };

  Sessao.prototype.restanteSeg = function () {
    if (!this.duracaoSeg) return null;
    return Math.max(0, this.duracaoSeg - this.decorridoSeg());
  };

  Sessao.prototype.salvar = function () {
    if (this.finalizada) return;
    global.Store.salvarEmAndamento({
      cargoId: this.cargoId,
      modo: this.modo,
      rotulo: this.rotulo,
      itens: this.itens,
      respostas: this.respostas,
      confirmadas: this.confirmadas,
      indice: this.indice,
      duracaoSeg: this.duracaoSeg,
      decorridoSalvo: this.decorridoSeg(),
      iniciadoEm: agora()
    });
  };

  /** Apura a prova. A partir daqui o gabarito fica disponível. */
  Sessao.prototype.finalizar = function () {
    if (this.finalizada) return this.resultado;
    this.finalizada = true;
    if (this._tick) { clearInterval(this._tick); this._tick = null; }

    var self = this;
    var tempoSeg = this.decorridoSeg();
    var acertos = 0, erros = 0, brancos = 0;
    var porDisciplina = {}, porAssunto = {};
    var detalhes = [];

    this.itens.forEach(function (it, i) {
      var q = global.Bank.porId(it.id);
      var resp = self.respostas[i];
      var status = resp === null ? 'branco' : (resp === it.correta ? 'acerto' : 'erro');

      if (status === 'acerto') acertos++;
      else if (status === 'erro') erros++;
      else brancos++;

      var d = porDisciplina[q.disciplina] || { total: 0, acertos: 0, erros: 0, brancos: 0 };
      d.total++; d[status === 'acerto' ? 'acertos' : status === 'erro' ? 'erros' : 'brancos']++;
      porDisciplina[q.disciplina] = d;

      var chaveA = q.disciplina + '§' + q.assunto;
      var a = porAssunto[chaveA] || { disciplina: q.disciplina, assunto: q.assunto,
                                      total: 0, acertos: 0, erros: 0, brancos: 0 };
      a.total++; a[status === 'acerto' ? 'acertos' : status === 'erro' ? 'erros' : 'brancos']++;
      porAssunto[chaveA] = a;

      detalhes.push({
        indice: i, id: q.id, status: status,
        respondida: resp, correta: it.correta, ordem: it.ordem
      });

      global.Store.registrarResposta(q.id, status);
    });

    var total = this.itens.length;
    var nota = total ? (10 / total) * acertos : 0;
    var cargo = global.EDITAL.CARGOS[this.cargoId];

    this.resultado = {
      cargoId: this.cargoId,
      modo: this.modo,
      rotulo: this.rotulo,
      ts: agora(),
      total: total,
      acertos: acertos,
      erros: erros,
      brancos: brancos,
      percentual: total ? (acertos / total) * 100 : 0,
      nota: nota,
      tempoSeg: tempoSeg,
      porDisciplina: porDisciplina,
      porAssunto: porAssunto,
      detalhes: detalhes,
      // só faz sentido comparar com a nota mínima em simulado completo
      habilitado: this.modo === 'simulado' ? nota >= cargo.notaMinima : null,
      classificacao: classificar(total ? (acertos / total) * 100 : 0)
    };

    if (this.modo === 'simulado') {
      global.Store.salvarSimulado(this.cargoId, {
        ts: this.resultado.ts,
        modo: this.modo,
        rotulo: this.rotulo,
        total: total,
        acertos: acertos,
        erros: erros,
        brancos: brancos,
        nota: nota,
        percentual: this.resultado.percentual,
        tempoSeg: tempoSeg,
        porDisciplina: porDisciplina,
        porAssunto: porAssunto
      });
    }

    global.Store.limparEmAndamento();
    return this.resultado;
  };

  /* Faixas de desempenho. Não são nota de corte oficial — a única
     referência oficial é a nota mínima de 5,0 dos editais. */
  function classificar(pct) {
    if (pct >= 80) return { chave: 'excelente', rotulo: 'Excelente' };
    if (pct >= 65) return { chave: 'bom',       rotulo: 'Bom' };
    if (pct >= 50) return { chave: 'atencao',   rotulo: 'Atenção' };
    return { chave: 'abaixo', rotulo: 'Abaixo do esperado' };
  }

  var Exam = {
    Sessao: Sessao,
    classificar: classificar,

    novoSimulado: function (cargoId) {
      var cargo = global.EDITAL.CARGOS[cargoId];
      var m = global.Selector.montarSimulado(cargoId);
      if (m.faltas.length) return { erro: 'banco_insuficiente', faltas: m.faltas };
      var n = global.Store.simulados(cargoId).length + 1;
      return {
        sessao: new Sessao({
          cargoId: cargoId,
          modo: 'simulado',
          rotulo: 'Simulado completo nº ' + n,
          itens: m.itens,
          duracaoSeg: cargo.duracaoMin * 60
        })
      };
    },

    novoTreino: function (cargoId, filtro, qtd, rotulo) {
      var m = global.Selector.montarTreino(cargoId, filtro, qtd);
      if (!m.itens.length) return { erro: 'sem_questoes', disponivel: m.disponivel };
      return {
        sessao: new Sessao({
          cargoId: cargoId,
          modo: 'treino',
          rotulo: rotulo || 'Treino por matéria',
          itens: m.itens,
          duracaoSeg: 0
        }),
        disponivel: m.disponivel
      };
    },

    novaRevisaoErradas: function (cargoId, qtd) {
      var m = global.Selector.montarRevisaoErradas(cargoId, qtd);
      if (!m.itens.length) return { erro: 'sem_questoes', disponivel: 0 };
      return {
        sessao: new Sessao({
          cargoId: cargoId,
          modo: 'erradas',
          rotulo: 'Minhas questões erradas',
          itens: m.itens,
          duracaoSeg: 0
        }),
        disponivel: m.disponivel
      };
    },

    retomar: function (snapshot) {
      return new Sessao(snapshot);
    },

    formatarTempo: function (seg) {
      seg = Math.max(0, Math.floor(seg || 0));
      var h = Math.floor(seg / 3600);
      var m = Math.floor((seg % 3600) / 60);
      var s = seg % 60;
      function dd(n) { return (n < 10 ? '0' : '') + n; }
      return (h > 0 ? dd(h) + ':' : '') + dd(m) + ':' + dd(s);
    }
  };

  global.Exam = Exam;

})(window);
