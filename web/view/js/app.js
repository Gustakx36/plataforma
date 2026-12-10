/* =============================================================================
   app.js — inicialização e navegação
   ========================================================================== */
(function (global) {
  'use strict';

  var raiz, tituloTopo, acoesTopo;
  var telaAtual = { nome: 'inicio', params: {} };
  var sessaoAtiva = null;
  var nodeAtual = null;

  function limparSessao() {
    if (sessaoAtiva && sessaoAtiva._tick) {
      clearInterval(sessaoAtiva._tick);
      sessaoAtiva._tick = null;
    }
    if (nodeAtual && nodeAtual._teclas) {
      document.removeEventListener('keydown', nodeAtual._teclas);
    }
  }

  function montar(node) {
    limparSessao();
    global.UI.limpar(raiz);
    nodeAtual = node;
    raiz.appendChild(node);
    global.scrollTo(0, 0);
  }

  function atualizarTopo() {
    var c = telaAtual.params && telaAtual.params.cargo
      ? global.EDITAL.CARGOS[telaAtual.params.cargo]
      : (sessaoAtiva ? global.EDITAL.CARGOS[sessaoAtiva.cargoId] : null);

    tituloTopo.innerHTML = 'Simulados · Concursos Públicos de Limeira 2026' +
      (c ? '<small>' + global.UI.esc(c.nome + ' — ' + c.edital) + '</small>'
         : '<small>Editais 01/2026 e 02/2026 · AVANÇASP</small>');
  }

  var App = {

    ir: function (nome, params) {
      telaAtual = { nome: nome, params: params || {} };
      sessaoAtiva = null;
      if (params && params.cargo) global.Store.pref('ultimoCargo', params.cargo);
      atualizarTopo();
      montar(global.Telas[nome](telaAtual.params));
    },

    recarregar: function () {
      this.ir(telaAtual.nome, telaAtual.params);
    },

    abrirSessao: function (sessao) {
      sessaoAtiva = sessao;
      telaAtual = { nome: 'prova', params: { cargo: sessao.cargoId } };
      atualizarTopo();
      montar(global.Telas.prova(sessao));
    },

    abrirResultado: function (sessao, resultado, porTempo) {
      sessaoAtiva = sessao;
      telaAtual = { nome: 'resultado', params: { cargo: sessao.cargoId } };
      atualizarTopo();
      montar(global.Telas.resultado({
        sessao: sessao, resultado: resultado, porTempo: !!porTempo
      }));
    },

    abrirRevisao: function (sessao, resultado, filtro, focar) {
      sessaoAtiva = sessao;
      telaAtual = { nome: 'revisao', params: { cargo: sessao.cargoId } };
      atualizarTopo();
      montar(global.Telas.revisao({
        sessao: sessao, resultado: resultado, filtro: filtro, focar: focar
      }));
    },

    emProva: function () {
      return telaAtual.nome === 'prova' && sessaoAtiva && !sessaoAtiva.finalizada;
    },

    iniciar: function () {
      raiz = document.getElementById('raiz');
      tituloTopo = document.getElementById('topo-titulo');
      acoesTopo = document.getElementById('topo-acoes');

      global.Bank.finalizar();

      acoesTopo.appendChild(global.UI.el('button', {
        class: 'btn-topo',
        onclick: function () { App.sair('inicio', {}); }
      }, 'Início'));
      acoesTopo.appendChild(global.UI.el('button', {
        class: 'btn-topo',
        onclick: function () { App.sair('auditoria', {}); }
      }, 'Auditoria do banco'));

      var and = global.Store.emAndamento();
      var ultimo = global.Store.pref('ultimoCargo');
      if (and && global.EDITAL.CARGOS[and.cargoId]) App.ir('cargo', { cargo: and.cargoId });
      else if (ultimo && global.EDITAL.CARGOS[ultimo]) App.ir('cargo', { cargo: ultimo });
      else App.ir('inicio', {});

      global.addEventListener('beforeunload', function (e) {
        if (App.emProva()) {
          sessaoAtiva.salvar();
          e.preventDefault();
          e.returnValue = '';
        }
      });
    },

    /** Sair de uma tela; se houver prova aberta, confirma antes. */
    sair: function (nome, params) {
      if (App.emProva()) {
        global.UI.confirmar({
          titulo: 'Sair da prova?',
          texto: 'A prova fica salva e você pode retomar depois pelo painel do cargo.',
          rotuloOk: 'Sair e salvar',
          aoConfirmar: function () { sessaoAtiva.salvar(); App.ir(nome, params); }
        });
        return;
      }
      App.ir(nome, params);
    }
  };

  global.App = App;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { App.iniciar(); });
  } else {
    App.iniciar();
  }

})(window);
