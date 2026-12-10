/* =============================================================================
   telas.js — telas da plataforma
   ========================================================================== */
(function (global) {
  'use strict';

  var el, esc, pct, nota, dataHora, painel, barra;

  function bind() {
    el = global.UI.el; esc = global.UI.esc; pct = global.UI.pct; nota = global.UI.nota;
    dataHora = global.UI.dataHora; painel = global.UI.painel; barra = global.UI.barra;
  }

  var Telas = {};

  /* ======================================================================
     INÍCIO — escolha do cargo
     ====================================================================== */
  Telas.inicio = function () {
    bind();
    var raiz = el('div', {});

    raiz.appendChild(el('div', { class: 'secao' }, [
      el('p', { class: 'eyebrow', texto: 'Prefeitura Municipal de Limeira · 2026' }),
      el('h2', { class: 'titulo', texto: 'Escolha o cargo que você vai prestar' }),
      el('p', { class: 'legenda', texto:
        'Cada área reproduz a estrutura da prova objetiva real: a quantidade de questões por ' +
        'disciplina, as cinco alternativas e a duração previstas no Capítulo 12 do edital ' +
        'correspondente. Seu desempenho fica guardado neste navegador.' })
    ]));

    var grade = el('div', { class: 'grade grade-3' });
    global.EDITAL.ORDEM_CARGOS.forEach(function (id) {
      var c = global.EDITAL.CARGOS[id];
      var rod = global.Bank.rodizio(id);
      var hist = global.Store.simulados(id);
      var melhor = hist.reduce(function (m, s) { return Math.max(m, s.nota); }, 0);

      var linhas = c.distribuicao.map(function (d) {
        return el('div', { class: 'cargo-linha' }, [
          el('span', { texto: global.EDITAL.DISCIPLINAS[d.disciplina].rotulo }),
          el('b', { texto: String(d.qtd) })
        ]);
      });
      linhas.push(el('div', { class: 'cargo-linha' }, [
        el('span', { texto: 'Total · ' + c.duracaoMin / 60 + ' horas' }),
        el('b', { texto: String(global.EDITAL.totalQuestoes(id)) })
      ]));

      grade.appendChild(el('button', {
        class: 'cargo-card', type: 'button',
        onclick: function () { global.App.ir('cargo', { cargo: id }); }
      }, [
        el('div', { class: 'cargo-edital', texto: c.edital }),
        el('div', { class: 'cargo-nome', texto: c.nome }),
        el('div', {}, linhas),
        el('div', { class: 'cargo-linha', style: 'border-top:1px solid var(--rule);margin-top:8px;padding-top:9px' }, [
          el('span', { texto: hist.length ? hist.length + ' simulado(s) feito(s)' : 'Nenhum simulado ainda' }),
          el('b', { texto: melhor ? nota(melhor) : '—' })
        ]),
        el('div', { class: 'cargo-linha', style: 'border-top:0;padding-top:2px' }, [
          el('span', { class: 'tag', texto: rod.provas + ' provas sem repetir questão' })
        ])
      ]));
    });
    raiz.appendChild(grade);

    // aviso de armazenamento
    if (!global.Store.persistente()) {
      raiz.appendChild(el('div', { class: 'secao' }, [
        el('div', { class: 'aviso alerta' }, [
          el('b', { texto: 'Este navegador não está guardando seu progresso' }),
          document.createTextNode(
            'O armazenamento local está bloqueado, então os resultados somem quando você fechar a aba. ' +
            'Abrir a plataforma por um servidor local, ou liberar dados de site nas configurações do ' +
            'navegador, resolve.')
        ])
      ]));
    }

    var r = global.Bank.resumo();
    raiz.appendChild(el('div', { class: 'secao' }, [
      el('header', {}, [ el('h3', { class: 'sub', texto: 'Banco de questões' }) ]),
      painel([
        { rot: 'Questões no banco', val: String(r.total) },
        { rot: 'Fáceis',   val: String(r.dificuldade.facil || 0) },
        { rot: 'Médias',   val: String(r.dificuldade.media || 0) },
        { rot: 'Difíceis', val: String(r.dificuldade.dificil || 0) }
      ])
    ]));

    return raiz;
  };

  /* ======================================================================
     CARGO — painel do cargo escolhido
     ====================================================================== */
  Telas.cargo = function (params) {
    bind();
    var id = params.cargo;
    var c = global.EDITAL.CARGOS[id];
    var hist = global.Store.simulados(id);
    var rod = global.Bank.rodizio(id);
    var raiz = el('div', {});

    raiz.appendChild(trilha([{ rotulo: 'Início', tela: 'inicio' }], c.nomeCurto));

    raiz.appendChild(el('div', {}, [
      el('p', { class: 'eyebrow', texto: c.edital + ' · prova em ' + c.dataProva }),
      el('h2', { class: 'titulo', texto: c.nome }),
      el('p', { class: 'legenda', texto:
        global.EDITAL.totalQuestoes(id) + ' questões em ' + (c.duracaoMin / 60) + ' horas. ' +
        c.observacaoHabilitacao })
    ]));

    // indicadores
    var melhor = hist.reduce(function (m, s) { return Math.max(m, s.nota); }, 0);
    var media = hist.length ? hist.reduce(function (s, x) { return s + x.nota; }, 0) / hist.length : 0;
    var acertosTot = hist.reduce(function (s, x) { return s + x.acertos; }, 0);
    var questoesTot = hist.reduce(function (s, x) { return s + x.total; }, 0);

    raiz.appendChild(el('div', { class: 'secao' }, [
      painel([
        { rot: 'Simulados feitos', val: String(hist.length) },
        { rot: 'Melhor nota',      val: hist.length ? nota(melhor) : '—', sub: hist.length ? '/ 10' : '' },
        { rot: 'Nota média',       val: hist.length ? nota(media) : '—',  sub: hist.length ? '/ 10' : '' },
        { rot: 'Acertos',          val: questoesTot ? pct(acertosTot / questoesTot * 100) + '%' : '—' }
      ])
    ]));

    // simulado em andamento
    var and = global.Store.emAndamento();
    if (and && and.cargoId === id) {
      raiz.appendChild(el('div', { class: 'secao' }, [
        el('div', { class: 'aviso alerta' }, [
          el('b', { texto: 'Você tem uma prova aberta: ' + and.rotulo }),
          el('div', { style: 'margin-bottom:12px', texto:
            and.respostas.filter(function (r) { return r !== null; }).length + ' de ' +
            and.itens.length + ' questões respondidas.' }),
          el('div', { class: 'linha-btns' }, [
            el('button', { class: 'btn btn-min', onclick: function () {
              global.App.abrirSessao(global.Exam.retomar(and));
            }}, 'Retomar a prova'),
            el('button', { class: 'btn btn-2 btn-min', onclick: function () {
              global.UI.confirmar({
                titulo: 'Descartar a prova aberta?',
                texto: 'As respostas dessa prova serão perdidas e ela não entra no seu histórico.',
                rotuloOk: 'Descartar', perigo: true,
                aoConfirmar: function () { global.Store.limparEmAndamento(); global.App.recarregar(); }
              });
            }}, 'Descartar')
          ])
        ])
      ]));
    }

    // ações
    var faltando = rod.detalhe.filter(function (d) { return d.disponivel < d.porProva; });
    var acoes = el('div', { class: 'grade grade-2' });

    acoes.appendChild(cartaoAcao({
      titulo: 'Simulado completo',
      texto: 'Reproduz a prova real: ' + descricaoDistribuicao(c) + ', em ' +
             (c.duracaoMin / 60) + ' horas, com cronômetro. O gabarito só aparece quando você finalizar.',
      botao: 'Gerar novo simulado',
      desabilitado: faltando.length > 0,
      aviso: faltando.length ? 'Faltam questões no banco: ' + faltando.map(function (d) {
        return global.EDITAL.DISCIPLINAS[d.disciplina].curto + ' (' + d.disponivel + '/' + d.porProva + ')';
      }).join(', ') + '.' : null,
      onclick: function () {
        var r = global.Exam.novoSimulado(id);
        if (r.erro) return;
        global.App.abrirSessao(r.sessao);
      }
    }));

    acoes.appendChild(cartaoAcao({
      titulo: 'Treinar por matéria',
      texto: 'Escolha disciplina, assunto, dificuldade e quantidade. Sem cronômetro, para estudar ' +
             'um tópico de cada vez.',
      botao: 'Montar treino',
      onclick: function () { global.App.ir('treino', { cargo: id }); }
    }));

    var pendentes = global.Store.idsPendentes().filter(function (qid) {
      var q = global.Bank.porId(qid);
      return q && q.cargos.indexOf(id) !== -1;
    });
    acoes.appendChild(cartaoAcao({
      titulo: 'Minhas questões erradas',
      texto: pendentes.length
        ? pendentes.length + ' questão(ões) esperando revanche. Quando você acerta uma delas, ela sai da lista.'
        : 'Nada pendente. As questões que você errar aparecem aqui para refazer.',
      botao: 'Refazer as erradas',
      desabilitado: pendentes.length === 0,
      onclick: function () { global.App.ir('erradas', { cargo: id }); }
    }));

    acoes.appendChild(cartaoAcao({
      titulo: 'Desempenho',
      texto: 'Evolução das notas, acertos por disciplina e por assunto — para saber onde o estudo ' +
             'ainda não pegou.',
      botao: 'Ver desempenho',
      desabilitado: hist.length === 0,
      onclick: function () { global.App.ir('desempenho', { cargo: id }); }
    }));

    raiz.appendChild(el('div', { class: 'secao' }, [acoes]));

    // composição da prova
    var tb = el('tbody');
    c.distribuicao.forEach(function (d) {
      var det = rod.detalhe.filter(function (x) { return x.disciplina === d.disciplina; })[0];
      tb.appendChild(el('tr', {}, [
        el('td', { texto: global.EDITAL.DISCIPLINAS[d.disciplina].rotulo }),
        el('td', { class: 'num', texto: String(d.qtd) }),
        el('td', { class: 'num', texto: String(det.disponivel) }),
        el('td', { class: 'num', texto: String(det.meta) }),
        el('td', { class: 'num', texto: det.provas + '×' })
      ]));
    });
    tb.appendChild(el('tr', {}, [
      el('td', { html: '<b>Total</b>' }),
      el('td', { class: 'num', html: '<b>' + global.EDITAL.totalQuestoes(id) + '</b>' }),
      el('td', { class: 'num', texto: '' }),
      el('td', { class: 'num', texto: '' }),
      el('td', { class: 'num', html: '<b>' + rod.provas + '×</b>' })
    ]));

    raiz.appendChild(el('div', { class: 'secao' }, [
      el('header', {}, [
        el('h3', { class: 'sub', texto: 'Composição da prova e rodízio disponível' }),
        el('p', { class: 'legenda', style: 'margin-bottom:0', texto:
          'A última coluna mostra quantos simulados completos cabem no banco sem repetir ' +
          'nenhuma questão.' })
      ]),
      el('div', { class: 'cartao' }, [
        el('table', { class: 'tabela' }, [
          el('thead', {}, [ el('tr', {}, [
            el('th', { texto: 'Disciplina' }),
            el('th', { class: 'num', texto: 'Na prova' }),
            el('th', { class: 'num', texto: 'No banco' }),
            el('th', { class: 'num', texto: 'Meta' }),
            el('th', { class: 'num', texto: 'Provas' })
          ])]),
          tb
        ])
      ])
    ]));

    // últimos simulados
    if (hist.length) {
      var tb2 = el('tbody');
      hist.slice().reverse().slice(0, 10).forEach(function (s) {
        var cl = global.Exam.classificar(s.percentual);
        tb2.appendChild(el('tr', {}, [
          el('td', { texto: dataHora(s.ts) }),
          el('td', { texto: s.rotulo }),
          el('td', { class: 'num', texto: s.acertos + '/' + s.total }),
          el('td', { class: 'num', texto: nota(s.nota) }),
          el('td', { texto: cl.rotulo }),
          el('td', { class: 'num', texto: global.Exam.formatarTempo(s.tempoSeg) })
        ]));
      });
      raiz.appendChild(el('div', { class: 'secao' }, [
        el('header', {}, [ el('h3', { class: 'sub', texto: 'Últimos simulados' }) ]),
        el('div', { class: 'cartao' }, [
          el('table', { class: 'tabela' }, [
            el('thead', {}, [ el('tr', {}, [
              el('th', { texto: 'Quando' }), el('th', { texto: 'Prova' }),
              el('th', { class: 'num', texto: 'Acertos' }), el('th', { class: 'num', texto: 'Nota' }),
              el('th', { texto: 'Faixa' }), el('th', { class: 'num', texto: 'Tempo' })
            ])]),
            tb2
          ])
        ])
      ]));
    }

    return raiz;
  };

  function descricaoDistribuicao(c) {
    return c.distribuicao.map(function (d) {
      return d.qtd + ' de ' + global.EDITAL.DISCIPLINAS[d.disciplina].curto;
    }).join(', ');
  }

  function cartaoAcao(o) {
    return el('div', { class: 'cartao cartao-pad' }, [
      el('h3', { class: 'sub', texto: o.titulo }),
      el('p', { style: 'font-size:14px;color:var(--ink-2);margin:0 0 16px;line-height:1.55', texto: o.texto }),
      o.aviso ? el('p', { class: 'referencia', style: 'margin-bottom:12px;color:var(--flag)', texto: o.aviso }) : null,
      el('button', {
        class: 'btn btn-bloco', disabled: o.desabilitado ? true : null, onclick: o.onclick
      }, o.botao)
    ]);
  }

  function trilha(caminho, atual) {
    var filhos = [];
    caminho.forEach(function (p) {
      filhos.push(el('button', { onclick: function () { global.App.ir(p.tela, p.params || {}); } }, p.rotulo));
      filhos.push(document.createTextNode('  ›  '));
    });
    filhos.push(document.createTextNode(atual));
    return el('nav', { class: 'trilha' }, filhos);
  }
  Telas._trilha = trilha;

  /* ======================================================================
     PROVA
     ====================================================================== */
  Telas.prova = function (sessao) {
    bind();
    var raiz = el('div', {});
    var c = global.EDITAL.CARGOS[sessao.cargoId];

    var cron = el('div', { class: 'cronometro', texto: '--:--' });
    var cronRot = el('div', { class: 'cronometro-rot',
      texto: sessao.duracaoSeg ? 'Tempo restante' : 'Tempo decorrido' });
    var contador = el('div', { style: 'font-size:13px;color:var(--ink-2)' });
    var trilhoI = el('i', { style: 'width:0%' });

    var barraProva = el('div', { class: 'barra-prova' }, [
      el('div', {}, [cron]),
      el('div', { class: 'progresso' }, [ contador, el('div', { class: 'trilho' }, [trilhoI]) ]),
      el('button', { class: 'btn btn-min', onclick: pedirFinalizar }, 'Finalizar prova')
    ]);

    var painelQuestao = el('div', { class: 'cartao questao' });
    var folhaWrap = el('div', {});

    function pedirFinalizar() {
      var faltam = sessao.total() - sessao.respondidas();
      global.UI.confirmar({
        titulo: 'Finalizar a prova?',
        texto: faltam
          ? '<b>' + faltam + ' questão(ões) sem resposta.</b> Elas contam como não respondidas. ' +
            'Depois de finalizar você vê o gabarito e não dá para voltar.'
          : 'Todas as questões foram respondidas. Depois de finalizar você vê o gabarito e não dá para voltar.',
        rotuloOk: 'Finalizar',
        aoConfirmar: function () {
          var res = sessao.finalizar();
          global.App.abrirResultado(sessao, res);
        }
      });
    }

    function desenharQuestao() {
      global.UI.limpar(painelQuestao);
      var q = sessao.questaoAtual();
      if (!q) return;

      painelQuestao.appendChild(el('div', { class: 'questao-cab' }, [
        el('span', { class: 'questao-num', texto: 'Questão ' + (sessao.indice + 1) }),
        el('span', { class: 'questao-disc', texto: global.EDITAL.DISCIPLINAS[q.disciplina].rotulo }),
        el('span', { class: 'questao-assunto', texto: '· ' + q.assunto })
      ]));

      painelQuestao.appendChild(el('div', { class: 'enunciado', html: q.enunciado }));

      var resp = sessao.respostas[sessao.indice];
      var travada = sessao.confirmada();

      var ul = el('ul', { class: 'alternativas' });
      q.alternativas.forEach(function (texto, i) {
        var marcada = resp === i;
        var cls = 'alt';
        if (travada) {
          if (i === q._correta) cls += ' certa';
          else if (marcada) cls += ' errada';
        } else if (marcada) cls += ' marcada';
        ul.appendChild(el('li', {}, [
          el('button', {
            class: cls, type: 'button', disabled: travada ? true : null,
            'aria-pressed': marcada ? 'true' : 'false',
            onclick: function () { sessao.responder(i); desenhar(); }
          }, [
            el('span', { class: 'alt-letra', texto: global.Bank.LETRAS[i] }),
            el('span', {}, [
              el('span', { html: texto }),
              travada && marcada ? el('span', { class: 'referencia', style: 'display:block;margin-top:4px',
                texto: 'sua marcação' }) : null,
              travada && i === q._correta ? el('span', { class: 'referencia',
                style: 'display:block;margin-top:4px;color:var(--seal)', texto: 'gabarito' }) : null
            ])
          ])
        ]));
      });
      painelQuestao.appendChild(ul);

      if (travada) {
        var acertou = resp === q._correta;
        painelQuestao.appendChild(el('div', { class: 'explicacao' }, [
          el('span', { class: 'rot', texto: (acertou ? 'Você acertou · ' : 'Você errou · ') +
            'Por que a resposta é ' + global.Bank.LETRAS[q._correta] }),
          el('div', { html: q.explicacao })
        ]));
        painelQuestao.appendChild(el('div', { class: 'referencia', texto: q.referencia }));
      }

      painelQuestao.appendChild(el('div', { class: 'nav-questao' }, [
        el('button', {
          class: 'btn btn-2', disabled: sessao.indice === 0 ? true : null,
          onclick: function () { sessao.anterior(); desenhar(); }
        }, '← Anterior'),
        el('button', {
          class: 'btn btn-2',
          disabled: resp === null || travada ? true : null,
          onclick: function () { sessao.responder(resp); desenhar(); }
        }, 'Limpar marcação'),
        travada ? null : el('button', {
          class: 'btn btn-2',
          disabled: resp === null ? true : null,
          title: 'Mostra o gabarito e a explicação. Depois disso a resposta não pode ser alterada.',
          onclick: function () { sessao.confirmarResposta(); desenhar(); }
        }, 'Confirmar e ver resposta'),
        el('span', { class: 'espaco' }),
        sessao.indice === sessao.total() - 1
          ? el('button', { class: 'btn btn-seal', onclick: pedirFinalizar }, 'Finalizar prova')
          : el('button', {
              class: 'btn', onclick: function () { sessao.proxima(); desenhar(); }
            }, 'Próxima →')
      ]));
    }

    function desenharFolha() {
      global.UI.limpar(folhaWrap);
      folhaWrap.appendChild(global.UI.folhaDeRespostas({
        sessao: sessao, modo: 'prova',
        aoClicar: function (i) { sessao.irPara(i); desenhar(); }
      }));
    }

    function desenharBarra() {
      var resp = sessao.respondidas(), tot = sessao.total();
      contador.textContent = resp + ' de ' + tot + ' respondidas';
      trilhoI.style.width = (tot ? resp / tot * 100 : 0) + '%';
    }

    function desenhar() {
      desenharQuestao();
      desenharFolha();
      desenharBarra();
      painelQuestao.scrollIntoView({ block: 'nearest' });
    }

    function tick() {
      // if (sessao.finalizada) return;
      // if (sessao.duracaoSeg) {
      //   var r = sessao.restanteSeg();
      //   cron.textContent = global.Exam.formatarTempo(r);
      //   cron.className = 'cronometro' + (r <= 300 ? ' critico' : r <= 900 ? ' alerta' : '');
      //   if (r <= 0) {
      //     clearInterval(sessao._tick);
      //     var res = sessao.finalizar();
      //     global.App.abrirResultado(sessao, res, true);
      //   }
      // } else {
      //   cron.textContent = global.Exam.formatarTempo(sessao.decorridoSeg());
      // }
    }

    raiz.appendChild(el('div', {}, [
      el('p', { class: 'eyebrow', texto: c.nomeCurto + ' · ' + c.edital }),
      el('h2', { class: 'titulo', style: 'font-size:20px', texto: sessao.rotulo })
    ]));
    raiz.appendChild(barraProva);
    raiz.appendChild(el('div', { class: 'prova' }, [ painelQuestao, folhaWrap ]));

    desenhar();
    tick();
    sessao._tick = setInterval(tick, 1000);
    setInterval(function () { if (!sessao.finalizada) sessao.salvar(); }, 10000);

    // atalhos de teclado
    raiz._teclas = function (e) {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      var k = e.key.toUpperCase();
      var idx = ['A', 'B', 'C', 'D', 'E'].indexOf(k);
      if (idx >= 0) { sessao.responder(idx); desenhar(); }
      else if (e.key === 'ArrowRight') { sessao.proxima(); desenhar(); }
      else if (e.key === 'ArrowLeft') { sessao.anterior(); desenhar(); }
    };
    document.addEventListener('keydown', raiz._teclas);

    return raiz;
  };

  /* ======================================================================
     RESULTADO
     ====================================================================== */
  Telas.resultado = function (ctx) {
    bind();
    var sessao = ctx.sessao, res = ctx.resultado;
    var c = global.EDITAL.CARGOS[sessao.cargoId];
    var raiz = el('div', {});

    if (ctx.porTempo) {
      raiz.appendChild(el('div', { class: 'aviso alerta' }, [
        el('b', { texto: 'O tempo acabou' }),
        document.createTextNode('A prova foi finalizada automaticamente ao completar ' +
          (c.duracaoMin / 60) + ' horas, como acontece na prova real.')
      ]));
    }

    raiz.appendChild(el('div', {}, [
      el('p', { class: 'eyebrow', texto: c.nomeCurto + ' · ' + sessao.rotulo }),
      el('h2', { class: 'titulo', texto: 'Resultado' })
    ]));

    var detalhe = res.acertos + ' acertos, ' + res.erros + ' erros e ' +
                  res.brancos + ' não respondidas em ' + res.total + ' questões · ' +
                  global.Exam.formatarTempo(res.tempoSeg) + ' de prova';

    raiz.appendChild(el('div', { class: 'selo ' + res.classificacao.chave }, [
      el('div', { class: 'selo-nota', html: nota(res.nota) + ' <small>/ 10</small>' }),
      el('div', { class: 'selo-txt' }, [
        el('div', { class: 'classe', texto: res.classificacao.rotulo }),
        el('div', { class: 'detalhe', texto: detalhe })
      ])
    ]));

    if (res.modo === 'simulado') {
      raiz.appendChild(el('div', { class: 'secao' }, [
        el('div', { class: 'aviso ' + (res.habilitado ? 'ok' : 'erro') }, [
          el('b', { texto: res.habilitado
            ? 'Acima da nota mínima de habilitação'
            : 'Abaixo da nota mínima de habilitação' }),
          document.createTextNode(
            'O edital exige pontuação igual ou superior a ' + nota(c.notaMinima) +
            ', o que corresponde a ' + global.EDITAL.acertosParaHabilitacao(sessao.cargoId) +
            ' acertos em ' + global.EDITAL.totalQuestoes(sessao.cargoId) + ' questões. ' +
            (sessao.cargoId === 'gcm'
              ? 'Para a GCM há ainda o corte do item 14.2: só os 250 melhores seguem para o TAF. '
              : '') +
            'Não existe outra nota de corte divulgada; a classificação final depende do desempenho dos demais candidatos.')
        ])
      ]));
    }

    raiz.appendChild(el('div', { class: 'secao' }, [
      painel([
        { rot: 'Percentual',      val: pct(res.percentual) + '%' },
        { rot: 'Acertos',         val: String(res.acertos) },
        { rot: 'Erros',           val: String(res.erros) },
        { rot: 'Não respondidas', val: String(res.brancos) }
      ])
    ]));

    // desempenho por disciplina
    var tbD = el('tbody');
    c.distribuicao.forEach(function (d) {
      var x = res.porDisciplina[d.disciplina];
      if (!x) return;
      var p = x.total ? x.acertos / x.total * 100 : 0;
      tbD.appendChild(el('tr', {}, [
        el('td', { texto: global.EDITAL.DISCIPLINAS[d.disciplina].rotulo }),
        el('td', { class: 'num', texto: x.acertos + '/' + x.total }),
        el('td', { class: 'num', texto: pct(p) + '%' }),
        el('td', {}, [barra(p)])
      ]));
    });
    raiz.appendChild(el('div', { class: 'secao' }, [
      el('header', {}, [ el('h3', { class: 'sub', texto: 'Desempenho por disciplina' }) ]),
      el('div', { class: 'cartao' }, [
        el('table', { class: 'tabela' }, [
          el('thead', {}, [ el('tr', {}, [
            el('th', { texto: 'Disciplina' }), el('th', { class: 'num', texto: 'Acertos' }),
            el('th', { class: 'num', texto: '%' }), el('th', { texto: '' })
          ])]),
          tbD
        ])
      ])
    ]));

    // desempenho por assunto
    var assuntos = Object.keys(res.porAssunto).map(function (k) { return res.porAssunto[k]; })
      .sort(function (a, b) {
        var pa = a.acertos / a.total, pb = b.acertos / b.total;
        if (pa !== pb) return pa - pb;
        return b.total - a.total;
      });
    var tbA = el('tbody');
    assuntos.forEach(function (a) {
      var p = a.acertos / a.total * 100;
      tbA.appendChild(el('tr', {}, [
        el('td', { texto: a.assunto }),
        el('td', { style: 'color:var(--ink-3);font-size:13px',
                   texto: global.EDITAL.DISCIPLINAS[a.disciplina].curto }),
        el('td', { class: 'num', texto: a.acertos + '/' + a.total }),
        el('td', {}, [barra(p)])
      ]));
    });
    raiz.appendChild(el('div', { class: 'secao' }, [
      el('header', {}, [
        el('h3', { class: 'sub', texto: 'Desempenho por assunto' }),
        el('p', { class: 'legenda', style: 'margin-bottom:0',
                  texto: 'Do pior para o melhor — é por onde vale começar a revisão.' })
      ]),
      el('div', { class: 'cartao' }, [
        el('table', { class: 'tabela' }, [
          el('thead', {}, [ el('tr', {}, [
            el('th', { texto: 'Assunto' }), el('th', { texto: 'Disciplina' }),
            el('th', { class: 'num', texto: 'Acertos' }), el('th', { texto: '' })
          ])]),
          tbA
        ])
      ])
    ]));

    // espelho + ações
    raiz.appendChild(el('div', { class: 'secao' }, [
      el('div', { class: 'grade grade-2' }, [
        global.UI.folhaDeRespostas({
          sessao: sessao, modo: 'espelho', resultado: res,
          aoClicar: function (i) { global.App.abrirRevisao(sessao, res, 'todas', i); }
        }),
        el('div', { class: 'cartao cartao-pad' }, [
          el('h3', { class: 'sub', texto: 'E agora' }),
          el('p', { style: 'font-size:14px;color:var(--ink-2);margin:0 0 16px', texto:
            'O espelho ao lado mostra sua marcação em azul e o gabarito em verde. ' +
            'Clique em qualquer linha para ir direto àquela questão na revisão.' }),
          el('div', { class: 'linha-btns' }, [
            el('button', { class: 'btn', onclick: function () {
              global.App.abrirRevisao(sessao, res, res.erros ? 'erradas' : 'todas');
            }}, res.erros ? 'Revisar as ' + res.erros + ' erradas' : 'Revisar todas as questões'),
            el('button', { class: 'btn btn-2', onclick: function () {
              global.App.ir('cargo', { cargo: sessao.cargoId });
            }}, 'Voltar ao painel do cargo')
          ])
        ])
      ])
    ]));

    return raiz;
  };

  /* ======================================================================
     REVISÃO
     ====================================================================== */
  Telas.revisao = function (ctx) {
    bind();
    var sessao = ctx.sessao, res = ctx.resultado;
    var filtroAtual = ctx.filtro || 'todas';
    var raiz = el('div', {});
    var lista = el('div', {});

    raiz.appendChild(trilha([
      { rotulo: 'Início', tela: 'inicio' },
      { rotulo: global.EDITAL.CARGOS[sessao.cargoId].nomeCurto, tela: 'cargo', params: { cargo: sessao.cargoId } }
    ], 'Revisão'));

    raiz.appendChild(el('div', {}, [
      el('p', { class: 'eyebrow', texto: sessao.rotulo }),
      el('h2', { class: 'titulo', texto: 'Revisão das questões' }),
      el('p', { class: 'legenda', texto:
        'Cada questão traz a sua marcação, a alternativa correta e por que ela é a correta.' })
    ]));

    var contagens = {
      todas: res.total, erradas: res.erros, acertadas: res.acertos, brancas: res.brancos
    };
    var filtros = el('div', { class: 'filtros-revisao' });
    [
      { chave: 'todas',     rotulo: 'Todas' },
      { chave: 'erradas',   rotulo: 'Só as erradas' },
      { chave: 'acertadas', rotulo: 'Só as acertadas' },
      { chave: 'brancas',   rotulo: 'Não respondidas' }
    ].forEach(function (f) {
      filtros.appendChild(el('button', {
        class: 'chip' + (filtroAtual === f.chave ? ' ativo' : ''),
        onclick: function () { filtroAtual = f.chave; desenhar(); }
      }, [
        document.createTextNode(f.rotulo),
        el('span', { class: 'cont', texto: String(contagens[f.chave]) })
      ]));
    });
    raiz.appendChild(filtros);
    raiz.appendChild(lista);

    function desenhar() {
      global.UI.limpar(filtros);
      [
        { chave: 'todas',     rotulo: 'Todas' },
        { chave: 'erradas',   rotulo: 'Só as erradas' },
        { chave: 'acertadas', rotulo: 'Só as acertadas' },
        { chave: 'brancas',   rotulo: 'Não respondidas' }
      ].forEach(function (f) {
        filtros.appendChild(el('button', {
          class: 'chip' + (filtroAtual === f.chave ? ' ativo' : ''),
          onclick: function () { filtroAtual = f.chave; desenhar(); }
        }, [
          document.createTextNode(f.rotulo),
          el('span', { class: 'cont', texto: String(contagens[f.chave]) })
        ]));
      });

      global.UI.limpar(lista);
      var mapa = { erradas: 'erro', acertadas: 'acerto', brancas: 'branco' };
      var alvo = mapa[filtroAtual];
      var itens = res.detalhes.filter(function (d) { return !alvo || d.status === alvo; });

      if (!itens.length) {
        lista.appendChild(el('div', { class: 'vazio' }, [
          el('p', { texto: 'Nenhuma questão nesta categoria.' })
        ]));
        return;
      }

      itens.forEach(function (d) {
        lista.appendChild(itemRevisao(sessao, d));
      });
    }

    desenhar();

    if (typeof ctx.focar === 'number') {
      setTimeout(function () {
        var alvo = document.getElementById('rev-' + ctx.focar);
        if (alvo) alvo.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    }

    raiz.appendChild(el('div', { class: 'secao' }, [
      el('div', { class: 'linha-btns' }, [
        el('button', { class: 'btn btn-2', onclick: function () {
          global.App.abrirResultado(sessao, res);
        }}, '← Voltar ao resultado'),
        el('button', { class: 'btn', onclick: function () {
          global.App.ir('cargo', { cargo: sessao.cargoId });
        }}, 'Painel do cargo')
      ])
    ]));

    return raiz;
  };

  function itemRevisao(sessao, d) {
    var q = sessao.questaoEm(d.indice);
    var rotulo = { acerto: 'Acertou', erro: 'Errou', branco: 'Não respondeu' }[d.status];

    var ul = el('ul', { class: 'alternativas' });
    q.alternativas.forEach(function (texto, i) {
      var cls = 'alt';
      if (i === d.correta) cls += ' certa';
      else if (i === d.respondida) cls += ' errada';
      ul.appendChild(el('li', {}, [
        el('div', { class: cls }, [
          el('span', { class: 'alt-letra', texto: global.Bank.LETRAS[i] }),
          el('span', {}, [
            el('span', { html: texto }),
            i === d.respondida ? el('span', { class: 'referencia', style: 'display:block;margin-top:4px',
              texto: 'sua marcação' }) : null,
            i === d.correta ? el('span', { class: 'referencia', style: 'display:block;margin-top:4px;color:var(--seal)',
              texto: 'gabarito' }) : null
          ])
        ])
      ]));
    });

    return el('article', { class: 'rev-item ' + d.status, id: 'rev-' + d.indice }, [
      el('div', { class: 'rev-cab' }, [
        el('span', { class: 'questao-num', texto: 'Questão ' + (d.indice + 1) }),
        el('span', { class: 'rev-status ' + d.status, texto: rotulo }),
        el('span', { class: 'questao-disc', texto: global.EDITAL.DISCIPLINAS[q.disciplina].rotulo }),
        el('span', { class: 'questao-assunto', texto: '· ' + q.assunto }),
        global.UI.tag(q.dificuldade)
      ]),
      el('div', { class: 'enunciado', html: q.enunciado }),
      ul,
      el('div', { class: 'explicacao' }, [
        el('span', { class: 'rot', texto: 'Por que a resposta é ' + global.Bank.LETRAS[d.correta] }),
        el('div', { html: q.explicacao })
      ]),
      el('div', { class: 'referencia', texto: q.referencia + '  ·  id ' + q.id })
    ]);
  }

  /* ======================================================================
     TREINO POR MATÉRIA
     ====================================================================== */
  Telas.treino = function (params) {
    bind();
    var id = params.cargo;
    var c = global.EDITAL.CARGOS[id];
    var raiz = el('div', {});

    raiz.appendChild(trilha([
      { rotulo: 'Início', tela: 'inicio' },
      { rotulo: c.nomeCurto, tela: 'cargo', params: { cargo: id } }
    ], 'Treinar por matéria'));

    raiz.appendChild(el('div', {}, [
      el('p', { class: 'eyebrow', texto: c.nomeCurto }),
      el('h2', { class: 'titulo', texto: 'Treinar por matéria' }),
      el('p', { class: 'legenda', texto:
        'Sem cronômetro e sem compromisso com a distribuição do edital. ' +
        'As questões que você ainda não viu entram primeiro; depois as que você errou.' })
    ]));

    var estado = { disciplina: '', bloco: '', assunto: '', dificuldade: '', qtd: 20, naoVistas: false };

    var selDisc = el('select', { onchange: function () {
      estado.disciplina = this.value; estado.bloco = ''; estado.assunto = ''; desenhar();
    }});
    var selBloco = el('select', { onchange: function () {
      estado.bloco = this.value; estado.assunto = ''; desenhar();
    }});
    var selAssunto = el('select', { onchange: function () { estado.assunto = this.value; desenhar(); }});
    var selDif = el('select', { onchange: function () { estado.dificuldade = this.value; desenhar(); }});
    var inpQtd = el('input', { type: 'number', min: '1', max: '100', value: '20',
      onchange: function () { estado.qtd = parseInt(this.value, 10) || 20; desenhar(); }});
    var chkNovas = el('input', { type: 'checkbox',
      onchange: function () { estado.naoVistas = this.checked; desenhar(); }});

    var resumo = el('div', { class: 'aviso' });
    var btn = el('button', { class: 'btn btn-bloco', onclick: iniciar }, 'Começar treino');

    function opcoes(sel, itens, vazio) {
      global.UI.limpar(sel);
      sel.appendChild(el('option', { value: '', texto: vazio }));
      itens.forEach(function (i) {
        sel.appendChild(el('option', { value: i.valor, texto: i.rotulo }));
      });
    }

    function desenhar() {
      // disciplinas do cargo
      opcoes(selDisc, c.distribuicao.map(function (d) {
        return { valor: d.disciplina, rotulo: global.EDITAL.DISCIPLINAS[d.disciplina].rotulo };
      }), 'Todas as disciplinas');
      selDisc.value = estado.disciplina;

      // blocos e assuntos do pool correspondente
      var pool = estado.disciplina ? global.Bank.poolDe(id, estado.disciplina) : null;
      var arvore = pool ? global.Bank.arvore(pool) : [];

      opcoes(selBloco, arvore
        .filter(function (b) { return b.assuntos.some(function (a) { return a.tem > 0; }); })
        .map(function (b) { return { valor: b.bloco, rotulo: b.bloco }; }), 'Todos os blocos');
      selBloco.value = estado.bloco;
      selBloco.disabled = !pool;

      var assuntos = [];
      arvore.forEach(function (b) {
        if (estado.bloco && b.bloco !== estado.bloco) return;
        b.assuntos.forEach(function (a) {
          if (a.tem > 0) assuntos.push({ valor: a.assunto, rotulo: a.assunto + ' (' + a.tem + ')' });
        });
      });
      opcoes(selAssunto, assuntos, 'Todos os assuntos');
      selAssunto.value = estado.assunto;
      selAssunto.disabled = !pool;

      opcoes(selDif, Object.keys(global.EDITAL.DIFICULDADES).map(function (k) {
        return { valor: k, rotulo: global.EDITAL.DIFICULDADES[k].rotulo };
      }), 'Qualquer dificuldade');
      selDif.value = estado.dificuldade;

      var m = global.Selector.montarTreino(id, {
        disciplina: estado.disciplina || null,
        bloco: estado.bloco || null,
        assunto: estado.assunto || null,
        dificuldade: estado.dificuldade || null,
        somenteNaoVistas: estado.naoVistas
      }, estado.qtd);

      global.UI.limpar(resumo);
      if (m.disponivel === 0) {
        resumo.className = 'aviso erro';
        resumo.appendChild(el('b', { texto: 'Nenhuma questão com esses filtros' }));
        resumo.appendChild(document.createTextNode(
          'Tente afrouxar um filtro — desmarcar "só as que nunca vi" costuma resolver.'));
        btn.disabled = true;
      } else {
        resumo.className = 'aviso ok';
        resumo.appendChild(el('b', { texto: m.disponivel + ' questão(ões) disponível(is)' }));
        resumo.appendChild(document.createTextNode(
          'O treino vai usar ' + Math.min(estado.qtd, m.disponivel) + '.'));
        btn.disabled = false;
      }
    }

    function iniciar() {
      var rotulo = 'Treino';
      if (estado.assunto) rotulo = 'Treino · ' + estado.assunto;
      else if (estado.bloco) rotulo = 'Treino · ' + estado.bloco;
      else if (estado.disciplina) rotulo = 'Treino · ' + global.EDITAL.DISCIPLINAS[estado.disciplina].rotulo;

      var r = global.Exam.novoTreino(id, {
        disciplina: estado.disciplina || null,
        bloco: estado.bloco || null,
        assunto: estado.assunto || null,
        dificuldade: estado.dificuldade || null,
        somenteNaoVistas: estado.naoVistas
      }, estado.qtd, rotulo);
      if (r.erro) return;
      global.App.abrirSessao(r.sessao);
    }

    raiz.appendChild(el('div', { class: 'cartao cartao-pad' }, [
      el('div', { class: 'grade grade-2' }, [
        el('div', {}, [
          el('div', { class: 'campo' }, [ el('label', { texto: 'Disciplina' }), selDisc ]),
          el('div', { class: 'campo' }, [ el('label', { texto: 'Bloco' }), selBloco ]),
          el('div', { class: 'campo' }, [ el('label', { texto: 'Assunto' }), selAssunto ])
        ]),
        el('div', {}, [
          el('div', { class: 'campo' }, [ el('label', { texto: 'Dificuldade' }), selDif ]),
          el('div', { class: 'campo' }, [ el('label', { texto: 'Quantidade de questões' }), inpQtd ]),
          el('div', { class: 'campo' }, [
            el('label', { texto: 'Filtro adicional' }),
            el('label', { style: 'display:flex;gap:8px;align-items:center;font-size:14px;text-transform:none;letter-spacing:0;font-family:var(--sans);color:var(--ink)' }, [
              chkNovas, document.createTextNode('Só questões que eu ainda não vi')
            ])
          ])
        ])
      ]),
      resumo,
      btn
    ]));

    desenhar();
    return raiz;
  };

  /* ======================================================================
     MINHAS QUESTÕES ERRADAS
     ====================================================================== */
  Telas.erradas = function (params) {
    bind();
    var id = params.cargo;
    var c = global.EDITAL.CARGOS[id];
    var raiz = el('div', {});

    raiz.appendChild(trilha([
      { rotulo: 'Início', tela: 'inicio' },
      { rotulo: c.nomeCurto, tela: 'cargo', params: { cargo: id } }
    ], 'Minhas questões erradas'));

    var pendentes = global.Store.idsPendentes()
      .map(function (qid) { return global.Bank.porId(qid); })
      .filter(function (q) { return q && q.cargos.indexOf(id) !== -1; });
    var recuperadas = global.Store.idsRecuperadas()
      .map(function (qid) { return global.Bank.porId(qid); })
      .filter(function (q) { return q && q.cargos.indexOf(id) !== -1; });

    raiz.appendChild(el('div', {}, [
      el('p', { class: 'eyebrow', texto: c.nomeCurto }),
      el('h2', { class: 'titulo', texto: 'Minhas questões erradas' }),
      el('p', { class: 'legenda', texto:
        'Uma questão fica aqui até você acertá-la. Quando isso acontece, ela migra para ' +
        '"recuperadas" — que é o número que mostra a evolução real do estudo.' })
    ]));

    raiz.appendChild(el('div', { class: 'secao' }, [
      painel([
        { rot: 'Pendentes',   val: String(pendentes.length) },
        { rot: 'Recuperadas', val: String(recuperadas.length) },
        { rot: 'Taxa de recuperação', val: (pendentes.length + recuperadas.length)
            ? pct(recuperadas.length / (pendentes.length + recuperadas.length) * 100) + '%' : '—' },
        { rot: 'Questões do cargo', val: String(global.Bank.elegiveis(id).length) }
      ])
    ]));

    if (!pendentes.length) {
      raiz.appendChild(el('div', { class: 'secao' }, [
        el('div', { class: 'vazio' }, [
          el('p', { texto: recuperadas.length
            ? 'Nada pendente — você já acertou tudo o que tinha errado antes.'
            : 'Nada pendente ainda. Faça um simulado ou um treino: as questões que você errar vêm parar aqui.' }),
          el('button', { class: 'btn', onclick: function () {
            global.App.ir('cargo', { cargo: id });
          }}, 'Voltar ao painel do cargo')
        ])
      ]));
      return raiz;
    }

    // agrupamento por disciplina/assunto
    var grupos = {};
    pendentes.forEach(function (q) {
      var k = q.disciplina + '§' + q.assunto;
      (grupos[k] = grupos[k] || { disciplina: q.disciplina, assunto: q.assunto, itens: [] }).itens.push(q);
    });
    var tb = el('tbody');
    Object.keys(grupos).map(function (k) { return grupos[k]; })
      .sort(function (a, b) { return b.itens.length - a.itens.length; })
      .forEach(function (g) {
        tb.appendChild(el('tr', {}, [
          el('td', { texto: g.assunto }),
          el('td', { style: 'color:var(--ink-3);font-size:13px',
                     texto: global.EDITAL.DISCIPLINAS[g.disciplina].curto }),
          el('td', { class: 'num', texto: String(g.itens.length) })
        ]));
      });

    var qtd = Math.min(pendentes.length, 20);
    raiz.appendChild(el('div', { class: 'secao' }, [
      el('div', { class: 'grade grade-2' }, [
        el('div', { class: 'cartao' }, [
          el('table', { class: 'tabela' }, [
            el('thead', {}, [ el('tr', {}, [
              el('th', { texto: 'Assunto pendente' }), el('th', { texto: 'Disciplina' }),
              el('th', { class: 'num', texto: 'Questões' })
            ])]),
            tb
          ])
        ]),
        el('div', { class: 'cartao cartao-pad' }, [
          el('h3', { class: 'sub', texto: 'Refazer agora' }),
          el('p', { style: 'font-size:14px;color:var(--ink-2);margin:0 0 16px', texto:
            'As alternativas vêm em ordem diferente da primeira vez, então não dá para acertar de memória.' }),
          el('div', { class: 'linha-btns' }, [
            el('button', { class: 'btn', onclick: function () {
              var r = global.Exam.novaRevisaoErradas(id, qtd);
              if (!r.erro) global.App.abrirSessao(r.sessao);
            }}, 'Refazer ' + qtd + ' questões'),
            pendentes.length > qtd ? el('button', { class: 'btn btn-2', onclick: function () {
              var r = global.Exam.novaRevisaoErradas(id, pendentes.length);
              if (!r.erro) global.App.abrirSessao(r.sessao);
            }}, 'Refazer todas as ' + pendentes.length) : null
          ])
        ])
      ])
    ]));

    return raiz;
  };

  /* ======================================================================
     DESEMPENHO
     ====================================================================== */
  Telas.desempenho = function (params) {
    bind();
    var id = params.cargo;
    var c = global.EDITAL.CARGOS[id];
    var hist = global.Store.simulados(id);
    var raiz = el('div', {});

    raiz.appendChild(trilha([
      { rotulo: 'Início', tela: 'inicio' },
      { rotulo: c.nomeCurto, tela: 'cargo', params: { cargo: id } }
    ], 'Desempenho'));

    raiz.appendChild(el('div', {}, [
      el('p', { class: 'eyebrow', texto: c.nomeCurto }),
      el('h2', { class: 'titulo', texto: 'Desempenho' })
    ]));

    if (!hist.length) {
      raiz.appendChild(el('div', { class: 'vazio' }, [
        el('p', { texto: 'Nenhum simulado completo ainda. Faça o primeiro para começar a acompanhar a evolução.' }),
        el('button', { class: 'btn', onclick: function () { global.App.ir('cargo', { cargo: id }); }},
           'Voltar ao painel do cargo')
      ]));
      return raiz;
    }

    var melhor = hist.reduce(function (m, s) { return Math.max(m, s.nota); }, 0);
    var media = hist.reduce(function (s, x) { return s + x.nota; }, 0) / hist.length;
    var acertos = hist.reduce(function (s, x) { return s + x.acertos; }, 0);
    var totalQ = hist.reduce(function (s, x) { return s + x.total; }, 0);

    raiz.appendChild(el('div', { class: 'secao' }, [
      painel([
        { rot: 'Simulados', val: String(hist.length) },
        { rot: 'Melhor nota', val: nota(melhor), sub: '/ 10' },
        { rot: 'Nota média', val: nota(media), sub: '/ 10' },
        { rot: 'Acertos totais', val: pct(acertos / totalQ * 100) + '%' }
      ])
    ]));

    raiz.appendChild(el('div', { class: 'secao' }, [
      el('header', {}, [
        el('h3', { class: 'sub', texto: 'Evolução das notas' }),
        el('p', { class: 'legenda', style: 'margin-bottom:0', texto:
          'A linha tracejada marca a nota mínima de habilitação prevista no edital (5,0).' })
      ]),
      el('div', { class: 'cartao cartao-pad' }, [grafico(hist, c)])
    ]));

    // acumulado por disciplina
    var accD = {};
    hist.forEach(function (s) {
      Object.keys(s.porDisciplina || {}).forEach(function (d) {
        var x = s.porDisciplina[d];
        var a = accD[d] || { total: 0, acertos: 0 };
        a.total += x.total; a.acertos += x.acertos; accD[d] = a;
      });
    });
    var tbD = el('tbody');
    c.distribuicao.forEach(function (d) {
      var x = accD[d.disciplina];
      if (!x) return;
      var p = x.acertos / x.total * 100;
      tbD.appendChild(el('tr', {}, [
        el('td', { texto: global.EDITAL.DISCIPLINAS[d.disciplina].rotulo }),
        el('td', { class: 'num', texto: x.acertos + '/' + x.total }),
        el('td', { class: 'num', texto: pct(p) + '%' }),
        el('td', {}, [barra(p)])
      ]));
    });
    raiz.appendChild(el('div', { class: 'secao' }, [
      el('header', {}, [ el('h3', { class: 'sub', texto: 'Acumulado por disciplina' }) ]),
      el('div', { class: 'cartao' }, [
        el('table', { class: 'tabela' }, [
          el('thead', {}, [ el('tr', {}, [
            el('th', { texto: 'Disciplina' }), el('th', { class: 'num', texto: 'Acertos' }),
            el('th', { class: 'num', texto: '%' }), el('th', { texto: '' })
          ])]),
          tbD
        ])
      ])
    ]));

    // acumulado por assunto
    var accA = {};
    hist.forEach(function (s) {
      Object.keys(s.porAssunto || {}).forEach(function (k) {
        var x = s.porAssunto[k];
        var a = accA[k] || { disciplina: x.disciplina, assunto: x.assunto, total: 0, acertos: 0 };
        a.total += x.total; a.acertos += x.acertos; accA[k] = a;
      });
    });
    var listaA = Object.keys(accA).map(function (k) { return accA[k]; })
      .sort(function (a, b) { return (a.acertos / a.total) - (b.acertos / b.total); });
    var tbA = el('tbody');
    listaA.forEach(function (a) {
      var p = a.acertos / a.total * 100;
      tbA.appendChild(el('tr', {}, [
        el('td', { texto: a.assunto }),
        el('td', { style: 'color:var(--ink-3);font-size:13px',
                   texto: global.EDITAL.DISCIPLINAS[a.disciplina].curto }),
        el('td', { class: 'num', texto: a.acertos + '/' + a.total }),
        el('td', {}, [barra(p)])
      ]));
    });
    raiz.appendChild(el('div', { class: 'secao' }, [
      el('header', {}, [
        el('h3', { class: 'sub', texto: 'Acumulado por assunto' }),
        el('p', { class: 'legenda', style: 'margin-bottom:0',
                  texto: 'Ordenado do pior aproveitamento para o melhor.' })
      ]),
      el('div', { class: 'cartao' }, [
        el('table', { class: 'tabela' }, [
          el('thead', {}, [ el('tr', {}, [
            el('th', { texto: 'Assunto' }), el('th', { texto: 'Disciplina' }),
            el('th', { class: 'num', texto: 'Acertos' }), el('th', { texto: '' })
          ])]),
          tbA
        ])
      ])
    ]));

    return raiz;
  };

  /** Gráfico de linha em SVG puro — sem biblioteca externa. */
  function grafico(hist, cargo) {
    var W = 720, H = 200, ml = 34, mr = 12, mt = 14, mb = 26;
    var iw = W - ml - mr, ih = H - mt - mb;
    var n = hist.length;
    var x = function (i) { return ml + (n === 1 ? iw / 2 : i / (n - 1) * iw); };
    var y = function (v) { return mt + ih - (v / 10) * ih; };

    var svg = ['<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="img" ' +
               'aria-label="Evolução das notas nos simulados" style="display:block">'];

    for (var g = 0; g <= 10; g += 2) {
      svg.push('<line x1="' + ml + '" y1="' + y(g) + '" x2="' + (W - mr) + '" y2="' + y(g) +
               '" stroke="#e2e6ed" stroke-width="1"/>');
      svg.push('<text x="' + (ml - 7) + '" y="' + (y(g) + 4) + '" text-anchor="end" ' +
               'font-family="ui-monospace,monospace" font-size="10" fill="#5b6880">' + g + '</text>');
    }
    svg.push('<line x1="' + ml + '" y1="' + y(cargo.notaMinima) + '" x2="' + (W - mr) +
             '" y2="' + y(cargo.notaMinima) + '" stroke="#a8221b" stroke-width="1.5" stroke-dasharray="5 4"/>');

    var pts = hist.map(function (s, i) { return x(i) + ',' + y(s.nota); }).join(' ');
    if (n > 1) {
      svg.push('<polyline points="' + pts + '" fill="none" stroke="#1f3d8f" stroke-width="2" ' +
               'stroke-linejoin="round" stroke-linecap="round"/>');
    }
    hist.forEach(function (s, i) {
      svg.push('<circle cx="' + x(i) + '" cy="' + y(s.nota) + '" r="4" fill="#fff" ' +
               'stroke="#1f3d8f" stroke-width="2"><title>Simulado ' + (i + 1) + ': nota ' +
               nota(s.nota) + '</title></circle>');
    });
    for (var i = 0; i < n; i++) {
      if (n <= 12 || i % Math.ceil(n / 12) === 0) {
        svg.push('<text x="' + x(i) + '" y="' + (H - 8) + '" text-anchor="middle" ' +
                 'font-family="ui-monospace,monospace" font-size="10" fill="#5b6880">' + (i + 1) + '</text>');
      }
    }
    svg.push('</svg>');
    return global.UI.el('div', { html: svg.join('') });
  }

  /* ======================================================================
     AUDITORIA DO BANCO
     ====================================================================== */
  Telas.auditoria = function () {
    bind();
    var raiz = el('div', {});
    var r = global.Bank.resumo();
    var probs = global.Bank.problemas();

    raiz.appendChild(trilha([{ rotulo: 'Início', tela: 'inicio' }], 'Auditoria do banco'));

    raiz.appendChild(el('div', {}, [
      el('p', { class: 'eyebrow', texto: 'Verificação automática' }),
      el('h2', { class: 'titulo', texto: 'Auditoria do banco de questões' }),
      el('p', { class: 'legenda', texto:
        'Toda questão é conferida ao carregar: cinco alternativas, uma única resposta correta, ' +
        'gabarito dentro da faixa, explicação, referência e enquadramento na matriz de cobertura. ' +
        'Os problemas encontrados aparecem abaixo.' })
    ]));

    raiz.appendChild(el('div', { class: 'secao' }, [
      painel([
        { rot: 'Questões', val: String(r.total) },
        { rot: 'Erros bloqueantes', val: String(r.erros) },
        { rot: 'Alertas', val: String(r.alertas) },
        { rot: 'Armazenamento', val: global.Store.persistente() ? 'OK' : 'Bloqueado' }
      ])
    ]));

    // distribuição de dificuldade
    var alvo = { facil: 20, media: 55, dificil: 25 };
    var tbDif = el('tbody');
    ['facil', 'media', 'dificil'].forEach(function (k) {
      var q = r.dificuldade[k] || 0;
      var p = r.total ? q / r.total * 100 : 0;
      tbDif.appendChild(el('tr', {}, [
        el('td', { texto: global.EDITAL.DIFICULDADES[k].rotulo }),
        el('td', { class: 'num', texto: String(q) }),
        el('td', { class: 'num', texto: pct(p) + '%' }),
        el('td', { class: 'num', texto: alvo[k] + '%' }),
        el('td', { class: 'num', texto: (p - alvo[k] >= 0 ? '+' : '') + pct(p - alvo[k]) })
      ]));
    });
    raiz.appendChild(el('div', { class: 'secao' }, [
      el('header', {}, [ el('h3', { class: 'sub', texto: 'Distribuição de dificuldade' }) ]),
      el('div', { class: 'cartao' }, [
        el('table', { class: 'tabela' }, [
          el('thead', {}, [ el('tr', {}, [
            el('th', { texto: 'Nível' }), el('th', { class: 'num', texto: 'Questões' }),
            el('th', { class: 'num', texto: 'Real' }), el('th', { class: 'num', texto: 'Alvo' }),
            el('th', { class: 'num', texto: 'Desvio' })
          ])]),
          tbDif
        ])
      ])
    ]));

    // matriz de cobertura
    global.EDITAL.ORDEM_CARGOS.forEach(function (cid) {
      var c = global.EDITAL.CARGOS[cid];
      var blocos = el('div', {});
      c.distribuicao.forEach(function (d) {
        var arv = global.Bank.arvore(d.pool);
        var tb = el('tbody');
        var somaAlvo = 0, somaTem = 0;
        arv.forEach(function (b) {
          b.assuntos.forEach(function (a, i) {
            somaAlvo += a.alvo; somaTem += a.tem;
            tb.appendChild(el('tr', {}, [
              el('td', { style: 'color:var(--ink-3);font-size:13px', texto: i === 0 ? b.bloco : '' }),
              el('td', { texto: a.assunto }),
              el('td', { class: 'num', texto: String(a.tem) }),
              el('td', { class: 'num', texto: String(a.alvo) }),
              el('td', {}, [barra(a.alvo ? Math.min(100, a.tem / a.alvo * 100) : 0)])
            ]));
          });
        });
        tb.appendChild(el('tr', {}, [
          el('td', {}), el('td', { html: '<b>Total do pool</b>' }),
          el('td', { class: 'num', html: '<b>' + somaTem + '</b>' }),
          el('td', { class: 'num', html: '<b>' + somaAlvo + '</b>' }),
          el('td', {})
        ]));
        blocos.appendChild(el('div', { class: 'secao' }, [
          el('h3', { class: 'sub', style: 'font-size:15px',
                     texto: global.EDITAL.DISCIPLINAS[d.disciplina].rotulo +
                            '  ·  ' + d.qtd + ' na prova  ·  pool "' + d.pool + '"' }),
          el('p', { class: 'referencia', style: 'margin:-8px 0 10px',
                    texto: global.EDITAL.POOLS[d.pool].origem }),
          el('div', { class: 'cartao' }, [
            el('table', { class: 'tabela' }, [
              el('thead', {}, [ el('tr', {}, [
                el('th', { texto: 'Bloco' }), el('th', { texto: 'Assunto' }),
                el('th', { class: 'num', texto: 'Banco' }), el('th', { class: 'num', texto: 'Alvo' }),
                el('th', { texto: 'Cobertura' })
              ])]),
              tb
            ])
          ])
        ]));
      });

      raiz.appendChild(el('div', { class: 'secao' }, [
        el('header', {}, [
          el('p', { class: 'eyebrow', texto: c.edital }),
          el('h3', { class: 'sub', style: 'font-size:19px', texto: c.nome })
        ]),
        blocos
      ]));
    });

    // notas e divergências
    raiz.appendChild(el('div', { class: 'secao' }, [
      el('header', {}, [ el('h3', { class: 'sub', texto: 'Divergências, exclusões e limitações' }) ])
    ].concat(global.EDITAL.NOTAS_AUDITORIA.map(function (n) {
      var classe = { divergencia: 'alerta', exclusao: '', inclusao: 'ok',
                     peso: '', vigencia: 'alerta', limitacao: '' }[n.tipo] || '';
      return el('div', { class: 'aviso ' + classe }, [
        el('b', { texto: n.titulo }),
        document.createTextNode(n.texto)
      ]);
    }))));

    // problemas encontrados
    if (probs.length) {
      var tbP = el('tbody');
      probs.forEach(function (p) {
        tbP.appendChild(el('tr', {}, [
          el('td', { texto: p.gravidade === 'erro' ? 'Erro' : 'Alerta',
                     style: 'color:' + (p.gravidade === 'erro' ? 'var(--flag)' : 'var(--brass)') +
                            ';font-weight:600;font-size:13px' }),
          el('td', { style: 'font-family:var(--mono);font-size:12px', texto: p.pool }),
          el('td', { style: 'font-family:var(--mono);font-size:12px', texto: p.id }),
          el('td', { texto: p.mensagem })
        ]));
      });
      raiz.appendChild(el('div', { class: 'secao' }, [
        el('header', {}, [
          el('h3', { class: 'sub', texto: 'Ocorrências da validação (' + probs.length + ')' })
        ]),
        el('div', { class: 'cartao' }, [
          el('table', { class: 'tabela' }, [
            el('thead', {}, [ el('tr', {}, [
              el('th', { texto: 'Tipo' }), el('th', { texto: 'Pool' }),
              el('th', { texto: 'Questão' }), el('th', { texto: 'O que foi encontrado' })
            ])]),
            tbP
          ])
        ])
      ]));
    } else {
      raiz.appendChild(el('div', { class: 'secao' }, [
        el('div', { class: 'aviso ok' }, [
          el('b', { texto: 'Nenhuma ocorrência' }),
          document.createTextNode('Todas as questões passaram nas verificações estruturais e de cobertura.')
        ])
      ]));
    }

    // dados do usuário
    raiz.appendChild(el('div', { class: 'secao' }, [
      el('header', {}, [ el('h3', { class: 'sub', texto: 'Seus dados' }) ]),
      el('div', { class: 'cartao cartao-pad' }, [
        el('p', { style: 'font-size:14px;color:var(--ink-2);margin:0 0 16px', texto:
          'O progresso fica só neste navegador. Exporte se quiser levar para outro computador.' }),
        el('div', { class: 'linha-btns' }, [
          el('button', { class: 'btn btn-2', onclick: exportar }, 'Exportar progresso'),
          el('button', { class: 'btn btn-2', onclick: importar }, 'Importar progresso'),
          el('button', { class: 'btn btn-flag', onclick: function () {
            global.UI.confirmar({
              titulo: 'Apagar todo o progresso?',
              texto: 'Isso remove simulados, estatísticas e a lista de questões erradas. Não dá para desfazer.',
              rotuloOk: 'Apagar tudo', perigo: true,
              aoConfirmar: function () { global.Store.limparTudo(); global.App.ir('inicio', {}); }
            });
          }}, 'Apagar todo o progresso')
        ])
      ])
    ]));

    function exportar() {
      var blob = new Blob([global.Store.exportar()], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'progresso-limeira-2026.json';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
    }
    function importar() {
      var inp = document.createElement('input');
      inp.type = 'file'; inp.accept = 'application/json';
      inp.onchange = function () {
        var f = inp.files[0]; if (!f) return;
        var fr = new FileReader();
        fr.onload = function () {
          try { global.Store.importar(fr.result); global.App.ir('inicio', {}); }
          catch (e) { alert('Não consegui ler esse arquivo: ' + e.message); }
        };
        fr.readAsText(f);
      };
      inp.click();
    }

    return raiz;
  };

  global.Telas = Telas;

})(window);
