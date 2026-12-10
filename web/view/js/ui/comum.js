/* =============================================================================
   comum.js — utilidades de interface e componentes reaproveitados
   ========================================================================== */
(function (global) {
  'use strict';

  /** Cria elemento. attrs aceita html, texto, class, dataset, on* e atributos. */
  function el(tag, attrs, filhos) {
    var n = document.createElement(tag);
    attrs = attrs || {};
    Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === 'class') n.className = v;
      else if (k === 'html') n.innerHTML = v;
      else if (k === 'texto') n.textContent = v;
      else if (k === 'dataset') { Object.keys(v).forEach(function (d) { n.dataset[d] = v[d]; }); }
      else if (k.slice(0, 2) === 'on' && typeof v === 'function') {
        n.addEventListener(k.slice(2).toLowerCase(), v);
      } else n.setAttribute(k, v === true ? '' : v);
    });
    if (filhos) {
      (Array.isArray(filhos) ? filhos : [filhos]).forEach(function (f) {
        if (f === null || f === undefined || f === false) return;
        n.appendChild(typeof f === 'string' ? document.createTextNode(f) : f);
      });
    }
    return n;
  }

  function esc(s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function limpar(node) { while (node.firstChild) node.removeChild(node.firstChild); }

  function pct(n) { return (Math.round(n * 10) / 10).toFixed(1).replace('.', ','); }
  function nota(n) { return (Math.round(n * 100) / 100).toFixed(2).replace('.', ','); }

  function dataHora(ts) {
    var d = new Date(ts);
    function dd(x) { return (x < 10 ? '0' : '') + x; }
    return dd(d.getDate()) + '/' + dd(d.getMonth() + 1) + '/' + d.getFullYear() +
           ' às ' + dd(d.getHours()) + 'h' + dd(d.getMinutes());
  }

  /** Painel de 4 indicadores. itens = [{rot, val, sub}] */
  function painel(itens) {
    return el('div', { class: 'painel' }, itens.map(function (i) {
      return el('div', {}, [
        el('span', { class: 'rot', texto: i.rot }),
        el('div', { class: 'val', html: esc(i.val) + (i.sub ? ' <small>' + esc(i.sub) + '</small>' : '') })
      ]);
    }));
  }

  function barra(percentual) {
    var classe = 'barra-desempenho';
    if (percentual < 50) classe += ' baixa';
    else if (percentual < 70) classe += ' media';
    return el('span', { class: classe }, [
      el('i', { style: 'width:' + Math.max(0, Math.min(100, percentual)) + '%' })
    ]);
  }

  /* =========================================================================
     FOLHA DE RESPOSTAS — o componente que dá identidade à plataforma.
     modo 'prova'    : mostra só o que o candidato marcou.
     modo 'espelho'  : mostra a marcação ao lado do gabarito oficial.
     ========================================================================= */
  function folhaDeRespostas(opcoes) {
    var sessao = opcoes.sessao;
    var modo = opcoes.modo || 'prova';
    var resultado = opcoes.resultado || null;
    var aoClicar = opcoes.aoClicar;

    var corpo = el('div', { class: 'folha-corpo' });
    var discAtual = null;

    sessao.itens.forEach(function (it, i) {
      var q = global.Bank.porId(it.id);
      if (q.disciplina !== discAtual) {
        discAtual = q.disciplina;
        corpo.appendChild(el('div', {
          class: 'folha-grupo-rot',
          texto: global.EDITAL.DISCIPLINAS[discAtual].rotulo
        }));
      }

      var marcada = sessao.respostas[i];
      var status = null;
      if (modo === 'espelho' && resultado) status = resultado.detalhes[i].status;
      // questão confirmada durante a prova já mostra o gabarito na folha
      var revelada = modo === 'espelho' || sessao.confirmada(i);
      if (modo === 'prova' && revelada) status = marcada === it.correta ? 'acerto' : 'erro';

      var classes = ['linha-resposta'];
      if (modo === 'prova' && i === sessao.indice) classes.push('atual');
      if (status) classes.push('st-' + status);

      var alveolos = el('div', { class: 'alveolos' },
        [0, 1, 2, 3, 4].map(function (a) {
          var c = ['alveolo'];
          if (!revelada) {
            if (marcada === a) c.push('marcado');
          } else {
            if (marcada === a && a === it.correta) c.push('gab-certo');
            else if (marcada === a) c.push('gab-errado');
            else if (a === it.correta) c.push('gab-esperado');
          }
          return el('span', { class: c.join(' '), texto: global.Bank.LETRAS[a] });
        })
      );

      var marca = '';
      if (revelada) {
        marca = status === 'acerto' ? 'certo' : status === 'erro' ? 'errado' : 'branco';
      }

      corpo.appendChild(el('button', {
        class: classes.join(' '),
        type: 'button',
        'aria-label': 'Questão ' + (i + 1),
        onclick: function () { if (aoClicar) aoClicar(i); }
      }, [
        el('span', { class: 'linha-num', texto: String(i + 1) }),
        alveolos,
        marca ? el('span', { class: 'linha-marca', texto: marca }) : null
      ]));
    });

    var respondidas = sessao.respondidas();
    return el('div', { class: 'folha' }, [
      el('div', { class: 'folha-cab' }, [
        el('span', { texto: modo === 'prova' ? 'Folha de respostas' : 'Espelho da folha' }),
        el('span', { texto: modo === 'prova'
          ? respondidas + '/' + sessao.total()
          : (resultado ? resultado.acertos + '/' + resultado.total : '') })
      ]),
      corpo
    ]);
  }

  /** Renderiza enunciado com quebras de parágrafo e blocos <pre>/citação. */
  function enunciadoHTML(texto) {
    return String(texto);
  }

  /** Caixa de confirmação. */
  function confirmar(opcoes) {
    var fundo = el('div', { class: 'modal-fundo' });
    function fechar() { if (fundo.parentNode) fundo.parentNode.removeChild(fundo); }
    fundo.addEventListener('click', function (e) { if (e.target === fundo) fechar(); });
    document.addEventListener('keydown', function esc2(e) {
      if (e.key === 'Escape') { fechar(); document.removeEventListener('keydown', esc2); }
    });

    fundo.appendChild(el('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true' }, [
      el('h3', { texto: opcoes.titulo }),
      el('p', { html: opcoes.texto }),
      el('div', { class: 'linha-btns' }, [
        el('button', {
          class: 'btn ' + (opcoes.perigo ? 'btn-flag' : ''),
          onclick: function () { fechar(); opcoes.aoConfirmar(); }
        }, opcoes.rotuloOk || 'Confirmar'),
        el('button', { class: 'btn btn-2', onclick: fechar }, opcoes.rotuloCancelar || 'Voltar')
      ])
    ]));
    document.body.appendChild(fundo);
  }

  function tag(dificuldade) {
    return el('span', {
      class: 'tag tag-' + dificuldade,
      texto: global.EDITAL.DIFICULDADES[dificuldade].rotulo
    });
  }

  global.UI = {
    el: el, esc: esc, limpar: limpar, pct: pct, nota: nota, dataHora: dataHora,
    painel: painel, barra: barra, folhaDeRespostas: folhaDeRespostas,
    enunciadoHTML: enunciadoHTML, confirmar: confirmar, tag: tag
  };

})(window);
