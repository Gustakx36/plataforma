/* =============================================================================
   store.js — Persistência
   Guarda progresso por questão, histórico de simulados e preferências.
   Usa localStorage. Se o navegador bloquear (alguns bloqueiam em file://),
   cai para memória e avisa a interface — a plataforma continua funcionando,
   só não sobrevive ao fechamento da aba.
   ========================================================================== */
(function (global) {
  'use strict';

  var CHAVE = 'limeira2026.v1';
  var memoria = null;
  var persistente = true;

  function estadoInicial() {
    return {
      versao: 1,
      criadoEm: Date.now(),
      // id da questão -> { v: vistas, a: acertos, e: erros, b: brancos,
      //                    u: 'acerto'|'erro'|'branco', t: timestamp }
      questoes: {},
      // cargo -> [ { ts, modo, total, acertos, erros, brancos, tempoSeg,
      //              nota, porDisciplina: {}, porAssunto: {} } ]
      simulados: { gcm: [], assistente: [], analista: [] },
      // simulado em andamento (permite retomar depois de fechar a aba)
      emAndamento: null,
      prefs: { ultimoCargo: null }
    };
  }

  function ler() {
    if (memoria) return memoria;
    var bruto = null;
    try {
      bruto = global.localStorage.getItem(CHAVE);
    } catch (e) {
      persistente = false;
    }
    if (bruto) {
      try {
        var obj = JSON.parse(bruto);
        if (obj && obj.versao === 1) {
          // completa chaves que possam faltar em bases antigas
          var base = estadoInicial();
          for (var k in base) {
            if (!Object.prototype.hasOwnProperty.call(obj, k)) obj[k] = base[k];
          }
          if (!obj.simulados) obj.simulados = base.simulados;
          ['gcm', 'assistente', 'analista'].forEach(function (c) {
            if (!Array.isArray(obj.simulados[c])) obj.simulados[c] = [];
          });
          memoria = obj;
          return memoria;
        }
      } catch (e) { /* base corrompida: recomeça */ }
    }
    memoria = estadoInicial();
    return memoria;
  }

  function gravar() {
    if (!memoria) return;
    try {
      global.localStorage.setItem(CHAVE, JSON.stringify(memoria));
      persistente = true;
    } catch (e) {
      persistente = false;
    }
  }

  var Store = {

    persistente: function () { ler(); return persistente; },

    estado: function () { return ler(); },

    /* ---- progresso por questão ---------------------------------------- */

    progressoQuestao: function (id) {
      var q = ler().questoes[id];
      return q || { v: 0, a: 0, e: 0, b: 0, u: null, t: 0 };
    },

    registrarResposta: function (id, resultado) {
      var st = ler();
      var q = st.questoes[id] || { v: 0, a: 0, e: 0, b: 0, u: null, t: 0 };
      q.v += 1;
      if (resultado === 'acerto') q.a += 1;
      else if (resultado === 'erro') q.e += 1;
      else q.b += 1;
      q.u = resultado;
      q.t = Date.now();
      st.questoes[id] = q;
      gravar();
    },

    /** Questões que o usuário errou e ainda não acertou depois disso. */
    idsPendentes: function () {
      var st = ler(), out = [];
      for (var id in st.questoes) {
        if (st.questoes[id].u === 'erro') out.push(id);
      }
      return out;
    },

    /** Questões que já foram erradas alguma vez, mas o último resultado foi acerto. */
    idsRecuperadas: function () {
      var st = ler(), out = [];
      for (var id in st.questoes) {
        var q = st.questoes[id];
        if (q.e > 0 && q.u === 'acerto') out.push(id);
      }
      return out;
    },

    /* ---- histórico de simulados --------------------------------------- */

    salvarSimulado: function (cargoId, registro) {
      var st = ler();
      if (!st.simulados[cargoId]) st.simulados[cargoId] = [];
      st.simulados[cargoId].push(registro);
      if (st.simulados[cargoId].length > 200) st.simulados[cargoId].shift();
      gravar();
    },

    simulados: function (cargoId) {
      return (ler().simulados[cargoId] || []).slice();
    },

    /* ---- simulado em andamento ---------------------------------------- */

    salvarEmAndamento: function (snapshot) {
      ler().emAndamento = snapshot;
      gravar();
    },

    emAndamento: function () { return ler().emAndamento; },

    limparEmAndamento: function () {
      ler().emAndamento = null;
      gravar();
    },

    /* ---- preferências -------------------------------------------------- */

    pref: function (chave, valor) {
      var st = ler();
      if (arguments.length === 1) return st.prefs[chave];
      st.prefs[chave] = valor;
      gravar();
      return valor;
    },

    /* ---- manutenção ---------------------------------------------------- */

    limparTudo: function () {
      memoria = estadoInicial();
      try { global.localStorage.removeItem(CHAVE); } catch (e) {}
      gravar();
    },

    limparCargo: function (cargoId) {
      var st = ler();
      st.simulados[cargoId] = [];
      gravar();
    },

    exportar: function () {
      return JSON.stringify(ler(), null, 2);
    },

    importar: function (texto) {
      var obj = JSON.parse(texto);
      if (!obj || obj.versao !== 1) throw new Error('Arquivo em formato desconhecido.');
      memoria = obj;
      gravar();
    }
  };

  global.Store = Store;

})(window);
