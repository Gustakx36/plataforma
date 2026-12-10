/* =============================================================================
   bank.js — Banco de questões
   Cada arquivo de dados chama Bank.registrar('<pool>', [ ...questões ]).
   O banco valida tudo na carga e expõe os problemas na tela de Auditoria.
   ========================================================================== */
(function (global) {
  'use strict';

  var questoes = [];        // todas
  var porId = {};
  var porPool = {};
  var problemas = [];       // { id, pool, gravidade, mensagem }

  var LETRAS = ['A', 'B', 'C', 'D', 'E'];

  function erro(pool, id, msg) {
    problemas.push({ pool: pool, id: id || '(sem id)', gravidade: 'erro', mensagem: msg });
  }
  function alerta(pool, id, msg) {
    problemas.push({ pool: pool, id: id || '(sem id)', gravidade: 'alerta', mensagem: msg });
  }

  /** Normaliza texto para detectar questões praticamente iguais. */
  function assinatura(txt) {
    return String(txt || '')
      .toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9 ]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /**
   * Normalização para COMPARAR ALTERNATIVAS entre si.
   * Aqui não dá para descartar pontuação e símbolos: em questões de
   * informática e matemática, o que distingue duas alternativas costuma ser
   * exatamente o símbolo — "oficio*.docx" contra "oficio?.docx", ou
   * "22" contra "−22". Remove apenas as marcações de HTML e o excesso
   * de espaço em branco.
   */
  function assinaturaAlt(txt) {
    return String(txt || '')
      .replace(/<[^>]*>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }

  var Bank = {

    LETRAS: LETRAS,

    registrar: function (pool, lista) {
      if (!global.EDITAL.POOLS[pool]) {
        erro(pool, null, 'Pool desconhecido — não existe em EDITAL.POOLS.');
        return;
      }
      var cfg = global.EDITAL.POOLS[pool];
      if (!porPool[pool]) porPool[pool] = [];

      lista.forEach(function (q, i) {
        var ref = q.id || (pool + '#' + i);

        // --- validações duras (impedem o uso da questão) ---
        if (!q.id) { erro(pool, ref, 'Questão sem id.'); return; }
        if (porId[q.id]) { erro(pool, q.id, 'Id duplicado no banco.'); return; }
        if (!Array.isArray(q.alternativas) || q.alternativas.length !== 5) {
          erro(pool, q.id, 'Deve ter exatamente 5 alternativas (tem ' +
               (q.alternativas ? q.alternativas.length : 0) + ').');
          return;
        }
        if (typeof q.correta !== 'number' || q.correta < 0 || q.correta > 4) {
          erro(pool, q.id, 'Campo "correta" deve ser um índice de 0 a 4.');
          return;
        }
        if (!q.enunciado || String(q.enunciado).trim().length < 15) {
          erro(pool, q.id, 'Enunciado ausente ou curto demais.');
          return;
        }

        // --- validações de qualidade (a questão entra, mas fica sinalizada) ---
        if (!q.explicacao || String(q.explicacao).trim().length < 30) {
          alerta(pool, q.id, 'Explicação ausente ou curta demais.');
        }
        if (!q.referencia) {
          alerta(pool, q.id, 'Sem referência ao conteúdo programático ou à norma.');
        }
        if (!q.assunto) {
          alerta(pool, q.id, 'Sem assunto definido.');
        }
        if (!global.EDITAL.DIFICULDADES[q.dificuldade]) {
          alerta(pool, q.id, 'Dificuldade inválida: "' + q.dificuldade + '".');
          q.dificuldade = 'media';
        }
        var vazias = q.alternativas.filter(function (a) {
          return !a || String(a).trim().length === 0;
        });
        if (vazias.length) alerta(pool, q.id, 'Há alternativa vazia.');

        var assinaturas = q.alternativas.map(assinaturaAlt);
        for (var a = 0; a < assinaturas.length; a++) {
          for (var b = a + 1; b < assinaturas.length; b++) {
            if (assinaturas[a] && assinaturas[a] === assinaturas[b]) {
              alerta(pool, q.id, 'Alternativas ' + LETRAS[a] + ' e ' + LETRAS[b] +
                     ' são idênticas — pode gerar duas respostas defensáveis.');
            }
          }
        }

        // --- normalização e indexação ---
        q.pool = pool;
        q.disciplina = cfg.disciplina;
        q.cargos = cfg.cargos.slice();
        q.bloco = q.bloco || '(sem bloco)';
        q.assunto = q.assunto || '(sem assunto)';
        q.fixarAlternativas = !!q.fixarAlternativas;
        q._assinatura = assinatura(q.enunciado);

        porId[q.id] = q;
        porPool[pool].push(q);
        questoes.push(q);
      });
    },

    /** Roda depois que todos os arquivos de dados foram carregados. */
    finalizar: function () {
      // duplicatas de enunciado dentro do mesmo pool
      Object.keys(porPool).forEach(function (pool) {
        var vistos = {};
        porPool[pool].forEach(function (q) {
          if (vistos[q._assinatura]) {
            alerta(pool, q.id, 'Enunciado praticamente igual ao de ' + vistos[q._assinatura] + '.');
          } else {
            vistos[q._assinatura] = q.id;
          }
        });
      });

      // cobertura da matriz e distribuição de dificuldade
      var MATRIZ = global.EDITAL.MATRIZ;
      Object.keys(MATRIZ).forEach(function (pool) {
        var lista = porPool[pool] || [];
        var contagem = {};
        lista.forEach(function (q) {
          contagem[q.assunto] = (contagem[q.assunto] || 0) + 1;
        });
        MATRIZ[pool].forEach(function (bloco) {
          bloco.assuntos.forEach(function (a) {
            var tem = contagem[a.assunto] || 0;
            if (tem === 0) {
              alerta(pool, '—', 'Assunto sem nenhuma questão: "' + a.assunto + '" (alvo ' + a.alvo + ').');
            }
          });
        });
        // assunto usado nas questões mas ausente da matriz => provável typo
        var naMatriz = {};
        MATRIZ[pool].forEach(function (b) {
          b.assuntos.forEach(function (a) { naMatriz[a.assunto] = true; });
        });
        Object.keys(contagem).forEach(function (as) {
          if (!naMatriz[as]) {
            alerta(pool, '—', 'Assunto fora da matriz de cobertura: "' + as + '".');
          }
        });
      });
    },

    /* ---- consultas ------------------------------------------------------ */

    todas: function () { return questoes.slice(); },
    porId: function (id) { return porId[id] || null; },
    doPool: function (pool) { return (porPool[pool] || []).slice(); },

    /** Questões elegíveis para um cargo, opcionalmente filtradas. */
    elegiveis: function (cargoId, filtro) {
      filtro = filtro || {};
      return questoes.filter(function (q) {
        if (q.cargos.indexOf(cargoId) === -1) return false;
        if (filtro.disciplina && q.disciplina !== filtro.disciplina) return false;
        if (filtro.pool && q.pool !== filtro.pool) return false;
        if (filtro.bloco && q.bloco !== filtro.bloco) return false;
        if (filtro.assunto && q.assunto !== filtro.assunto) return false;
        if (filtro.dificuldade && q.dificuldade !== filtro.dificuldade) return false;
        return true;
      });
    },

    /** Pool que atende determinada disciplina para determinado cargo. */
    poolDe: function (cargoId, disciplina) {
      var d = global.EDITAL.CARGOS[cargoId].distribuicao.filter(function (x) {
        return x.disciplina === disciplina;
      })[0];
      return d ? d.pool : null;
    },

    /** Estrutura bloco/assunto de um pool, com contagem real do banco. */
    arvore: function (pool) {
      var MATRIZ = global.EDITAL.MATRIZ[pool] || [];
      var lista = porPool[pool] || [];
      var contagem = {};
      lista.forEach(function (q) { contagem[q.assunto] = (contagem[q.assunto] || 0) + 1; });
      return MATRIZ.map(function (b) {
        return {
          bloco: b.bloco,
          assuntos: b.assuntos.map(function (a) {
            return { assunto: a.assunto, alvo: a.alvo, tem: contagem[a.assunto] || 0 };
          })
        };
      });
    },

    /** Quantos simulados completos cabem sem repetir nenhuma questão. */
    rodizio: function (cargoId) {
      var cargo = global.EDITAL.CARGOS[cargoId];
      var min = Infinity, detalhe = [];
      cargo.distribuicao.forEach(function (d) {
        var disp = (porPool[d.pool] || []).length;
        var provas = Math.floor(disp / d.qtd);
        detalhe.push({
          disciplina: d.disciplina, pool: d.pool,
          disponivel: disp, porProva: d.qtd, provas: provas,
          meta: global.EDITAL.POOLS[d.pool].meta
        });
        if (provas < min) min = provas;
      });
      return { provas: isFinite(min) ? min : 0, detalhe: detalhe };
    },

    problemas: function () { return problemas.slice(); },

    resumo: function () {
      var porPoolCount = {};
      Object.keys(global.EDITAL.POOLS).forEach(function (p) {
        porPoolCount[p] = (porPool[p] || []).length;
      });
      var dif = { facil: 0, media: 0, dificil: 0 };
      questoes.forEach(function (q) { dif[q.dificuldade] = (dif[q.dificuldade] || 0) + 1; });
      return {
        total: questoes.length,
        porPool: porPoolCount,
        dificuldade: dif,
        erros: problemas.filter(function (p) { return p.gravidade === 'erro'; }).length,
        alertas: problemas.filter(function (p) { return p.gravidade === 'alerta'; }).length
      };
    }
  };

  global.Bank = Bank;

})(window);
