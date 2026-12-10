/* =============================================================================
   LÍNGUA PORTUGUESA — ENSINO MÉDIO — 100 questões
   Pool lp_medio. Atende Guarda Civil Municipal (Edital 02/2026) e
   Assistente Administrativo (Edital 01/2026): o conteúdo programático de
   Língua Portuguesa é o mesmo nos dois Anexos II.
   ========================================================================== */
Bank.registrar('lp_medio', [

/* ------------------------ Leitura e interpretação de textos (24) ---------- */
{
  id: 'LPM-001',
  bloco: 'Compreensão e semântica', assunto: 'Leitura e interpretação de textos', dificuldade: 'facil',
  enunciado: '<div class="texto-base">O protocolo é a porta de entrada da Prefeitura. Todo documento que chega ao órgão passa por ele antes de seguir para o setor competente. Por isso, um erro de registro nessa etapa se propaga por toda a tramitação: o processo pode levar semanas até ser localizado.</div>De acordo com o texto, o erro cometido no protocolo é grave porque',
  alternativas: [
    'impede que o documento seja recebido pelo órgão.',
    'se estende às etapas seguintes da tramitação.',
    'obriga o servidor a refazer o documento original.',
    'elimina a necessidade de encaminhar o processo ao setor competente.',
    'transfere ao interessado a responsabilidade pelo registro.'
  ],
  correta: 1,
  explicacao: 'O texto afirma que o erro "se propaga por toda a tramitação", e a consequência apontada é a demora para localizar o processo — ou seja, o problema se estende às etapas seguintes. A alternativa sobre impedir o recebimento é tentadora porque o protocolo é chamado de "porta de entrada", mas o texto não diz que o documento deixa de ser recebido: o erro ocorre justamente ao registrá-lo.',
  referencia: 'Anexo II — Leitura e interpretação de textos'
},
{
  id: 'LPM-002',
  bloco: 'Compreensão e semântica', assunto: 'Leitura e interpretação de textos', dificuldade: 'media',
  enunciado: '<div class="texto-base">A ronda escolar não existe para intimidar o aluno. Ela existe para que o aluno perceba que há alguém por perto quando algo sai do lugar. Guarda que só aparece depois do problema não faz prevenção; faz registro.</div>A frase final do texto serve para',
  alternativas: [
    'criticar o excesso de documentos exigidos da corporação.',
    'afirmar que a ronda escolar intimida os alunos.',
    'opor a atuação preventiva à atuação posterior ao fato.',
    'defender que o registro de ocorrências seja abolido.',
    'mostrar que a presença do guarda é dispensável na escola.'
  ],
  correta: 2,
  explicacao: 'A frase contrapõe dois momentos de atuação: estar presente antes, o que caracteriza prevenção, e chegar depois, o que resulta apenas em registro. O ponto e vírgula marca essa oposição. Dizer que o texto quer abolir o registro vai além do que está escrito: o texto não condena o registro, apenas nega que ele seja prevenção.',
  referencia: 'Anexo II — Leitura e interpretação de textos'
},
{
  id: 'LPM-003',
  bloco: 'Compreensão e semântica', assunto: 'Leitura e interpretação de textos', dificuldade: 'media',
  enunciado: '<div class="texto-base">Nem todo material parado no almoxarifado é desperdício. Alguns itens ficam em estoque porque a falta deles paralisaria um serviço inteiro — é o caso das peças de reposição de veículos. O que caracteriza desperdício é o item comprado sem uso previsto.</div>A ideia central do texto é a de que',
  alternativas: [
    'o almoxarifado deve operar permanentemente sem estoque.',
    'peças de reposição de veículos são itens supérfluos.',
    'todo material parado representa prejuízo ao município.',
    'o desperdício se define pela ausência de destinação do item, não por ele permanecer em estoque.',
    'a compra de materiais deve ser feita sempre em pequenas quantidades.'
  ],
  correta: 3,
  explicacao: 'O texto separa duas coisas que costumam ser confundidas: "material parado" e "desperdício". Há estoque justificado, como o de peças de reposição, e há o item comprado sem uso previsto — este sim é desperdício. A alternativa que trata todo material parado como prejuízo é exatamente a generalização que o texto nega já na primeira linha.',
  referencia: 'Anexo II — Leitura e interpretação de textos'
},
{
  id: 'LPM-004',
  bloco: 'Compreensão e semântica', assunto: 'Leitura e interpretação de textos', dificuldade: 'media',
  enunciado: '<div class="texto-base">O munícipe chegou ao balcão com o comprovante na mão. Não era o documento pedido, mas era o que ele tinha. A atendente poderia ter devolvido tudo com a frase de sempre. Preferiu explicar, em duas linhas, onde conseguir o papel certo.</div>Depreende-se do trecho que a atendente',
  alternativas: [
    'descumpriu a norma do setor ao aceitar o comprovante.',
    'agiu além do mínimo que se esperaria dela naquela situação.',
    'recusou-se a atender o munícipe.',
    'desconhecia qual documento deveria ser apresentado.',
    'resolveu integralmente o problema do munícipe ali no balcão.'
  ],
  correta: 1,
  explicacao: 'A expressão "a frase de sempre" indica o procedimento habitual e mínimo; ao preferir explicar onde obter o documento correto, a atendente fez mais do que esse mínimo. Dizer que ela resolveu integralmente o problema extrapola o texto: o munícipe ainda terá de providenciar o papel certo em outro lugar.',
  referencia: 'Anexo II — Leitura e interpretação de textos'
},
{
  id: 'LPM-005',
  bloco: 'Compreensão e semântica', assunto: 'Leitura e interpretação de textos', dificuldade: 'dificil',
  enunciado: '<div class="texto-base">O relatório do plantão registrou 14 ocorrências entre 19h e 7h. Em treze delas houve deslocamento de viatura. Para quem trabalha na rua, foi uma noite tranquila.</div>Assinale a alternativa que apresenta um juízo de valor, e não um dado verificável no relatório.',
  alternativas: [
    'O plantão durou doze horas.',
    'Foram registradas quatorze ocorrências.',
    'Treze ocorrências exigiram deslocamento de viatura.',
    'A noite foi tranquila para quem atua na rua.',
    'As ocorrências foram consignadas em relatório.'
  ],
  correta: 3,
  explicacao: 'Números e registros são verificáveis: quatorze ocorrências, treze deslocamentos, o período das 19h às 7h e a existência do relatório. Já classificar a noite como "tranquila" depende do critério de quem avalia, e o próprio texto sinaliza isso com a expressão "Para quem trabalha na rua". A duração de doze horas engana por não estar escrita com todas as letras, mas se obtém diretamente do horário informado: continua sendo dado.',
  referencia: 'Anexo II — Leitura e interpretação de textos'
},
{
  id: 'LPM-006',
  bloco: 'Compreensão e semântica', assunto: 'Leitura e interpretação de textos', dificuldade: 'media',
  enunciado: '<div class="texto-base">Foi instalado um novo sistema de agendamento on-line. As filas diminuíram no guichê. Aumentaram, porém, as ligações de quem não conseguiu concluir o agendamento sozinho.</div>O texto indica que a implantação do sistema',
  alternativas: [
    'eliminou ao mesmo tempo as filas e as ligações.',
    'fracassou por completo, já que nada melhorou.',
    'resolveu um problema e criou uma nova demanda.',
    'afetou apenas o público que já usava a internet.',
    'foi revertida pela administração pouco tempo depois.'
  ],
  correta: 2,
  explicacao: 'O conector "porém" articula ganho e ônus: menos fila no guichê, mais ligações de quem não conseguiu se virar sozinho. É exatamente o par problema resolvido / demanda nova. Afirmar que o sistema fracassou por completo ignora a primeira metade da informação, em que as filas efetivamente diminuíram.',
  referencia: 'Anexo II — Leitura e interpretação de textos'
},
{
  id: 'LPM-007',
  bloco: 'Compreensão e semântica', assunto: 'Leitura e interpretação de textos', dificuldade: 'facil',
  enunciado: '<div class="texto-base">AVISO — O atendimento presencial funciona das 9h às 16h. Documentos entregues após esse horário serão protocolados no primeiro dia útil seguinte.</div>Um documento entregue às 16h30 de uma sexta-feira será protocolado',
  alternativas: [
    'no mesmo dia, às 17h.',
    'no sábado seguinte.',
    'no domingo seguinte.',
    'na segunda-feira, caso seja dia útil.',
    'somente após novo requerimento do interessado.'
  ],
  correta: 3,
  explicacao: 'O aviso não fala em "dia seguinte", e sim em "primeiro dia útil seguinte". Depois de uma sexta-feira, sábado e domingo não são dias úteis, de modo que o protocolo ocorre na segunda-feira. Marcar o sábado é o erro de quem lê apenas "dia seguinte" e desconsidera a palavra "útil".',
  referencia: 'Anexo II — Leitura e interpretação de textos'
},
{
  id: 'LPM-008',
  bloco: 'Compreensão e semântica', assunto: 'Leitura e interpretação de textos', dificuldade: 'media',
  enunciado: '<div class="texto-base">A guarnição encontrou o veículo abandonado na praça. Ele estava com os vidros quebrados e sem placa. O fato foi comunicado à Central, que determinou a remoção.</div>No trecho, o pronome "Ele" retoma',
  alternativas: [
    'o veículo.',
    'a praça.',
    'a guarnição.',
    'a Central.',
    'o fato comunicado.'
  ],
  correta: 0,
  explicacao: 'O pronome "Ele" é masculino singular e retoma o único termo anterior compatível em gênero e número: "o veículo" — "praça", "guarnição" e "Central" são femininos, e "o fato" só aparece depois. A leitura apressada tende a ligar o pronome ao sujeito da primeira oração, "a guarnição", o que violaria a concordância de gênero.',
  referencia: 'Anexo II — Leitura e interpretação de textos'
},
{
  id: 'LPM-009',
  bloco: 'Compreensão e semântica', assunto: 'Leitura e interpretação de textos', dificuldade: 'media',
  enunciado: '<div class="texto-base">Não deixe objetos à vista dentro do carro. Estacione em locais movimentados e iluminados. Ao perceber alguém observando seu veículo, procure a Guarda Civil Municipal.</div>O texto tem finalidade predominantemente',
  alternativas: [
    'narrativa, pois relata um caso ocorrido.',
    'injuntiva, pois orienta o leitor a agir de determinada forma.',
    'descritiva, pois detalha as características de um veículo.',
    'argumentativa, pois defende uma tese polêmica.',
    'expositiva, pois analisa as causas dos furtos de veículos.'
  ],
  correta: 1,
  explicacao: 'Os verbos aparecem no imperativo — "não deixe", "estacione", "procure" —, forma típica do texto injuntivo, que instrui o leitor sobre como proceder. Não há tese em disputa nem análise de causas, o que afasta as opções argumentativa e expositiva.',
  referencia: 'Anexo II — Leitura e interpretação de textos'
},
{
  id: 'LPM-010',
  bloco: 'Compreensão e semântica', assunto: 'Leitura e interpretação de textos', dificuldade: 'dificil',
  enunciado: '<div class="texto-base">Entre as reclamações recebidas pela Ouvidoria no último trimestre, 62% referiam-se a demora no atendimento; 25%, à falta de informação sobre os documentos exigidos; e 13%, ao comportamento de servidores. A Ouvidoria destacou que as duas primeiras causas têm origem no mesmo ponto: o cidadão não saber de antemão o que fazer.</div>A observação final da Ouvidoria permite concluir que',
  alternativas: [
    'o comportamento dos servidores é a principal causa das reclamações.',
    'informar melhor o público antes do atendimento tende a reduzir a maior parte das reclamações.',
    'a demora no atendimento independe da organização do serviço.',
    'as reclamações sobre documentos exigidos são infundadas.',
    'a Ouvidoria deixou de registrar 13% das reclamações recebidas.'
  ],
  correta: 1,
  explicacao: 'Demora e falta de informação somam 87% do total e são atribuídas pelo texto a uma mesma origem: o cidadão não saber previamente o que fazer. Atacar essa origem alcançaria, portanto, a maior parte das reclamações. A alternativa sobre o comportamento dos servidores inverte a leitura do quadro: 13% é a menor fatia, e não a principal.',
  referencia: 'Anexo II — Leitura e interpretação de textos'
},
{
  id: 'LPM-011',
  bloco: 'Compreensão e semântica', assunto: 'Leitura e interpretação de textos', dificuldade: 'media',
  enunciado: '<div class="texto-base">Nenhum documento sai do arquivo sem registro de retirada. A regra vale para todos, inclusive para o chefe do setor. Não é desconfiança: é a única forma de saber onde o papel está quando alguém precisar dele.</div>O trecho "Não é desconfiança: é a única forma de saber onde o papel está" cumpre no texto o papel de',
  alternativas: [
    'antecipar e afastar uma objeção provável do leitor.',
    'apresentar uma exceção à regra descrita antes.',
    'reconhecer que a regra é aplicada de modo desigual.',
    'transferir ao chefe do setor a responsabilidade pelo controle.',
    'sugerir que o registro de retirada passe a ser facultativo.'
  ],
  correta: 0,
  explicacao: 'O autor prevê que a exigência possa ser lida como falta de confiança no servidor e responde antecipadamente a essa leitura, justificando a regra pelo controle de localização dos documentos. Não há exceção alguma sendo aberta — ao contrário, o texto reforça que a regra alcança inclusive o chefe do setor.',
  referencia: 'Anexo II — Leitura e interpretação de textos'
},
{
  id: 'LPM-012',
  bloco: 'Compreensão e semântica', assunto: 'Leitura e interpretação de textos', dificuldade: 'facil',
  enunciado: '<div class="texto-base">Cartaz afixado no corredor da unidade: "A conservação deste prédio é responsabilidade de todos os que o utilizam — e não apenas da equipe de limpeza."</div>O cartaz comunica que a equipe de limpeza',
  alternativas: [
    'foi dispensada de suas funções no prédio.',
    'continua responsável, mas não é a única responsável.',
    'passou a responder sozinha pela conservação.',
    'não tem qualquer responsabilidade pela conservação.',
    'deve fiscalizar o comportamento dos demais usuários.'
  ],
  correta: 1,
  explicacao: 'A expressão "não apenas" acrescenta responsáveis sem retirar ninguém: a equipe segue responsável e os usuários passam a compartilhar o encargo. Ler "não apenas" como se fosse simplesmente "não" leva à alternativa que exclui a equipe — e é justamente o que o cartaz não diz.',
  referencia: 'Anexo II — Leitura e interpretação de textos'
},

/* ----------------------------- Sinônimos e antônimos (7) ------------------ */
{
  id: 'LPM-013',
  bloco: 'Compreensão e semântica', assunto: 'Sinônimos e antônimos', dificuldade: 'facil',
  enunciado: 'Em "trata-se de um servidor <b>íntegro</b>", o adjetivo destacado pode ser substituído, sem alteração de sentido, por',
  alternativas: [
    'honesto.',
    'integrado.',
    'inteiro.',
    'rigoroso.',
    'discreto.'
  ],
  correta: 0,
  explicacao: 'Aplicado a pessoa, "íntegro" qualifica quem age com honestidade e retidão. "Inteiro" é o sentido literal do adjetivo, cabível para coisas ("um bolo inteiro"), mas não para a conduta de um servidor; "integrado" é outra palavra, formada a partir de "integrar", e significa incorporado a um conjunto.',
  referencia: 'Anexo II — Sinônimos e antônimos'
},
{
  id: 'LPM-014',
  bloco: 'Compreensão e semântica', assunto: 'Sinônimos e antônimos', dificuldade: 'media',
  enunciado: 'O antônimo de "prolixo", em "relatório prolixo", é',
  alternativas: [
    'extenso.',
    'confuso.',
    'conciso.',
    'detalhado.',
    'rebuscado.'
  ],
  correta: 2,
  explicacao: '"Prolixo" descreve o texto que se alonga sem necessidade; seu oposto é "conciso", que diz o necessário em poucas palavras. "Extenso" e "detalhado" são as opções mais tentadoras, mas caminham no mesmo sentido de "prolixo", e não no sentido contrário, que é o pedido pelo enunciado.',
  referencia: 'Anexo II — Sinônimos e antônimos'
},
{
  id: 'LPM-015',
  bloco: 'Compreensão e semântica', assunto: 'Sinônimos e antônimos', dificuldade: 'media',
  enunciado: 'Em "o guarda agiu com <b>presteza</b> no atendimento da ocorrência", a palavra destacada equivale a',
  alternativas: [
    'rapidez e diligência.',
    'hesitação.',
    'rispidez.',
    'formalidade excessiva.',
    'discrição.'
  ],
  correta: 0,
  explicacao: '"Presteza" está ligada a "presto", rápido, e nomeia a qualidade de atender com agilidade e empenho. A confusão frequente é com "rispidez", parecida na sonoridade mas ligada à aspereza no trato — sentido que contrariaria o elogio feito pela frase.',
  referencia: 'Anexo II — Sinônimos e antônimos'
},
{
  id: 'LPM-016',
  bloco: 'Compreensão e semântica', assunto: 'Sinônimos e antônimos', dificuldade: 'dificil',
  enunciado: 'Assinale a alternativa em que as duas palavras NÃO são sinônimas entre si.',
  alternativas: [
    'infligir e aplicar (uma pena)',
    'ratificar e confirmar',
    'iminente e eminente',
    'despender e gastar',
    'obstar e impedir'
  ],
  correta: 2,
  explicacao: '"Iminente" é o que está prestes a acontecer; "eminente" é o que se destaca, ilustre. São parônimas — parecidas na forma, distintas no sentido — e não sinônimas. Nos demais pares a equivalência se confirma: infligir e aplicar uma pena, ratificar e confirmar, despender e gastar, obstar e impedir.',
  referencia: 'Anexo II — Sinônimos e antônimos'
},
{
  id: 'LPM-017',
  bloco: 'Compreensão e semântica', assunto: 'Sinônimos e antônimos', dificuldade: 'media',
  enunciado: 'No aviso "É <b>vedado</b> o ingresso de pessoas não autorizadas", o termo destacado significa',
  alternativas: [
    'permitido.',
    'proibido.',
    'recomendado.',
    'obrigatório.',
    'fiscalizado.'
  ],
  correta: 1,
  explicacao: 'Na linguagem oficial, "vedar" significa proibir; o aviso, portanto, impede o ingresso de quem não tem autorização. Ler "vedado" como "permitido" inverte por completo o sentido da placa, erro que costuma nascer da leitura apressada de uma frase que já traz outra negação ("não autorizadas").',
  referencia: 'Anexo II — Sinônimos e antônimos'
},
{
  id: 'LPM-018',
  bloco: 'Compreensão e semântica', assunto: 'Sinônimos e antônimos', dificuldade: 'media',
  enunciado: 'Assinale a alternativa que apresenta um antônimo adequado para "efêmero".',
  alternativas: [
    'passageiro',
    'duradouro',
    'transitório',
    'fugaz',
    'volúvel'
  ],
  correta: 1,
  explicacao: '"Efêmero" designa o que dura pouco tempo; seu contrário é "duradouro". Passageiro, transitório e fugaz reforçam a mesma ideia de curta duração, e por isso não servem. "Volúvel" engana por sugerir instabilidade, mas descreve quem muda de opinião com facilidade — trata de constância de caráter, não de duração.',
  referencia: 'Anexo II — Sinônimos e antônimos'
},
{
  id: 'LPM-019',
  bloco: 'Compreensão e semântica', assunto: 'Sinônimos e antônimos', dificuldade: 'dificil',
  enunciado: 'Assinale a alternativa em que a substituição indicada ALTERA o sentido da frase.',
  alternativas: [
    'O prazo é <b>exíguo</b>. &rarr; curto',
    'A medida é <b>salutar</b>. &rarr; benéfica',
    'O pedido foi <b>indeferido</b>. &rarr; negado',
    'O documento é <b>fidedigno</b>. &rarr; confidencial',
    'A conduta foi <b>reprovável</b>. &rarr; censurável'
  ],
  correta: 3,
  explicacao: '"Fidedigno" é o que merece fé, digno de confiança quanto à sua veracidade; "confidencial" é o que deve ser mantido em sigilo. Um documento pode ser fidedigno e ao mesmo tempo público, de modo que a troca muda o sentido. Nos demais pares a equivalência se sustenta: exíguo e curto, salutar e benéfica, indeferido e negado, reprovável e censurável.',
  referencia: 'Anexo II — Sinônimos e antônimos'
},

/* -------------------------- Sentido próprio e figurado (7) ---------------- */
{
  id: 'LPM-020',
  bloco: 'Compreensão e semântica', assunto: 'Sentido próprio e figurado', dificuldade: 'facil',
  enunciado: 'Assinale a alternativa em que a expressão destacada está empregada em sentido figurado.',
  alternativas: [
    'O guarda <b>abriu a porta</b> da viatura.',
    'O servidor <b>abriu o armário</b> do arquivo.',
    'A nova regra <b>abriu as portas</b> para o atendimento remoto.',
    'A chefia <b>abriu a janela</b> da sala de reuniões.',
    'O visitante <b>abriu o portão</b> da unidade.'
  ],
  correta: 2,
  explicacao: 'Na terceira alternativa não há porta física alguma: "abrir as portas" significa criar oportunidade, uso figurado. Nas demais frases o verbo mantém o sentido próprio, o de destrancar ou afastar um objeto concreto que existe na situação descrita.',
  referencia: 'Anexo II — Sentido próprio e figurado'
},
{
  id: 'LPM-021',
  bloco: 'Compreensão e semântica', assunto: 'Sentido próprio e figurado', dificuldade: 'media',
  enunciado: 'Na frase "o plantão daquela madrugada foi <b>um deserto</b>", a expressão destacada indica que o plantão',
  alternativas: [
    'ocorreu em região de clima seco.',
    'teve movimento quase nulo.',
    'contou com guarnição reduzida por falta de pessoal.',
    'foi cancelado pela administração.',
    'durou mais do que o previsto.'
  ],
  correta: 1,
  explicacao: '"Deserto" aparece em sentido figurado, transferindo a ideia de vazio para o movimento do plantão: quase não houve ocorrências. A alternativa sobre guarnição reduzida é a mais tentadora, porque deserto evoca ausência de gente; mas o que a frase qualifica é o plantão, e não o efetivo — o vazio é de movimento, não de pessoal.',
  referencia: 'Anexo II — Sentido próprio e figurado'
},
{
  id: 'LPM-022',
  bloco: 'Compreensão e semântica', assunto: 'Sentido próprio e figurado', dificuldade: 'media',
  enunciado: 'Assinale a alternativa em que a palavra "fria" está empregada em sentido próprio.',
  alternativas: [
    'A recepção foi <b>fria</b>, sem qualquer cumprimento.',
    'Ele deu uma resposta <b>fria</b> ao pedido do colega.',
    'A água do bebedouro está <b>fria</b>.',
    'A investigação ficou <b>fria</b> depois de tantos meses.',
    'A chefia manteve postura <b>fria</b> durante a reunião.'
  ],
  correta: 2,
  explicacao: 'Somente na alternativa sobre a água a palavra indica temperatura baixa, que é o sentido próprio do adjetivo. Nas demais, "fria" qualifica atitudes, relações ou o andamento de um caso — empregos figurados, construídos pela transferência da sensação térmica para o comportamento humano.',
  referencia: 'Anexo II — Sentido próprio e figurado'
},
{
  id: 'LPM-023',
  bloco: 'Compreensão e semântica', assunto: 'Sentido próprio e figurado', dificuldade: 'dificil',
  enunciado: 'Considere a frase: "Depois do relatório, o setor virou <b>um formigueiro</b>." O sentido figurado se constrói porque a frase',
  alternativas: [
    'compara explicitamente o setor a um inseto, com uso de termo comparativo.',
    'atribui ao setor, sem termo comparativo, a agitação característica de um formigueiro.',
    'emprega a palavra em sentido próprio, já que havia insetos no local.',
    'inverte a ordem natural dos termos da oração.',
    'repete, com outras palavras, uma ideia já enunciada antes na mesma frase.'
  ],
  correta: 1,
  explicacao: 'A frase identifica diretamente o setor a um formigueiro, sem "como", "tal qual" ou equivalente, e o traço transferido é a agitação. A alternativa que fala em comparação explícita descreveria outra construção — "o setor ficou como um formigueiro" —, que não é a usada aqui.',
  referencia: 'Anexo II — Sentido próprio e figurado'
},
{
  id: 'LPM-024',
  bloco: 'Compreensão e semântica', assunto: 'Sentido próprio e figurado', dificuldade: 'media',
  enunciado: 'Assinale a alternativa em que a expressão popular está corretamente explicada.',
  alternativas: [
    '"Dar com os burros n&rsquo;água" &mdash; obter sucesso inesperado.',
    '"Fazer vista grossa" &mdash; fingir que não vê algo irregular.',
    '"Bater as botas" &mdash; iniciar uma caminhada longa.',
    '"Chorar as pitangas" &mdash; comemorar uma conquista.',
    '"Tirar o cavalo da chuva" &mdash; insistir até conseguir.'
  ],
  correta: 1,
  explicacao: '"Fazer vista grossa" é exatamente ignorar de propósito uma falta que se percebeu. As demais explicações estão invertidas: dar com os burros na água é fracassar; bater as botas é morrer; chorar as pitangas é lamentar-se; e tirar o cavalo da chuva é abandonar a expectativa, não insistir.',
  referencia: 'Anexo II — Sentido próprio e figurado'
},
{
  id: 'LPM-025',
  bloco: 'Compreensão e semântica', assunto: 'Sentido próprio e figurado', dificuldade: 'facil',
  enunciado: 'Em qual alternativa a palavra "coração" está empregada em sentido próprio?',
  alternativas: [
    'O servidor tem um <b>coração</b> de ouro.',
    'O <b>coração</b> do paciente voltou a bater.',
    'O ginásio fica no <b>coração</b> da cidade.',
    'Ele falou com o <b>coração</b> na mão.',
    'A proposta tocou o <b>coração</b> da equipe.'
  ],
  correta: 1,
  explicacao: 'Só na segunda alternativa a palavra nomeia o órgão, que é o sentido próprio. Nas demais designa bondade, região central, sinceridade e sensibilidade — todos empregos figurados. A opção sobre o centro da cidade costuma enganar por parecer literal, mas cidade não tem órgão: o que se transfere é a ideia de parte central e vital.',
  referencia: 'Anexo II — Sentido próprio e figurado'
},
{
  id: 'LPM-026',
  bloco: 'Compreensão e semântica', assunto: 'Sentido próprio e figurado', dificuldade: 'dificil',
  enunciado: 'Considere: "A fila não andava: o guichê estava <b>engessado</b> pela falta de sistema." A palavra destacada foi empregada',
  alternativas: [
    'em sentido próprio, pois descreve a aplicação de gesso no local.',
    'em sentido figurado, pois transfere ao serviço a ideia de imobilidade.',
    'em sentido próprio, pois "engessar" só admite emprego na área médica.',
    'em sentido figurado, com o significado de "quebrado".',
    'em sentido próprio, pois o guichê é revestido de gesso.'
  ],
  correta: 1,
  explicacao: 'Não há gesso algum no guichê: a palavra transfere ao serviço a rigidez e a imobilidade que o gesso impõe a um membro imobilizado — emprego figurado. A alternativa que também fala em sentido figurado acerta a classificação mas erra o significado: engessado não equivale a quebrado, já que o serviço não deixou de existir, apenas parou de fluir.',
  referencia: 'Anexo II — Sentido próprio e figurado'
},

/* --------------- Leitura e interpretação de textos (continuação) ---------- */
{
  id: 'LPM-027',
  bloco: 'Compreensão e semântica', assunto: 'Leitura e interpretação de textos', dificuldade: 'media',
  enunciado: '<div class="texto-base">Um bom ofício não é o mais bonito. É o que o destinatário entende na primeira leitura. Rebuscar o texto para parecer técnico costuma produzir o efeito contrário: o leitor devolve o documento pedindo esclarecimento.</div>Segundo o texto, rebuscar a linguagem de um ofício',
  alternativas: [
    'garante que o documento seja levado a sério.',
    'atrasa o próprio objetivo do documento.',
    'é exigência da redação oficial.',
    'torna o texto mais bonito e mais claro.',
    'dispensa a revisão antes do envio.'
  ],
  correta: 1,
  explicacao: 'O texto afirma que o rebuscamento "costuma produzir o efeito contrário" e leva à devolução do documento com pedido de esclarecimento — ou seja, o ofício demora mais a cumprir sua função. A alternativa sobre texto mais bonito e mais claro junta duas coisas que o texto separa: ele até admite a beleza, mas nega justamente a clareza.',
  referencia: 'Anexo II — Leitura e interpretação de textos'
},
{
  id: 'LPM-028',
  bloco: 'Compreensão e semântica', assunto: 'Leitura e interpretação de textos', dificuldade: 'facil',
  enunciado: '<div class="texto-base">ESCALA DO FIM DE SEMANA — Sábado: equipes A e C. Domingo: equipes B e C. Segunda-feira (feriado): equipe B. Cada equipe cumpre 12 horas em cada dia em que estiver escalada.</div>Quantas horas a equipe C cumprirá no período indicado?',
  alternativas: [
    '12 horas.',
    '24 horas.',
    '36 horas.',
    '48 horas.',
    '60 horas.'
  ],
  correta: 1,
  explicacao: 'A equipe C aparece no sábado e no domingo, dois dias de escala. A 12 horas por dia, são 24 horas ao todo. Quem marca 36 horas soma os três dias do quadro e esquece que a segunda-feira ficou apenas com a equipe B.',
  referencia: 'Anexo II — Leitura e interpretação de textos'
},
{
  id: 'LPM-029',
  bloco: 'Compreensão e semântica', assunto: 'Leitura e interpretação de textos', dificuldade: 'media',
  enunciado: '<div class="texto-base">O manual do estagiário abre com uma frase que resume o resto: "Na dúvida, pergunte antes de assinar". As oitenta páginas seguintes apenas detalham essa recomendação.</div>Ao afirmar que as oitenta páginas seguintes "apenas detalham essa recomendação", o autor',
  alternativas: [
    'critica a extensão excessiva do manual.',
    'atribui à frase inicial o valor de síntese de todo o manual.',
    'sugere que as demais páginas sejam descartadas.',
    'informa que o manual foi escrito por várias pessoas.',
    'indica que a frase inicial contradiz o restante do texto.'
  ],
  correta: 1,
  explicacao: 'O advérbio "apenas" coloca as oitenta páginas na condição de desdobramento da frase de abertura, que passa a valer como síntese do manual. Ler a passagem como crítica à extensão só se sustentaria se o texto propusesse corte — mas ele diz que o restante detalha, e detalhar é função legítima de um manual.',
  referencia: 'Anexo II — Leitura e interpretação de textos'
},
{
  id: 'LPM-030',
  bloco: 'Compreensão e semântica', assunto: 'Leitura e interpretação de textos', dificuldade: 'dificil',
  enunciado: '<div class="texto-base">Dizem que câmera em viatura serve para vigiar o guarda. Serve, sim — e é bom que sirva. Mas serve também para provar que o guarda agiu corretamente quando alguém disser o contrário. Quem trabalha certo perde menos com a câmera do que sem ela.</div>A estratégia argumentativa do trecho consiste em',
  alternativas: [
    'negar a crítica inicial e apresentar outra em seu lugar.',
    'aceitar a crítica e mostrar que ela é insuficiente para condenar a medida.',
    'desqualificar quem faz a crítica, sem examinar seu conteúdo.',
    'apresentar dados estatísticos que refutam a crítica.',
    'propor a retirada das câmeras das viaturas.'
  ],
  correta: 1,
  explicacao: 'O autor não nega que a câmera vigie o guarda: concede o ponto ("Serve, sim") e em seguida acrescenta um efeito favorável que a crítica não havia considerado, concluindo pelo saldo positivo. A alternativa que fala em negar a crítica é a mais tentadora, mas o texto faz o oposto de negar — admite e depois relativiza.',
  referencia: 'Anexo II — Leitura e interpretação de textos'
},
{
  id: 'LPM-031',
  bloco: 'Compreensão e semântica', assunto: 'Leitura e interpretação de textos', dificuldade: 'media',
  enunciado: '<div class="texto-base">NOTA DA SECRETARIA — A interdição da via ocorreu por decisão técnica da Defesa Civil, após laudo que apontou risco de desabamento. A medida será revista assim que concluídos os reparos.</div>Da nota se depreende que a interdição',
  alternativas: [
    'foi decidida por critério político.',
    'tem caráter temporário, vinculado à conclusão dos reparos.',
    'é definitiva e não comporta revisão.',
    'foi determinada por abaixo-assinado dos moradores.',
    'ocorreu antes da elaboração do laudo.'
  ],
  correta: 1,
  explicacao: 'A frase final condiciona a revisão da medida ao término dos reparos, o que caracteriza a interdição como temporária. A opção que a coloca antes do laudo inverte a ordem descrita: a nota diz "após laudo", marcando que a decisão técnica veio depois da constatação do risco.',
  referencia: 'Anexo II — Leitura e interpretação de textos'
},
{
  id: 'LPM-032',
  bloco: 'Compreensão e semântica', assunto: 'Leitura e interpretação de textos', dificuldade: 'media',
  enunciado: '<div class="texto-base">Todos os veículos oficiais passam por revisão a cada 10 mil quilômetros. A viatura 12 rodou 24 mil quilômetros desde que entrou em operação.</div>Com base exclusivamente no texto, é correto afirmar que a viatura 12',
  alternativas: [
    'já deveria ter passado por pelo menos duas revisões.',
    'passou por exatamente duas revisões.',
    'nunca passou por revisão.',
    'está proibida de circular.',
    'roda menos que os demais veículos oficiais.'
  ],
  correta: 0,
  explicacao: 'A regra prevê revisão a cada 10 mil quilômetros; com 24 mil rodados, já se venceram dois marcos, o de 10 mil e o de 20 mil. Note que o texto estabelece a obrigação, não o cumprimento: por isso "já deveria ter passado" se sustenta, enquanto afirmar que "passou por exatamente duas" acrescenta um fato que o texto em momento algum informa.',
  referencia: 'Anexo II — Leitura e interpretação de textos'
},
{
  id: 'LPM-033',
  bloco: 'Compreensão e semântica', assunto: 'Leitura e interpretação de textos', dificuldade: 'facil',
  enunciado: '<div class="texto-base">Recado deixado sobre a mesa: "Dr. Paulo ligou às 10h. Pede retorno até as 15h, no ramal 4412. Se não atender, deixar recado com a Vânia."</div>Se o retorno for feito às 14h e ninguém atender o ramal, o servidor deve',
  alternativas: [
    'ligar novamente apenas no dia seguinte.',
    'deixar recado com a Vânia.',
    'aguardar novo contato do Dr. Paulo.',
    'encaminhar ofício ao Dr. Paulo.',
    'desconsiderar o recado, pois o prazo já terminou.'
  ],
  correta: 1,
  explicacao: 'O recado prevê expressamente a hipótese de não haver atendimento e indica a providência: deixar recado com a Vânia. Marcar que o prazo terminou é erro de leitura do horário — 14h é anterior às 15h fixadas como limite.',
  referencia: 'Anexo II — Leitura e interpretação de textos'
},
{
  id: 'LPM-034',
  bloco: 'Compreensão e semântica', assunto: 'Leitura e interpretação de textos', dificuldade: 'media',
  enunciado: 'Considere: "A equipe recebeu treinamento em julho. Ainda assim, os erros de preenchimento continuaram." A expressão "Ainda assim" estabelece entre as duas frases relação de',
  alternativas: [
    'causa.',
    'conclusão.',
    'oposição.',
    'finalidade.',
    'exemplificação.'
  ],
  correta: 2,
  explicacao: '"Ainda assim" indica que o segundo fato ocorreu apesar do primeiro: esperava-se que o treinamento reduzisse os erros, e não foi o que aconteceu. Trata-se de oposição, de valor concessivo. Quem lê a sequência como decorrência natural marca "conclusão", relação que exigiria conectivos como "portanto" ou "logo".',
  referencia: 'Anexo II — Leitura e interpretação de textos'
},
{
  id: 'LPM-035',
  bloco: 'Compreensão e semântica', assunto: 'Leitura e interpretação de textos', dificuldade: 'dificil',
  enunciado: '<div class="texto-base">Há duas formas de perder um documento. A primeira é não encontrá-lo. A segunda, mais comum e menos percebida, é encontrá-lo tarde demais para que ele ainda sirva a alguma coisa.</div>O texto sustenta que',
  alternativas: [
    'documentos extraviados são sempre recuperáveis.',
    'a perda de um documento se mede também pelo tempo levado para localizá-lo.',
    'o extravio físico é o único problema relevante do arquivo.',
    'documentos encontrados tardiamente nunca chegaram a ser perdidos.',
    'a organização do arquivo é irrelevante para a tramitação.'
  ],
  correta: 1,
  explicacao: 'Ao chamar de perda também o encontro tardio, o autor desloca o critério do "onde está" para o "quando aparece": um documento localizado depois de esgotada sua utilidade equivale, na prática, a um documento perdido. A alternativa que reduz o problema ao extravio físico é exatamente a leitura restrita que o texto amplia ao introduzir a "segunda forma".',
  referencia: 'Anexo II — Leitura e interpretação de textos'
},
{
  id: 'LPM-036',
  bloco: 'Compreensão e semântica', assunto: 'Leitura e interpretação de textos', dificuldade: 'media',
  enunciado: '<div class="texto-base">O atendimento por telefone tem uma vantagem que o presencial não tem: quem liga não vê a expressão de quem atende. E tem uma desvantagem exatamente pelo mesmo motivo.</div>A desvantagem a que o texto se refere é o fato de que, no telefone,',
  alternativas: [
    'o atendente não consegue consultar o sistema durante a ligação.',
    'o cidadão não percebe os sinais de atenção que o rosto transmitiria.',
    'a ligação pode ser gravada sem aviso prévio.',
    'o atendimento é sempre mais demorado que o presencial.',
    'o atendente precisa repetir por escrito todas as informações.'
  ],
  correta: 1,
  explicacao: 'O texto avisa que vantagem e desvantagem vêm do mesmo motivo — a invisibilidade do rosto. Se ela protege o atendente, também priva o cidadão dos sinais não verbais de atenção e cordialidade. As demais alternativas apontam inconvenientes reais do telefone, mas nenhum deles decorre de não se ver a expressão de quem atende.',
  referencia: 'Anexo II — Leitura e interpretação de textos'
},
{
  id: 'LPM-037',
  bloco: 'Compreensão e semântica', assunto: 'Leitura e interpretação de textos', dificuldade: 'media',
  enunciado: '<div class="texto-base">Placa na entrada do pátio: "Proibido o trânsito de pedestres nesta área, salvo os acompanhados por servidor da unidade."</div>Conforme a placa, pode transitar na área',
  alternativas: [
    'qualquer pedestre, a qualquer momento.',
    'nenhum pedestre, em hipótese alguma.',
    'o pedestre que esteja acompanhado por servidor da unidade.',
    'apenas o servidor da unidade, desde que esteja sozinho.',
    'apenas o motorista de veículo oficial.'
  ],
  correta: 2,
  explicacao: 'A palavra "salvo" abre exceção à proibição, e a exceção descrita é a do pedestre acompanhado por servidor da unidade. Marcar que nenhum pedestre pode entrar é ler apenas a primeira metade da placa e ignorar justamente a ressalva que a encerra.',
  referencia: 'Anexo II — Leitura e interpretação de textos'
},
{
  id: 'LPM-038',
  bloco: 'Compreensão e semântica', assunto: 'Leitura e interpretação de textos', dificuldade: 'dificil',
  enunciado: '<div class="texto-base">O boletim de ocorrência não conta a história. Ele fixa o que, dela, poderá ser discutido depois. Tudo o que ficou de fora do papel ficou de fora também da discussão.</div>A ideia defendida no trecho é a de que o boletim de ocorrência',
  alternativas: [
    'substitui integralmente a narrativa dos envolvidos.',
    'delimita o material sobre o qual se dará a discussão posterior.',
    'deve conter apenas a opinião do agente que o lavra.',
    'tem valor meramente estatístico.',
    'pode ser alterado livremente depois do registro.'
  ],
  correta: 1,
  explicacao: 'O texto distingue "contar a história" de "fixar o que poderá ser discutido": o boletim não reproduz o fato, mas define os limites daquilo que restará disponível para exame futuro. A alternativa que fala em substituir a narrativa é tentadora, porém o trecho começa justamente negando que o documento conte a história.',
  referencia: 'Anexo II — Leitura e interpretação de textos'
},

/* ------------------------------ Classes de palavras (14) ------------------ */
{
  id: 'LPM-039',
  bloco: 'Gramática e norma', assunto: 'Classes de palavras', dificuldade: 'facil',
  enunciado: 'Na frase "O guarda municipal atendeu rapidamente a ocorrência grave", as palavras "municipal", "rapidamente" e "grave" são, respectivamente,',
  alternativas: [
    'adjetivo, advérbio e adjetivo.',
    'advérbio, adjetivo e advérbio.',
    'adjetivo, adjetivo e advérbio.',
    'substantivo, advérbio e adjetivo.',
    'adjetivo, advérbio e substantivo.'
  ],
  correta: 0,
  explicacao: '"Municipal" e "grave" qualificam os substantivos "guarda" e "ocorrência", logo são adjetivos; "rapidamente" modifica o verbo "atendeu", indicando o modo da ação, e por isso é advérbio. O erro frequente é classificar "rapidamente" como adjetivo, por parecer que descreve o atendimento — mas o que ele caracteriza é a ação, não um ser.',
  referencia: 'Anexo II — Classes de palavras'
},
{
  id: 'LPM-040',
  bloco: 'Gramática e norma', assunto: 'Classes de palavras', dificuldade: 'media',
  enunciado: 'Em "Aquele processo, cujo prazo venceu ontem, ainda não foi despachado", as palavras "Aquele" e "cujo" são, respectivamente, pronomes',
  alternativas: [
    'pessoal e relativo.',
    'demonstrativo e relativo.',
    'demonstrativo e possessivo.',
    'indefinido e relativo.',
    'demonstrativo e indefinido.'
  ],
  correta: 1,
  explicacao: '"Aquele" situa o processo em relação aos interlocutores ou ao discurso, função do pronome demonstrativo; "cujo" liga a oração adjetiva ao antecedente e por isso pertence à classe dos pronomes relativos. Classificá-lo como possessivo é o engano mais comum, provocado pela ideia de posse que ele de fato carrega — mas que é seu sentido, não sua classe.',
  referencia: 'Anexo II — Classes de palavras'
},
{
  id: 'LPM-041',
  bloco: 'Gramática e norma', assunto: 'Classes de palavras', dificuldade: 'media',
  enunciado: 'Na frase "Se o servidor <b>tivesse</b> conferido a nota fiscal, o erro não teria ocorrido", a forma verbal destacada está no',
  alternativas: [
    'pretérito perfeito do indicativo.',
    'pretérito imperfeito do subjuntivo.',
    'futuro do subjuntivo.',
    'pretérito mais-que-perfeito do indicativo.',
    'presente do subjuntivo.'
  ],
  correta: 1,
  explicacao: '"Tivesse" exprime hipótese não realizada no passado e integra o par "se... tivesse / ... teria", próprio do pretérito imperfeito do subjuntivo. O futuro do subjuntivo produziria "se o servidor tiver conferido", que projeta a ação para frente e não combina com a consequência já frustrada da segunda oração.',
  referencia: 'Anexo II — Classes de palavras'
},
{
  id: 'LPM-042',
  bloco: 'Gramática e norma', assunto: 'Classes de palavras', dificuldade: 'facil',
  enunciado: 'Em "O documento foi protocolado, <b>mas</b> não seguiu para o setor competente", a palavra destacada é',
  alternativas: [
    'preposição.',
    'advérbio.',
    'conjunção adversativa.',
    'conjunção aditiva.',
    'pronome relativo.'
  ],
  correta: 2,
  explicacao: '"Mas" liga duas orações opondo a segunda à primeira: houve protocolo, mas não houve encaminhamento. Essa é precisamente a função da conjunção adversativa. A conjunção aditiva — "e", "nem", "também" — somaria as informações em vez de contrastá-las.',
  referencia: 'Anexo II — Classes de palavras'
},
{
  id: 'LPM-043',
  bloco: 'Gramática e norma', assunto: 'Classes de palavras', dificuldade: 'dificil',
  enunciado: 'Assinale a alternativa em que a palavra destacada é numeral.',
  alternativas: [
    'Recebemos <b>um</b> ofício da Secretaria.',
    'Chegou <b>um</b> munícipe procurando o setor de protocolo.',
    'O prazo é de <b>um</b> ano, e não de dois.',
    '<b>Um</b> servidor qualquer poderia ter resolvido isso.',
    'Ele saiu sem dar <b>uma</b> explicação sequer.'
  ],
  correta: 2,
  explicacao: 'A oposição explícita "e não de dois" mostra que ali "um" indica quantidade exata — é numeral. Nas demais frases a palavra apenas apresenta um ser indeterminado, funcionando como artigo indefinido, o que fica claro pelo reforço "qualquer" em uma delas. A dificuldade está em que a forma é a mesma nos dois casos: o que separa as classes é a função no contexto.',
  referencia: 'Anexo II — Classes de palavras'
},
{
  id: 'LPM-044',
  bloco: 'Gramática e norma', assunto: 'Classes de palavras', dificuldade: 'media',
  enunciado: 'Considere: "O <b>velho</b> arquivo de aço foi substituído" e "O <b>velho</b> reclamou do atendimento". Nessas frases, a palavra destacada é, respectivamente,',
  alternativas: [
    'substantivo e adjetivo.',
    'adjetivo e substantivo.',
    'adjetivo nas duas ocorrências.',
    'substantivo nas duas ocorrências.',
    'advérbio e substantivo.'
  ],
  correta: 1,
  explicacao: 'Na primeira frase "velho" qualifica o substantivo "arquivo", sendo adjetivo; na segunda, passa a nomear o ser que pratica a ação de reclamar e assume função de substantivo. É o fenômeno da derivação imprópria, em que a classe muda sem que a forma da palavra mude.',
  referencia: 'Anexo II — Classes de palavras'
},
{
  id: 'LPM-045',
  bloco: 'Gramática e norma', assunto: 'Classes de palavras', dificuldade: 'dificil',
  enunciado: 'Assinale a alternativa em que a palavra "meio" está empregada como advérbio.',
  alternativas: [
    'Comprou <b>meio</b> quilo de papel reciclado.',
    'A atendente ficou <b>meio</b> preocupada com o prazo.',
    'Dividiu o material ao <b>meio</b>.',
    'Encontrou o <b>meio</b> mais rápido de resolver o caso.',
    'Reservou <b>meia</b> resma para o setor de compras.'
  ],
  correta: 1,
  explicacao: 'Ali "meio" modifica o adjetivo "preocupada" com o sentido de "um tanto"; por ser advérbio, é invariável, e daí ser incorreto escrever "meia preocupada". Nas demais ocorrências a palavra é numeral fracionário ou substantivo, e nesses casos varia normalmente em gênero — como se vê em "meia resma".',
  referencia: 'Anexo II — Classes de palavras'
},
{
  id: 'LPM-046',
  bloco: 'Gramática e norma', assunto: 'Classes de palavras', dificuldade: 'media',
  enunciado: 'Assinale a alternativa que apresenta verbo no modo imperativo.',
  alternativas: [
    'O servidor arquiva os documentos diariamente.',
    'Arquive os documentos ao final do expediente.',
    'Se o servidor arquivar os documentos, o setor ganha tempo.',
    'Arquivar documentos exige critério.',
    'Os documentos foram arquivados pelo servidor.'
  ],
  correta: 1,
  explicacao: '"Arquive" expressa ordem dirigida ao interlocutor, marca do modo imperativo. Em "Se o servidor arquivar", a forma está no futuro do subjuntivo, que nos verbos regulares coincide com o infinitivo — coincidência que costuma induzir ao erro. Em "Arquivar documentos exige critério", trata-se de infinitivo funcionando como sujeito.',
  referencia: 'Anexo II — Classes de palavras'
},
{
  id: 'LPM-047',
  bloco: 'Gramática e norma', assunto: 'Classes de palavras', dificuldade: 'facil',
  enunciado: 'Na frase "Ele chegou <b>ontem</b> e saiu <b>cedo</b>", as palavras destacadas são advérbios de',
  alternativas: [
    'modo e lugar.',
    'tempo e tempo.',
    'lugar e tempo.',
    'intensidade e modo.',
    'tempo e modo.'
  ],
  correta: 1,
  explicacao: 'Tanto "ontem" quanto "cedo" situam as ações no tempo, respondendo à pergunta "quando?". "Cedo" costuma ser confundido com advérbio de modo por parecer descrever a maneira de sair, mas o que ele marca é o momento em que a saída ocorreu.',
  referencia: 'Anexo II — Classes de palavras'
},
{
  id: 'LPM-048',
  bloco: 'Gramática e norma', assunto: 'Classes de palavras', dificuldade: 'facil',
  enunciado: 'Em ofício dirigido a um Secretário Municipal, o pronome de tratamento adequado é',
  alternativas: [
    'Vossa Excelência.',
    'Vossa Magnificência.',
    'Vossa Santidade.',
    'Vossa Alteza.',
    'Vossa Majestade.'
  ],
  correta: 0,
  explicacao: 'Vossa Excelência é o tratamento dirigido às altas autoridades dos três Poderes, categoria em que se incluem os Secretários. Vossa Magnificência é reservada a reitores de universidade; Alteza, a príncipes; Majestade, a reis; Santidade, ao Papa. Nenhuma delas cabe em ofício da administração municipal.',
  referencia: 'Anexo II — Classes de palavras (pronomes de tratamento)'
},
{
  id: 'LPM-049',
  bloco: 'Gramática e norma', assunto: 'Classes de palavras', dificuldade: 'dificil',
  enunciado: 'Assinale a alternativa em que a palavra "que" é pronome relativo.',
  alternativas: [
    'É preciso <b>que</b> o servidor confira a nota fiscal.',
    'O processo <b>que</b> chegou ontem já foi autuado.',
    'Não sabia <b>que</b> o prazo havia vencido.',
    '<b>Que</b> demora foi essa no atendimento!',
    'Estudou tanto <b>que</b> passou no concurso.'
  ],
  correta: 1,
  explicacao: 'Em "O processo que chegou ontem", o "que" retoma o antecedente "o processo" e funciona como sujeito da oração adjetiva; admite a troca por "o qual", teste decisivo do pronome relativo. Nas frases com "É preciso que" e "Não sabia que", ele introduz oração substantiva e é conjunção integrante; na exclamativa é pronome exclamativo, e ao lado de "tanto" forma conjunção consecutiva.',
  referencia: 'Anexo II — Classes de palavras'
},
{
  id: 'LPM-050',
  bloco: 'Gramática e norma', assunto: 'Classes de palavras', dificuldade: 'media',
  enunciado: 'Em "O relatório foi entregue <b>ao</b> chefe <b>de</b> setor <b>com</b> atraso", as palavras destacadas pertencem à classe das',
  alternativas: [
    'conjunções.',
    'preposições.',
    'advérbios.',
    'pronomes.',
    'interjeições.'
  ],
  correta: 1,
  explicacao: 'As três palavras ligam termos estabelecendo relações de destinatário, de especificação e de circunstância — função própria das preposições. Em "ao" ocorre a contração da preposição "a" com o artigo "o", o que não muda a classe da preposição: apenas a funde ao artigo que a acompanha.',
  referencia: 'Anexo II — Classes de palavras'
},
{
  id: 'LPM-051',
  bloco: 'Gramática e norma', assunto: 'Classes de palavras', dificuldade: 'media',
  enunciado: 'Assinale a alternativa em que a palavra destacada é advérbio de intensidade.',
  alternativas: [
    'O atendimento foi <b>bastante</b> demorado.',
    'Havia <b>bastantes</b> processos sobre a mesa.',
    'Chegaram <b>cedo</b> ao plantão.',
    'Resolveu o caso <b>ali</b> mesmo.',
    'Talvez o prazo seja prorrogado.'
  ],
  correta: 0,
  explicacao: 'Em "bastante demorado", a palavra modifica o adjetivo "demorado" indicando o grau da demora — é advérbio e, como tal, invariável. Já em "bastantes processos" ela acompanha um substantivo, funciona como pronome indefinido e por isso vai para o plural. As demais alternativas trazem advérbios de tempo, de lugar e de dúvida.',
  referencia: 'Anexo II — Classes de palavras'
},
{
  id: 'LPM-052',
  bloco: 'Gramática e norma', assunto: 'Classes de palavras', dificuldade: 'media',
  enunciado: 'Em "A servidora <b>lhe</b> entregou o protocolo", o termo destacado é pronome',
  alternativas: [
    'possessivo, indicando posse do protocolo.',
    'pessoal oblíquo átono, com função de objeto indireto.',
    'pessoal do caso reto, com função de sujeito.',
    'demonstrativo, retomando o protocolo.',
    'relativo, ligando duas orações.'
  ],
  correta: 1,
  explicacao: '"Lhe" é pronome pessoal oblíquo átono e equivale a "a ele" ou "a ela": quem entrega, entrega algo a alguém, de modo que o termo exerce a função de objeto indireto. Confundi-lo com possessivo é erro comum, mas quem indicaria posse seria "seu" ou "dela"; e o pronome reto não poderia ocupar essa posição, pois só funciona como sujeito.',
  referencia: 'Anexo II — Classes de palavras'
},

/* ---------------------------------- Pontuação (10) ------------------------ */
{
  id: 'LPM-053',
  bloco: 'Gramática e norma', assunto: 'Pontuação', dificuldade: 'facil',
  enunciado: 'Assinale a alternativa corretamente pontuada.',
  alternativas: [
    'O guarda, atendeu a ocorrência e lavrou o boletim.',
    'O guarda atendeu a ocorrência, e lavrou o boletim.',
    'O guarda atendeu a ocorrência e lavrou o boletim.',
    'O guarda atendeu, a ocorrência e lavrou o boletim.',
    'O guarda atendeu a ocorrência e, lavrou o boletim.'
  ],
  correta: 2,
  explicacao: 'A frase tem sujeito único e duas orações ligadas por "e", sem intercalação alguma: não há motivo para vírgula. O erro mais frequente é a vírgula da segunda alternativa, colocada antes do "e" por hábito de leitura em voz alta; as demais separam termos que a norma manda manter unidos, como o sujeito do verbo e o verbo do seu objeto.',
  referencia: 'Anexo II — Pontuação'
},
{
  id: 'LPM-054',
  bloco: 'Gramática e norma', assunto: 'Pontuação', dificuldade: 'media',
  enunciado: 'Em "Limeira, 12 de março de 2026", a vírgula foi empregada para',
  alternativas: [
    'separar o vocativo do restante do período.',
    'separar o nome da localidade da data.',
    'isolar um aposto explicativo.',
    'marcar a omissão de um verbo.',
    'separar orações coordenadas.'
  ],
  correta: 1,
  explicacao: 'Trata-se do uso convencional da vírgula na datação de documentos oficiais, que separa o nome da localidade da data propriamente dita. Não há vocativo — ninguém está sendo chamado —, nem aposto, nem verbo omitido: a estrutura é apenas local seguido de data.',
  referencia: 'Anexo II — Pontuação'
},
{
  id: 'LPM-055',
  bloco: 'Gramática e norma', assunto: 'Pontuação', dificuldade: 'media',
  enunciado: 'Assinale a alternativa em que as vírgulas isolam um aposto explicativo.',
  alternativas: [
    'Senhor Secretário, encaminhamos o relatório em anexo.',
    'O responsável pelo setor, Carlos Pereira, assinou o termo.',
    'Se o prazo vencer, o processo será arquivado.',
    'O servidor conferiu, revisou e protocolou o documento.',
    'Ele chegou atrasado, mas concluiu o trabalho.'
  ],
  correta: 1,
  explicacao: 'Entre as vírgulas está "Carlos Pereira", termo que explica e identifica "o responsável pelo setor" — aposto explicativo. Na primeira alternativa a vírgula isola um vocativo, no qual o Secretário é chamado, e não explicado; nas demais separam-se oração adverbial deslocada, itens de enumeração e orações coordenadas.',
  referencia: 'Anexo II — Pontuação'
},
{
  id: 'LPM-056',
  bloco: 'Gramática e norma', assunto: 'Pontuação', dificuldade: 'dificil',
  enunciado: 'Considere as frases: I. "Os servidores, que trabalham no plantão, receberão adicional." II. "Os servidores que trabalham no plantão receberão adicional." Sobre a diferença entre elas, é correto afirmar que',
  alternativas: [
    'são equivalentes, pois a vírgula é facultativa nesse caso.',
    'em I, todos os servidores recebem o adicional; em II, apenas os do plantão.',
    'em I, apenas os do plantão recebem; em II, todos recebem.',
    'ambas indicam que nenhum servidor receberá o adicional.',
    'a frase II está incorreta, pois falta a vírgula obrigatória.'
  ],
  correta: 1,
  explicacao: 'As vírgulas de I marcam oração adjetiva explicativa: o trabalho no plantão é informação acessória, e o adicional alcança todos os servidores. Em II, sem vírgula, a oração é restritiva e recorta o grupo — só recebem os que trabalham no plantão. É por isso que a vírgula aqui não é estilo: ela muda quem tem direito ao dinheiro.',
  referencia: 'Anexo II — Pontuação'
},
{
  id: 'LPM-057',
  bloco: 'Gramática e norma', assunto: 'Pontuação', dificuldade: 'media',
  enunciado: 'Assinale a alternativa em que o emprego dos dois-pontos está correto.',
  alternativas: [
    'O setor precisa de: papel, toner e grampos.',
    'Foram convocados os seguintes servidores: Ana, Bruno e Célia.',
    'O guarda: atendeu a ocorrência rapidamente.',
    'O documento foi entregue: ontem.',
    'Chegou atrasado: mas concluiu o serviço.'
  ],
  correta: 1,
  explicacao: 'Os dois-pontos anunciam uma enumeração que vem depois de uma expressão completa — "os seguintes servidores" —, que é seu uso típico. Na primeira alternativa eles separam a preposição "de" do seu complemento, rompendo a estrutura da frase; nas demais, isolam sujeito do verbo, verbo do adjunto e uma conjunção adversativa que pediria vírgula.',
  referencia: 'Anexo II — Pontuação'
},
{
  id: 'LPM-058',
  bloco: 'Gramática e norma', assunto: 'Pontuação', dificuldade: 'media',
  enunciado: 'Assinale a alternativa em que a oração adverbial deslocada para o início do período foi corretamente pontuada.',
  alternativas: [
    'Assim que o laudo for concluído a via será liberada.',
    'Assim que o laudo for concluído, a via será liberada.',
    'Assim que, o laudo for concluído a via será liberada.',
    'Assim que o laudo, for concluído a via será liberada.',
    'Assim que o laudo for concluído a via, será liberada.'
  ],
  correta: 1,
  explicacao: 'A oração adverbial temporal "Assim que o laudo for concluído" vem antes da principal, e nessa posição a norma exige a vírgula que as separa. A primeira alternativa é a distratora mais forte, por parecer apenas uma frase "sem pausa"; as demais cortam a ligação entre a conjunção e sua oração ou entre o sujeito e o verbo.',
  referencia: 'Anexo II — Pontuação'
},
{
  id: 'LPM-059',
  bloco: 'Gramática e norma', assunto: 'Pontuação', dificuldade: 'facil',
  enunciado: 'Assinale a alternativa em que a vírgula isola um vocativo.',
  alternativas: [
    'Servidores, compareçam à reunião das 14h.',
    'O ofício, protocolado ontem, ainda não foi despachado.',
    'Ele conferiu o estoque, o inventário e as notas.',
    'Quando o prazo vencer, avise a chefia.',
    'O material chegou, mas veio incompleto.'
  ],
  correta: 0,
  explicacao: 'Em "Servidores, compareçam", o termo isolado nomeia quem está sendo chamado — é vocativo, e o verbo no imperativo confirma que a frase se dirige a esse interlocutor. Nas demais alternativas as vírgulas isolam termo explicativo, separam itens de enumeração, marcam oração adverbial deslocada e antecedem conjunção adversativa.',
  referencia: 'Anexo II — Pontuação'
},
{
  id: 'LPM-060',
  bloco: 'Gramática e norma', assunto: 'Pontuação', dificuldade: 'dificil',
  enunciado: 'Assinale a alternativa em que o ponto e vírgula está empregado de acordo com a norma.',
  alternativas: [
    'O servidor conferiu; o material.',
    'São deveres do servidor: cumprir o horário; zelar pelo patrimônio; guardar sigilo.',
    'Ele chegou cedo; e saiu tarde.',
    'Quando; o prazo vencer, avise a chefia.',
    'O prazo venceu; portanto, o processo; foi arquivado.'
  ],
  correta: 1,
  explicacao: 'O ponto e vírgula separa os itens de uma enumeração já introduzida por dois-pontos, uso corrente em textos normativos e em listas de deveres. Nas demais alternativas o sinal aparece entre termos que não podem ser separados — verbo e objeto, conjunção e oração, sujeito e verbo — ou antes de "e", posição em que a norma pede vírgula ou nenhum sinal.',
  referencia: 'Anexo II — Pontuação'
},
{
  id: 'LPM-061',
  bloco: 'Gramática e norma', assunto: 'Pontuação', dificuldade: 'media',
  enunciado: 'Em "O processo — que estava desaparecido havia meses — foi localizado no arquivo morto", os travessões',
  alternativas: [
    'indicam a fala de um personagem.',
    'isolam uma informação intercalada, com valor semelhante ao das vírgulas.',
    'substituem obrigatoriamente os dois-pontos.',
    'marcam a supressão de parte do texto.',
    'separam o sujeito do predicado.'
  ],
  correta: 1,
  explicacao: 'Os travessões isolam a oração intercalada "que estava desaparecido havia meses", cumprindo o mesmo papel que vírgulas ou parênteses cumpririam, com destaque um pouco maior. O uso para marcar fala existe, mas ocorre no diálogo, em início de linha — não é o caso deste período, que é uma frase única de texto corrido.',
  referencia: 'Anexo II — Pontuação'
},
{
  id: 'LPM-062',
  bloco: 'Gramática e norma', assunto: 'Pontuação', dificuldade: 'dificil',
  enunciado: 'Assinale a alternativa em que a vírgula foi empregada INCORRETAMENTE.',
  alternativas: [
    'Concluído o inventário, o setor liberou o almoxarifado.',
    'Os servidores da unidade, receberam o comunicado por e-mail.',
    'Ana, a chefe do setor, autorizou a compra.',
    'Se houver dúvida, procure a Ouvidoria.',
    'O material chegou, porém veio sem a nota fiscal.'
  ],
  correta: 1,
  explicacao: 'A vírgula está entre o sujeito "Os servidores da unidade" e o verbo "receberam", separação que a norma proíbe por mais longo que seja o sujeito. Nas demais alternativas a pontuação é legítima: oração reduzida antecipada, aposto explicativo, oração condicional deslocada e conjunção adversativa.',
  referencia: 'Anexo II — Pontuação'
},

/* ------------------- Concordância verbal e nominal (10) ------------------- */
{
  id: 'LPM-063',
  bloco: 'Gramática e norma', assunto: 'Concordância verbal e nominal', dificuldade: 'facil',
  enunciado: 'Assinale a alternativa em que a concordância verbal está correta.',
  alternativas: [
    'Chegaram ontem os processos do setor de compras.',
    'Chegou ontem os processos do setor de compras.',
    'Chegaram ontem o processo do setor de compras.',
    'Chegou ontem os processo do setor de compras.',
    'Chegaram ontem o processo e nada mais foram entregues.'
  ],
  correta: 0,
  explicacao: 'O sujeito é "os processos", plural, e o verbo "chegar" deve concordar com ele: chegaram. O erro da segunda alternativa é o mais comum na fala — como o sujeito vem depois do verbo, o falante o trata como se fosse objeto e deixa o verbo no singular.',
  referencia: 'Anexo II — Concordância verbal e nominal'
},
{
  id: 'LPM-064',
  bloco: 'Gramática e norma', assunto: 'Concordância verbal e nominal', dificuldade: 'media',
  enunciado: 'Assinale a alternativa correta quanto à concordância.',
  alternativas: [
    'Houveram muitas reclamações no plantão de ontem.',
    'Houve muitas reclamações no plantão de ontem.',
    'Houveram muita reclamação no plantão de ontem.',
    'Haviam muitas reclamações no plantão de ontem.',
    'Havia muitos reclamação no plantão de ontem.'
  ],
  correta: 1,
  explicacao: 'No sentido de existir, "haver" é impessoal: não tem sujeito e fica sempre na terceira pessoa do singular, ainda que o complemento esteja no plural. Por isso "Houve muitas reclamações". As formas "houveram" e "haviam" resultam da falsa impressão de que "muitas reclamações" seria sujeito — mas é objeto direto.',
  referencia: 'Anexo II — Concordância verbal e nominal'
},
{
  id: 'LPM-065',
  bloco: 'Gramática e norma', assunto: 'Concordância verbal e nominal', dificuldade: 'media',
  enunciado: 'Assinale a alternativa em que a concordância nominal está correta.',
  alternativas: [
    'Seguem anexo os documentos solicitados.',
    'Seguem anexos os documentos solicitados.',
    'Segue anexos os documentos solicitados.',
    'Seguem anexa os documentos solicitados.',
    'Segue anexo os documentos solicitados.'
  ],
  correta: 1,
  explicacao: '"Anexo" é adjetivo e concorda em gênero e número com o substantivo a que se refere: documentos, masculino plural, exige "anexos". O verbo, por sua vez, concorda com o mesmo sujeito e vai para o plural. Escrever "anexo" invariável é o deslize mais frequente em ofícios, provavelmente por analogia com a expressão "em anexo".',
  referencia: 'Anexo II — Concordância verbal e nominal'
},
{
  id: 'LPM-066',
  bloco: 'Gramática e norma', assunto: 'Concordância verbal e nominal', dificuldade: 'dificil',
  enunciado: 'Assinale a alternativa correta quanto à concordância nominal.',
  alternativas: [
    'É proibido a entrada de pessoas não autorizadas.',
    'É proibida a entrada de pessoas não autorizadas.',
    'São proibido a entrada de pessoas não autorizadas.',
    'É proibidas a entrada de pessoas não autorizadas.',
    'São proibidas a entrada de pessoas não autorizadas.'
  ],
  correta: 1,
  explicacao: 'Expressões como "é proibido" e "é necessário" ficam invariáveis apenas quando o sujeito vem sem determinante — "É proibido entrada". Aqui o sujeito é "a entrada", com artigo, e por isso o predicativo concorda: é proibida. A primeira alternativa é a armadilha, porque reproduz a forma que estaria certa se o artigo não estivesse ali.',
  referencia: 'Anexo II — Concordância verbal e nominal'
},
{
  id: 'LPM-067',
  bloco: 'Gramática e norma', assunto: 'Concordância verbal e nominal', dificuldade: 'media',
  enunciado: 'Considerando o emprego do verbo impessoal que indica tempo decorrido, assinale a alternativa correta.',
  alternativas: [
    'Fazem dois anos que o processo está parado.',
    'Faz dois anos que o processo está parado.',
    'Fazem dois ano que o processo está parado.',
    'Fizeram dois anos que o processo está parado.',
    'Fazem-se dois anos que o processo está parado.'
  ],
  correta: 1,
  explicacao: 'Indicando tempo decorrido, "fazer" é impessoal e permanece na terceira pessoa do singular: faz dois anos. A forma "fazem" nasce da leitura de "dois anos" como sujeito, mas em verbo impessoal não há sujeito algum — a expressão de tempo é complemento.',
  referencia: 'Anexo II — Concordância verbal e nominal'
},
{
  id: 'LPM-068',
  bloco: 'Gramática e norma', assunto: 'Concordância verbal e nominal', dificuldade: 'dificil',
  enunciado: 'Assinale a alternativa em que a expressão "mais de um" foi corretamente concordada.',
  alternativas: [
    'Mais de um servidor solicitaram a transferência.',
    'Mais de um servidor solicitou a transferência.',
    'Mais de uma servidores solicitou a transferência.',
    'Mais de um servidores solicitaram a transferência.',
    'Mais de um servidor foram transferidos ontem.'
  ],
  correta: 1,
  explicacao: 'A expressão "mais de um" leva o verbo ao singular, porque a concordância se faz com o numeral "um": mais de um servidor solicitou. Passar o verbo ao plural é o erro mais frequente, provocado pela ideia de quantidade que a expressão sugere. As demais alternativas acrescentam erros de flexão no próprio sintagma, como "mais de uma servidores".',
  referencia: 'Anexo II — Concordância verbal e nominal'
},
{
  id: 'LPM-069',
  bloco: 'Gramática e norma', assunto: 'Concordância verbal e nominal', dificuldade: 'media',
  enunciado: 'Assinale a alternativa em que a palavra "mesmo" foi corretamente flexionada.',
  alternativas: [
    'Ela mesmo conferiu as notas fiscais.',
    'Ela mesma conferiu as notas fiscais.',
    'Elas mesmo conferiram as notas fiscais.',
    'Ela mesmas conferiu as notas fiscais.',
    'Elas mesmo conferiu as notas fiscais.'
  ],
  correta: 1,
  explicacao: 'Com valor de reforço, "mesmo" é palavra variável e concorda com o termo a que se refere: ela mesma. Só permanece invariável quando equivale a "realmente", como em "Ele saiu mesmo cedo". Trocar a concordância pela forma fixa é o erro mais frequente nesse item.',
  referencia: 'Anexo II — Concordância verbal e nominal'
},
{
  id: 'LPM-070',
  bloco: 'Gramática e norma', assunto: 'Concordância verbal e nominal', dificuldade: 'media',
  enunciado: 'Assinale a alternativa em que a concordância com o pronome de tratamento está correta.',
  alternativas: [
    'Vossa Senhoria deveis assinar o documento.',
    'Vossa Senhoria deve assinar o documento e apresentar vossos comprovantes.',
    'Vossa Senhoria deve assinar o documento e apresentar seus comprovantes.',
    'Vossa Senhoria deveis assinar o documento e apresentar seus comprovantes.',
    'Vossa Senhoria devem assinar o documento.'
  ],
  correta: 2,
  explicacao: 'Os pronomes de tratamento levam o verbo e os possessivos para a terceira pessoa, ainda que o "Vossa" sugira a segunda: Vossa Senhoria deve... seus comprovantes. As formas com "deveis" e "vossos" caem exatamente nessa armadilha, e o plural "devem" só caberia se o tratamento se dirigisse a mais de uma pessoa.',
  referencia: 'Anexo II — Concordância verbal e nominal'
},
{
  id: 'LPM-071',
  bloco: 'Gramática e norma', assunto: 'Concordância verbal e nominal', dificuldade: 'facil',
  enunciado: 'Assinale a alternativa em que o emprego de "menos" está correto.',
  alternativas: [
    'Havia menas reclamações neste mês.',
    'Havia menos reclamações neste mês.',
    'Havia menas reclamação neste mês.',
    'Haviam menos reclamações neste mês.',
    'Houveram menos reclamações neste mês.'
  ],
  correta: 1,
  explicacao: '"Menos" é palavra invariável: a forma "menas" não existe na língua escrita, por mais corrente que seja na fala. As duas últimas alternativas erram em outro ponto — o verbo "haver", no sentido de existir, é impessoal e não vai ao plural, o que descarta "haviam" e "houveram".',
  referencia: 'Anexo II — Concordância verbal e nominal'
},
{
  id: 'LPM-072',
  bloco: 'Gramática e norma', assunto: 'Concordância verbal e nominal', dificuldade: 'dificil',
  enunciado: 'Assinale a alternativa em que a partícula "se" e o verbo foram corretamente empregados.',
  alternativas: [
    'Vendem-se salas comerciais no centro da cidade.',
    'Vende-se salas comerciais no centro da cidade.',
    'Vendem-se sala comercial no centro da cidade.',
    'Se vendem sala comerciais no centro da cidade.',
    'Vende-se as salas comerciais no centro da cidade.'
  ],
  correta: 0,
  explicacao: 'Em "vendem-se salas", o "se" é partícula apassivadora: a frase equivale a "salas comerciais são vendidas", de modo que "salas" é sujeito e leva o verbo ao plural. A forma "vende-se salas" trata o "se" como índice de indeterminação do sujeito, o que só caberia se o verbo fosse intransitivo ou exigisse preposição — não é o caso de "vender".',
  referencia: 'Anexo II — Concordância verbal e nominal'
},

/* --------------------------------- Ortografia (9) ------------------------- */
{
  id: 'LPM-073',
  bloco: 'Gramática e norma', assunto: 'Ortografia', dificuldade: 'facil',
  enunciado: 'Assinale a alternativa em que todas as palavras estão grafadas corretamente.',
  alternativas: [
    'excessão, previlégio, mendigo',
    'exceção, privilégio, mendigo',
    'esceção, privilégio, mendingo',
    'exceção, previlégio, mendingo',
    'excessão, privilégio, mendingo'
  ],
  correta: 1,
  explicacao: 'As formas corretas são exceção, privilégio e mendigo. "Excessão" não existe — a confusão vem de "excesso", palavra de outra família; "previlégio" resulta da troca de vogal na pronúncia; e "mendingo" acrescenta um n que a grafia não tem.',
  referencia: 'Anexo II — Ortografia'
},
{
  id: 'LPM-074',
  bloco: 'Gramática e norma', assunto: 'Ortografia', dificuldade: 'media',
  enunciado: 'Assinale a alternativa que completa corretamente a frase: "O servidor foi advertido ____ ter descumprido o prazo, e não ____ ausência."',
  alternativas: [
    'por que — por que',
    'porque — por que',
    'por que — por quê',
    'porque — por causa da',
    'por quê — porque'
  ],
  correta: 3,
  explicacao: 'A primeira lacuna traz a conjunção causal "porque", escrita junto, que introduz o motivo da advertência. A segunda lacuna não admite nenhuma forma de "porque", porque o que vem depois é um substantivo — "ausência" —, e não uma oração; a locução adequada é "por causa da".',
  referencia: 'Anexo II — Ortografia'
},
{
  id: 'LPM-075',
  bloco: 'Gramática e norma', assunto: 'Ortografia', dificuldade: 'media',
  enunciado: 'Assinale a alternativa em que a palavra está corretamente grafada.',
  alternativas: [
    'beneficiente',
    'beneficente',
    'benificente',
    'beneficiênte',
    'benefissente'
  ],
  correta: 1,
  explicacao: 'A grafia correta é "beneficente", com c e sem o i que a pronúncia costuma acrescentar. A forma "beneficiente" é o erro mais comum, provocado pela analogia com "beneficiar" e com adjetivos terminados em -iente, como "paciente".',
  referencia: 'Anexo II — Ortografia'
},
{
  id: 'LPM-076',
  bloco: 'Gramática e norma', assunto: 'Ortografia', dificuldade: 'media',
  enunciado: 'Assinale a alternativa em que a palavra está grafada de acordo com a norma ortográfica.',
  alternativas: [
    'ascenção',
    'ascensão',
    'assensão',
    'acenção',
    'assenção'
  ],
  correta: 1,
  explicacao: 'A grafia correta é "ascensão", com sc e com s. A palavra pertence à família de "ascender", subir, e conserva o sc de origem; a terminação é -são, e não -ção, pelo mesmo motivo que se escreve "suspender / suspensão" e "compreender / compreensão".',
  referencia: 'Anexo II — Ortografia'
},
{
  id: 'LPM-077',
  bloco: 'Gramática e norma', assunto: 'Ortografia', dificuldade: 'dificil',
  enunciado: 'Assinale a alternativa em que a palavra destacada está empregada com a grafia adequada ao sentido da frase.',
  alternativas: [
    'A comissão <b>ratificou</b> o erro de digitação encontrado na ata.',
    'A chefia <b>retificou</b> o número do processo, que estava errado.',
    'O prazo foi <b>descriminado</b> no cronograma anexo.',
    'A comissão <b>infringiu</b> uma advertência ao servidor faltoso.',
    'O documento foi <b>eminente</b> à publicação no diário oficial.'
  ],
  correta: 1,
  explicacao: 'Retificar é corrigir, e é exatamente o que se faz com um número errado. Ratificar seria confirmar, o que não cabe em quem "mudou de setor"; discriminar, e não descriminar, é o verbo de detalhar item por item; infligir, e não infringir, é aplicar penalidade; e iminente, com i, é o que está prestes a ocorrer.',
  referencia: 'Anexo II — Ortografia'
},
{
  id: 'LPM-078',
  bloco: 'Gramática e norma', assunto: 'Ortografia', dificuldade: 'media',
  enunciado: 'Assinale a alternativa em que todas as palavras estão grafadas com a letra correta.',
  alternativas: [
    'analizar, pesquisa, empreza',
    'analisar, pesquisa, empresa',
    'analisar, pesquiza, empresa',
    'analizar, pesquiza, empreza',
    'analizar, pesquisa, empresa'
  ],
  correta: 1,
  explicacao: 'Analisar, pesquisa e empresa escrevem-se com s. O erro nasce do som de z que essas letras assumem entre vogais: como a pronúncia não distingue, é a grafia da palavra primitiva que decide — análise, pesquisar, empresário.',
  referencia: 'Anexo II — Ortografia'
},
{
  id: 'LPM-079',
  bloco: 'Gramática e norma', assunto: 'Ortografia', dificuldade: 'media',
  enunciado: 'Assinale a alternativa que completa corretamente a frase: "O guarda perguntou ____ o veículo não havia sido removido; queria saber o ____ da demora."',
  alternativas: [
    'porque — porque',
    'por que — porquê',
    'por quê — porque',
    'porquê — por que',
    'por que — por quê'
  ],
  correta: 1,
  explicacao: 'Em pergunta indireta usa-se "por que", separado e sem acento, equivalente a "por qual motivo". Na segunda lacuna a palavra vem precedida de artigo e funciona como substantivo, o que exige "porquê", junto e acentuado. A forma "por quê" só aparece no fim de frase ou antes de pausa forte.',
  referencia: 'Anexo II — Ortografia'
},
{
  id: 'LPM-080',
  bloco: 'Gramática e norma', assunto: 'Ortografia', dificuldade: 'facil',
  enunciado: 'Assinale a alternativa em que a acentuação gráfica está correta em todas as palavras.',
  alternativas: [
    'víatura, órgão, saúde',
    'viatura, orgão, saude',
    'viatura, órgão, saúde',
    'viatúra, órgao, saúde',
    'viatura, órgão, saude'
  ],
  correta: 2,
  explicacao: 'Viatura é paroxítona terminada em -a e não recebe acento; órgão é paroxítona terminada em ditongo nasal e por isso é acentuada; saúde leva acento no u por ser hiato tônico depois de vogal. "Orgão" e "saude" são as falhas mais comuns, ambas por omissão do acento exigido pela regra.',
  referencia: 'Anexo II — Ortografia'
},
{
  id: 'LPM-081',
  bloco: 'Gramática e norma', assunto: 'Ortografia', dificuldade: 'dificil',
  enunciado: 'Assinale a alternativa em que o uso de "mau" ou "mal" está correto.',
  alternativas: [
    'O atendimento foi mau prestado ao munícipe.',
    'O atendimento foi mal prestado ao munícipe.',
    'Ele é um mal servidor, sempre atrasado.',
    'O relatório está mau redigido.',
    'Não vejo mau nenhum em prorrogar o prazo.'
  ],
  correta: 1,
  explicacao: '"Mal" é advérbio, modifica o verbo e se opõe a "bem": o atendimento foi mal prestado. "Mau" é adjetivo, qualifica um ser e se opõe a "bom", como em "um mau servidor" — grafia que a terceira alternativa erra ao usar "mal". O teste é direto: se couber "bem", escreve-se mal; se couber "bom", escreve-se mau.',
  referencia: 'Anexo II — Ortografia'
},

/* -------------------------- Regência verbal e nominal (7) ----------------- */
{
  id: 'LPM-082',
  bloco: 'Gramática e norma', assunto: 'Regência verbal e nominal', dificuldade: 'media',
  enunciado: 'Assinale a alternativa em que a regência do verbo "assistir" está correta no sentido de presenciar.',
  alternativas: [
    'A guarnição assistiu o treinamento na sede.',
    'A guarnição assistiu ao treinamento na sede.',
    'A guarnição assistiu no treinamento na sede.',
    'A guarnição assistiu do treinamento na sede.',
    'A guarnição assistiu pelo treinamento na sede.'
  ],
  correta: 1,
  explicacao: 'No sentido de presenciar, "assistir" é transitivo indireto e pede a preposição a: assistir ao treinamento. Sem preposição, o verbo passa a significar prestar assistência — "o médico assistiu o paciente" —, sentido que não cabe em quem apenas acompanhou um treinamento.',
  referencia: 'Anexo II — Regência verbal e nominal'
},
{
  id: 'LPM-083',
  bloco: 'Gramática e norma', assunto: 'Regência verbal e nominal', dificuldade: 'media',
  enunciado: 'Assinale a alternativa em que a regência do verbo "obedecer" está correta.',
  alternativas: [
    'O servidor deve obedecer o regulamento interno.',
    'O servidor deve obedecer ao regulamento interno.',
    'O servidor deve obedecer no regulamento interno.',
    'O servidor deve obedecer do regulamento interno.',
    'O servidor deve obedecer com o regulamento interno.'
  ],
  correta: 1,
  explicacao: '"Obedecer" é transitivo indireto e exige a preposição a: obedece-se a alguém ou a alguma coisa. A ausência da preposição é o erro mais comum, provocado pela analogia com "cumprir o regulamento", verbo que de fato dispensa preposição.',
  referencia: 'Anexo II — Regência verbal e nominal'
},
{
  id: 'LPM-084',
  bloco: 'Gramática e norma', assunto: 'Regência verbal e nominal', dificuldade: 'dificil',
  enunciado: 'Assinale a alternativa em que a regência do verbo "visar" está correta no sentido de ter por objetivo.',
  alternativas: [
    'A campanha visa a redução do número de acidentes.',
    'A campanha visa à redução do número de acidentes.',
    'A campanha visa pela redução do número de acidentes.',
    'A campanha visa em reduzir o número de acidentes.',
    'A campanha visa da redução do número de acidentes.'
  ],
  correta: 1,
  explicacao: 'No sentido de ter por objetivo, "visar" é transitivo indireto e exige a preposição a, que aqui se funde ao artigo de "a redução" e produz a crase: visa à redução. A primeira alternativa é a distratora forte, porque a diferença se resume ao acento — mas sem ele o verbo passa a reger objeto direto, sentido que só existe em "visar o cheque", isto é, apor visto.',
  referencia: 'Anexo II — Regência verbal e nominal'
},
{
  id: 'LPM-085',
  bloco: 'Gramática e norma', assunto: 'Regência verbal e nominal', dificuldade: 'media',
  enunciado: 'Assinale a alternativa em que a regência nominal está correta.',
  alternativas: [
    'O servidor está apto a assumir a função.',
    'O servidor está apto em assumir a função.',
    'O servidor está apto de assumir a função.',
    'O servidor está apto para de assumir a função.',
    'O servidor está apto com assumir a função.'
  ],
  correta: 0,
  explicacao: 'O adjetivo "apto" rege a preposição a ou para: apto a assumir, apto para o cargo. As demais preposições não são admitidas pela norma com esse adjetivo, e "apto em" é o desvio mais frequente, por contaminação de expressões como "hábil em".',
  referencia: 'Anexo II — Regência verbal e nominal'
},
{
  id: 'LPM-086',
  bloco: 'Gramática e norma', assunto: 'Regência verbal e nominal', dificuldade: 'dificil',
  enunciado: 'Considere: "O documento a que me refiro está no arquivo." Sobre a construção destacada, é correto afirmar que',
  alternativas: [
    'está incorreta, pois o certo seria "que me refiro".',
    'está correta, pois o verbo "referir-se" exige a preposição a.',
    'está incorreta, pois "referir-se" rege a preposição de.',
    'está correta, mas a preposição poderia ser suprimida sem prejuízo.',
    'está incorreta, pois o pronome relativo deveria ser "cujo".'
  ],
  correta: 1,
  explicacao: 'O verbo pronominal "referir-se" é transitivo indireto e exige a preposição a, que deve vir antes do pronome relativo: o documento a que me refiro. Suprimir a preposição é o erro corrente na fala, mas na escrita ela é obrigatória; e "cujo" só caberia se houvesse relação de posse entre dois substantivos.',
  referencia: 'Anexo II — Regência verbal e nominal'
},
{
  id: 'LPM-087',
  bloco: 'Gramática e norma', assunto: 'Regência verbal e nominal', dificuldade: 'media',
  enunciado: 'Assinale a alternativa em que a regência do verbo "preferir" está correta.',
  alternativas: [
    'Prefiro atender presencialmente do que por telefone.',
    'Prefiro atender presencialmente a atender por telefone.',
    'Prefiro mais atender presencialmente do que por telefone.',
    'Prefiro antes atender presencialmente que por telefone.',
    'Prefiro atender presencialmente que por telefone.'
  ],
  correta: 1,
  explicacao: '"Preferir" pede a preposição a para introduzir o termo preterido: prefiro isto a aquilo. As construções com "do que" e "que" são condenadas pela norma, e o reforço "mais" ou "antes" agrava o desvio, já que a ideia de superioridade já está contida no próprio verbo.',
  referencia: 'Anexo II — Regência verbal e nominal'
},
{
  id: 'LPM-088',
  bloco: 'Gramática e norma', assunto: 'Regência verbal e nominal', dificuldade: 'facil',
  enunciado: 'Assinale a alternativa em que a regência do verbo "chegar" está correta.',
  alternativas: [
    'O munícipe chegou na Prefeitura às 9h.',
    'O munícipe chegou a a Prefeitura às 9h.',
    'O munícipe chegou à Prefeitura às 9h.',
    'O munícipe chegou em a Prefeitura às 9h.',
    'O munícipe chegou para a Prefeitura às 9h.'
  ],
  correta: 2,
  explicacao: 'O verbo "chegar", indicando destino, rege a preposição a: chegou a Prefeitura, com a crase que resulta do encontro dessa preposição com o artigo — daí "à Prefeitura". A forma com "em" é a mais usada na fala, mas a norma reserva "em" para a ideia de permanência, e não de deslocamento.',
  referencia: 'Anexo II — Regência verbal e nominal'
},

/* --------------------------- Colocação pronominal (6) --------------------- */
{
  id: 'LPM-089',
  bloco: 'Gramática e norma', assunto: 'Colocação pronominal', dificuldade: 'media',
  enunciado: 'Assinale a alternativa em que a colocação pronominal está de acordo com a norma.',
  alternativas: [
    'Não entregue-se o documento sem protocolo.',
    'Não se entregue o documento sem protocolo.',
    'Não entregue se o documento sem protocolo.',
    'Não entregue-lhe o documento sem protocolo.',
    'Não se entregue-o documento sem protocolo.'
  ],
  correta: 1,
  explicacao: 'A palavra "não" é atrativa e exige próclise: o pronome vem antes do verbo. Por isso "Não se entregue". Manter a ênclise depois de uma negação é o erro clássico de colocação, e é justamente o que fazem as alternativas com "entregue-se" e "entregue-lhe".',
  referencia: 'Anexo II — Colocação pronominal'
},
{
  id: 'LPM-090',
  bloco: 'Gramática e norma', assunto: 'Colocação pronominal', dificuldade: 'facil',
  enunciado: 'Assinale a alternativa em que o pronome está corretamente colocado em início de frase.',
  alternativas: [
    'Me informaram que o prazo venceu.',
    'Informaram-me que o prazo venceu.',
    'Me-informaram que o prazo venceu.',
    'Informaram me que o prazo venceu.',
    'Informou-me que o prazo venceram.'
  ],
  correta: 1,
  explicacao: 'A norma não admite pronome oblíquo átono iniciando período, o que exclui "Me informaram" — construção corrente na fala brasileira, mas rejeitada na escrita formal. A forma correta é a ênclise: Informaram-me. A última alternativa erra ainda a concordância, com "o prazo venceram".',
  referencia: 'Anexo II — Colocação pronominal'
},
{
  id: 'LPM-091',
  bloco: 'Gramática e norma', assunto: 'Colocação pronominal', dificuldade: 'media',
  enunciado: 'Assinale a alternativa em que a próclise é obrigatória e foi corretamente empregada.',
  alternativas: [
    'Quem me avisou foi o chefe do setor.',
    'Quem avisou-me foi o chefe do setor.',
    'Avisou-me quem foi o chefe do setor.',
    'Quem avisou me foi o chefe do setor.',
    'Me avisou quem foi o chefe do setor.'
  ],
  correta: 0,
  explicacao: 'O pronome relativo e interrogativo "quem" atrai o oblíquo para antes do verbo, tornando a próclise obrigatória: quem me avisou. A alternativa com ênclise reproduz o desvio mais comum, por soar natural na fala; e nenhuma frase pode começar por oblíquo átono, o que elimina a última opção.',
  referencia: 'Anexo II — Colocação pronominal'
},
{
  id: 'LPM-092',
  bloco: 'Gramática e norma', assunto: 'Colocação pronominal', dificuldade: 'dificil',
  enunciado: 'Assinale a alternativa em que a colocação do pronome com o verbo no futuro está correta.',
  alternativas: [
    'Entregarei-lhe o relatório amanhã.',
    'Entregar-lhe-ei o relatório amanhã.',
    'Lhe entregarei o relatório amanhã.',
    'Entregarei-o-lhe o relatório amanhã.',
    'Entregar-ei-lhe o relatório amanhã.'
  ],
  correta: 1,
  explicacao: 'Com verbo no futuro do presente, a norma proíbe a ênclise e manda usar a mesóclise, em que o pronome se insere entre o radical e a desinência: entregar-lhe-ei. "Entregarei-lhe" é a forma que a fala prefere, mas é vedada na escrita formal, e iniciar o período com "Lhe" contraria a regra do oblíquo átono em começo de frase.',
  referencia: 'Anexo II — Colocação pronominal'
},
{
  id: 'LPM-093',
  bloco: 'Gramática e norma', assunto: 'Colocação pronominal', dificuldade: 'media',
  enunciado: 'Assinale a alternativa em que a colocação pronominal está correta depois de advérbio atrativo.',
  alternativas: [
    'Sempre informou-se o munícipe sobre os prazos.',
    'Sempre se informou o munícipe sobre os prazos.',
    'Sempre informou se o munícipe sobre os prazos.',
    'Sempre-se informou o munícipe sobre os prazos.',
    'Se sempre informou o munícipe sobre os prazos.'
  ],
  correta: 1,
  explicacao: 'Advérbios como "sempre", "nunca" e "talvez" atraem o pronome para antes do verbo, exigindo próclise: sempre se informou. A ênclise só voltaria a ser possível se houvesse pausa marcada por vírgula depois do advérbio, o que não ocorre na frase; e nenhum período começa por oblíquo átono.',
  referencia: 'Anexo II — Colocação pronominal'
},
{
  id: 'LPM-094',
  bloco: 'Gramática e norma', assunto: 'Colocação pronominal', dificuldade: 'dificil',
  enunciado: 'Assinale a alternativa em que a colocação pronominal está correta em locução verbal.',
  alternativas: [
    'O documento deve ser-lhe entregue hoje.',
    'O documento deve ser entregue-lhe hoje.',
    'Lhe deve ser entregue o documento hoje.',
    'O documento deve-lhe-ser entregue hoje.',
    'O documento deve ser entregue lhe hoje.'
  ],
  correta: 0,
  explicacao: 'Em locução verbal sem palavra atrativa, o pronome se prende ao auxiliar ou ao verbo principal no infinitivo, e "deve ser-lhe entregue" é construção plenamente aceita pela norma. A ênclise ao particípio, como em "entregue-lhe", é vedada; nenhum período começa por oblíquo átono; e o hífen só liga o pronome ao verbo a que se prende, jamais dois verbos entre si.',
  referencia: 'Anexo II — Colocação pronominal'
},

/* ------------------------------------ Crase (6) --------------------------- */
{
  id: 'LPM-095',
  bloco: 'Gramática e norma', assunto: 'Crase', dificuldade: 'facil',
  enunciado: 'Assinale a alternativa em que a crase foi corretamente empregada.',
  alternativas: [
    'O relatório foi entregue à chefia do setor.',
    'O relatório foi entregue a chefia do setor.',
    'O relatório foi entregue à chefe do setor à pedido dela.',
    'O relatório foi entregue à Vossa Senhoria.',
    'O relatório foi entregue à ela ontem.'
  ],
  correta: 0,
  explicacao: 'O verbo "entregar" rege a preposição a e "chefia" é palavra feminina que admite artigo: a preposição funde-se ao artigo e resulta a crase — à chefia. Não há crase antes de pronome de tratamento nem de pronome pessoal, o que elimina "à Vossa Senhoria" e "à ela"; e "a pedido" é expressão sem artigo, portanto sem acento.',
  referencia: 'Anexo II — Crase'
},
{
  id: 'LPM-096',
  bloco: 'Gramática e norma', assunto: 'Crase', dificuldade: 'media',
  enunciado: 'Em qual das frases o "a" destacado NÃO deve receber o acento indicativo de crase?',
  alternativas: [
    'O ofício foi encaminhado <b>a</b> chefia do setor.',
    'A viatura ficou parada <b>a</b> tarde inteira.',
    'O servidor compareceu <b>a</b> reunião convocada pela chefia.',
    'Entregou o relatório <b>a</b> Secretaria de Educação.',
    'A guarnição dirigiu-se <b>a</b> Procuradoria do Município.'
  ],
  correta: 1,
  explicacao: 'Em "ficou parada a tarde inteira", o "a" é apenas artigo que introduz a expressão de tempo: o verbo "ficar" não exige preposição ali, e sem preposição não há crase. Nas demais frases os verbos encaminhar, comparecer e dirigir-se regem a preposição a, que se funde ao artigo feminino do substantivo seguinte e produz o acento grave.',
  referencia: 'Anexo II — Crase'
},
{
  id: 'LPM-097',
  bloco: 'Gramática e norma', assunto: 'Crase', dificuldade: 'media',
  enunciado: 'Assinale a alternativa em que o emprego do acento indicativo de crase está correto.',
  alternativas: [
    'Refiro-me à todos os servidores da unidade.',
    'Refiro-me à qualquer servidor da unidade.',
    'Refiro-me às servidoras da unidade.',
    'Refiro-me à Vossa Excelência.',
    'Refiro-me à ninguém em particular.'
  ],
  correta: 2,
  explicacao: 'Em "às servidoras" somam-se a preposição exigida por "referir-se" e o artigo feminino plural, o que produz a crase. Não há crase diante de pronomes indefinidos como "todos", "qualquer" e "ninguém", nem diante de pronomes de tratamento — todos incompatíveis com o artigo que a crase pressupõe.',
  referencia: 'Anexo II — Crase'
},
{
  id: 'LPM-098',
  bloco: 'Gramática e norma', assunto: 'Crase', dificuldade: 'dificil',
  enunciado: 'Assinale a alternativa em que o acento indicativo de crase é facultativo.',
  alternativas: [
    'Entregou o ofício à Secretária de Educação.',
    'Entregou o ofício à Ana, secretária do setor.',
    'Entregou o ofício à direção da escola.',
    'Entregou o ofício à unidade de saúde.',
    'Entregou o ofício à comissão de licitação.'
  ],
  correta: 1,
  explicacao: 'Diante de nome próprio de pessoa o artigo é facultativo — dizemos tanto "conheço Ana" quanto "conheço a Ana" —, e por isso a crase também fica facultativa. Nos demais casos os substantivos comuns femininos vêm obrigatoriamente determinados pelo artigo, o que torna o acento exigido, e não opcional.',
  referencia: 'Anexo II — Crase'
},
{
  id: 'LPM-099',
  bloco: 'Gramática e norma', assunto: 'Crase', dificuldade: 'media',
  enunciado: 'Assinale a alternativa em que o emprego da crase está correto na indicação de horas.',
  alternativas: [
    'A reunião começa as 14h em ponto.',
    'A reunião começa às 14h em ponto.',
    'A reunião começa a 14h em ponto.',
    'A reunião começa à 14h em ponto.',
    'A reunião começa ás 14h em ponto.'
  ],
  correta: 1,
  explicacao: 'Na indicação de hora determinada ocorre a preposição a somada ao artigo feminino plural "as", o que gera a crase: às 14h. O erro mais frequente é omitir o acento, deixando apenas o artigo; e "ás", com acento agudo, é outra palavra, o substantivo que nomeia a carta do baralho.',
  referencia: 'Anexo II — Crase'
},
{
  id: 'LPM-100',
  bloco: 'Gramática e norma', assunto: 'Crase', dificuldade: 'dificil',
  enunciado: 'Assinale a alternativa em que o acento indicativo de crase está corretamente empregado.',
  alternativas: [
    'O guarda dirigiu-se à pé até a praça.',
    'O documento foi encaminhado à Vossa Senhoria.',
    'O servidor ficou frente à frente com o munícipe.',
    'A ronda vai de segunda à sexta-feira.',
    'O processo foi encaminhado à Procuradoria do Município.'
  ],
  correta: 4,
  explicacao: 'Em "à Procuradoria" há a preposição exigida por "encaminhar a" mais o artigo feminino, e a crase se impõe. Não há crase antes de palavra masculina, o que exclui "à pé"; nem antes de pronome de tratamento; nem em expressões de palavras repetidas como "frente a frente"; e em "de segunda a sexta" os termos vêm sem artigo, sinal disso é o próprio "de" que abre a expressão.',
  referencia: 'Anexo II — Crase'
}

]);
