/* =============================================================================
   NOÇÕES DE INFORMÁTICA — 50 questões
   Atende: Guarda Civil Municipal – 3ª Classe e Assistente Administrativo.
   Base: Anexo II — Noções de Informática. Texto idêntico nos Editais 01/2026
   (Ensino Médio/Técnico) e 02/2026 (Ensino Médio).
   ========================================================================== */
Bank.registrar('info', [

/* ---------------------------------------------------- MS-Windows (10) ----- */
{
  id: 'INFO-001',
  bloco: 'Sistema operacional', assunto: 'MS-Windows', dificuldade: 'facil',
  enunciado: 'No MS-Windows, um servidor selecionou um arquivo no Explorador de Arquivos e precisa alterar apenas o nome dele, sem abrir menus. Qual tecla executa essa ação diretamente?',
  alternativas: ['F1', 'F2', 'F5', 'F7', 'F12'],
  correta: 1,
  explicacao: 'F2 renomeia o item selecionado. F1 abre a ajuda, F5 atualiza a exibição da pasta, F7 não tem função padrão nesse contexto e F12 é usado por aplicativos para "Salvar como".',
  referencia: 'Anexo II — MS-Windows: manipulação de arquivos e pastas'
},
{
  id: 'INFO-002',
  bloco: 'Sistema operacional', assunto: 'MS-Windows', dificuldade: 'media',
  enunciado: 'Um servidor apagou por engano um arquivo usando <span class="cod">Shift + Delete</span>. Ao abrir a Lixeira, não encontrou o arquivo. A explicação correta é que',
  alternativas: [
    'a Lixeira só guarda arquivos apagados de unidades de rede.',
    'o atalho <span class="cod">Shift + Delete</span> remove o arquivo sem enviá-lo para a Lixeira.',
    'a Lixeira exibe apenas arquivos apagados no mesmo dia.',
    'o arquivo foi movido para a pasta Documentos automaticamente.',
    'o atalho <span class="cod">Shift + Delete</span> apenas oculta o arquivo, que reaparece ao reiniciar.'
  ],
  correta: 1,
  explicacao: 'A combinação Shift + Delete exclui o item ignorando a Lixeira. A exclusão simples, com a tecla Delete, é a que envia o arquivo para a Lixeira e permite restaurá-lo.',
  referencia: 'Anexo II — MS-Windows: manipulação de arquivos e pastas'
},
{
  id: 'INFO-003',
  bloco: 'Sistema operacional', assunto: 'MS-Windows', dificuldade: 'media',
  enunciado: 'Em uma pasta com 40 arquivos, é preciso selecionar apenas o 3º, o 11º e o 25º da lista, que não estão lado a lado. O procedimento correto é',
  alternativas: [
    'clicar no primeiro e, mantendo <span class="cod">Shift</span> pressionada, clicar nos demais.',
    'clicar no primeiro e, mantendo <span class="cod">Ctrl</span> pressionada, clicar nos demais.',
    'pressionar <span class="cod">Ctrl + A</span> e depois clicar nos que devem sair.',
    'clicar no primeiro e no último, pois a seleção intermediária é automática.',
    'pressionar <span class="cod">Alt</span> e arrastar o mouse sobre os três arquivos.'
  ],
  correta: 1,
  explicacao: 'Ctrl + clique acrescenta itens isolados à seleção. Shift + clique seleciona um intervalo contínuo, do primeiro ao último clicado, o que não serve para itens espalhados. Ctrl + A seleciona tudo.',
  referencia: 'Anexo II — MS-Windows: manipulação de arquivos e pastas'
},
{
  id: 'INFO-004',
  bloco: 'Sistema operacional', assunto: 'MS-Windows', dificuldade: 'facil',
  enunciado: 'Qual atalho de teclado abre diretamente o Explorador de Arquivos no MS-Windows?',
  alternativas: [
    '<span class="cod">Windows + E</span>',
    '<span class="cod">Windows + D</span>',
    '<span class="cod">Windows + L</span>',
    '<span class="cod">Windows + R</span>',
    '<span class="cod">Windows + P</span>'
  ],
  correta: 0,
  explicacao: 'Windows + E abre o Explorador de Arquivos. Windows + D exibe a área de trabalho, Windows + L bloqueia a sessão, Windows + R abre a caixa Executar e Windows + P alterna o modo de projeção.',
  referencia: 'Anexo II — MS-Windows: uso dos menus, programas e aplicativos'
},
{
  id: 'INFO-005',
  bloco: 'Sistema operacional', assunto: 'MS-Windows', dificuldade: 'media',
  enunciado: 'Sobre a área de transferência do MS-Windows, é correto afirmar que',
  alternativas: [
    'armazena apenas textos, nunca imagens ou arquivos.',
    'é uma área de memória temporária que guarda o conteúdo recortado ou copiado até ser substituído.',
    'grava permanentemente em disco tudo o que foi copiado, em uma pasta do sistema.',
    'só funciona entre documentos do mesmo aplicativo.',
    'é esvaziada automaticamente a cada cinco minutos de inatividade.'
  ],
  correta: 1,
  explicacao: 'A área de transferência é memória temporária compartilhada entre os aplicativos: guarda texto, imagem ou arquivos e mantém o conteúdo até que outra cópia o substitua ou a sessão termine. Versões recentes do Windows oferecem histórico opcional, mas o comportamento padrão é esse.',
  referencia: 'Anexo II — MS-Windows: área de transferência'
},
{
  id: 'INFO-006',
  bloco: 'Sistema operacional', assunto: 'MS-Windows', dificuldade: 'media',
  enunciado: 'Um atalho criado na área de trabalho aponta para um relatório salvo em uma pasta do computador. Se o usuário excluir o atalho,',
  alternativas: [
    'o relatório também é excluído, pois atalho e arquivo são o mesmo objeto.',
    'o relatório permanece salvo na pasta de origem, pois o atalho é apenas um vínculo.',
    'o relatório é movido automaticamente para a Lixeira.',
    'o relatório passa a ficar oculto até que o atalho seja recriado.',
    'o relatório é convertido em arquivo somente leitura.'
  ],
  correta: 1,
  explicacao: 'O atalho é um pequeno arquivo que apenas aponta para o item original. Apagá-lo remove o vínculo, não o conteúdo. O inverso não vale: se o arquivo original for apagado, o atalho fica quebrado.',
  referencia: 'Anexo II — MS-Windows: conceito de pastas, diretórios, arquivos e atalhos'
},
{
  id: 'INFO-007',
  bloco: 'Sistema operacional', assunto: 'MS-Windows', dificuldade: 'dificil',
  enunciado: 'Ao arrastar um arquivo de <span class="cod">C:\\Documentos</span> para <span class="cod">C:\\Backup</span>, ambas as pastas na mesma unidade de disco, e soltá-lo sem pressionar nenhuma tecla, o comportamento padrão do MS-Windows é',
  alternativas: [
    'copiar o arquivo, mantendo-o também na pasta de origem.',
    'mover o arquivo, retirando-o da pasta de origem.',
    'criar um atalho na pasta de destino.',
    'abrir uma caixa perguntando ao usuário o que fazer.',
    'renomear o arquivo automaticamente para evitar conflito.'
  ],
  correta: 1,
  explicacao: 'Dentro da mesma unidade, arrastar move. Entre unidades diferentes (por exemplo, do disco C: para um pen drive), o padrão é copiar. Segurando Ctrl força a cópia, Shift força a movimentação e Alt cria atalho.',
  referencia: 'Anexo II — MS-Windows: manipulação de arquivos e pastas'
},
{
  id: 'INFO-008',
  bloco: 'Sistema operacional', assunto: 'MS-Windows', dificuldade: 'media',
  enunciado: 'No caminho <span class="cod">C:\\Prefeitura\\Protocolo\\2026\\oficio.docx</span>, o elemento <span class="cod">Protocolo</span> é',
  alternativas: [
    'o nome da unidade de disco.',
    'uma pasta (diretório) dentro da pasta Prefeitura.',
    'a extensão do arquivo.',
    'o nome do arquivo.',
    'o rótulo do volume.'
  ],
  correta: 1,
  explicacao: 'No caminho, C: é a unidade; Prefeitura, Protocolo e 2026 são pastas encadeadas; oficio é o nome do arquivo e .docx é a extensão que indica o tipo.',
  referencia: 'Anexo II — MS-Windows: conceito de pastas, diretórios e arquivos'
},
{
  id: 'INFO-009',
  bloco: 'Sistema operacional', assunto: 'MS-Windows', dificuldade: 'facil',
  enunciado: 'Qual combinação de teclas alterna entre os programas abertos no MS-Windows?',
  alternativas: [
    '<span class="cod">Ctrl + Tab</span>',
    '<span class="cod">Alt + Tab</span>',
    '<span class="cod">Shift + Tab</span>',
    '<span class="cod">Ctrl + Esc</span>',
    '<span class="cod">Alt + F4</span>'
  ],
  correta: 1,
  explicacao: 'Alt + Tab alterna entre janelas de programas abertos. Ctrl + Tab alterna guias dentro de um mesmo aplicativo, Ctrl + Esc abre o menu Iniciar e Alt + F4 fecha a janela ativa.',
  referencia: 'Anexo II — MS-Windows: interação com o conjunto de aplicativos'
},
{
  id: 'INFO-010',
  bloco: 'Sistema operacional', assunto: 'MS-Windows', dificuldade: 'dificil',
  enunciado: 'Um servidor precisa localizar, em uma pasta com muitos documentos, todos os arquivos do MS-Word cujo nome comece com a palavra "oficio". Na caixa de pesquisa do Explorador de Arquivos, a expressão adequada é',
  alternativas: [
    '<span class="cod">oficio?.docx</span>',
    '<span class="cod">oficio*.docx</span>',
    '<span class="cod">*oficio.docx</span>',
    '<span class="cod">#oficio.docx</span>',
    '<span class="cod">oficio+.docx</span>'
  ],
  correta: 1,
  explicacao: 'O asterisco substitui qualquer quantidade de caracteres, então "oficio*.docx" alcança oficio1.docx, oficio-protocolo.docx e assim por diante. A interrogação substitui um único caractere, e "*oficio.docx" traria os que terminam com a palavra, não os que começam.',
  referencia: 'Anexo II — MS-Windows: manipulação de arquivos e pastas'
},

/* ------------------------------------------------------- MS-Excel (13) ---- */
{
  id: 'INFO-011',
  bloco: 'Aplicativos de escritório', assunto: 'MS-Excel', dificuldade: 'facil',
  enunciado: 'No MS-Excel, as células A1 a A5 contêm, respectivamente, 10, 20, 30, 40 e 50. Qual é o resultado de <span class="cod">=SOMA(A1:A5)</span>?',
  alternativas: ['30', '50', '100', '150', '250'],
  correta: 3,
  explicacao: 'O intervalo A1:A5 abrange as cinco células, e a soma de 10 + 20 + 30 + 40 + 50 é 150. Os dois-pontos indicam intervalo contínuo; o ponto e vírgula indicaria células avulsas.',
  referencia: 'Anexo II — MS-Excel: uso de fórmulas e funções'
},
{
  id: 'INFO-012',
  bloco: 'Aplicativos de escritório', assunto: 'MS-Excel', dificuldade: 'media',
  enunciado: 'A célula B2 contém a fórmula <span class="cod">=A2*$C$1</span>. Ao copiar B2 para B3, a fórmula em B3 passará a ser',
  alternativas: [
    '<span class="cod">=A2*$C$1</span>',
    '<span class="cod">=A3*$C$1</span>',
    '<span class="cod">=A3*$C$2</span>',
    '<span class="cod">=A2*$C$2</span>',
    '<span class="cod">=A3*C2</span>'
  ],
  correta: 1,
  explicacao: 'A2 é referência relativa e acompanha o deslocamento de uma linha, virando A3. $C$1 é referência absoluta: os cifrões travam coluna e linha, então permanece $C$1.',
  referencia: 'Anexo II — MS-Excel: uso de fórmulas e funções'
},
{
  id: 'INFO-013',
  bloco: 'Aplicativos de escritório', assunto: 'MS-Excel', dificuldade: 'media',
  enunciado: 'Uma planilha de controle de estoque tem quantidades na coluna B. Para exibir "REPOR" quando a quantidade em B2 for menor que 10 e "OK" nos demais casos, a fórmula correta é',
  alternativas: [
    '<span class="cod">=SE(B2&lt;10;"OK";"REPOR")</span>',
    '<span class="cod">=SE(B2&lt;10;"REPOR";"OK")</span>',
    '<span class="cod">=SE(B2&gt;10;"REPOR";"OK")</span>',
    '<span class="cod">=CONT.SE(B2&lt;10;"REPOR")</span>',
    '<span class="cod">=SOMASE(B2;"&lt;10";"REPOR")</span>'
  ],
  correta: 1,
  explicacao: 'A função SE recebe o teste, o valor para verdadeiro e o valor para falso, nessa ordem. Como "REPOR" deve aparecer quando o teste B2<10 é verdadeiro, ela vem em segundo lugar. CONT.SE conta ocorrências e SOMASE soma condicionalmente — nenhuma das duas retorna texto conforme condição.',
  referencia: 'Anexo II — MS-Excel: uso de fórmulas e funções'
},
{
  id: 'INFO-014',
  bloco: 'Aplicativos de escritório', assunto: 'MS-Excel', dificuldade: 'media',
  enunciado: 'As células D1, D2, D3 e D4 contêm 8, 6, vazio e 10. Qual é o resultado de <span class="cod">=MÉDIA(D1:D4)</span>?',
  alternativas: ['6', '8', '24', '4,5', '10'],
  correta: 1,
  explicacao: 'A função MÉDIA ignora células vazias: divide 8 + 6 + 10 = 24 por 3 células preenchidas, resultando 8. Se a célula contivesse o número zero, ela entraria na conta e a média cairia para 6.',
  referencia: 'Anexo II — MS-Excel: uso de fórmulas e funções'
},
{
  id: 'INFO-015',
  bloco: 'Aplicativos de escritório', assunto: 'MS-Excel', dificuldade: 'dificil',
  enunciado: 'Em uma planilha de despesas, a coluna A traz o setor e a coluna B o valor gasto, nas linhas 2 a 50. Para somar apenas os valores do setor "Protocolo", a fórmula adequada é',
  alternativas: [
    '<span class="cod">=SOMA(B2:B50;"Protocolo")</span>',
    '<span class="cod">=SOMASE(A2:A50;"Protocolo";B2:B50)</span>',
    '<span class="cod">=CONT.SE(A2:A50;"Protocolo")</span>',
    '<span class="cod">=SE(A2:A50="Protocolo";SOMA(B2:B50))</span>',
    '<span class="cod">=PROCV("Protocolo";A2:B50;2)</span>'
  ],
  correta: 1,
  explicacao: 'SOMASE recebe o intervalo em que o critério é testado, o critério e o intervalo cujos valores serão somados. CONT.SE apenas conta quantas vezes o setor aparece, e PROCV devolve um único valor correspondente, não a soma de todos.',
  referencia: 'Anexo II — MS-Excel: uso de fórmulas e funções'
},
{
  id: 'INFO-016',
  bloco: 'Aplicativos de escritório', assunto: 'MS-Excel', dificuldade: 'media',
  enunciado: 'Ao digitar <span class="cod">=A1+B1</span> em uma célula e obter como resultado o texto <span class="cod">#VALOR!</span>, o problema mais provável é que',
  alternativas: [
    'a célula de destino está formatada como texto.',
    'uma das células A1 ou B1 contém texto em vez de número.',
    'houve divisão por zero.',
    'a fórmula faz referência a si mesma.',
    'a coluna está estreita demais para exibir o número.'
  ],
  correta: 1,
  explicacao: 'O erro #VALOR! indica tipo de dado incompatível com a operação — somar texto com número, por exemplo. Divisão por zero gera #DIV/0!, referência circular gera aviso próprio e coluna estreita exibe ##### em vez de erro.',
  referencia: 'Anexo II — MS-Excel: uso de fórmulas e funções'
},
{
  id: 'INFO-017',
  bloco: 'Aplicativos de escritório', assunto: 'MS-Excel', dificuldade: 'facil',
  enunciado: 'No MS-Excel, o cruzamento entre uma linha e uma coluna é chamado de',
  alternativas: ['pasta', 'planilha', 'célula', 'intervalo', 'guia'],
  correta: 2,
  explicacao: 'A célula é a unidade básica da planilha, identificada pela letra da coluna e pelo número da linha, como B7. Um conjunto de células é um intervalo; a planilha é a folha inteira; a pasta de trabalho é o arquivo, que pode conter várias planilhas.',
  referencia: 'Anexo II — MS-Excel: conceitos de células, linhas, colunas e pastas'
},
{
  id: 'INFO-018',
  bloco: 'Aplicativos de escritório', assunto: 'MS-Excel', dificuldade: 'dificil',
  enunciado: 'A célula E1 contém <span class="cod">=SE(D1&gt;=7;"Aprovado";SE(D1&gt;=5;"Recuperação";"Reprovado"))</span>. Se D1 contiver o valor 5, o resultado exibido será',
  alternativas: ['Aprovado', 'Recuperação', 'Reprovado', 'FALSO', '#VALOR!'],
  correta: 1,
  explicacao: 'O primeiro teste, D1 maior ou igual a 7, é falso para 5, então o Excel avalia o segundo SE. Como 5 é maior ou igual a 5, o teste é verdadeiro e o retorno é "Recuperação". A armadilha está no "ou igual": com o operador > puro, o resultado seria "Reprovado".',
  referencia: 'Anexo II — MS-Excel: uso de fórmulas e funções'
},
{
  id: 'INFO-019',
  bloco: 'Aplicativos de escritório', assunto: 'MS-Excel', dificuldade: 'media',
  enunciado: 'Para que a primeira linha de uma planilha extensa continue visível enquanto o usuário rola a tela para baixo, deve-se usar o recurso',
  alternativas: [
    'Quebra de página',
    'Congelar painéis',
    'Mesclar células',
    'Formatação condicional',
    'Validação de dados'
  ],
  correta: 1,
  explicacao: 'Congelar painéis, na guia Exibir, fixa linhas ou colunas para que permaneçam visíveis durante a rolagem. Quebra de página afeta a impressão, e mesclar células apenas une células vizinhas em uma só.',
  referencia: 'Anexo II — MS-Excel: estrutura básica das planilhas'
},
{
  id: 'INFO-020',
  bloco: 'Aplicativos de escritório', assunto: 'MS-Excel', dificuldade: 'media',
  enunciado: 'Um servidor precisa apresentar a evolução mensal do número de atendimentos ao longo de um ano. O tipo de gráfico mais adequado para evidenciar essa evolução no tempo é o de',
  alternativas: [
    'pizza',
    'linhas',
    'rosca',
    'dispersão sem linhas',
    'radar'
  ],
  correta: 1,
  explicacao: 'Gráficos de linhas mostram tendência e variação ao longo de uma sequência temporal. Pizza e rosca servem para composição de um total em um único momento, e não comunicam evolução.',
  referencia: 'Anexo II — MS-Excel: elaboração de tabelas e gráficos'
},
{
  id: 'INFO-021',
  bloco: 'Aplicativos de escritório', assunto: 'MS-Excel', dificuldade: 'dificil',
  enunciado: 'A célula F1 contém <span class="cod">=A1&amp;" - "&amp;B1</span>, com A1 igual a <span class="cod">Protocolo</span> e B1 igual a <span class="cod">2026</span>. O resultado exibido em F1 será',
  alternativas: [
    '<span class="cod">Protocolo2026</span>',
    '<span class="cod">Protocolo - 2026</span>',
    '<span class="cod">#VALOR!</span>',
    '<span class="cod">Protocolo;2026</span>',
    '<span class="cod">A1 - B1</span>'
  ],
  correta: 1,
  explicacao: 'O operador & concatena valores. A expressão junta o conteúdo de A1, o texto literal " - " entre aspas e o conteúdo de B1, produzindo "Protocolo - 2026". Números concatenados são tratados como texto, sem gerar erro.',
  referencia: 'Anexo II — MS-Excel: uso de fórmulas e funções'
},
{
  id: 'INFO-022',
  bloco: 'Aplicativos de escritório', assunto: 'MS-Excel', dificuldade: 'media',
  enunciado: 'Sobre a classificação de dados no MS-Excel, é correto afirmar que',
  alternativas: [
    'só é possível classificar por uma coluna de cada vez.',
    'ao classificar um intervalo selecionado sem incluir todas as colunas da tabela, as linhas podem ficar desencontradas.',
    'a classificação altera permanentemente as fórmulas da planilha.',
    'a classificação só funciona com dados numéricos.',
    'a classificação em ordem decrescente exclui as células vazias da planilha.'
  ],
  correta: 1,
  explicacao: 'Se o usuário seleciona apenas parte das colunas e manda classificar, o Excel pode reordenar só aquela faixa e romper a correspondência entre os dados de uma mesma linha. Por isso o programa costuma perguntar se deve expandir a seleção. É possível classificar por vários níveis, e a operação não apaga células vazias.',
  referencia: 'Anexo II — MS-Excel: classificação de dados'
},
{
  id: 'INFO-023',
  bloco: 'Aplicativos de escritório', assunto: 'MS-Excel', dificuldade: 'facil',
  enunciado: 'Toda fórmula no MS-Excel deve começar obrigatoriamente com o sinal',
  alternativas: ['#', '=', '@', '$', '&'],
  correta: 1,
  explicacao: 'O sinal de igual informa ao programa que o conteúdo é uma fórmula a ser calculada. O cifrão trava referências, a cerquilha aparece em mensagens de erro e o & concatena textos.',
  referencia: 'Anexo II — MS-Excel: uso de fórmulas e funções'
},

/* -------------------------------------------------------- MS-Word (10) ---- */
{
  id: 'INFO-024',
  bloco: 'Aplicativos de escritório', assunto: 'MS-Word', dificuldade: 'facil',
  enunciado: 'No MS-Word, o atalho <span class="cod">Ctrl + B</span>, na versão em português, aplica ao texto selecionado a formatação',
  alternativas: ['itálico', 'negrito', 'sublinhado', 'tachado', 'maiúsculas'],
  correta: 1,
  explicacao: 'Na interface em português, Ctrl + B aplica negrito, Ctrl + I aplica itálico e Ctrl + S aplica sublinhado. A letra vem do inglês "bold", mas a associação permanece na versão traduzida.',
  referencia: 'Anexo II — MS-Word: edição e formatação de textos'
},
{
  id: 'INFO-025',
  bloco: 'Aplicativos de escritório', assunto: 'MS-Word', dificuldade: 'media',
  enunciado: 'Um servidor precisa que a numeração de páginas apareça em todas as folhas de um ofício de quinze páginas, sem digitar o número em cada uma. O recurso adequado é',
  alternativas: [
    'inserir uma caixa de texto em cada página.',
    'inserir número de página no cabeçalho ou rodapé, que se repete automaticamente.',
    'usar marcadores numéricos no final de cada parágrafo.',
    'aplicar uma legenda a cada página.',
    'inserir uma quebra de coluna ao fim de cada folha.'
  ],
  correta: 1,
  explicacao: 'Cabeçalho e rodapé são áreas que se repetem em todas as páginas da seção, e o campo de número de página se atualiza sozinho conforme o documento cresce. Caixas de texto exigiriam repetição manual.',
  referencia: 'Anexo II — MS-Word: cabeçalhos e numeração de páginas'
},
{
  id: 'INFO-026',
  bloco: 'Aplicativos de escritório', assunto: 'MS-Word', dificuldade: 'dificil',
  enunciado: 'Um documento precisa que a primeira parte tenha orientação retrato e a segunda, orientação paisagem. Para isso, é indispensável inserir, entre as duas partes, uma',
  alternativas: [
    'quebra de linha',
    'quebra de página simples',
    'quebra de seção',
    'quebra de coluna',
    'quebra automática de texto'
  ],
  correta: 2,
  explicacao: 'A orientação da página é propriedade da seção. Sem quebra de seção, mudar a orientação afeta o documento inteiro. A quebra de página simples apenas empurra o texto para a folha seguinte, mantendo a mesma configuração.',
  referencia: 'Anexo II — MS-Word: controle de quebras'
},
{
  id: 'INFO-027',
  bloco: 'Aplicativos de escritório', assunto: 'MS-Word', dificuldade: 'media',
  enunciado: 'Sobre o recurso de sumário automático do MS-Word, é correto afirmar que',
  alternativas: [
    'exige que o usuário digite manualmente cada título e o número da página correspondente.',
    'monta-se a partir dos estilos de título aplicados ao documento e pode ser atualizado quando o texto muda.',
    'só funciona em documentos com no máximo dez páginas.',
    'é gerado a partir das palavras em negrito do texto.',
    'substitui automaticamente todos os cabeçalhos do documento.'
  ],
  correta: 1,
  explicacao: 'O sumário lê os parágrafos formatados com estilos de título e monta a lista com as páginas correspondentes. Quando o documento é alterado, basta atualizar o campo para que números e entradas se ajustem.',
  referencia: 'Anexo II — MS-Word: índices'
},
{
  id: 'INFO-028',
  bloco: 'Aplicativos de escritório', assunto: 'MS-Word', dificuldade: 'media',
  enunciado: 'O atalho <span class="cod">Ctrl + L</span>, na versão em português do MS-Word, abre a caixa de diálogo de',
  alternativas: [
    'localizar',
    'salvar como',
    'imprimir',
    'inserir link',
    'alinhar à esquerda'
  ],
  correta: 0,
  explicacao: 'Ctrl + L abre a ferramenta Localizar. Vale reparar que, no MS-Excel em português, o mesmo atalho abre Localizar e Substituir, enquanto o alinhamento à esquerda no Word é Ctrl + Q.',
  referencia: 'Anexo II — MS-Word: edição e formatação de textos'
},
{
  id: 'INFO-029',
  bloco: 'Aplicativos de escritório', assunto: 'MS-Word', dificuldade: 'media',
  enunciado: 'Ao selecionar um trecho de texto e clicar no botão "Pincel de Formatação", o usuário',
  alternativas: [
    'copia o conteúdo do texto para colar em outro ponto.',
    'copia apenas a formatação do trecho, para aplicá-la a outro texto.',
    'apaga toda a formatação do trecho selecionado.',
    'destaca o trecho com cor de realce amarela.',
    'converte o trecho em uma imagem.'
  ],
  correta: 1,
  explicacao: 'O pincel transporta fonte, tamanho, cor, espaçamento e demais atributos visuais, sem levar o conteúdo. Um clique aplica uma vez; clique duplo mantém o pincel ativo para várias aplicações seguidas.',
  referencia: 'Anexo II — MS-Word: edição e formatação de textos'
},
{
  id: 'INFO-030',
  bloco: 'Aplicativos de escritório', assunto: 'MS-Word', dificuldade: 'facil',
  enunciado: 'Para inserir em um documento do MS-Word uma tabela com 3 colunas e 5 linhas, o caminho correto é',
  alternativas: [
    'guia Página Inicial, botão Parágrafo',
    'guia Inserir, botão Tabela',
    'guia Layout, botão Colunas',
    'guia Revisão, botão Comentário',
    'guia Referências, botão Legenda'
  ],
  correta: 1,
  explicacao: 'O botão Tabela fica na guia Inserir e permite definir a grade de linhas e colunas. O botão Colunas, na guia Layout, divide o texto corrido em colunas de jornal, o que é coisa diferente.',
  referencia: 'Anexo II — MS-Word: tabelas'
},
{
  id: 'INFO-031',
  bloco: 'Aplicativos de escritório', assunto: 'MS-Word', dificuldade: 'dificil',
  enunciado: 'O recurso de mala direta do MS-Word é indicado quando o servidor precisa',
  alternativas: [
    'enviar um mesmo documento anexado por correio eletrônico a vários destinatários.',
    'gerar várias cópias de um documento modelo, cada uma preenchida com os dados de um registro de uma lista.',
    'converter um documento em formato PDF protegido por senha.',
    'comparar duas versões de um mesmo documento.',
    'traduzir automaticamente o documento para outro idioma.'
  ],
  correta: 1,
  explicacao: 'A mala direta combina um documento principal com uma fonte de dados — planilha ou lista de contatos — e produz uma versão personalizada por registro, útil para ofícios e etiquetas em série. Comparar versões é função da guia Revisão.',
  referencia: 'Anexo II — MS-Word: campos predefinidos'
},
{
  id: 'INFO-032',
  bloco: 'Aplicativos de escritório', assunto: 'MS-Word', dificuldade: 'media',
  enunciado: 'Sobre marcadores simbólicos e numéricos no MS-Word, é correto afirmar que',
  alternativas: [
    'marcadores numéricos precisam ser renumerados manualmente quando se insere um item no meio da lista.',
    'a numeração se reorganiza automaticamente ao inserir ou excluir itens da lista.',
    'não é possível alterar o símbolo usado nos marcadores simbólicos.',
    'listas com marcadores não aceitam níveis hierárquicos.',
    'marcadores só podem ser aplicados a parágrafos de uma única linha.'
  ],
  correta: 1,
  explicacao: 'A lista numerada é dinâmica: acrescentar ou remover um item faz o programa recalcular toda a sequência. Também é possível trocar o símbolo dos marcadores e criar vários níveis com a tecla Tab.',
  referencia: 'Anexo II — MS-Word: marcadores simbólicos e numéricos'
},
{
  id: 'INFO-033',
  bloco: 'Aplicativos de escritório', assunto: 'MS-Word', dificuldade: 'media',
  enunciado: 'O comando "Salvar como" difere do comando "Salvar" porque',
  alternativas: [
    'salva o documento sem formatação.',
    'permite definir novo nome, local ou formato de arquivo, preservando a versão anterior.',
    'salva apenas o trecho selecionado do documento.',
    'grava o arquivo somente na nuvem.',
    'converte obrigatoriamente o documento para PDF.'
  ],
  correta: 1,
  explicacao: '"Salvar" grava por cima do arquivo atual. "Salvar como" cria um novo arquivo, o que permite mudar nome, pasta ou formato — .docx, .pdf, .txt — e manter intacta a versão original.',
  referencia: 'Anexo II — MS-Word: estrutura básica dos documentos'
},

/* --------------------------------------------------- MS-PowerPoint (6) ---- */
{
  id: 'INFO-034',
  bloco: 'Aplicativos de escritório', assunto: 'MS-PowerPoint', dificuldade: 'facil',
  enunciado: 'No MS-PowerPoint, qual tecla inicia a apresentação de slides desde o primeiro slide?',
  alternativas: ['F2', 'F5', 'F7', 'F9', 'F11'],
  correta: 1,
  explicacao: 'F5 inicia a apresentação do começo. Shift + F5 começa a partir do slide atual, atalho útil quando se está revisando um slide específico.',
  referencia: 'Anexo II — MS-PowerPoint: estrutura básica das apresentações'
},
{
  id: 'INFO-035',
  bloco: 'Aplicativos de escritório', assunto: 'MS-PowerPoint', dificuldade: 'media',
  enunciado: 'A diferença entre "transição" e "animação" no MS-PowerPoint é que',
  alternativas: [
    'transição é o efeito aplicado à passagem de um slide para outro, e animação é o efeito aplicado a objetos dentro do slide.',
    'transição é o efeito aplicado a objetos, e animação é o efeito de passagem entre slides.',
    'as duas expressões designam exatamente o mesmo recurso.',
    'transição só funciona no modo de exibição de impressão.',
    'animação só pode ser aplicada ao slide inteiro, nunca a um objeto.'
  ],
  correta: 0,
  explicacao: 'A transição rege a mudança de um slide para o seguinte. A animação rege a entrada, a ênfase, a saída ou a trajetória de elementos dentro do slide — título, imagem, item de lista.',
  referencia: 'Anexo II — MS-PowerPoint: animação e transição entre slides'
},
{
  id: 'INFO-036',
  bloco: 'Aplicativos de escritório', assunto: 'MS-PowerPoint', dificuldade: 'media',
  enunciado: 'O painel de "Anotações" de um slide do MS-PowerPoint serve para',
  alternativas: [
    'exibir texto adicional para a plateia durante a apresentação.',
    'registrar observações de apoio ao apresentador, que não aparecem na projeção para a plateia.',
    'inserir comentários de revisores que serão impressos no slide.',
    'armazenar o histórico de alterações do arquivo.',
    'definir o tempo de exibição de cada slide.'
  ],
  correta: 1,
  explicacao: 'As anotações ficam abaixo do slide na área de trabalho e podem ser vistas pelo apresentador no Modo de Exibição do Apresentador ou impressas. A plateia enxerga apenas o slide projetado.',
  referencia: 'Anexo II — MS-PowerPoint: conceitos de slides e anotações'
},
{
  id: 'INFO-037',
  bloco: 'Aplicativos de escritório', assunto: 'MS-PowerPoint', dificuldade: 'dificil',
  enunciado: 'Para que a logomarca da Prefeitura apareça no mesmo lugar em todos os slides de uma apresentação, sem precisar colá-la em cada um, o recurso adequado é',
  alternativas: [
    'agrupar objetos',
    'slide mestre',
    'classificação de slides',
    'botão de ação',
    'hiperlink'
  ],
  correta: 1,
  explicacao: 'O slide mestre define os elementos comuns a todos os slides que seguem determinado layout: logomarca, fontes, cores e posição dos espaços reservados. Alterar o mestre repercute em toda a apresentação de uma vez.',
  referencia: 'Anexo II — MS-PowerPoint: estrutura básica das apresentações'
},
{
  id: 'INFO-038',
  bloco: 'Aplicativos de escritório', assunto: 'MS-PowerPoint', dificuldade: 'media',
  enunciado: 'Um "botão de ação" inserido em um slide do MS-PowerPoint tem a finalidade de',
  alternativas: [
    'aumentar o tamanho da fonte do slide automaticamente.',
    'executar uma ação ao ser clicado durante a apresentação, como ir a outro slide ou abrir um arquivo.',
    'gravar a narração do apresentador.',
    'converter a apresentação para vídeo.',
    'bloquear a edição do slide.'
  ],
  correta: 1,
  explicacao: 'Botões de ação são elementos interativos: ao serem clicados ou apontados durante a exibição, levam a outro slide, abrem um endereço, executam um programa ou tocam um som.',
  referencia: 'Anexo II — MS-PowerPoint: botões de ação'
},
{
  id: 'INFO-039',
  bloco: 'Aplicativos de escritório', assunto: 'MS-PowerPoint', dificuldade: 'facil',
  enunciado: 'No MS-PowerPoint, cabeçalhos e rodapés podem conter',
  alternativas: [
    'apenas o número do slide.',
    'número do slide, data e hora e um texto de rodapé.',
    'apenas imagens.',
    'apenas o nome do arquivo.',
    'somente o logotipo da instituição.'
  ],
  correta: 1,
  explicacao: 'A caixa de diálogo Cabeçalho e Rodapé permite marcar número do slide, data e hora — fixa ou atualizada automaticamente — e um texto livre de rodapé, com a opção de não aplicar ao slide de título.',
  referencia: 'Anexo II — MS-PowerPoint: cabeçalhos e rodapés'
},

/* ------------------------------------------------------- Internet (6) ----- */
{
  id: 'INFO-040',
  bloco: 'Internet e comunicação', assunto: 'Internet: URL, links, sites, busca e impressão', dificuldade: 'facil',
  enunciado: 'No endereço <span class="cod">https://www.limeira.sp.gov.br/jornaloficial</span>, o trecho <span class="cod">https</span> indica',
  alternativas: [
    'o nome do servidor de hospedagem.',
    'o protocolo de comunicação usado, com transmissão criptografada.',
    'o país de registro do domínio.',
    'o tipo de arquivo solicitado.',
    'a porta de comunicação padrão.'
  ],
  correta: 1,
  explicacao: 'A primeira parte da URL é o protocolo. O HTTPS é a versão do HTTP com criptografia, que protege os dados trocados entre o navegador e o site. Já o ".br" ao final indica o país e o ".gov" indica órgão de governo.',
  referencia: 'Anexo II — Internet: conceitos de URL'
},
{
  id: 'INFO-041',
  bloco: 'Internet e comunicação', assunto: 'Internet: URL, links, sites, busca e impressão', dificuldade: 'media',
  enunciado: 'Em uma pesquisa na internet, colocar a expressão entre aspas, como em <span class="cod">"concurso público Limeira"</span>, faz com que o buscador',
  alternativas: [
    'exclua páginas que contenham essa expressão.',
    'procure a expressão exata, na ordem em que foi escrita.',
    'busque cada palavra em sites diferentes.',
    'limite os resultados a páginas em português.',
    'ordene os resultados por data de publicação.'
  ],
  correta: 1,
  explicacao: 'As aspas restringem a busca à frase exata. Para excluir termos usa-se o sinal de menos antes da palavra; para restringir a um site usa-se o operador site:.',
  referencia: 'Anexo II — Internet: busca de páginas'
},
{
  id: 'INFO-042',
  bloco: 'Internet e comunicação', assunto: 'Internet: URL, links, sites, busca e impressão', dificuldade: 'media',
  enunciado: 'Um servidor precisa restringir uma pesquisa apenas a páginas hospedadas no domínio da Prefeitura de Limeira. O operador de busca adequado é',
  alternativas: [
    '<span class="cod">url:limeira.sp.gov.br</span>',
    '<span class="cod">site:limeira.sp.gov.br</span>',
    '<span class="cod">web:limeira.sp.gov.br</span>',
    '<span class="cod">dominio:limeira.sp.gov.br</span>',
    '<span class="cod">link:limeira.sp.gov.br</span>'
  ],
  correta: 1,
  explicacao: 'O operador site: limita os resultados ao domínio informado. É o recurso indicado para procurar um edital dentro do portal do órgão sem passar por resultados de terceiros.',
  referencia: 'Anexo II — Internet: busca de páginas'
},
{
  id: 'INFO-043',
  bloco: 'Internet e comunicação', assunto: 'Internet: URL, links, sites, busca e impressão', dificuldade: 'dificil',
  enunciado: 'Ao imprimir uma página da internet, um servidor percebeu que o resultado saiu com menus de navegação, banners e anúncios, atrapalhando a leitura. A providência mais adequada, usando apenas recursos do próprio navegador, é',
  alternativas: [
    'reduzir o tamanho do papel para A5.',
    'usar a visualização de impressão e ajustar as opções, ou o modo de leitura, antes de imprimir.',
    'copiar a página inteira e colar em uma planilha.',
    'alterar a resolução da tela do computador.',
    'desinstalar e reinstalar o navegador.'
  ],
  correta: 1,
  explicacao: 'A caixa de impressão oferece visualização e opções como margens, escala e impressão de plano de fundo; muitos navegadores ainda trazem um modo de leitura que remove os elementos acessórios. Mudar o papel ou a resolução da tela não elimina os elementos indesejados.',
  referencia: 'Anexo II — Internet: impressão de páginas'
},
{
  id: 'INFO-044',
  bloco: 'Internet e comunicação', assunto: 'Internet: URL, links, sites, busca e impressão', dificuldade: 'media',
  enunciado: 'Sobre hiperlinks em páginas da internet, é correto afirmar que',
  alternativas: [
    'só podem ser aplicados a textos, nunca a imagens.',
    'permitem navegar para outra página, para outro ponto da mesma página ou para um arquivo.',
    'funcionam apenas dentro do mesmo site.',
    'sempre abrem uma nova janela do navegador.',
    'exigem instalação de programa adicional para funcionar.'
  ],
  correta: 1,
  explicacao: 'O hiperlink é um vínculo que pode apontar para outra página, para uma âncora dentro da própria página, para um arquivo ou para um endereço de e-mail. Pode estar em texto, imagem ou botão, e abrir na mesma aba ou em nova, conforme a configuração.',
  referencia: 'Anexo II — Internet: conceitos de links e sites'
},
{
  id: 'INFO-045',
  bloco: 'Internet e comunicação', assunto: 'Internet: URL, links, sites, busca e impressão', dificuldade: 'dificil',
  enunciado: 'Um servidor recebeu um link que aparenta ser do portal do município, mas o endereço exibido pelo navegador é <span class="cod">https://limeira.sp.gov.br.acesso-seguro.net/login</span>. A leitura correta desse endereço é que o domínio efetivamente acessado é',
  alternativas: [
    '<span class="cod">limeira.sp.gov.br</span>, portanto o site é oficial.',
    '<span class="cod">acesso-seguro.net</span>, portanto o site não pertence à Prefeitura.',
    '<span class="cod">login</span>, que identifica o servidor de destino.',
    '<span class="cod">https</span>, que garante a autenticidade do site.',
    'indeterminado, porque a URL não tem protocolo.'
  ],
  correta: 1,
  explicacao: 'O domínio real é o que aparece imediatamente antes da primeira barra: acesso-seguro.net. O trecho "limeira.sp.gov.br" foi colocado como subdomínio, técnica comum em endereços fraudulentos. A presença de HTTPS garante criptografia, não idoneidade do site.',
  referencia: 'Anexo II — Internet: conceitos de URL e sites'
},

/* ---------------------------------------------- Correio eletrônico (5) ---- */
{
  id: 'INFO-046',
  bloco: 'Internet e comunicação', assunto: 'Correio eletrônico', dificuldade: 'media',
  enunciado: 'Ao enviar uma mensagem de correio eletrônico com vários endereços no campo <b>Cco</b> (cópia oculta), acontece que',
  alternativas: [
    'todos os destinatários enxergam a lista completa de endereços.',
    'cada destinatário não vê os endereços dos demais que estão nesse campo.',
    'a mensagem é entregue apenas ao primeiro endereço da lista.',
    'os destinatários recebem a mensagem sem o assunto.',
    'a mensagem é enviada com atraso de 24 horas.'
  ],
  correta: 1,
  explicacao: 'O campo Cco oculta os destinatários uns dos outros. É o campo indicado para comunicados a muitas pessoas, porque preserva os endereços de terceiros — cuidado que também atende à proteção de dados pessoais.',
  referencia: 'Anexo II — Correio eletrônico: preparo e envio de mensagens'
},
{
  id: 'INFO-047',
  bloco: 'Internet e comunicação', assunto: 'Correio eletrônico', dificuldade: 'facil',
  enunciado: 'A diferença entre "Responder" e "Responder a todos" em um cliente de correio eletrônico é que',
  alternativas: [
    '"Responder" envia apenas ao remetente, e "Responder a todos" envia também aos demais destinatários da mensagem original.',
    '"Responder" envia a todos, e "Responder a todos" envia somente ao remetente.',
    '"Responder" não permite anexar arquivos.',
    '"Responder a todos" apaga a mensagem original do histórico.',
    'não há diferença prática entre os dois comandos.'
  ],
  correta: 0,
  explicacao: 'Responder dirige a resposta só a quem escreveu. Responder a todos inclui os endereços que estavam nos campos Para e Cc — mas não os que estavam em Cco, que permanecem ocultos.',
  referencia: 'Anexo II — Correio eletrônico: uso de correio eletrônico'
},
{
  id: 'INFO-048',
  bloco: 'Internet e comunicação', assunto: 'Correio eletrônico', dificuldade: 'media',
  enunciado: 'Um servidor recebeu, de remetente desconhecido, uma mensagem com um arquivo anexo de extensão <span class="cod">.exe</span> e o texto "regularize seu cadastro". A conduta adequada é',
  alternativas: [
    'abrir o anexo para verificar do que se trata.',
    'não abrir o anexo e comunicar o setor responsável pela segurança da informação.',
    'encaminhar a mensagem a todos os colegas para alertá-los.',
    'responder solicitando mais informações ao remetente.',
    'salvar o anexo na rede compartilhada para análise posterior.'
  ],
  correta: 1,
  explicacao: 'Anexo executável vindo de origem desconhecida é um dos vetores mais comuns de programas maliciosos. Não se abre, não se encaminha e não se responde — encaminhar espalharia o risco, e responder confirma que o endereço está ativo.',
  referencia: 'Anexo II — Correio eletrônico: anexação de arquivos'
},
{
  id: 'INFO-049',
  bloco: 'Internet e comunicação', assunto: 'Correio eletrônico', dificuldade: 'dificil',
  enunciado: 'Um servidor precisa enviar por correio eletrônico um relatório de 60 MB, mas o serviço limita anexos a 25 MB. A solução mais adequada é',
  alternativas: [
    'enviar a mesma mensagem várias vezes até que uma passe.',
    'compactar o arquivo ou disponibilizá-lo em serviço de armazenamento e enviar o link de acesso.',
    'renomear o arquivo para reduzir seu tamanho.',
    'alterar a extensão do arquivo para <span class="cod">.txt</span>.',
    'remover o assunto da mensagem para liberar espaço.'
  ],
  correta: 1,
  explicacao: 'Compactar reduz o tamanho de fato, e quando isso não basta a saída é hospedar o arquivo e enviar o link. Renomear ou trocar a extensão não altera o tamanho do conteúdo — trocar a extensão apenas torna o arquivo ilegível pelo programa correto.',
  referencia: 'Anexo II — Correio eletrônico: anexação de arquivos'
},
{
  id: 'INFO-050',
  bloco: 'Internet e comunicação', assunto: 'Correio eletrônico', dificuldade: 'media',
  enunciado: 'No endereço de correio eletrônico <span class="cod">protocolo@limeira.sp.gov.br</span>, o trecho que aparece <b>depois</b> do símbolo @ identifica',
  alternativas: [
    'o nome do usuário da caixa postal.',
    'o domínio do servidor que hospeda a caixa postal.',
    'a senha de acesso à conta.',
    'o assunto padrão das mensagens.',
    'o protocolo de envio utilizado.'
  ],
  correta: 1,
  explicacao: 'O endereço tem duas partes separadas pelo @: antes vem o identificador da caixa postal; depois, o domínio da organização que hospeda o serviço. Protocolos de envio e recebimento, como SMTP, IMAP e POP3, não aparecem no endereço.',
  referencia: 'Anexo II — Correio eletrônico: uso de correio eletrônico'
}

]);
