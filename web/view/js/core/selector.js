/* =============================================================================
   selector.js — Sorteio e rodízio
   Regras, nesta ordem:
     1. só entram questões elegíveis para o cargo;
     2. a quantidade por disciplina é exatamente a do edital;
     3. dentro de cada disciplina, a amostra é estratificada por assunto,
        proporcional ao peso do assunto no banco — assim o simulado espelha
        a matriz de cobertura em vez de sortear 8 questões de interpretação
        num bloco de 10;
     4. prioridade: nunca vista > errada da última vez > menos vista > mais antiga;
     5. ordem das questões e das alternativas embaralhadas.
   ========================================================================== */
(function (global) {
  'use strict';

  function embaralhar(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /** Menor número = maior prioridade. */
  function camada(q) {
    var p = global.Store.progressoQuestao(q.id);
    if (p.v === 0) return 0;          // nunca vista
    if (p.u === 'erro') return 1;     // errou da última vez
    if (p.u === 'branco') return 2;   // deixou em branco
    return 3;                         // já acertou
  }

  function ordenarPorPrioridade(lista) {
    return embaralhar(lista).sort(function (x, y) {
      var cx = camada(x), cy = camada(y);
      if (cx !== cy) return cx - cy;
      var px = global.Store.progressoQuestao(x.id);
      var py = global.Store.progressoQuestao(y.id);
      if (px.v !== py.v) return px.v - py.v;   // menos vista primeiro
      return px.t - py.t;                      // vista há mais tempo primeiro
    });
  }

  /**
   * Amostra estratificada por assunto.
   * Distribui `qtd` vagas entre os assuntos presentes em `pool`,
   * proporcionalmente à quantidade de questões de cada assunto (maiores restos
   * ficam com as vagas que sobram). Se um assunto não tiver questões suficientes,
   * a sobra volta para o bolo geral.
   */
  function amostrarEstratificado(pool, qtd) {
    if (pool.length <= qtd) return ordenarPorPrioridade(pool).slice(0, qtd);

    var grupos = {};
    pool.forEach(function (q) {
      (grupos[q.assunto] = grupos[q.assunto] || []).push(q);
    });
    var chaves = Object.keys(grupos);
    var total = pool.length;

    var cotas = chaves.map(function (k) {
      var exato = grupos[k].length / total * qtd;
      return { chave: k, base: Math.floor(exato), resto: exato - Math.floor(exato) };
    });

    var soma = cotas.reduce(function (s, c) { return s + c.base; }, 0);
    var sobra = qtd - soma;
    cotas.sort(function (a, b) { return b.resto - a.resto; });
    for (var i = 0; i < sobra; i++) cotas[i % cotas.length].base += 1;

    var escolhidas = [], usados = {};
    cotas.forEach(function (c) {
      var candidatos = ordenarPorPrioridade(grupos[c.chave]);
      var n = Math.min(c.base, candidatos.length);
      for (var i = 0; i < n; i++) {
        escolhidas.push(candidatos[i]);
        usados[candidatos[i].id] = true;
      }
    });

    // completa se algum assunto não tinha questões suficientes
    if (escolhidas.length < qtd) {
      var restantes = ordenarPorPrioridade(pool.filter(function (q) { return !usados[q.id]; }));
      escolhidas = escolhidas.concat(restantes.slice(0, qtd - escolhidas.length));
    }
    return escolhidas.slice(0, qtd);
  }

  /** Embaralha as alternativas e devolve o novo índice da correta. */
  function embaralharAlternativas(q) {
    if (q.fixarAlternativas) {
      return { ordem: [0, 1, 2, 3, 4], correta: q.correta };
    }
    var idx = embaralhar([0, 1, 2, 3, 4]);
    return { ordem: idx, correta: idx.indexOf(q.correta) };
  }

  var Selector = {

    embaralhar: embaralhar,

    /**
     * Monta um simulado completo, com a distribuição oficial do cargo.
     * Devolve itens { id, ordem, correta } já embaralhados.
     */
    montarSimulado: function (cargoId) {
      var cargo = global.EDITAL.CARGOS[cargoId];
      var itens = [];
      var faltas = [];

      cargo.distribuicao.forEach(function (d) {
        var pool = global.Bank.doPool(d.pool).filter(function (q) {
          return q.cargos.indexOf(cargoId) !== -1;
        });
        if (pool.length < d.qtd) {
          faltas.push({
            disciplina: d.disciplina, pool: d.pool,
            precisa: d.qtd, tem: pool.length
          });
        }
        amostrarEstratificado(pool, d.qtd).forEach(function (q) {
          var emb = embaralharAlternativas(q);
          itens.push({ id: q.id, ordem: emb.ordem, correta: emb.correta });
        });
      });

      // a prova real vem agrupada por disciplina, na ordem do edital;
      // embaralhamos dentro de cada bloco, não entre blocos
      var porDisc = {};
      itens.forEach(function (it) {
        var q = global.Bank.porId(it.id);
        (porDisc[q.disciplina] = porDisc[q.disciplina] || []).push(it);
      });
      var finais = [];
      cargo.distribuicao.forEach(function (d) {
        finais = finais.concat(embaralhar(porDisc[d.disciplina] || []));
      });

      return { itens: finais, faltas: faltas };
    },

    /**
     * Monta uma sessão de treino livre.
     * filtro: { disciplina, bloco, assunto, dificuldade, somenteNaoVistas, somenteErradas }
     */
    montarTreino: function (cargoId, filtro, qtd) {
      filtro = filtro || {};
      var pool = global.Bank.elegiveis(cargoId, {
        disciplina: filtro.disciplina || null,
        bloco: filtro.bloco || null,
        assunto: filtro.assunto || null,
        dificuldade: filtro.dificuldade || null
      });

      if (filtro.somenteNaoVistas) {
        pool = pool.filter(function (q) { return global.Store.progressoQuestao(q.id).v === 0; });
      }
      if (filtro.somenteErradas) {
        pool = pool.filter(function (q) { return global.Store.progressoQuestao(q.id).u === 'erro'; });
      }

      var n = Math.min(qtd, pool.length);
      var escolhidas = filtro.assunto
        ? ordenarPorPrioridade(pool).slice(0, n)   // assunto único: não faz sentido estratificar
        : amostrarEstratificado(pool, n);

      var itens = embaralhar(escolhidas).map(function (q) {
        var emb = embaralharAlternativas(q);
        return { id: q.id, ordem: emb.ordem, correta: emb.correta };
      });
      return { itens: itens, disponivel: pool.length };
    },

    /** Refazer as questões pendentes (erradas e ainda não recuperadas). */
    montarRevisaoErradas: function (cargoId, qtd) {
      var ids = global.Store.idsPendentes();
      var pool = ids.map(function (id) { return global.Bank.porId(id); })
                    .filter(function (q) { return q && q.cargos.indexOf(cargoId) !== -1; });
      var n = Math.min(qtd || pool.length, pool.length);
      var itens = embaralhar(pool).slice(0, n).map(function (q) {
        var emb = embaralharAlternativas(q);
        return { id: q.id, ordem: emb.ordem, correta: emb.correta };
      });
      return { itens: itens, disponivel: pool.length };
    }
  };

  global.Selector = Selector;

})(window);
