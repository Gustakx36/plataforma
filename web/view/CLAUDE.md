# Plataforma de Simulados — Concursos Limeira 2026

## O que é

Plataforma de estudo em HTML + CSS + JavaScript puro para três concursos da
Prefeitura de Limeira. O motor está 100% pronto e testado. Falta escrever
questões. **Sua tarefa é escrever questões, não mexer no motor.**

## Restrições inegociáveis

- **Sem ES modules.** Não funcionam em `file://`. Todos os scripts são clássicos
  com namespace global. Não converta nada para `import/export`.
- **Sem npm, sem build, sem framework, sem CDN.** A pasta abre com duplo clique
  no `index.html`, offline.
- **Não altere** `js/core/*`, `js/ui/*`, `js/app.js`, `css/style.css` nem
  `js/data/edital.js` sem me perguntar antes. Eles estão prontos e validados.
- **Questões autorais.** Não copie questões de bancas. Escreva a partir do
  conteúdo programático.

## Fonte autoritativa

Jornal Oficial de Limeira nº 7294, de 31/07/2026.
Edital 01/2026 (Assistente Administrativo, Analista de Sistemas) e
Edital 02/2026 (Guarda Civil Municipal – 3ª Classe).

| Cargo | Port. | Mat./RL | Info. | Espec. | Total | Duração |
|---|---|---|---|---|---|---|
| Guarda Civil Municipal – 3ª Classe | 10 | 10 | 5 | 25 | 50 | 3h |
| Assistente Administrativo | 10 | 5 | 5 | 20 | 40 | 3h |
| Analista de Sistemas | 10 | 10 | — | 30 | 50 | 3h |

Nota: `P = (10 ÷ Q) × TA`. Nota mínima de habilitação: 5,0.

### Três decisões já tomadas — não reverta

1. **Analista de Sistemas NÃO tem Informática.** São 50 questões (10/10/30). O
   briefing original dizia 55 com 5 de Informática; o edital não prevê isso.
2. **Legislação municipal da GCM está fora.** A LC 622/2011 não consta do
   Anexo II do Edital 02/2026. Não gere questões sobre ela.
3. **Código de Processo Penal está dentro** para GCM (fundada suspeita e
   flagrante). O Anexo II exige.

## Arquitetura

```
index.html            ordem de carregamento dos scripts — não reordene
css/style.css
js/data/edital.js     CONFIG AUTORITATIVA: cargos, distribuição, MATRIZ
js/core/store.js      localStorage + fallback em memória
js/core/bank.js       registro e validação automática das questões
js/core/selector.js   sorteio, rodízio, amostragem estratificada
js/core/exam.js       cronômetro, correção, apuração
js/data/q-*.js        OS SETE POOLS — é aqui que você trabalha
js/ui/comum.js        helpers + componente folha de respostas
js/ui/telas.js        as nove telas
js/app.js             bootstrap e roteador
teste-node.js         validação fora do navegador
```

## Schema da questão

```js
{
  id: 'LPM-001',              // prefixo do pool + sequencial, único no banco
  bloco: 'Gramática e norma', // precisa bater EXATAMENTE com a MATRIZ abaixo
  assunto: 'Crase',           // precisa bater EXATAMENTE com a MATRIZ abaixo
  dificuldade: 'media',       // 'facil' | 'media' | 'dificil'
  enunciado: '...',           // aceita HTML: <b>, <pre>, <span class="cod">,
                              // <div class="texto-base"> para texto de apoio
  alternativas: ['...','...','...','...','...'],   // EXATAMENTE 5
  correta: 2,                 // índice 0 a 4
  explicacao: '...',          // por que a correta é correta E por que a
                              // distratora mais tentadora está errada
  referencia: 'Anexo II — Crase',   // conteúdo programático ou artigo de lei
  fixarAlternativas: false    // true só quando embaralhar quebra a questão
                              // (ex.: "todas as anteriores", ordem crescente)
}
```

Os campos `pool`, `disciplina` e `cargos` são injetados automaticamente pelo
`Bank.registrar`. Não os escreva.

Cada arquivo tem esta forma:

```js
Bank.registrar('lp_medio', [
  { id: 'LPM-001', /* ... */ },
  { id: 'LPM-002', /* ... */ }
]);
```

## MATRIZ DE COBERTURA — strings exatas

Os valores de `bloco` e `assunto` precisam ser idênticos aos de baixo, caractere
por caractere. Qualquer divergência faz o validador acusar
"Assunto fora da matriz de cobertura".

### `lp_medio` — 100 questões — prefixo `LPM` — GCM + Assistente

| bloco | assunto | alvo |
|---|---|---|
| Compreensão e semântica | Leitura e interpretação de textos | 24 |
| Compreensão e semântica | Sinônimos e antônimos | 7 |
| Compreensão e semântica | Sentido próprio e figurado | 7 |
| Gramática e norma | Classes de palavras | 14 |
| Gramática e norma | Pontuação | 10 |
| Gramática e norma | Concordância verbal e nominal | 10 |
| Gramática e norma | Ortografia | 9 |
| Gramática e norma | Regência verbal e nominal | 7 |
| Gramática e norma | Colocação pronominal | 6 |
| Gramática e norma | Crase | 6 |

### `lp_superior` — 110 questões — prefixo `LPS` — Analista

| bloco | assunto | alvo |
|---|---|---|
| Compreensão e semântica | Leitura e interpretação de textos | 20 |
| Compreensão e semântica | Sinônimos, antônimos, sentido próprio e figurado | 8 |
| Compreensão e semântica | Figuras de linguagem | 8 |
| Compreensão e semântica | Coesão | 8 |
| Gramática e norma | Classes de palavras | 10 |
| Gramática e norma | Análise sintática | 10 |
| Gramática e norma | Pontuação | 8 |
| Gramática e norma | Concordância verbal e nominal | 8 |
| Gramática e norma | Ortografia | 6 |
| Gramática e norma | Regência verbal e nominal | 6 |
| Gramática e norma | Colocação pronominal | 5 |
| Gramática e norma | Crase | 5 |
| Redação oficial | Redação oficial | 8 |

### `esp_gcm` — 210 questões — prefixo `GCM` — Guarda Civil Municipal

| bloco | assunto | alvo |
|---|---|---|
| Noções de Direito Constitucional | Princípios fundamentais (arts. 1º a 4º) | 6 |
| Noções de Direito Constitucional | Direitos e garantias fundamentais (arts. 5º a 11) | 12 |
| Noções de Direito Constitucional | Organização do Estado (arts. 18 a 31) | 6 |
| Noções de Direito Constitucional | Administração Pública (arts. 37 a 41) | 6 |
| Noções de Direito Constitucional | Segurança pública (art. 144) | 4 |
| Noções de Direito Administrativo | Estado, governo e Administração Pública | 4 |
| Noções de Direito Administrativo | Princípios da Administração Pública | 5 |
| Noções de Direito Administrativo | Poderes administrativos | 6 |
| Noções de Direito Administrativo | Poder de polícia | 5 |
| Noções de Direito Administrativo | Ato administrativo: conceito, requisitos e atributos | 5 |
| Noções de Direito Administrativo | Ato administrativo: classificação e espécies | 3 |
| Noções de Direito Administrativo | Invalidação, anulação, revogação e prescrição | 4 |
| Noções de Direito Penal | Crimes contra a pessoa (arts. 121 a 154) | 10 |
| Noções de Direito Penal | Crimes contra o patrimônio (arts. 155 a 183) | 9 |
| Noções de Direito Penal | Crimes contra a fé pública | 4 |
| Noções de Direito Penal | Crimes praticados por funcionário público (arts. 312 a 327) | 5 |
| Noções de Direito Penal | Crimes praticados por particular contra a Administração (arts. 328 a 337-A) | 4 |
| Legislação de trânsito | Sistema Nacional de Trânsito: composição | 4 |
| Legislação de trânsito | Registro e licenciamento de veículos | 3 |
| Legislação de trânsito | Habilitação | 4 |
| Legislação de trânsito | Normas gerais de circulação e conduta | 6 |
| Legislação de trânsito | Sinalização, segurança e velocidade | 4 |
| Legislação de trânsito | Infrações e penalidades | 5 |
| Legislação de trânsito | Crimes de trânsito | 4 |
| Legislação específica | Lei 13.022/2014 — Estatuto Geral das Guardas Municipais | 12 |
| Legislação específica | Lei 10.826/2003 — Estatuto do Desarmamento | 8 |
| Legislação específica | Lei 8.069/1990 — ECA | 8 |
| Legislação específica | Lei 13.869/2019 — Abuso de autoridade | 7 |
| Legislação específica | Lei 11.340/2006 — Maria da Penha | 7 |
| Legislação específica | Lei 10.741/2003 — Estatuto da Pessoa Idosa | 6 |
| Legislação específica | Lei 11.343/2006 — Lei de Drogas | 6 |
| Legislação específica | Lei 13.675/2018 — SUSP | 5 |
| Legislação específica | Lei 13.060/2014 — Instrumentos de menor potencial ofensivo | 4 |
| Noções de Direito Civil | Capacidade jurídica (arts. 1º a 10 do CC) | 5 |
| Noções de Direito Civil | Bens considerados em si mesmos (arts. 79 a 91 do CC) | 5 |
| Noções de Direito Civil | Bens públicos (arts. 98 a 103 do CC) | 4 |
| Processo penal e primeiros socorros | CPP — fundada suspeita e flagrante | 5 |
| Processo penal e primeiros socorros | Noções de primeiros socorros | 4 |

### `esp_aa` — 130 questões — prefixo `AA` — Assistente Administrativo

| bloco | assunto | alvo |
|---|---|---|
| Rotinas administrativas e redação técnica | Documentos oficiais: atas, ofícios e memorandos | 12 |
| Rotinas administrativas e redação técnica | Formulários padronizados | 5 |
| Rotinas administrativas e redação técnica | Tabelas, planilhas, organogramas e fluxogramas | 9 |
| Arquivística | Organização e classificação de arquivos | 9 |
| Arquivística | Manutenção e conservação de documentos | 5 |
| Arquivística | Temporalidade, descarte e eliminação | 8 |
| Gestão de materiais e suprimentos | Recebimento e conferência de materiais e notas fiscais | 7 |
| Gestão de materiais e suprimentos | Controle de estoque: armazenamento, distribuição e reposição | 9 |
| Gestão de materiais e suprimentos | Relacionamento com fornecedores | 4 |
| Processos administrativos | Autuação, registro e numeração de processos | 9 |
| Processos administrativos | Formalização e encaminhamento de processos | 7 |
| Noções de orçamento e finanças | Levantamento de dados e cálculos para previsão de gastos | 10 |
| Noções de orçamento e finanças | Prestação de contas da unidade | 6 |
| Atendimento ao público | Técnicas de recepção e comunicação interpessoal | 9 |
| Atendimento ao público | Registro de recados e encaminhamentos | 5 |
| Ética e princípios | Ética e sigilo profissional | 8 |
| Ética e princípios | Princípios da Administração Pública | 8 |

### `esp_as` — 210 questões — prefixo `AS` — Analista de Sistemas

| bloco | assunto | alvo |
|---|---|---|
| Engenharia de Software e Análise de Sistemas | Ciclo de vida e metodologias de desenvolvimento | 9 |
| Engenharia de Software e Análise de Sistemas | Levantamento, análise e especificação de requisitos | 9 |
| Engenharia de Software e Análise de Sistemas | Modelagem de processos e análise de negócios | 6 |
| Engenharia de Software e Análise de Sistemas | UML: casos de uso, classes, sequência e atividades | 10 |
| Engenharia de Software e Análise de Sistemas | Testes de software | 6 |
| Engenharia de Software e Análise de Sistemas | Manutenção, implantação e homologação | 5 |
| Programação e Desenvolvimento de Sistemas | Lógica de programação e algoritmos | 9 |
| Programação e Desenvolvimento de Sistemas | Estruturas de dados | 8 |
| Programação e Desenvolvimento de Sistemas | Programação orientada a objetos | 10 |
| Programação e Desenvolvimento de Sistemas | HTML, CSS e JavaScript | 7 |
| Programação e Desenvolvimento de Sistemas | APIs, Web Services e integração entre sistemas | 7 |
| Programação e Desenvolvimento de Sistemas | Versionamento de código | 4 |
| Banco de Dados | Modelagem conceitual, lógica e física | 9 |
| Banco de Dados | Modelo relacional e normalização | 8 |
| Banco de Dados | Linguagem SQL: consultas | 12 |
| Banco de Dados | Procedures, funções e views | 5 |
| Banco de Dados | Administração, backup e recuperação | 6 |
| Banco de Dados | Integridade e segurança das informações | 5 |
| Infraestrutura, Redes e Segurança da Informação | Redes de computadores e arquitetura TCP/IP | 11 |
| Infraestrutura, Redes e Segurança da Informação | Protocolos e serviços de rede | 8 |
| Infraestrutura, Redes e Segurança da Informação | Sistemas operacionais Windows Server e Linux | 8 |
| Infraestrutura, Redes e Segurança da Informação | Segurança da informação, controle de acesso e criptografia | 9 |
| Infraestrutura, Redes e Segurança da Informação | Lei 13.709/2018 — LGPD | 9 |
| Governança, Gestão e Suporte de TI | Governança de TI e PDTI | 6 |
| Governança, Gestão e Suporte de TI | Gestão de projetos de TI | 5 |
| Governança, Gestão e Suporte de TI | ITIL e COBIT | 6 |
| Governança, Gestão e Suporte de TI | Contratação e gestão de serviços de TI | 3 |
| Computação em Nuvem e Tecnologias Modernas | Computação em nuvem: IaaS, PaaS e SaaS | 5 |
| Computação em Nuvem e Tecnologias Modernas | Containers, virtualização e arquiteturas modernas | 3 |
| Ética | Ética e sigilo profissional | 2 |

## Estilo da banca (AVANÇASP / Metrocapital)

- Enunciados **curtos e diretos**. Sem estudos de caso longos, sem textos de
  meia página.
- Dificuldade concentrada em fácil–moderada, com cobrança literal de texto de
  lei e aplicação prática às atribuições do cargo.
- Questão difícil deve sê-lo por **precisão legislativa ou detalhe numérico**,
  nunca por prolixidade ou pegadinha de redação.
- Contextualize com o cotidiano do serviço público municipal: protocolo,
  almoxarifado, viatura, plantão, ofício. Deixa a prova concreta.

## Distribuição de dificuldade

Alvo global: **20% fácil, 55% média, 25% difícil**. Confira a cada lote e
corrija o rumo — o `teste-node.js` imprime os percentuais reais.

## Vigência legislativa — armadilhas a explorar, erros a evitar

- **CF art. 144**: a PEC 37/2022 foi aprovada no Senado em 27/05/2025 mas **não
  foi promulgada**. O texto vigente tem seis incisos (o VI, polícias penais, veio
  da EC 104/2019) e guardas municipais aparecem **apenas no § 8º**. Ótima
  pegadinha — mas o gabarito segue o texto vigente.
- **Lei 13.022/2014**: sem alteração legislativa. A camada decisiva é
  jurisprudencial — **ADPF 995 / Tema 656 do STF**: guardas são órgão de
  segurança pública, podem fazer policiamento ostensivo e comunitário, não
  exercem polícia judiciária e se submetem ao controle externo do MP
  (art. 129, VII, CF). Regulamento: Decreto 11.841/2023.
- **Lei 10.741/2003** chama-se **Estatuto da Pessoa Idosa** (Lei 14.423/2022). O
  edital ainda escreve "Estatuto do Idoso". Use a denominação vigente.
- **Código Penal**: confira antes de escrever — Lei 14.994/2024 (feminicídio
  virou o art. 121-A) e Lei 14.155/2021 (furto e estelionato eletrônicos).
- **CTB**: aparece **duas vezes** no Anexo II da GCM, daí o peso de 30 questões.
  Confira o texto pós-Lei 14.071/2020.
- **CPP**: confira o texto pós-Lei 13.964/2019 (Pacote Anticrime).

Se tiver dúvida sobre a redação vigente de um dispositivo, **pesquise antes de
escrever**. Questão com lei revogada é pior do que questão nenhuma.

## Barra de qualidade — erros que já aconteceram neste projeto

1. **Explicação com raciocínio autocorretivo visível.** Nunca escreva "Espere —
   na verdade...". Se você errou a conta, reescreva a questão inteira limpa.
2. **`correta` incompatível com a explicação.** Depois de escrever a explicação,
   volte e confira que o índice aponta para a alternativa que ela defende.
   Índice 0 = A, 1 = B, 2 = C, 3 = D, 4 = E.
3. **Conta que não fecha em alternativa inteira.** Em Matemática, escolha os
   números *depois* de definir a resposta, para que ela caia exata.
4. **Alternativas que se anulam.** Não repita a mesma ideia em duas letras.
5. **Distratoras implausíveis.** Cada alternativa errada deve corresponder a um
   erro que um candidato real cometeria.
6. **Explicação genérica.** Ela precisa dizer por que a correta está correta *e*
   por que a distratora mais tentadora falha.

## Ciclo de trabalho obrigatório

Trabalhe em **lotes de 25 questões**. Depois de cada lote:

```bash
node teste-node.js
```

O script valida tudo, monta simulados para os três cargos, confere se a
distribuição bate com o edital, se o gabarito continua correto depois do
embaralhamento das alternativas e se o rodízio não repete questões. Ele
imprime erros bloqueantes e alertas.

**Não passe para o lote seguinte com erro bloqueante em aberto.**

Ao terminar um lote, me diga em uma linha: quantas questões, o total do pool, a
distribuição de dificuldade e se apareceu alerta.

## Ordem das tarefas

1. `js/data/q-lp-medio.js` — 100 questões, prefixo `LPM`
   → destrava Português para GCM e Assistente
2. `js/data/q-esp-gcm.js` — 210 questões, prefixo `GCM`
   → **GCM passa a gerar simulado completo**
3. `js/data/q-esp-aa.js` — 130 questões, prefixo `AA`
   → Assistente completo
4. `js/data/q-lp-superior.js` — 110 questões, prefixo `LPS`
5. `js/data/q-esp-as.js` — 210 questões, prefixo `AS`
   → Analista completo

Estado atual: `mrl` 100/100 ✅ e `info` 50/50 ✅. Os outros cinco estão vazios,
com o `Bank.registrar` já esqueletado. Meta total: 910 questões.

## Meta de rodízio

Ao final, cada cargo precisa gerar **pelo menos 5 simulados completos sem
repetir nenhuma questão**. Com as metas acima, dá 8 provas para GCM, 6 para
Assistente e 7 para Analista. O `teste-node.js` imprime esse número.