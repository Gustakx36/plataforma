/* =============================================================================
   edital.js — CONFIGURAÇÃO AUTORITATIVA
   Todos os valores deste arquivo foram extraídos diretamente dos editais
   publicados no Jornal Oficial de Limeira nº 7294, de 31/07/2026.

   Edital 01/2026 -> páginas 11 a 142 do jornal (132 páginas próprias)
   Edital 02/2026 -> páginas 143 a 197 do jornal (55 páginas próprias)

   Retificações verificadas em 16/08/2026 no site do AVANÇASP:
   - Edital 01/2026: Retificação nº 1, de 13/08/2026. NÃO afeta Assistente
     Administrativo nem Analista de Sistemas (alterou apenas cargos da
     Educação, o Cap. 4, o item 6.4.5 e uma data do cronograma).
   - Edital 02/2026: nenhuma retificação publicada.

   NÃO ALTERE as quantidades de `distribuicao` sem conferir o Capítulo 12
   do edital correspondente.
   ========================================================================== */
(function (global) {
  'use strict';

  /* ---------------------------------------------------------------------
     DISCIPLINAS
     `pool` identifica o conjunto de questões elegíveis. Português tem dois
     pools porque o conteúdo programático de Ensino Médio e de Ensino
     Superior DIVERGE (o de Superior acrescenta Figuras de Linguagem,
     Análise sintática, Coesão e Redação oficial).
     Matemática/RL é literalmente idêntico nos três níveis; Informática é
     idêntica entre Ensino Médio (Ed. 02) e Ensino Médio/Técnico (Ed. 01).
     --------------------------------------------------------------------- */
  var DISCIPLINAS = {
    portugues:   { rotulo: 'Língua Portuguesa',            curto: 'Português'  },
    matematica:  { rotulo: 'Matemática e Raciocínio Lógico', curto: 'Mat./R.L.' },
    informatica: { rotulo: 'Noções de Informática',        curto: 'Informática' },
    especificos: { rotulo: 'Conhecimentos Específicos',    curto: 'Específicos' }
  };

  var ORDEM_DISCIPLINAS = ['portugues', 'matematica', 'informatica', 'especificos'];

  var DIFICULDADES = {
    facil:   { rotulo: 'Fácil',   peso: 0.20 },
    media:   { rotulo: 'Média',   peso: 0.55 },
    dificil: { rotulo: 'Difícil', peso: 0.25 }
  };

  /* ---------------------------------------------------------------------
     CARGOS
     `distribuicao` reproduz o quadro do Capítulo 12 de cada edital.
     --------------------------------------------------------------------- */
  var CARGOS = {

    gcm: {
      id: 'gcm',
      nome: 'Guarda Civil Municipal – 3ª Classe',
      nomeCurto: 'Guarda Civil Municipal',
      edital: 'Concurso Público 02/2026',
      editalRef: 'Edital Limeira 02/2026 — Anexo II',
      nivel: 'Ensino Médio Completo + CNH "AB"',
      vagas: '25 + cadastro reserva',
      vencimento: 'R$ 3.243,23',
      dataProva: '29/11/2026',
      duracaoMin: 180,
      notaMinima: 5.0,
      pontuacaoMaxima: 10.0,
      // Capítulo 12, item 12.1 do Edital 02/2026
      distribuicao: [
        { disciplina: 'portugues',   qtd: 10, pool: 'lp_medio'  },
        { disciplina: 'matematica',  qtd: 10, pool: 'mrl'       },
        { disciplina: 'informatica', qtd:  5, pool: 'info'      },
        { disciplina: 'especificos', qtd: 25, pool: 'esp_gcm'   }
      ],
      // Item 18.4 do Edital 02/2026
      desempate: ['Conhecimentos Específicos', 'Língua Portuguesa',
                  'Matemática e Raciocínio Lógico', 'Noções de Informática'],
      fasesSeguintes: [
        'Teste Antropométrico e Teste de Aptidão Física (TAF)',
        'Avaliação Psicológica e Exame Médico Específicos',
        'Investigação Social',
        'Curso de Formação'
      ],
      observacaoHabilitacao:
        'Habilitado quem obtiver 5,0 ou mais E estiver entre os 250 convocados ' +
        'para o TAF (item 14.2). São 25 acertos em 50 questões.'
    },

    assistente: {
      id: 'assistente',
      nome: 'Assistente Administrativo',
      nomeCurto: 'Assistente Administrativo',
      edital: 'Concurso Público 01/2026',
      editalRef: 'Edital Limeira 01/2026 — Anexo II',
      nivel: 'Ensino Médio Completo',
      vagas: '5 + cadastro reserva',
      vencimento: 'R$ 3.306,26',
      dataProva: '13/12/2026 (Período 3, 9h00)',
      duracaoMin: 180,
      notaMinima: 5.0,
      pontuacaoMaxima: 10.0,
      // Capítulo 12, item 12.1 do Edital 01/2026
      distribuicao: [
        { disciplina: 'portugues',   qtd: 10, pool: 'lp_medio'  },
        { disciplina: 'matematica',  qtd:  5, pool: 'mrl'       },
        { disciplina: 'informatica', qtd:  5, pool: 'info'      },
        { disciplina: 'especificos', qtd: 20, pool: 'esp_aa'    }
      ],
      // Item 17.7 do Edital 01/2026 (alíneas aplicáveis ao cargo)
      desempate: ['Prova Objetiva', 'Conhecimentos Específicos', 'Língua Portuguesa',
                  'Matemática e Raciocínio Lógico', 'Noções de Informática'],
      fasesSeguintes: [],
      observacaoHabilitacao:
        'Habilitado quem obtiver 5,0 ou mais (item 13.8). São 20 acertos em 40 questões.'
    },

    analista: {
      id: 'analista',
      nome: 'Analista de Sistemas',
      nomeCurto: 'Analista de Sistemas',
      edital: 'Concurso Público 01/2026',
      editalRef: 'Edital Limeira 01/2026 — Anexo II',
      nivel: 'Ensino Superior (Proc. de Dados, Análise de Sistemas, Ciência ou Eng. da Computação) + 1 ano de experiência',
      vagas: '1 + cadastro reserva',
      vencimento: 'R$ 10.251,38',
      dataProva: '13/12/2026 (Período 3, 9h00)',
      duracaoMin: 180,
      notaMinima: 5.0,
      pontuacaoMaxima: 10.5, // 10 (objetiva) + 0,5 (títulos) — item 17.2
      // ATENÇÃO: o Capítulo 12 do Edital 01/2026 NÃO prevê Noções de
      // Informática para este cargo. São 50 questões: 10 + 10 + 30.
      distribuicao: [
        { disciplina: 'portugues',   qtd: 10, pool: 'lp_superior' },
        { disciplina: 'matematica',  qtd: 10, pool: 'mrl'         },
        { disciplina: 'especificos', qtd: 30, pool: 'esp_as'      }
      ],
      desempate: ['Prova de Títulos', 'Prova Objetiva', 'Conhecimentos Específicos',
                  'Língua Portuguesa', 'Matemática e Raciocínio Lógico'],
      fasesSeguintes: ['Prova de Títulos (até 0,5 ponto)'],
      observacaoHabilitacao:
        'Habilitado quem obtiver 5,0 ou mais (item 13.8). São 25 acertos em 50 questões. ' +
        'A pontuação final pode chegar a 10,5 com a Prova de Títulos.'
    }
  };

  var ORDEM_CARGOS = ['gcm', 'assistente', 'analista'];

  /* ---------------------------------------------------------------------
     POOLS — quais cargos cada conjunto de questões atende
     --------------------------------------------------------------------- */
  var POOLS = {
    lp_medio:    { disciplina: 'portugues',   cargos: ['gcm', 'assistente'], meta: 100,
                   origem: 'Anexo II — Língua Portuguesa, nível Médio. Texto idêntico nos Editais 01/2026 e 02/2026.' },
    lp_superior: { disciplina: 'portugues',   cargos: ['analista'],          meta: 110,
                   origem: 'Anexo II — Língua Portuguesa, nível Superior (Edital 01/2026).' },
    mrl:         { disciplina: 'matematica',  cargos: ['gcm', 'assistente', 'analista'], meta: 100,
                   origem: 'Anexo II — Matemática e Raciocínio Lógico. Texto idêntico nos três níveis.' },
    info:        { disciplina: 'informatica', cargos: ['gcm', 'assistente'], meta: 50,
                   origem: 'Anexo II — Noções de Informática. Texto idêntico nos Editais 01/2026 e 02/2026.' },
    esp_gcm:     { disciplina: 'especificos', cargos: ['gcm'],               meta: 210,
                   origem: 'Anexo II — Conhecimentos Específicos, Guarda Civil Municipal – 3ª Classe (Edital 02/2026).' },
    esp_aa:      { disciplina: 'especificos', cargos: ['assistente'],        meta: 130,
                   origem: 'Anexo II — Conhecimentos Específicos, Assistente Administrativo (Edital 01/2026).' },
    esp_as:      { disciplina: 'especificos', cargos: ['analista'],          meta: 210,
                   origem: 'Anexo II — Conhecimentos Específicos, Analista de Sistemas (Edital 01/2026).' }
  };

  /* ---------------------------------------------------------------------
     MATRIZ DE COBERTURA
     pool -> bloco -> assunto -> quantidade-alvo de questões no banco.
     É a referência usada pela tela de Auditoria para apontar lacunas.
     --------------------------------------------------------------------- */
  var MATRIZ = {

    lp_medio: [
      { bloco: 'Compreensão e semântica', assuntos: [
        { assunto: 'Leitura e interpretação de textos', alvo: 24 },
        { assunto: 'Sinônimos e antônimos',             alvo: 7  },
        { assunto: 'Sentido próprio e figurado',        alvo: 7  }
      ]},
      { bloco: 'Gramática e norma', assuntos: [
        { assunto: 'Classes de palavras',          alvo: 14 },
        { assunto: 'Pontuação',                    alvo: 10 },
        { assunto: 'Concordância verbal e nominal', alvo: 10 },
        { assunto: 'Ortografia',                   alvo: 9  },
        { assunto: 'Regência verbal e nominal',    alvo: 7  },
        { assunto: 'Colocação pronominal',         alvo: 6  },
        { assunto: 'Crase',                        alvo: 6  }
      ]}
    ],

    lp_superior: [
      { bloco: 'Compreensão e semântica', assuntos: [
        { assunto: 'Leitura e interpretação de textos',            alvo: 20 },
        { assunto: 'Sinônimos, antônimos, sentido próprio e figurado', alvo: 8 },
        { assunto: 'Figuras de linguagem',                         alvo: 8  },
        { assunto: 'Coesão',                                       alvo: 8  }
      ]},
      { bloco: 'Gramática e norma', assuntos: [
        { assunto: 'Classes de palavras',           alvo: 10 },
        { assunto: 'Análise sintática',             alvo: 10 },
        { assunto: 'Pontuação',                     alvo: 8  },
        { assunto: 'Concordância verbal e nominal', alvo: 8  },
        { assunto: 'Ortografia',                    alvo: 6  },
        { assunto: 'Regência verbal e nominal',     alvo: 6  },
        { assunto: 'Colocação pronominal',          alvo: 5  },
        { assunto: 'Crase',                         alvo: 5  }
      ]},
      { bloco: 'Redação oficial', assuntos: [
        { assunto: 'Redação oficial', alvo: 8 }
      ]}
    ],

    mrl: [
      { bloco: 'Aritmética e proporcionalidade', assuntos: [
        { assunto: 'Operações com números reais',           alvo: 7 },
        { assunto: 'MMC e MDC',                             alvo: 5 },
        { assunto: 'Razão e proporção',                     alvo: 6 },
        { assunto: 'Porcentagem',                           alvo: 9 },
        { assunto: 'Regra de três simples e composta',      alvo: 9 },
        { assunto: 'Média aritmética simples e ponderada',  alvo: 5 },
        { assunto: 'Juros simples',                         alvo: 5 }
      ]},
      { bloco: 'Álgebra, grandezas e medidas', assuntos: [
        { assunto: 'Sistema de equações do 1º grau',        alvo: 6 },
        { assunto: 'Relação entre grandezas: tabelas e gráficos', alvo: 7 },
        { assunto: 'Sistemas de medidas usuais',            alvo: 4 }
      ]},
      { bloco: 'Geometria', assuntos: [
        { assunto: 'Noções de geometria: perímetro, área, volume, ângulo e Pitágoras', alvo: 11 }
      ]},
      { bloco: 'Raciocínio lógico', assuntos: [
        { assunto: 'Estruturas lógicas e lógica de argumentação', alvo: 8 },
        { assunto: 'Diagramas lógicos',                           alvo: 6 },
        { assunto: 'Sequências numéricas e figurais',             alvo: 6 },
        { assunto: 'Estrutura lógica de relações arbitrárias',    alvo: 6 }
      ]}
    ],

    info: [
      { bloco: 'Sistema operacional', assuntos: [
        { assunto: 'MS-Windows', alvo: 10 }
      ]},
      { bloco: 'Aplicativos de escritório', assuntos: [
        { assunto: 'MS-Excel',      alvo: 13 },
        { assunto: 'MS-Word',       alvo: 10 },
        { assunto: 'MS-PowerPoint', alvo: 6  }
      ]},
      { bloco: 'Internet e comunicação', assuntos: [
        { assunto: 'Internet: URL, links, sites, busca e impressão', alvo: 6 },
        { assunto: 'Correio eletrônico',                             alvo: 5 }
      ]}
    ],

    esp_gcm: [
      { bloco: 'Noções de Direito Constitucional', assuntos: [
        { assunto: 'Princípios fundamentais (arts. 1º a 4º)',        alvo: 6  },
        { assunto: 'Direitos e garantias fundamentais (arts. 5º a 11)', alvo: 12 },
        { assunto: 'Organização do Estado (arts. 18 a 31)',          alvo: 6  },
        { assunto: 'Administração Pública (arts. 37 a 41)',          alvo: 6  },
        { assunto: 'Segurança pública (art. 144)',                   alvo: 4  }
      ]},
      { bloco: 'Noções de Direito Administrativo', assuntos: [
        { assunto: 'Estado, governo e Administração Pública',        alvo: 4 },
        { assunto: 'Princípios da Administração Pública',            alvo: 5 },
        { assunto: 'Poderes administrativos',                        alvo: 6 },
        { assunto: 'Poder de polícia',                               alvo: 5 },
        { assunto: 'Ato administrativo: conceito, requisitos e atributos', alvo: 5 },
        { assunto: 'Ato administrativo: classificação e espécies',   alvo: 3 },
        { assunto: 'Invalidação, anulação, revogação e prescrição',  alvo: 4 }
      ]},
      { bloco: 'Noções de Direito Penal', assuntos: [
        { assunto: 'Crimes contra a pessoa (arts. 121 a 154)',       alvo: 10 },
        { assunto: 'Crimes contra o patrimônio (arts. 155 a 183)',   alvo: 9  },
        { assunto: 'Crimes contra a fé pública',                     alvo: 4  },
        { assunto: 'Crimes praticados por funcionário público (arts. 312 a 327)', alvo: 5 },
        { assunto: 'Crimes praticados por particular contra a Administração (arts. 328 a 337-A)', alvo: 4 }
      ]},
      { bloco: 'Legislação de trânsito', assuntos: [
        { assunto: 'Sistema Nacional de Trânsito: composição',       alvo: 4 },
        { assunto: 'Registro e licenciamento de veículos',           alvo: 3 },
        { assunto: 'Habilitação',                                    alvo: 4 },
        { assunto: 'Normas gerais de circulação e conduta',          alvo: 6 },
        { assunto: 'Sinalização, segurança e velocidade',            alvo: 4 },
        { assunto: 'Infrações e penalidades',                        alvo: 5 },
        { assunto: 'Crimes de trânsito',                             alvo: 4 }
      ]},
      { bloco: 'Legislação específica', assuntos: [
        { assunto: 'Lei 13.022/2014 — Estatuto Geral das Guardas Municipais', alvo: 12 },
        { assunto: 'Lei 10.826/2003 — Estatuto do Desarmamento',     alvo: 8 },
        { assunto: 'Lei 8.069/1990 — ECA',                           alvo: 8 },
        { assunto: 'Lei 13.869/2019 — Abuso de autoridade',          alvo: 7 },
        { assunto: 'Lei 11.340/2006 — Maria da Penha',               alvo: 7 },
        { assunto: 'Lei 10.741/2003 — Estatuto da Pessoa Idosa',     alvo: 6 },
        { assunto: 'Lei 11.343/2006 — Lei de Drogas',                alvo: 6 },
        { assunto: 'Lei 13.675/2018 — SUSP',                         alvo: 5 },
        { assunto: 'Lei 13.060/2014 — Instrumentos de menor potencial ofensivo', alvo: 4 }
      ]},
      { bloco: 'Noções de Direito Civil', assuntos: [
        { assunto: 'Capacidade jurídica (arts. 1º a 10 do CC)',      alvo: 5 },
        { assunto: 'Bens considerados em si mesmos (arts. 79 a 91 do CC)', alvo: 5 },
        { assunto: 'Bens públicos (arts. 98 a 103 do CC)',           alvo: 4 }
      ]},
      { bloco: 'Processo penal e primeiros socorros', assuntos: [
        { assunto: 'CPP — fundada suspeita e flagrante',             alvo: 5 },
        { assunto: 'Noções de primeiros socorros',                   alvo: 4 }
      ]}
    ],

    esp_aa: [
      { bloco: 'Rotinas administrativas e redação técnica', assuntos: [
        { assunto: 'Documentos oficiais: atas, ofícios e memorandos', alvo: 12 },
        { assunto: 'Formulários padronizados',                        alvo: 5  },
        { assunto: 'Tabelas, planilhas, organogramas e fluxogramas',  alvo: 9  }
      ]},
      { bloco: 'Arquivística', assuntos: [
        { assunto: 'Organização e classificação de arquivos',         alvo: 9 },
        { assunto: 'Manutenção e conservação de documentos',          alvo: 5 },
        { assunto: 'Temporalidade, descarte e eliminação',            alvo: 8 }
      ]},
      { bloco: 'Gestão de materiais e suprimentos', assuntos: [
        { assunto: 'Recebimento e conferência de materiais e notas fiscais', alvo: 7 },
        { assunto: 'Controle de estoque: armazenamento, distribuição e reposição', alvo: 9 },
        { assunto: 'Relacionamento com fornecedores',                 alvo: 4 }
      ]},
      { bloco: 'Processos administrativos', assuntos: [
        { assunto: 'Autuação, registro e numeração de processos',     alvo: 9 },
        { assunto: 'Formalização e encaminhamento de processos',      alvo: 7 }
      ]},
      { bloco: 'Noções de orçamento e finanças', assuntos: [
        { assunto: 'Levantamento de dados e cálculos para previsão de gastos', alvo: 10 },
        { assunto: 'Prestação de contas da unidade',                  alvo: 6  }
      ]},
      { bloco: 'Atendimento ao público', assuntos: [
        { assunto: 'Técnicas de recepção e comunicação interpessoal', alvo: 9 },
        { assunto: 'Registro de recados e encaminhamentos',           alvo: 5 }
      ]},
      { bloco: 'Ética e princípios', assuntos: [
        { assunto: 'Ética e sigilo profissional',                     alvo: 8 },
        { assunto: 'Princípios da Administração Pública',             alvo: 8 }
      ]}
    ],

    esp_as: [
      { bloco: 'Engenharia de Software e Análise de Sistemas', assuntos: [
        { assunto: 'Ciclo de vida e metodologias de desenvolvimento', alvo: 9 },
        { assunto: 'Levantamento, análise e especificação de requisitos', alvo: 9 },
        { assunto: 'Modelagem de processos e análise de negócios',    alvo: 6 },
        { assunto: 'UML: casos de uso, classes, sequência e atividades', alvo: 10 },
        { assunto: 'Testes de software',                              alvo: 6 },
        { assunto: 'Manutenção, implantação e homologação',           alvo: 5 }
      ]},
      { bloco: 'Programação e Desenvolvimento de Sistemas', assuntos: [
        { assunto: 'Lógica de programação e algoritmos',              alvo: 9 },
        { assunto: 'Estruturas de dados',                             alvo: 8 },
        { assunto: 'Programação orientada a objetos',                 alvo: 10 },
        { assunto: 'HTML, CSS e JavaScript',                          alvo: 7 },
        { assunto: 'APIs, Web Services e integração entre sistemas',  alvo: 7 },
        { assunto: 'Versionamento de código',                         alvo: 4 }
      ]},
      { bloco: 'Banco de Dados', assuntos: [
        { assunto: 'Modelagem conceitual, lógica e física',           alvo: 9 },
        { assunto: 'Modelo relacional e normalização',                alvo: 8 },
        { assunto: 'Linguagem SQL: consultas',                        alvo: 12 },
        { assunto: 'Procedures, funções e views',                     alvo: 5 },
        { assunto: 'Administração, backup e recuperação',             alvo: 6 },
        { assunto: 'Integridade e segurança das informações',         alvo: 5 }
      ]},
      { bloco: 'Infraestrutura, Redes e Segurança da Informação', assuntos: [
        { assunto: 'Redes de computadores e arquitetura TCP/IP',      alvo: 11 },
        { assunto: 'Protocolos e serviços de rede',                   alvo: 8  },
        { assunto: 'Sistemas operacionais Windows Server e Linux',    alvo: 8  },
        { assunto: 'Segurança da informação, controle de acesso e criptografia', alvo: 9 },
        { assunto: 'Lei 13.709/2018 — LGPD',                          alvo: 9  }
      ]},
      { bloco: 'Governança, Gestão e Suporte de TI', assuntos: [
        { assunto: 'Governança de TI e PDTI',                         alvo: 6 },
        { assunto: 'Gestão de projetos de TI',                        alvo: 5 },
        { assunto: 'ITIL e COBIT',                                    alvo: 6 },
        { assunto: 'Contratação e gestão de serviços de TI',          alvo: 3 }
      ]},
      { bloco: 'Computação em Nuvem e Tecnologias Modernas', assuntos: [
        { assunto: 'Computação em nuvem: IaaS, PaaS e SaaS',          alvo: 5 },
        { assunto: 'Containers, virtualização e arquiteturas modernas', alvo: 3 }
      ]},
      { bloco: 'Ética', assuntos: [
        { assunto: 'Ética e sigilo profissional',                     alvo: 2 }
      ]}
    ]
  };

  /* ---------------------------------------------------------------------
     Divergências e limitações declaradas — exibidas na tela de Auditoria.
     --------------------------------------------------------------------- */
  var NOTAS_AUDITORIA = [
    {
      tipo: 'divergencia',
      titulo: 'Analista de Sistemas não tem Noções de Informática',
      texto: 'O Capítulo 12 do Edital 01/2026 prevê, para Analista de Sistemas e ' +
             'Analista Programador, 10 questões de Língua Portuguesa, 10 de Matemática ' +
             'e Raciocínio Lógico e 30 de Conhecimentos Específicos — total de 50, em 3 horas. ' +
             'Não há linha de Noções de Informática para esse cargo. A plataforma segue o edital.'
    },
    {
      tipo: 'exclusao',
      titulo: 'Legislação municipal da GCM fora do banco',
      texto: 'A LC 622/2011 (Estatuto da Guarda Civil Municipal de Limeira) e demais ' +
             'normas municipais não constam do Anexo II do Edital 02/2026. Aparecem apenas ' +
             'no item 1.4 (norma à qual o servidor nomeado se subordina) e na nota de ' +
             'benefícios. Por isso não geram questões: incluí-las contrariaria o conteúdo programático.'
    },
    {
      tipo: 'inclusao',
      titulo: 'Código de Processo Penal está no edital da GCM',
      texto: 'O Anexo II do Edital 02/2026 exige "Código de Processo Penal (Fundada Suspeita ' +
             'e Flagrante)" para Guarda Civil Municipal. O banco cobre esse tópico.'
    },
    {
      tipo: 'peso',
      titulo: 'O CTB aparece duas vezes no edital da GCM',
      texto: 'O Anexo II lista o Código de Trânsito Brasileiro em dois momentos: como ' +
             '"Legislação de trânsito. Código de Trânsito Brasileiro..." e, adiante, como ' +
             '"Lei nº 9.503/1997 — Código de Trânsito Brasileiro — CTB". A matriz atribui ' +
             'peso alto (30 questões) por causa dessa dupla menção.'
    },
    {
      tipo: 'vigencia',
      titulo: 'Guardas municipais e o art. 144 da CF',
      texto: 'A PEC 37/2022, que incluiria guardas municipais e agentes de trânsito no caput ' +
             'do art. 144, foi aprovada no Senado em 27/05/2025 mas não foi promulgada. ' +
             'O texto vigente mantém seis incisos (o VI, das polícias penais, veio da EC 104/2019) ' +
             'e as guardas municipais apenas no § 8º. As questões usam o texto vigente.'
    },
    {
      tipo: 'vigencia',
      titulo: 'Lei 10.741/2003 chama-se Estatuto da Pessoa Idosa',
      texto: 'A Lei 14.423/2022 alterou a denominação para "Estatuto da Pessoa Idosa". ' +
             'O edital ainda escreve "Estatuto do Idoso". O banco usa a nomenclatura legal vigente.'
    },
    {
      tipo: 'limitacao',
      titulo: 'Retificações posteriores',
      texto: 'Conferido em 16/08/2026: o Edital 01/2026 recebeu a Retificação nº 1 (13/08/2026), ' +
             'que não alterou Assistente Administrativo nem Analista de Sistemas. O Edital 02/2026 ' +
             'não recebeu retificação. As inscrições vão até 31/08/2026, então novas retificações ' +
             'ainda são possíveis — confira o site do AVANÇASP antes da prova.'
    }
  ];

  global.EDITAL = {
    DISCIPLINAS: DISCIPLINAS,
    ORDEM_DISCIPLINAS: ORDEM_DISCIPLINAS,
    DIFICULDADES: DIFICULDADES,
    CARGOS: CARGOS,
    ORDEM_CARGOS: ORDEM_CARGOS,
    POOLS: POOLS,
    MATRIZ: MATRIZ,
    NOTAS_AUDITORIA: NOTAS_AUDITORIA,

    totalQuestoes: function (cargoId) {
      return CARGOS[cargoId].distribuicao.reduce(function (s, d) { return s + d.qtd; }, 0);
    },
    acertosParaHabilitacao: function (cargoId) {
      var total = this.totalQuestoes(cargoId);
      return Math.ceil(total * CARGOS[cargoId].notaMinima / 10);
    }
  };

})(window);
