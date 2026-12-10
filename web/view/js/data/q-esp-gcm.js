/* =============================================================================
   CONHECIMENTOS ESPECÍFICOS — GUARDA CIVIL MUNICIPAL 3ª CLASSE — 214 questões
   Pool esp_gcm. Edital 02/2026 — Anexo II. 25 questões por prova.

   VIGÊNCIA CONFERIDA EM 17/08/2026:
   - CF art. 144: seis incisos (o VI, polícias penais, veio da EC 104/2019).
     Guardas municipais constam APENAS do § 8º. A PEC 37/2022 foi aprovada no
     Senado em 27/05/2025 mas NÃO foi promulgada — não altera o gabarito.
   - STF, Tema 656 (RE 608.588), julgado em 20/02/2025: guardas podem exercer
     policiamento ostensivo e comunitário, excluída qualquer atividade de
     polícia judiciária, sob controle externo do MP (art. 129, VII, CF).
     ADPF 995 (2023) já as reconhecera como órgão de segurança pública.
   - CP art. 121-A (Lei 14.994/2024): feminicídio autônomo, reclusão de
     20 a 40 anos, incluído no rol dos crimes hediondos.
   ========================================================================== */
Bank.registrar('esp_gcm', [

/* -------------------- Princípios fundamentais (arts. 1º a 4º) — 6 ---------
   Bloco reescrito no formato da banca (AVANÇASP): enunciado contextualizado,
   alternativas como proposições completas, itens I/II/III, EXCETO e casos
   concretos, nas proporções medidas nas 15 provas reais de GCM (2022–2026).
   ------------------------------------------------------------------------ */
{
  id: 'GCM-001',
  bloco: 'Noções de Direito Constitucional', assunto: 'Princípios fundamentais (arts. 1º a 4º)', dificuldade: 'facil',
  enunciado: 'Analise o trecho a seguir e assinale a alternativa que completa corretamente as lacunas:<br><br><i>"A República Federativa do Brasil, formada pela união indissolúvel dos Estados e Municípios e do Distrito Federal, constitui-se em Estado Democrático de Direito e tem como fundamentos a soberania, a _________, a _________, os valores sociais do trabalho e da livre iniciativa e o _________."</i>',
  alternativas: [
    'legalidade – moralidade – controle social',
    'cidadania – dignidade da pessoa humana – pluralismo político',
    'igualdade – solidariedade – desenvolvimento nacional',
    'cidadania – prevalência dos direitos humanos – repúdio ao terrorismo',
    'dignidade da pessoa humana – erradicação da pobreza – bem de todos'
  ],
  correta: 1,
  explicacao: 'O art. 1º arrola cinco fundamentos: soberania, cidadania, dignidade da pessoa humana, valores sociais do trabalho e da livre iniciativa e pluralismo político. Erradicar a pobreza e promover o bem de todos são OBJETIVOS do art. 3º; prevalência dos direitos humanos e repúdio ao terrorismo são princípios das relações internacionais, do art. 4º. A banca embaralha essas três listas com frequência.',
  referencia: 'CF, art. 1º'
},
{
  id: 'GCM-002',
  bloco: 'Noções de Direito Constitucional', assunto: 'Princípios fundamentais (arts. 1º a 4º)', dificuldade: 'media',
  enunciado: 'Constituem objetivos fundamentais da República Federativa do Brasil, previstos no art. 3º da Constituição Federal, EXCETO:',
  alternativas: [
    'Construir uma sociedade livre, justa e solidária.',
    'Garantir o desenvolvimento nacional.',
    'Erradicar a pobreza e a marginalização e reduzir as desigualdades sociais e regionais.',
    'Assegurar a soberania nacional e o pluralismo político como valores permanentes do Estado.',
    'Promover o bem de todos, sem preconceitos de origem, raça, sexo, cor, idade e quaisquer outras formas de discriminação.'
  ],
  correta: 3,
  explicacao: 'Soberania e pluralismo político são FUNDAMENTOS do art. 1º, e não objetivos do art. 3º — daí ser esta a exceção pedida. Um atalho seguro em prova: os quatro objetivos do art. 3º vêm sempre em verbo no infinitivo, construir, garantir, erradicar e promover, ao passo que os fundamentos aparecem como substantivos.',
  referencia: 'CF, arts. 1º e 3º'
},
{
  id: 'GCM-003',
  bloco: 'Noções de Direito Constitucional', assunto: 'Princípios fundamentais (arts. 1º a 4º)', dificuldade: 'media',
  enunciado: 'O parágrafo único do art. 1º da Constituição Federal consagra a soberania popular ao dispor que todo o poder emana',
  alternativas: [
    'do Estado, que o exerce por meio de seus órgãos constituídos.',
    'do povo, que o exerce por meio de representantes eleitos ou diretamente, nos termos da Constituição.',
    'do Congresso Nacional, que o delega aos demais Poderes da República.',
    'da Constituição, que o distribui entre os entes federativos.',
    'do Presidente da República, que o exerce em nome da Nação.'
  ],
  correta: 1,
  explicacao: 'O poder pertence ao povo e é exercido de forma indireta, por representantes eleitos, ou direta, pelos instrumentos previstos na própria Constituição — plebiscito, referendo e iniciativa popular, do art. 14. Dizer que o poder emana do Estado inverte a lógica do Estado Democrático de Direito, no qual o Estado é instrumento do povo, e não fonte do poder.',
  referencia: 'CF, art. 1º, parágrafo único; art. 14'
},
{
  id: 'GCM-004',
  bloco: 'Noções de Direito Constitucional', assunto: 'Princípios fundamentais (arts. 1º a 4º)', dificuldade: 'facil',
  enunciado: 'Nos termos do art. 2º da Constituição Federal, são Poderes da União, independentes e harmônicos entre si,',
  alternativas: [
    'o Executivo, o Legislativo e o Ministério Público.',
    'o Legislativo, o Executivo e o Judiciário.',
    'o Executivo, o Judiciário e o Tribunal de Contas da União.',
    'o Legislativo, o Judiciário e a Defensoria Pública.',
    'o Executivo, o Legislativo, o Judiciário e o Ministério Público.'
  ],
  correta: 1,
  explicacao: 'São três os Poderes: Legislativo, Executivo e Judiciário. Ministério Público, Tribunal de Contas e Defensoria Pública possuem autonomia e funções próprias, mas não constituem Poder — o Ministério Público é função essencial à Justiça, e o Tribunal de Contas auxilia o Legislativo no controle externo, sem integrar Poder autônomo.',
  referencia: 'CF, art. 2º'
},
{
  id: 'GCM-005',
  bloco: 'Noções de Direito Constitucional', assunto: 'Princípios fundamentais (arts. 1º a 4º)', dificuldade: 'dificil',
  enunciado: 'Analise os itens a seguir e assinale aqueles que constituem princípios que regem a República Federativa do Brasil em suas relações internacionais, nos termos do art. 4º da Constituição Federal:<br><br>I – Prevalência dos direitos humanos.<br>II – Autodeterminação dos povos e não intervenção.<br>III – Concessão de asilo político.<br>IV – Dignidade da pessoa humana.<br><br>Assinale a alternativa correta:',
  alternativas: [
    'Apenas os itens I e II estão corretos.',
    'Apenas os itens I, II e III estão corretos.',
    'Apenas os itens III e IV estão corretos.',
    'Os itens I, II, III e IV estão corretos.',
    'Apenas o item IV está correto.'
  ],
  correta: 1,
  explicacao: 'Prevalência dos direitos humanos, autodeterminação dos povos, não intervenção e concessão de asilo político integram o art. 4º. A dignidade da pessoa humana, porém, é FUNDAMENTO do art. 1º, III — e é justamente a distratora mais forte, por ter sonoridade internacional. O art. 4º arrola ainda independência nacional, igualdade entre os Estados, defesa da paz, solução pacífica dos conflitos, repúdio ao terrorismo e ao racismo e cooperação entre os povos.',
  referencia: 'CF, arts. 1º, III, e 4º'
},
{
  id: 'GCM-006',
  bloco: 'Noções de Direito Constitucional', assunto: 'Princípios fundamentais (arts. 1º a 4º)', dificuldade: 'media',
  enunciado: 'Segundo o parágrafo único do art. 4º da Constituição Federal, a República Federativa do Brasil buscará a integração',
  alternativas: [
    'militar dos países do continente americano, mediante tratados de defesa mútua.',
    'econômica, política, social e cultural dos povos da América Latina, visando à formação de uma comunidade latino-americana de nações.',
    'comercial exclusiva com os Estados-membros do Mercosul.',
    'monetária dos países de língua portuguesa.',
    'jurídica com todos os Estados membros da Organização das Nações Unidas.'
  ],
  correta: 1,
  explicacao: 'O dispositivo fala em integração econômica, política, social e cultural dos povos da América Latina, com vistas à formação de uma comunidade latino-americana de nações. Não há menção a integração militar nem a exclusividade comercial com o Mercosul — bloco que sequer é citado no texto desse artigo.',
  referencia: 'CF, art. 4º, parágrafo único'
},

/* ------------ Direitos e garantias fundamentais (arts. 5º a 11) — 12 ------ */
{
  id: 'GCM-007',
  bloco: 'Noções de Direito Constitucional', assunto: 'Direitos e garantias fundamentais (arts. 5º a 11)', dificuldade: 'media',
  enunciado: 'Uma guarnição da guarda municipal, em patrulhamento noturno, percebe que um indivíduo acaba de invadir uma residência e é ouvido pedido de socorro vindo do interior do imóvel. Considerando o art. 5º, XI, da Constituição Federal, é correto afirmar que a guarnição',
  alternativas: [
    'não pode ingressar no imóvel durante a noite em nenhuma hipótese, devendo aguardar o amanhecer.',
    'pode ingressar no imóvel, pois o flagrante delito e a prestação de socorro autorizam a entrada a qualquer hora do dia ou da noite.',
    'somente pode ingressar mediante determinação judicial obtida de imediato por telefone.',
    'somente pode ingressar mediante autorização escrita da autoridade policial de plantão.',
    'pode ingressar apenas se houver consentimento posterior do morador.'
  ],
  correta: 1,
  explicacao: 'O inciso XI é expresso: flagrante delito, desastre e prestação de socorro autorizam o ingresso a QUALQUER hora; já a determinação judicial só permite a entrada durante o dia. Exigir ordem de autoridade policial é a armadilha central do dispositivo, pois a Constituição fala em determinação JUDICIAL — e nenhuma autoridade policial pode, por si, autorizar o ingresso em domicílio alheio.',
  referencia: 'CF, art. 5º, XI'
},
{
  id: 'GCM-008',
  bloco: 'Noções de Direito Constitucional', assunto: 'Direitos e garantias fundamentais (arts. 5º a 11)', dificuldade: 'media',
  enunciado: 'Segundo o art. 5º, LXI, da Constituição Federal, ninguém será preso senão',
  alternativas: [
    'por ordem de qualquer autoridade pública no exercício de suas atribuições.',
    'em flagrante delito ou por ordem escrita e fundamentada de autoridade judiciária competente, salvo nos casos de transgressão militar ou crime propriamente militar.',
    'mediante requisição do Ministério Público, dispensada a ordem judicial.',
    'por decisão do delegado de polícia, ratificada judicialmente em vinte e quatro horas.',
    'após o trânsito em julgado de sentença penal condenatória.'
  ],
  correta: 1,
  explicacao: 'São duas as hipóteses gerais — flagrante delito e ordem escrita e fundamentada de autoridade judiciária competente —, ressalvadas a transgressão militar e o crime propriamente militar. Exigir trânsito em julgado confunde a regra da prisão com a da execução da pena e tornaria impossível a própria prisão em flagrante, que por definição ocorre antes de qualquer processo.',
  referencia: 'CF, art. 5º, LXI'
},
{
  id: 'GCM-009',
  bloco: 'Noções de Direito Constitucional', assunto: 'Direitos e garantias fundamentais (arts. 5º a 11)', dificuldade: 'media',
  enunciado: 'Analise os itens a seguir, relativos aos direitos assegurados ao preso pela Constituição Federal:<br><br>I – Ser informado de seus direitos, entre os quais o de permanecer calado.<br>II – Ter assegurada a assistência da família e de advogado.<br>III – Ter sua prisão e o local onde se encontre comunicados imediatamente ao juiz competente e à família ou a pessoa por ele indicada.<br>IV – Ter direito à identificação dos responsáveis por sua prisão ou por seu interrogatório policial.<br><br>Assinale a alternativa correta:',
  alternativas: [
    'Apenas os itens I e II estão corretos.',
    'Apenas os itens I, II e III estão corretos.',
    'Apenas os itens III e IV estão corretos.',
    'Os itens I, II, III e IV estão corretos.',
    'Apenas o item I está correto.'
  ],
  correta: 3,
  explicacao: 'Os quatro itens reproduzem os incisos LXII, LXIII e LXIV do art. 5º. O item IV costuma ser esquecido e é operacionalmente relevante para o agente público: o preso tem direito de saber quem o prendeu e quem o interrogou, o que exige identificação clara do agente durante a atuação.',
  referencia: 'CF, art. 5º, LXII, LXIII e LXIV'
},
{
  id: 'GCM-010',
  bloco: 'Noções de Direito Constitucional', assunto: 'Direitos e garantias fundamentais (arts. 5º a 11)', dificuldade: 'dificil',
  enunciado: 'Sobre o tratamento constitucional conferido a determinados crimes, assinale a alternativa correta.',
  alternativas: [
    'A prática do racismo constitui crime afiançável e prescritível, sujeito à pena de detenção.',
    'A prática do racismo constitui crime inafiançável e imprescritível, sujeito à pena de reclusão.',
    'A tortura, o tráfico ilícito de entorpecentes e os crimes hediondos são inafiançáveis e imprescritíveis.',
    'A ação de grupos armados contra a ordem constitucional é afiançável, embora insuscetível de graça.',
    'Todos os crimes hediondos são imprescritíveis por determinação constitucional.'
  ],
  correta: 1,
  explicacao: 'O inciso XLII qualifica o racismo como inafiançável e IMPRESCRITÍVEL, punido com reclusão. O inciso XLIII trata de tortura, tráfico, terrorismo e crimes hediondos como inafiançáveis e insuscetíveis de graça ou anistia — mas NÃO imprescritíveis. Imprescritíveis, no texto constitucional, são apenas dois: o racismo e a ação de grupos armados contra a ordem constitucional e o Estado Democrático, do inciso XLIV.',
  referencia: 'CF, art. 5º, XLII, XLIII e XLIV'
},
{
  id: 'GCM-011',
  bloco: 'Noções de Direito Constitucional', assunto: 'Direitos e garantias fundamentais (arts. 5º a 11)', dificuldade: 'dificil',
  enunciado: 'Nos termos do art. 5º, XLVII, da Constituição Federal, não haverá penas',
  alternativas: [
    'de morte em qualquer hipótese, de caráter perpétuo, de trabalhos forçados, de banimento e cruéis.',
    'de morte, salvo em caso de guerra declarada, de caráter perpétuo, de trabalhos forçados, de banimento e cruéis.',
    'de caráter perpétuo e cruéis, admitidos os trabalhos forçados em regime fechado.',
    'de banimento e de morte, admitida a prisão perpétua nos crimes hediondos.',
    'cruéis, sendo as demais admitidas mediante previsão em lei complementar.'
  ],
  correta: 1,
  explicacao: 'O inciso veda cinco penas, mas ressalva expressamente a pena de morte em caso de guerra declarada, nos termos do art. 84, XIX. A primeira alternativa é a distratora mais forte justamente por suprimir essa ressalva — erro típico de quem decora a lista sem o texto e acaba afirmando uma vedação absoluta que a Constituição não faz.',
  referencia: 'CF, art. 5º, XLVII; art. 84, XIX'
},
{
  id: 'GCM-012',
  bloco: 'Noções de Direito Constitucional', assunto: 'Direitos e garantias fundamentais (arts. 5º a 11)', dificuldade: 'media',
  enunciado: 'Um grupo de moradores comunica à guarda municipal que realizará manifestação pacífica e sem armas em praça pública no fim de semana. Nos termos do art. 5º, XVI, da Constituição Federal, essa reunião',
  alternativas: [
    'depende de autorização prévia da autoridade policial para ser realizada.',
    'independe de autorização, exigindo-se apenas prévio aviso à autoridade competente e que não frustre outra reunião anteriormente convocada para o mesmo local.',
    'depende de autorização judicial sempre que reunir mais de cem participantes.',
    'exige alvará expedido pela Prefeitura, renovável a cada evento.',
    'somente pode ocorrer mediante registro em cartório do estatuto dos organizadores.'
  ],
  correta: 1,
  explicacao: 'A reunião pacífica e sem armas independe de autorização: exige-se apenas o aviso prévio à autoridade competente e que não frustre outra reunião anteriormente convocada para o mesmo local. Cobrar autorização é o erro clássico, e é exatamente o que a Constituição afasta ao dizer "independentemente de autorização". Para a guarda municipal a consequência é prática: a corporação é avisada, não consultada.',
  referencia: 'CF, art. 5º, XVI'
},
{
  id: 'GCM-013',
  bloco: 'Noções de Direito Constitucional', assunto: 'Direitos e garantias fundamentais (arts. 5º a 11)', dificuldade: 'media',
  enunciado: 'Nos termos do art. 5º, LVI, da Constituição Federal, são inadmissíveis, no processo,',
  alternativas: [
    'as provas obtidas por meios ilícitos, alcançando a vedação, segundo a jurisprudência, também as provas dela derivadas.',
    'as provas testemunhais, quando não corroboradas por prova documental.',
    'as provas produzidas antes do oferecimento da denúncia pelo Ministério Público.',
    'as provas periciais que não tenham sido homologadas judicialmente.',
    'as provas indiciárias, em qualquer hipótese.'
  ],
  correta: 0,
  explicacao: 'A vedação alcança tanto a ilicitude originária quanto, pela teoria dos frutos da árvore envenenada, as provas dela derivadas — hoje positivada no art. 157, § 1º, do CPP. Prova testemunhal, pericial e indiciária são meios legítimos: o que a Constituição repudia é o MODO ilícito de obtenção, e não a espécie de prova.',
  referencia: 'CF, art. 5º, LVI; CPP, art. 157'
},
{
  id: 'GCM-014',
  bloco: 'Noções de Direito Constitucional', assunto: 'Direitos e garantias fundamentais (arts. 5º a 11)', dificuldade: 'facil',
  enunciado: 'Segundo o princípio da presunção de inocência, consagrado no art. 5º, LVII, da Constituição Federal, ninguém será considerado culpado até',
  alternativas: [
    'o oferecimento da denúncia pelo Ministério Público.',
    'o trânsito em julgado de sentença penal condenatória.',
    'a decretação da prisão preventiva pelo juiz competente.',
    'a conclusão do inquérito policial com indiciamento.',
    'a prolação de sentença condenatória em primeira instância.'
  ],
  correta: 1,
  explicacao: 'O marco é o trânsito em julgado da sentença penal condenatória, isto é, o momento em que já não cabe recurso algum. Denúncia, inquérito e prisão preventiva são etapas anteriores e não afastam a presunção — prisão cautelar não antecipa culpa, pois tem natureza processual e se justifica pela necessidade do processo, não pela responsabilidade penal.',
  referencia: 'CF, art. 5º, LVII'
},
{
  id: 'GCM-015',
  bloco: 'Noções de Direito Constitucional', assunto: 'Direitos e garantias fundamentais (arts. 5º a 11)', dificuldade: 'media',
  enunciado: 'Um cidadão deseja conhecer e, se for o caso, retificar informações a seu próprio respeito constantes de banco de dados de entidade governamental. O remédio constitucional adequado é',
  alternativas: [
    'o habeas corpus.',
    'o mandado de segurança.',
    'o habeas data.',
    'o mandado de injunção.',
    'a ação popular.'
  ],
  correta: 2,
  explicacao: 'O habeas data serve exatamente para conhecer ou retificar informações relativas à pessoa do próprio impetrante — daí não caber para obter dados de terceiros. O habeas corpus protege a liberdade de locomoção; o mandado de injunção supre falta de norma regulamentadora que inviabilize direito constitucional; e a ação popular visa a anular ato lesivo ao patrimônio público.',
  referencia: 'CF, art. 5º, LXVIII a LXXIII'
},
{
  id: 'GCM-016',
  bloco: 'Noções de Direito Constitucional', assunto: 'Direitos e garantias fundamentais (arts. 5º a 11)', dificuldade: 'facil',
  enunciado: 'Sobre a vedação constitucional à tortura, prevista no art. 5º, III, da Constituição Federal, assinale a alternativa correta.',
  alternativas: [
    'Ninguém será submetido a tortura nem a tratamento desumano ou degradante, sem exceção.',
    'A tortura é admitida quando se tratar de investigação de crime hediondo.',
    'O tratamento degradante é tolerado durante a prisão em flagrante, dada a excepcionalidade do momento.',
    'A vedação alcança apenas menores de dezoito anos e pessoas com deficiência.',
    'A vedação pode ser relativizada por lei ordinária em situações de grave comoção social.'
  ],
  correta: 0,
  explicacao: 'A vedação é absoluta e não comporta exceção: nem pela gravidade do crime, nem pela situação de flagrante, nem por lei posterior, já que integra o núcleo de direitos protegidos como cláusula pétrea. Para o guarda municipal a regra tem tradução operacional direta — o uso da força só se legitima quando necessário e proporcional, jamais como castigo ou meio de obter confissão.',
  referencia: 'CF, art. 5º, III; Lei 9.455/1997'
},
{
  id: 'GCM-017',
  bloco: 'Noções de Direito Constitucional', assunto: 'Direitos e garantias fundamentais (arts. 5º a 11)', dificuldade: 'dificil',
  enunciado: 'Segundo o art. 5º, XII, da Constituição Federal, é inviolável o sigilo da correspondência e das comunicações telegráficas, de dados e das comunicações telefônicas, salvo, no último caso,',
  alternativas: [
    'por ordem de autoridade policial, em caso de urgência devidamente justificada.',
    'por ordem judicial, nas hipóteses e na forma que a lei estabelecer, para fins de investigação criminal ou instrução processual penal.',
    'por requisição do Ministério Público, independentemente de autorização judicial.',
    'por decisão administrativa da corregedoria do órgão de segurança pública.',
    'em qualquer hipótese, desde que demonstrado interesse público relevante.'
  ],
  correta: 1,
  explicacao: 'A ressalva alcança apenas as comunicações telefônicas — é o que significa "no último caso" — e exige ordem judicial, nas hipóteses e na forma da lei, para investigação criminal ou instrução processual penal. Autoridade policial e Ministério Público podem REQUERER a medida, mas quem a AUTORIZA é o juiz; interceptação sem ordem judicial gera prova ilícita, nos termos do inciso LVI.',
  referencia: 'CF, art. 5º, XII; Lei 9.296/1996'
},
{
  id: 'GCM-018',
  bloco: 'Noções de Direito Constitucional', assunto: 'Direitos e garantias fundamentais (arts. 5º a 11)', dificuldade: 'media',
  enunciado: 'Constatada a ilegalidade de uma prisão, a Constituição Federal determina, em seu art. 5º, LXV, que ela',
  alternativas: [
    'seja convalidada caso o preso venha a confessar a autoria do delito.',
    'seja imediatamente relaxada pela autoridade judiciária.',
    'somente possa ser revista após o oferecimento da denúncia.',
    'seja mantida até o julgamento do habeas corpus impetrado.',
    'seja relaxada pelo próprio delegado que presidiu o auto de prisão.'
  ],
  correta: 1,
  explicacao: 'O inciso determina o relaxamento IMEDIATO da prisão ilegal, e quem o faz é a autoridade judiciária — não o delegado nem o agente que efetuou a prisão. Confissão não convalida ilegalidade, e condicionar a revisão ao oferecimento da denúncia manteria alguém preso ilegalmente por prazo que a Constituição não tolera.',
  referencia: 'CF, art. 5º, LXV'
},

/* ------------------- Segurança pública (art. 144) — 4 ------------------- */
{
  id: 'GCM-019',
  bloco: 'Noções de Direito Constitucional', assunto: 'Segurança pública (art. 144)', dificuldade: 'dificil',
  enunciado: 'Assinale a alternativa que relaciona corretamente os órgãos por meio dos quais é exercida a segurança pública, nos termos do caput do art. 144 da Constituição Federal.',
  alternativas: [
    'Polícia federal; polícia rodoviária federal; polícia ferroviária federal; polícias civis; polícias militares e corpos de bombeiros militares; polícias penais federal, estaduais e distrital.',
    'Polícia federal; polícias civis; polícias militares; guardas municipais.',
    'Polícia federal; polícia rodoviária federal; polícias civis; polícias militares; guardas municipais.',
    'Polícias civis; polícias militares; corpos de bombeiros militares; guardas municipais; polícias penais.',
    'Polícia federal; polícia ferroviária federal; polícias civis; guardas municipais.'
  ],
  correta: 0,
  explicacao: 'O caput relaciona seis órgãos, e as polícias penais federal, estaduais e distrital foram acrescentadas pela Emenda Constitucional 104/2019. As guardas municipais NÃO figuram entre os incisos: aparecem no § 8º do mesmo artigo. É a pegadinha mais recorrente do tema — e vale registrar que a PEC 37/2022, aprovada no Senado em 27/05/2025, não foi promulgada, de modo que o texto vigente segue sem as guardas no caput.',
  referencia: 'CF, art. 144, caput, incisos I a VI (EC 104/2019)'
},
{
  id: 'GCM-020',
  bloco: 'Noções de Direito Constitucional', assunto: 'Segurança pública (art. 144)', dificuldade: 'facil',
  enunciado: 'Segundo o § 8º do art. 144 da Constituição Federal, os Municípios poderão constituir guardas municipais destinadas à proteção',
  alternativas: [
    'exclusiva das autoridades municipais e de suas residências oficiais.',
    'de seus bens, serviços e instalações, conforme dispuser a lei.',
    'do patrimônio da União situado no território do Município.',
    'apenas dos estabelecimentos da rede municipal de ensino.',
    'do sistema penitenciário estadual instalado no Município.'
  ],
  correta: 1,
  explicacao: 'O § 8º autoriza os Municípios a constituir guardas municipais para a proteção de bens, serviços e instalações próprios, na forma da lei — que veio a ser a Lei 13.022/2014, cujo art. 4º acrescenta ainda os logradouros públicos municipais. Restringir a atuação às escolas ou às autoridades reduz indevidamente o texto.',
  referencia: 'CF, art. 144, § 8º; Lei 13.022/2014, art. 4º'
},
{
  id: 'GCM-021',
  bloco: 'Noções de Direito Constitucional', assunto: 'Segurança pública (art. 144)', dificuldade: 'dificil',
  enunciado: 'Ao julgar o Tema 656 da repercussão geral (RE 608.588), em fevereiro de 2025, o Supremo Tribunal Federal fixou tese sobre a atuação das guardas municipais. Segundo essa tese, as guardas municipais',
  alternativas: [
    'não integram o sistema de segurança pública e não podem realizar qualquer espécie de policiamento.',
    'podem exercer ações de segurança urbana, inclusive policiamento ostensivo e comunitário, respeitadas as atribuições dos demais órgãos do art. 144, excluída qualquer atividade de polícia judiciária e submetidas ao controle externo do Ministério Público.',
    'podem exercer atividades de polícia judiciária, inclusive a presidência de inquéritos policiais.',
    'substituem as polícias militares no âmbito do território municipal.',
    'estão dispensadas de qualquer forma de controle externo de sua atividade.'
  ],
  correta: 1,
  explicacao: 'A tese admite o exercício de ações de segurança urbana no âmbito municipal, inclusive policiamento ostensivo e comunitário, respeitadas as atribuições dos demais órgãos do art. 144. Mas exclui expressamente a polícia judiciária — investigar e presidir inquérito segue fora das atribuições da guarda — e submete a corporação ao controle externo da atividade policial pelo Ministério Público, nos termos do art. 129, VII. A ADPF 995, de 2023, já as reconhecera como órgão de segurança pública.',
  referencia: 'STF, Tema 656 (RE 608.588), 20/02/2025; ADPF 995/2023; CF, art. 129, VII'
},
{
  id: 'GCM-022',
  bloco: 'Noções de Direito Constitucional', assunto: 'Segurança pública (art. 144)', dificuldade: 'media',
  enunciado: 'Analise o trecho a seguir e assinale a alternativa que completa corretamente as lacunas, conforme o caput do art. 144 da Constituição Federal:<br><br><i>"A segurança pública, dever do _________, direito e responsabilidade de _________, é exercida para a preservação da ordem pública e da _________ das pessoas e do patrimônio."</i>',
  alternativas: [
    'Município – seus servidores – tranquilidade',
    'Estado – todos – incolumidade',
    'Estado – seus agentes – integridade',
    'Poder Executivo – todos – segurança',
    'Estado – cada cidadão isoladamente – dignidade'
  ],
  correta: 1,
  explicacao: 'O caput reúne três ideias frequentemente cobradas em conjunto: a segurança pública é dever do ESTADO, mas também direito e responsabilidade de TODOS, e destina-se à preservação da ordem pública e da INCOLUMIDADE das pessoas e do patrimônio. A corresponsabilidade social é o ponto que costuma passar despercebido, e é justamente ele que fundamenta programas de segurança comunitária.',
  referencia: 'CF, art. 144, caput'
},

/* --------------- Organização do Estado (arts. 18 a 31) — 6 --------------- */
{
  id: 'GCM-023',
  bloco: 'Noções de Direito Constitucional', assunto: 'Organização do Estado (arts. 18 a 31)', dificuldade: 'facil',
  enunciado: 'Nos termos do art. 18 da Constituição Federal, a organização político-administrativa da República Federativa do Brasil compreende',
  alternativas: [
    'a União, os Estados e os Municípios, sendo o Distrito Federal um território federal.',
    'a União, os Estados, o Distrito Federal e os Municípios, todos autônomos nos termos da Constituição.',
    'apenas a União e os Estados, únicos entes dotados de autonomia plena.',
    'a União, os Estados, os Municípios e os Territórios Federais, todos autônomos.',
    'a União e os Municípios, sendo os Estados meras divisões administrativas.'
  ],
  correta: 1,
  explicacao: 'São quatro os entes federativos, todos autônomos: União, Estados, Distrito Federal e Municípios. O Distrito Federal é ente autônomo, e não território federal. Os Territórios Federais, quando criados, integram a União e não são entes autônomos — atualmente não existe nenhum no país.',
  referencia: 'CF, art. 18'
},
{
  id: 'GCM-024',
  bloco: 'Noções de Direito Constitucional', assunto: 'Organização do Estado (arts. 18 a 31)', dificuldade: 'media',
  enunciado: 'Compete ao Município, nos termos do art. 30 da Constituição Federal, EXCETO:',
  alternativas: [
    'Legislar sobre assuntos de interesse local.',
    'Suplementar a legislação federal e a estadual no que couber.',
    'Organizar e prestar, diretamente ou sob regime de concessão ou permissão, os serviços públicos de interesse local.',
    'Organizar e manter a Polícia Civil em seu território.',
    'Promover, no que couber, adequado ordenamento territorial, mediante planejamento e controle do uso e da ocupação do solo urbano.'
  ],
  correta: 3,
  explicacao: 'A Polícia Civil é organizada e mantida pelos ESTADOS, nos termos do art. 144, § 4º — nenhum Município possui polícia civil própria. As demais alternativas reproduzem incisos do art. 30. O que o Município pode constituir é a guarda municipal, prevista no § 8º do art. 144, com competência distinta da polícia judiciária.',
  referencia: 'CF, arts. 30 e 144, §§ 4º e 8º'
},
{
  id: 'GCM-025',
  bloco: 'Noções de Direito Constitucional', assunto: 'Organização do Estado (arts. 18 a 31)', dificuldade: 'media',
  enunciado: 'Segundo o art. 29 da Constituição Federal, o Município reger-se-á por lei orgânica, votada em dois turnos, com o interstício mínimo de dez dias, e aprovada por',
  alternativas: [
    'maioria simples dos membros da Câmara Municipal, com sanção do Prefeito.',
    'dois terços dos membros da Câmara Municipal, que a promulgará.',
    'maioria absoluta dos vereadores, com posterior sanção do Prefeito.',
    'três quintos dos membros da Câmara, submetida a referendo popular.',
    'decreto do Prefeito, homologado pela Assembleia Legislativa do Estado.'
  ],
  correta: 1,
  explicacao: 'A lei orgânica exige votação em dois turnos, interstício mínimo de dez dias e aprovação por dois terços dos membros da Câmara Municipal, que também a PROMULGA — não há sanção do Prefeito, portanto. Trocar o quórum de dois terços por maioria absoluta é o erro mais frequente nesse dispositivo.',
  referencia: 'CF, art. 29, caput'
},
{
  id: 'GCM-026',
  bloco: 'Noções de Direito Constitucional', assunto: 'Organização do Estado (arts. 18 a 31)', dificuldade: 'media',
  enunciado: 'Nos termos do art. 31 da Constituição Federal, a fiscalização do Município será exercida',
  alternativas: [
    'exclusivamente pelo Tribunal de Contas da União, que audita todos os entes federativos.',
    'pelo Poder Legislativo Municipal, mediante controle externo, e pelos sistemas de controle interno do Poder Executivo Municipal, na forma da lei.',
    'apenas pelo Ministério Público Estadual, por meio de inquérito civil.',
    'pela Assembleia Legislativa do Estado, mediante controle externo.',
    'pelo próprio Prefeito, por meio de auditoria interna, dispensado o controle externo.'
  ],
  correta: 1,
  explicacao: 'O controle externo cabe à Câmara Municipal, auxiliada pelo Tribunal de Contas competente, e o controle interno é exercido pelos sistemas do próprio Executivo Municipal. Atribuir a fiscalização ao TCU inverte a competência: o Tribunal de Contas da União fiscaliza a aplicação de recursos federais, não a execução ordinária do orçamento municipal.',
  referencia: 'CF, art. 31'
},
{
  id: 'GCM-027',
  bloco: 'Noções de Direito Constitucional', assunto: 'Organização do Estado (arts. 18 a 31)', dificuldade: 'dificil',
  enunciado: 'Sobre a competência COMUM dos entes federativos, prevista no art. 23 da Constituição Federal, assinale a alternativa correta.',
  alternativas: [
    'Cabe apenas à União zelar pela guarda da Constituição, das leis e das instituições democráticas.',
    'União, Estados, Distrito Federal e Municípios têm competência comum para zelar pela guarda da Constituição, das leis e das instituições democráticas e para conservar o patrimônio público.',
    'A competência comum exclui os Municípios, por não disporem de polícia própria.',
    'A competência comum somente pode ser exercida mediante convênio celebrado com a União.',
    'Apenas Estados e Municípios detêm competência comum em matéria de saúde e assistência pública.'
  ],
  correta: 1,
  explicacao: 'O inciso I do art. 23 atribui aos QUATRO entes, em conjunto, o dever de zelar pela guarda da Constituição, das leis e das instituições democráticas e de conservar o patrimônio público. É justamente esse dispositivo, somado ao § 8º do art. 144, que dá fundamento constitucional à atuação da guarda municipal na proteção do patrimônio do Município.',
  referencia: 'CF, art. 23, I'
},
{
  id: 'GCM-028',
  bloco: 'Noções de Direito Constitucional', assunto: 'Organização do Estado (arts. 18 a 31)', dificuldade: 'media',
  enunciado: 'Nos termos do art. 22 da Constituição Federal, compete PRIVATIVAMENTE à União legislar sobre',
  alternativas: [
    'direito penal, direito processual e trânsito e transporte.',
    'proteção do patrimônio histórico e cultural de âmbito local.',
    'assuntos de interesse local e ordenamento do uso e da ocupação do solo urbano.',
    'organização e manutenção da guarda municipal de cada Município.',
    'horário de funcionamento do comércio local.'
  ],
  correta: 0,
  explicacao: 'Direito penal, direito processual e trânsito e transporte estão entre as matérias de competência privativa da União, o que explica por que o Código Penal e o Código de Trânsito são leis federais aplicáveis em todo o território nacional. Interesse local, uso do solo urbano e horário do comércio são competências municipais do art. 30, e a criação da guarda municipal se dá por lei do próprio Município.',
  referencia: 'CF, arts. 22, I e XI, e 30'
},

/* -------- Administração Pública na Constituição (arts. 37 a 41) — 6 ------- */
{
  id: 'GCM-029',
  bloco: 'Noções de Direito Constitucional', assunto: 'Administração Pública (arts. 37 a 41)', dificuldade: 'facil',
  enunciado: 'Analise o trecho a seguir e assinale a alternativa que completa corretamente as lacunas, conforme o caput do art. 37 da Constituição Federal:<br><br><i>"A administração pública direta e indireta de qualquer dos Poderes da União, dos Estados, do Distrito Federal e dos Municípios obedecerá aos princípios de _________, _________, moralidade, publicidade e _________."</i>',
  alternativas: [
    'legalidade – impessoalidade – eficiência',
    'oportunidade – conveniência – economicidade',
    'legalidade – celeridade – proporcionalidade',
    'hierarquia – disciplina – eficiência',
    'razoabilidade – impessoalidade – motivação'
  ],
  correta: 0,
  explicacao: 'São os cinco princípios expressos do caput, lembrados pela sigla LIMPE: legalidade, impessoalidade, moralidade, publicidade e eficiência — esta última acrescentada pela Emenda Constitucional 19/1998. Razoabilidade, proporcionalidade e motivação são princípios reconhecidos da Administração, mas implícitos na Constituição, e por isso não completam o dispositivo.',
  referencia: 'CF, art. 37, caput (EC 19/1998)'
},
{
  id: 'GCM-030',
  bloco: 'Noções de Direito Constitucional', assunto: 'Administração Pública (arts. 37 a 41)', dificuldade: 'media',
  enunciado: 'Segundo o art. 37, II, da Constituição Federal, a investidura em cargo ou emprego público depende de aprovação prévia em concurso público de provas ou de provas e títulos, ressalvadas',
  alternativas: [
    'as nomeações para cargo em comissão declarado em lei de livre nomeação e exoneração.',
    'as nomeações de servidores com mais de cinco anos de serviço prestado ao Município.',
    'as contratações de parentes de agentes políticos até o terceiro grau.',
    'as nomeações precedidas de processo seletivo interno da própria unidade.',
    'as investiduras autorizadas por decreto do Chefe do Poder Executivo.'
  ],
  correta: 0,
  explicacao: 'A única ressalva do inciso II é a nomeação para cargo em comissão declarado em lei de livre nomeação e exoneração, destinado às atribuições de direção, chefia e assessoramento. Tempo de serviço, processo seletivo interno e decreto do Executivo não dispensam concurso, e a nomeação de parentes esbarra ainda na vedação ao nepotismo, consolidada na Súmula Vinculante 13.',
  referencia: 'CF, art. 37, II e V; Súmula Vinculante 13'
},
{
  id: 'GCM-031',
  bloco: 'Noções de Direito Constitucional', assunto: 'Administração Pública (arts. 37 a 41)', dificuldade: 'dificil',
  enunciado: 'Um concurso público para o cargo de guarda civil municipal teve seu resultado homologado em determinada data. Sobre o prazo de validade desse certame, o art. 37, III, da Constituição Federal estabelece que ele será de',
  alternativas: [
    'dois anos, improrrogáveis.',
    'até dois anos, prorrogável uma vez, por igual período.',
    'até quatro anos, prorrogável por duas vezes consecutivas.',
    'até cinco anos, improrrogáveis.',
    'um ano, prorrogável por até três anos.'
  ],
  correta: 1,
  explicacao: 'O prazo é de ATÉ dois anos, prorrogável uma única vez por igual período — de modo que o teto absoluto é de quatro anos. Note a palavra "até": o edital pode fixar prazo menor, e é por isso que a alternativa que afirma "dois anos, improrrogáveis" erra duas vezes, ao engessar o prazo e ao suprimir a prorrogação.',
  referencia: 'CF, art. 37, III'
},
{
  id: 'GCM-032',
  bloco: 'Noções de Direito Constitucional', assunto: 'Administração Pública (arts. 37 a 41)', dificuldade: 'media',
  enunciado: 'Durante uma ocorrência, um agente público causa dano a terceiro no exercício de suas funções. Nos termos do art. 37, § 6º, da Constituição Federal, a pessoa jurídica de direito público responderá',
  alternativas: [
    'somente se comprovado o dolo do agente causador do dano.',
    'objetivamente pelo dano, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa.',
    'apenas mediante prévia autorização legislativa específica.',
    'subsidiariamente, depois de esgotado o patrimônio pessoal do agente.',
    'somente quando o dano decorrer da edição de ato normativo.'
  ],
  correta: 1,
  explicacao: 'A responsabilidade do Estado é OBJETIVA: basta demonstrar a conduta do agente, o dano e o nexo causal, sem discussão sobre culpa. A apuração de dolo ou culpa aparece apenas depois, na ação de regresso movida pelo Estado contra o agente. Exigir da vítima a prova do dolo inverte essa lógica e é a distratora mais comum do dispositivo.',
  referencia: 'CF, art. 37, § 6º'
},
{
  id: 'GCM-033',
  bloco: 'Noções de Direito Constitucional', assunto: 'Administração Pública (arts. 37 a 41)', dificuldade: 'dificil',
  enunciado: 'Analise os itens a seguir sobre a estabilidade do servidor público, nos termos do art. 41 da Constituição Federal:<br><br>I – A estabilidade é adquirida após três anos de efetivo exercício pelo servidor nomeado para cargo de provimento efetivo em virtude de concurso público.<br>II – O servidor estável pode perder o cargo em virtude de sentença judicial transitada em julgado.<br>III – O servidor estável pode perder o cargo mediante processo administrativo em que lhe seja assegurada ampla defesa.<br>IV – O servidor estável pode perder o cargo mediante procedimento de avaliação periódica de desempenho, na forma de lei complementar.<br><br>Assinale a alternativa correta:',
  alternativas: [
    'Apenas os itens I e II estão corretos.',
    'Apenas os itens II, III e IV estão corretos.',
    'Apenas os itens I, II e III estão corretos.',
    'Os itens I, II, III e IV estão corretos.',
    'Apenas o item I está correto.'
  ],
  correta: 3,
  explicacao: 'Os quatro itens reproduzem o caput e o § 1º do art. 41. A estabilidade protege contra a exoneração arbitrária, mas não torna o cargo inatingível: há três hipóteses de perda. Cuidado com a confusão frequente entre os TRÊS anos da estabilidade e os DOIS anos de validade do concurso — e note que cargo em comissão é de livre exoneração e jamais gera estabilidade.',
  referencia: 'CF, art. 41, caput e § 1º'
},
{
  id: 'GCM-034',
  bloco: 'Noções de Direito Constitucional', assunto: 'Administração Pública (arts. 37 a 41)', dificuldade: 'media',
  enunciado: 'Uma Secretaria Municipal veicula campanha institucional sobre coleta seletiva contendo o nome e a fotografia do Secretário responsável pela pasta. Considerando o art. 37, § 1º, da Constituição Federal, essa conduta',
  alternativas: [
    'é regular, pois a identificação da autoridade confere credibilidade à campanha.',
    'é irregular, pois a publicidade oficial deve ter caráter educativo, informativo ou de orientação social, vedada a promoção pessoal de autoridades ou servidores.',
    'é regular, desde que a campanha seja custeada com recursos de convênio.',
    'é irregular apenas em ano eleitoral, sendo permitida nos demais períodos.',
    'é regular, pois o § 1º alcança somente candidatos a cargo eletivo.'
  ],
  correta: 1,
  explicacao: 'A publicidade oficial tem finalidade determinada — educar, informar ou orientar — e o dispositivo veda expressamente que dela constem nomes, símbolos ou imagens que caracterizem promoção pessoal de autoridades ou servidores. A vedação é permanente e não se restringe a período eleitoral: é a projeção do princípio da impessoalidade sobre a comunicação estatal, pois quem age é o órgão, e não a pessoa que o dirige naquele momento.',
  referencia: 'CF, art. 37, § 1º'
},

/* ---------- Estado, governo e Administração Pública — 4 ----------------- */
{
  id: 'GCM-035',
  bloco: 'Noções de Direito Administrativo', assunto: 'Estado, governo e Administração Pública', dificuldade: 'media',
  enunciado: 'Leia o trecho a seguir: <i>"Agrupamento humano fixado em determinada base territorial e submetido a um poder político que não reconhece outro superior na ordem interna nem depende de outro na ordem externa."</i><br><br>O trecho descreve os elementos constitutivos',
  alternativas: [
    'do Estado: povo, território e governo soberano.',
    'do Município: população, perímetro urbano e orçamento próprio.',
    'da Nação: identidade cultural, língua comum e tradição histórica.',
    'da Administração indireta: autarquias, fundações e empresas estatais.',
    'do serviço público: generalidade, continuidade e modicidade.'
  ],
  correta: 0,
  explicacao: 'A doutrina clássica reconhece três elementos do Estado: povo, território e governo soberano — a soberania é justamente o que o trecho descreve ao falar em não reconhecer superior interno nem depender de outro externamente. "Nação" é conceito sociológico, ligado à identidade cultural, e não se confunde com o conceito jurídico de povo.',
  referencia: 'Anexo II — Estado, governo e Administração Pública'
},
{
  id: 'GCM-036',
  bloco: 'Noções de Direito Administrativo', assunto: 'Estado, governo e Administração Pública', dificuldade: 'dificil',
  enunciado: 'A expressão "Administração Pública" comporta dois sentidos. Sobre eles, assinale a alternativa correta.',
  alternativas: [
    'No sentido objetivo ou material, corresponde ao conjunto de órgãos e entidades que integram a estrutura estatal.',
    'No sentido objetivo ou material, corresponde à própria atividade administrativa exercida pelo Estado, como o fomento, a polícia administrativa e a prestação de serviços públicos.',
    'No sentido subjetivo ou formal, corresponde exclusivamente às atividades de fiscalização.',
    'Ambos os sentidos designam apenas o Poder Executivo, excluídos os demais Poderes.',
    'O sentido objetivo abrange somente os agentes políticos eleitos pelo voto direto.'
  ],
  correta: 1,
  explicacao: 'O sentido OBJETIVO — também chamado material ou funcional — olha para a atividade: administrar é fomentar, exercer polícia administrativa, prestar serviços públicos e intervir no domínio econômico. O sentido SUBJETIVO, formal ou orgânico, olha para quem administra: órgãos, entidades e agentes. A primeira alternativa descreve o sentido subjetivo, e trocar um pelo outro é o erro clássico do tema.',
  referencia: 'Anexo II — Estado, governo e Administração Pública'
},
{
  id: 'GCM-037',
  bloco: 'Noções de Direito Administrativo', assunto: 'Estado, governo e Administração Pública', dificuldade: 'media',
  enunciado: 'Integram a Administração Pública INDIRETA:',
  alternativas: [
    'os Ministérios, as Secretarias Municipais e as demais unidades sem personalidade jurídica própria.',
    'as autarquias, as fundações públicas, as empresas públicas e as sociedades de economia mista.',
    'as Câmaras Municipais e as Assembleias Legislativas.',
    'os cartórios extrajudiciais e as serventias notariais.',
    'as organizações da sociedade civil que celebrem termo de fomento com o Poder Público.'
  ],
  correta: 1,
  explicacao: 'A Administração indireta é composta por autarquias, fundações públicas, empresas públicas e sociedades de economia mista — entidades com personalidade jurídica própria, criadas ou autorizadas por lei. Ministérios e Secretarias são órgãos despersonalizados e integram a Administração DIRETA; entidades do terceiro setor colaboram com o Estado, mas não o integram.',
  referencia: 'Anexo II — Estado, governo e Administração Pública'
},
{
  id: 'GCM-038',
  bloco: 'Noções de Direito Administrativo', assunto: 'Estado, governo e Administração Pública', dificuldade: 'media',
  enunciado: 'A distinção entre governo e Administração Pública está em que o governo',
  alternativas: [
    'executa rotinas técnicas, ao passo que a Administração define as diretrizes políticas do Estado.',
    'exerce atividade de comando e fixa as diretrizes políticas, ao passo que a Administração as executa de modo técnico e permanente.',
    'é permanente e apolítico, ao passo que a Administração é transitória e partidária.',
    'não se submete à Constituição, diferentemente da Administração.',
    'confunde-se integralmente com a Administração, sendo os termos sinônimos.'
  ],
  correta: 1,
  explicacao: 'Governo é a instância de direção política, que fixa objetivos e faz escolhas de conveniência; a Administração é o aparato técnico e permanente que executa essas escolhas dentro da lei. Daí a inversão da terceira alternativa: quem é transitório é o GOVERNO, que muda a cada eleição, enquanto a máquina administrativa permanece — e ambos se submetem integralmente à Constituição.',
  referencia: 'Anexo II — Estado, governo e Administração Pública'
},

/* -------------- Princípios da Administração Pública — 5 ------------------ */
{
  id: 'GCM-039',
  bloco: 'Noções de Direito Administrativo', assunto: 'Princípios da Administração Pública', dificuldade: 'media',
  enunciado: 'Sobre o alcance do princípio da legalidade, assinale a alternativa que descreve corretamente a posição do administrador público.',
  alternativas: [
    'Pode fazer tudo aquilo que a lei não proíba, tal como o particular no exercício de sua autonomia.',
    'Só pode fazer aquilo que a lei autoriza ou determina.',
    'Pode afastar a aplicação da lei sempre que entender que o interesse público assim recomenda.',
    'Está sujeito apenas às normas internas expedidas por sua chefia imediata.',
    'Pode editar atos internos que revoguem disposições legais, desde que motivadamente.'
  ],
  correta: 1,
  explicacao: 'Para o particular vigora a autonomia da vontade: pode fazer tudo o que a lei não proíbe. Para a Administração é o inverso — só se admite a conduta autorizada ou determinada em lei. A primeira alternativa é a distratora mais tentadora justamente por descrever corretamente a regra aplicável ao cidadão comum, que não é a que rege o agente público.',
  referencia: 'CF, art. 37, caput'
},
{
  id: 'GCM-040',
  bloco: 'Noções de Direito Administrativo', assunto: 'Princípios da Administração Pública', dificuldade: 'media',
  enunciado: 'Durante fiscalização de posturas, um guarda municipal deixa de aplicar a medida administrativa cabível a um infrator por ser seu vizinho, aplicando-a normalmente aos demais estabelecimentos da mesma rua. A conduta viola diretamente o princípio da',
  alternativas: [
    'publicidade.',
    'impessoalidade.',
    'eficiência.',
    'continuidade do serviço público.',
    'hierarquia administrativa.'
  ],
  correta: 1,
  explicacao: 'A impessoalidade exige que a Administração trate todos sem favorecimento nem perseguição: o agente atua em nome do órgão, e não em nome próprio. Tratar o vizinho de forma distinta rompe exatamente esse dever de neutralidade. Publicidade diz respeito à transparência dos atos, e eficiência ao rendimento da atuação — nenhuma delas descreve o vício deste caso concreto.',
  referencia: 'CF, art. 37, caput'
},
{
  id: 'GCM-041',
  bloco: 'Noções de Direito Administrativo', assunto: 'Princípios da Administração Pública', dificuldade: 'dificil',
  enunciado: 'O princípio da autotutela, consagrado nas Súmulas 346 e 473 do Supremo Tribunal Federal, autoriza a Administração Pública a',
  alternativas: [
    'anular seus próprios atos ilegais e revogar os inconvenientes ou inoportunos, sem necessidade de recorrer ao Poder Judiciário.',
    'rever atos do Poder Judiciário quando entender que houve erro na aplicação da lei.',
    'descumprir decisão judicial que repute contrária ao interesse público.',
    'delegar a particulares a fiscalização de seus próprios atos.',
    'convalidar qualquer ato, ainda que praticado por agente absolutamente incompetente.'
  ],
  correta: 0,
  explicacao: 'Pela autotutela a Administração controla os próprios atos: anula os ilegais e revoga os inconvenientes ou inoportunos, sem depender de provocação ao Judiciário. O princípio nunca alcança atos de outro Poder, e a revisão judicial dos atos administrativos permanece intacta — autotutela é controle INTERNO, não superioridade sobre os demais Poderes.',
  referencia: 'Súmulas 346 e 473 do STF'
},
{
  id: 'GCM-042',
  bloco: 'Noções de Direito Administrativo', assunto: 'Princípios da Administração Pública', dificuldade: 'media',
  enunciado: 'A regra da publicidade dos atos administrativos admite exceção quando',
  alternativas: [
    'o ato for considerado inconveniente pela autoridade que o praticou.',
    'o sigilo for imprescindível à segurança da sociedade e do Estado, ou para preservar a intimidade e a vida privada, nos termos da lei.',
    'a divulgação puder gerar críticas à gestão em curso.',
    'o órgão não dispuser de sítio eletrônico próprio para publicação.',
    'o ato tiver sido praticado por servidor ainda em estágio probatório.'
  ],
  correta: 1,
  explicacao: 'A regra é a publicidade, e a exceção tem fundamento constitucional: o art. 5º, XXXIII, ressalva as informações cujo sigilo seja imprescindível à segurança da sociedade e do Estado, e o inciso X protege a intimidade e a vida privada. Inconveniência política, risco de crítica ou ausência de sítio eletrônico não são causas jurídicas de sigilo — são justificativas administrativas sem amparo normativo.',
  referencia: 'CF, art. 5º, X e XXXIII, e art. 37, caput; Lei 12.527/2011'
},
{
  id: 'GCM-043',
  bloco: 'Noções de Direito Administrativo', assunto: 'Princípios da Administração Pública', dificuldade: 'dificil',
  enunciado: 'A Administração Municipal anula ato administrativo praticado com vício de legalidade. Sobre os efeitos dessa anulação, assinale a alternativa correta.',
  alternativas: [
    'Produz efeitos apenas para o futuro, preservando integralmente os efeitos já produzidos pelo ato.',
    'Produz efeitos retroativos, desfazendo o ato desde a origem, ressalvados os direitos de terceiros de boa-fé.',
    'Depende sempre de autorização judicial prévia para produzir qualquer efeito.',
    'Somente pode ocorrer no prazo de trinta dias contados da prática do ato.',
    'Converte automaticamente o ato ilegal em ato válido, sanando o vício.'
  ],
  correta: 1,
  explicacao: 'A anulação atinge ato ilegal e opera efeitos ex tunc, retroagindo à origem, porque o que era inválido não pode gerar efeitos legítimos — com ressalva aos terceiros de boa-fé. A primeira alternativa descreve a REVOGAÇÃO, que incide sobre ato válido porém inconveniente e opera ex nunc. Distinguir esses dois regimes é a cobrança central do tema.',
  referencia: 'Súmula 473 do STF; Lei 9.784/1999, art. 53'
},

/* ------------------------- Poderes administrativos — 6 ------------------ */
{
  id: 'GCM-044',
  bloco: 'Noções de Direito Administrativo', assunto: 'Poderes administrativos', dificuldade: 'media',
  enunciado: 'O poder hierárquico confere à Administração a prerrogativa de',
  alternativas: [
    'aplicar sanções a particulares que descumpram normas administrativas gerais.',
    'ordenar, coordenar, controlar e corrigir a atuação de seus órgãos e agentes, em relação de subordinação interna.',
    'editar atos normativos gerais para a fiel execução das leis.',
    'limitar o exercício de direitos individuais em favor do interesse coletivo.',
    'punir contratados por inexecução das obrigações pactuadas.'
  ],
  correta: 1,
  explicacao: 'O poder hierárquico organiza internamente a Administração, permitindo dar ordens, fiscalizar, rever atos, delegar e avocar competências. Sancionar particular em geral é poder de POLÍCIA; editar normas gerais é poder REGULAMENTAR; e punir contratado por inexecução é poder DISCIPLINAR em sua vertente contratual — todos distintos da relação de subordinação interna.',
  referencia: 'Anexo II — Poderes administrativos'
},
{
  id: 'GCM-045',
  bloco: 'Noções de Direito Administrativo', assunto: 'Poderes administrativos', dificuldade: 'media',
  enunciado: 'O poder disciplinar consiste na prerrogativa de',
  alternativas: [
    'apurar infrações e aplicar penalidades aos servidores e aos particulares sujeitos à disciplina interna da Administração, assegurados contraditório e ampla defesa.',
    'aplicar multas de trânsito a qualquer condutor que infrinja o Código de Trânsito Brasileiro.',
    'editar decretos autônomos sobre matéria reservada à lei formal.',
    'anular atos administrativos eivados de ilegalidade.',
    'expedir alvarás e licenças a particulares que preencham os requisitos legais.'
  ],
  correta: 0,
  explicacao: 'O poder disciplinar alcança quem mantém vínculo ESPECIAL com a Administração — servidores e particulares contratados ou sujeitos à disciplina interna —, sempre com contraditório e ampla defesa. Multa de trânsito ao condutor em geral decorre do poder de polícia, porque ali o vínculo é geral, e não especial: essa é a fronteira que a questão cobra.',
  referencia: 'Anexo II — Poderes administrativos'
},
{
  id: 'GCM-046',
  bloco: 'Noções de Direito Administrativo', assunto: 'Poderes administrativos', dificuldade: 'dificil',
  enunciado: 'Sobre o poder vinculado e o poder discricionário, assinale a alternativa correta.',
  alternativas: [
    'No ato discricionário, o administrador pode agir fora dos limites da lei, desde que apresente motivação idônea.',
    'No ato vinculado, a lei define previamente todos os elementos, não restando margem de escolha ao administrador.',
    'O ato discricionário não se submete a qualquer espécie de controle judicial.',
    'A concessão de licença para construir, atendidos os requisitos legais, é ato discricionário.',
    'O ato vinculado admite juízo de conveniência e oportunidade quanto ao motivo e ao objeto.'
  ],
  correta: 1,
  explicacao: 'No ato vinculado a lei predetermina todos os elementos, restando ao administrador apenas verificar os requisitos e praticá-lo — a licença para construir é o exemplo clássico. Discricionariedade não é liberdade fora da lei: é margem de escolha DENTRO dela, quanto à conveniência e à oportunidade, e permanece sujeita a controle judicial de legalidade, inclusive quanto à razoabilidade e à proporcionalidade.',
  referencia: 'Anexo II — Poderes administrativos'
},
{
  id: 'GCM-047',
  bloco: 'Noções de Direito Administrativo', assunto: 'Poderes administrativos', dificuldade: 'media',
  enunciado: 'O Prefeito edita decreto para disciplinar os procedimentos necessários à fiel execução de lei municipal que criou programa de coleta seletiva. Esse ato constitui exercício do poder',
  alternativas: [
    'de polícia, pois restringe atividades de particulares.',
    'regulamentar, pois detalha a lei sem inovar na ordem jurídica.',
    'disciplinar, pois organiza a conduta dos servidores envolvidos.',
    'hierárquico, pois vincula as unidades subordinadas ao Executivo.',
    'vinculado, pois a lei não deixa margem de escolha ao Chefe do Executivo.'
  ],
  correta: 1,
  explicacao: 'O poder regulamentar permite ao Chefe do Executivo editar decretos e regulamentos para dar fiel execução à lei, sem criar obrigações novas — inovar exigiria lei formal. Apreensão de mercadorias e interdição de estabelecimento seriam poder de polícia; suspensão de servidor, poder disciplinar; e avocação de competência, poder hierárquico.',
  referencia: 'CF, art. 84, IV; Anexo II — Poderes administrativos'
},
{
  id: 'GCM-048',
  bloco: 'Noções de Direito Administrativo', assunto: 'Poderes administrativos', dificuldade: 'dificil',
  enunciado: 'Nos termos da Lei nº 9.784/1999, NÃO podem ser objeto de delegação',
  alternativas: [
    'a edição de atos de caráter normativo, a decisão de recursos administrativos e as matérias de competência exclusiva do órgão ou autoridade.',
    'quaisquer competências administrativas, uma vez que a delegação é sempre vedada.',
    'apenas as competências relativas à aplicação de penalidades disciplinares.',
    'somente as competências exercidas por autoridades de primeiro escalão.',
    'as competências que envolvam dispêndio de recursos públicos, em qualquer valor.'
  ],
  correta: 0,
  explicacao: 'A lei veda a delegação em três hipóteses: atos normativos, decisão de recursos administrativos e matéria de competência exclusiva. Fora delas, a delegação é possível, mas transfere apenas o EXERCÍCIO, jamais a titularidade, é sempre revogável e exige publicação. A avocação, por ser excepcional, demanda motivação e caráter temporário.',
  referencia: 'Lei 9.784/1999, arts. 11 a 15'
},
{
  id: 'GCM-049',
  bloco: 'Noções de Direito Administrativo', assunto: 'Poderes administrativos', dificuldade: 'media',
  enunciado: 'Um agente público atua além dos limites de sua competência e, em outra ocasião, pratica ato dentro de sua competência mas com finalidade diversa do interesse público. Essas duas situações caracterizam, respectivamente,',
  alternativas: [
    'excesso de poder e desvio de finalidade, ambos espécies de abuso de poder.',
    'desvio de finalidade e excesso de poder, ambos espécies de exercício regular da discricionariedade.',
    'mero erro material e vício de forma, sanáveis de ofício.',
    'exercício do poder hierárquico e do poder disciplinar.',
    'convalidação tácita e revogação implícita do ato.'
  ],
  correta: 0,
  explicacao: 'O abuso de poder tem duas faces: o EXCESSO de poder, quando o agente atua além de sua competência, e o DESVIO de finalidade, quando atua dentro da competência mas persegue fim diverso do interesse público. Ambas viciam o ato e podem gerar responsabilização do agente — inclusive penal, se a conduta se enquadrar na Lei 13.869/2019.',
  referencia: 'Anexo II — Poderes administrativos; Lei 13.869/2019'
},

/* ---------------------------- Poder de polícia — 5 ---------------------- */
{
  id: 'GCM-050',
  bloco: 'Noções de Direito Administrativo', assunto: 'Poder de polícia', dificuldade: 'media',
  enunciado: 'Leia o trecho a seguir: <i>"Atividade da Administração que limita ou disciplina direito, interesse ou liberdade, regula a prática de ato ou a abstenção de fato em razão de interesse público concernente à segurança, à higiene, à ordem, aos costumes e à disciplina da produção e do mercado."</i><br><br>O trecho define',
  alternativas: [
    'a polícia judiciária.',
    'o poder de polícia administrativa.',
    'o poder disciplinar.',
    'o poder regulamentar.',
    'a autotutela administrativa.'
  ],
  correta: 1,
  explicacao: 'O trecho reproduz, em essência, a definição do art. 78 do Código Tributário Nacional. A polícia administrativa condiciona liberdade e propriedade em favor do interesse coletivo, incidindo sobre bens, direitos e atividades — é o fundamento da fiscalização de posturas, do controle de trânsito e da vigilância sanitária. Apurar infração penal e identificar autoria é polícia JUDICIÁRIA, atribuição que o STF, no Tema 656, excluiu expressamente das guardas municipais.',
  referencia: 'CTN, art. 78; STF, Tema 656'
},
{
  id: 'GCM-051',
  bloco: 'Noções de Direito Administrativo', assunto: 'Poder de polícia', dificuldade: 'dificil',
  enunciado: 'São atributos do poder de polícia:',
  alternativas: [
    'discricionariedade, autoexecutoriedade e coercibilidade.',
    'legalidade, moralidade e publicidade.',
    'presunção de inocência, contraditório e ampla defesa.',
    'hierarquia, disciplina e subordinação.',
    'onerosidade, bilateralidade e comutatividade.'
  ],
  correta: 0,
  explicacao: 'São três os atributos: discricionariedade, que dá margem de escolha quanto a meios e sanções dentro da lei; autoexecutoriedade, que permite executar a medida sem autorização judicial prévia; e coercibilidade, que a torna imponível ao particular, se necessário com uso da força. Vale a ressalva prática: nem todo ato de polícia é discricionário — a licença, por exemplo, é vinculada.',
  referencia: 'Anexo II — Poder de polícia'
},
{
  id: 'GCM-052',
  bloco: 'Noções de Direito Administrativo', assunto: 'Poder de polícia', dificuldade: 'dificil',
  enunciado: 'A autoexecutoriedade do poder de polícia significa que a Administração pode',
  alternativas: [
    'executar diretamente suas decisões, sem necessidade de prévia autorização judicial, nas hipóteses previstas em lei ou em situação de urgência.',
    'aplicar qualquer sanção sem observar o contraditório, mesmo depois de cessada a urgência.',
    'cobrar multas mediante apreensão direta de bens do infrator, independentemente de processo.',
    'ingressar em domicílio a qualquer hora, independentemente de flagrante ou ordem judicial.',
    'dispensar a motivação de seus atos restritivos de direitos.'
  ],
  correta: 0,
  explicacao: 'A autoexecutoriedade dispensa a via judicial PRÉVIA para executar a medida — interditar estabelecimento com risco iminente, remover veículo irregularmente estacionado, dissolver aglomeração perigosa. Ela não dispensa a lei que a autorize, a motivação nem o contraditório posterior. E a cobrança forçada de multa é a exceção conhecida: exige execução fiscal, portanto passa pelo Judiciário.',
  referencia: 'Anexo II — Poder de polícia'
},
{
  id: 'GCM-053',
  bloco: 'Noções de Direito Administrativo', assunto: 'Poder de polícia', dificuldade: 'media',
  enunciado: 'Analise os itens a seguir sobre a distinção entre polícia administrativa e polícia judiciária:<br><br>I – A polícia administrativa incide sobre bens, direitos e atividades, com caráter preventivo e fiscalizatório.<br>II – A polícia judiciária incide sobre pessoas e destina-se à apuração de infrações penais e de sua autoria.<br>III – A polícia judiciária é privativa das polícias civis e federal, estando excluída das atribuições das guardas municipais.<br><br>Assinale a alternativa correta:',
  alternativas: [
    'Apenas o item I está correto.',
    'Apenas os itens I e II estão corretos.',
    'Apenas os itens II e III estão corretos.',
    'Os itens I, II e III estão corretos.',
    'Nenhum dos itens está correto.'
  ],
  correta: 3,
  explicacao: 'Os três itens estão corretos e delimitam a fronteira decisiva para a guarda municipal: o Tema 656 do STF lhe reconhece atuação em segurança urbana, inclusive policiamento ostensivo, mas exclui de forma expressa a polícia judiciária. Investigar e presidir inquérito continuam fora de suas atribuições, ainda que a guarda possa efetuar prisão em flagrante e apresentar o autor à autoridade policial.',
  referencia: 'Anexo II — Poder de polícia; STF, Tema 656'
},
{
  id: 'GCM-054',
  bloco: 'Noções de Direito Administrativo', assunto: 'Poder de polícia', dificuldade: 'media',
  enunciado: 'Um particular preenche todos os requisitos legais e requer alvará para construir em terreno urbano. Sobre a expedição desse alvará, é correto afirmar que se trata de ato',
  alternativas: [
    'vinculado, pois, preenchidos os requisitos legais, o particular tem direito subjetivo à licença.',
    'discricionário, pois cabe à Administração avaliar a conveniência da construção.',
    'precário, revogável a qualquer tempo sem direito a indenização.',
    'complexo, pois depende da manifestação de dois órgãos autônomos.',
    'de império, insuscetível de controle judicial.'
  ],
  correta: 0,
  explicacao: 'A licença é ato VINCULADO e declaratório: preenchidos os requisitos legais, o particular tem direito subjetivo à sua expedição, e não cabe à Administração recusá-la por conveniência. Autorização e permissão de uso, ao contrário, são atos discricionários e precários — confundir licença com autorização é o erro mais frequente do tema.',
  referencia: 'Anexo II — Poder de polícia'
},

/* ------ Ato administrativo: conceito, requisitos e atributos — 5 --------- */
{
  id: 'GCM-055',
  bloco: 'Noções de Direito Administrativo', assunto: 'Ato administrativo: conceito, requisitos e atributos', dificuldade: 'facil',
  enunciado: 'São requisitos ou elementos de formação do ato administrativo:',
  alternativas: [
    'competência, finalidade, forma, motivo e objeto.',
    'legalidade, impessoalidade, moralidade, publicidade e eficiência.',
    'presunção de legitimidade, imperatividade e autoexecutoriedade.',
    'sujeito, causa, dolo, culpa e resultado.',
    'oferta, aceitação, preço, prazo e garantia.'
  ],
  correta: 0,
  explicacao: 'São cinco os requisitos, lembrados como COM-FI-FOR-MO-OB: competência, finalidade, forma, motivo e objeto. A alternativa que traz presunção de legitimidade, imperatividade e autoexecutoriedade lista os ATRIBUTOS do ato — qualidades que ele ostenta —, e não seus elementos de formação. Confundir requisitos com atributos é o erro mais cobrado do tema.',
  referencia: 'Anexo II — Ato administrativo: conceito, requisitos e atributos'
},
{
  id: 'GCM-056',
  bloco: 'Noções de Direito Administrativo', assunto: 'Ato administrativo: conceito, requisitos e atributos', dificuldade: 'media',
  enunciado: 'São atributos do ato administrativo:',
  alternativas: [
    'competência, forma e finalidade.',
    'presunção de legitimidade e veracidade, imperatividade, autoexecutoriedade e tipicidade.',
    'onerosidade, comutatividade e bilateralidade.',
    'motivo, objeto e conteúdo.',
    'anulabilidade, revogabilidade e prescritibilidade.'
  ],
  correta: 1,
  explicacao: 'Os atributos são a presunção de legitimidade e veracidade, a imperatividade, a autoexecutoriedade e a tipicidade. Competência, forma, finalidade, motivo e objeto são os requisitos de formação. Vale notar que nem todo ato reúne todos os atributos: os atos negociais e os enunciativos, por exemplo, não têm imperatividade.',
  referencia: 'Anexo II — Ato administrativo: conceito, requisitos e atributos'
},
{
  id: 'GCM-057',
  bloco: 'Noções de Direito Administrativo', assunto: 'Ato administrativo: conceito, requisitos e atributos', dificuldade: 'dificil',
  enunciado: 'A presunção de legitimidade e veracidade do ato administrativo produz como principal consequência prática',
  alternativas: [
    'a impossibilidade de o ato vir a ser questionado perante o Poder Judiciário.',
    'a inversão do ônus da prova, cabendo a quem alega o vício demonstrá-lo.',
    'a convalidação automática dos atos ilegais após o decurso de cinco anos.',
    'a dispensa de motivação em qualquer ato restritivo de direitos.',
    'a produção de efeitos somente após homologação judicial.'
  ],
  correta: 1,
  explicacao: 'Por essa presunção, o ato nasce válido e seus fatos reputam-se verdadeiros até prova em contrário — daí a inversão do ônus probatório, que recai sobre quem alega o vício. Trata-se de presunção RELATIVA, iuris tantum: ela facilita a atuação administrativa, mas jamais impede o controle judicial nem transforma o ilegal em legal pelo simples decurso do tempo.',
  referencia: 'Anexo II — Ato administrativo: conceito, requisitos e atributos'
},
{
  id: 'GCM-058',
  bloco: 'Noções de Direito Administrativo', assunto: 'Ato administrativo: conceito, requisitos e atributos', dificuldade: 'dificil',
  enunciado: 'A Administração exonera servidor ocupante de cargo em comissão declarando, no ato, que a medida decorre de reiteradas faltas ao serviço. Comprova-se posteriormente que o servidor não faltou em nenhum dia. Considerando a teoria dos motivos determinantes, o ato',
  alternativas: [
    'permanece válido, pois a exoneração de cargo em comissão independe de motivação.',
    'é inválido, pois, uma vez declarados os motivos, o ato a eles se vincula, e a falsidade desses motivos acarreta sua invalidade.',
    'é válido, desde que a Administração apresente novos motivos após a impugnação.',
    'é anulável apenas se o servidor comprovar prejuízo financeiro.',
    'é convalidado automaticamente pelo decurso do prazo de trinta dias.'
  ],
  correta: 1,
  explicacao: 'Este é justamente o exemplo clássico da teoria: a exoneração de comissionado dispensa motivação, mas, se a Administração opta por declarar um motivo e ele se revela inexistente ou falso, o ato fica vinculado a essa declaração e cai. Apresentar motivos novos depois não convalida — a validade se afere pelos motivos determinantes no momento da prática.',
  referencia: 'Anexo II — Ato administrativo: conceito, requisitos e atributos'
},
{
  id: 'GCM-059',
  bloco: 'Noções de Direito Administrativo', assunto: 'Ato administrativo: conceito, requisitos e atributos', dificuldade: 'media',
  enunciado: 'Uma autoridade competente remove servidor de sua lotação, observando a forma legal, mas com o propósito real de puni-lo por desavença pessoal, sem instaurar processo disciplinar. O ato apresenta vício de',
  alternativas: [
    'competência, pois a autoridade não poderia praticar o ato.',
    'finalidade, pois o ato foi praticado para atingir fim diverso do previsto em lei.',
    'forma, pois não foi observada a formalidade essencial.',
    'objeto, pois o conteúdo do ato é materialmente impossível.',
    'motivo, pois inexistia qualquer razão de interesse público.'
  ],
  correta: 1,
  explicacao: 'O vício de finalidade é o desvio de poder: o agente é competente e observa a forma, mas persegue objetivo estranho ao interesse público — a remoção como punição disfarçada é o exemplo mais citado pela doutrina. Atuar fora da competência seria vício de competência, e a inobservância da forma escrita, vício de forma: cada elemento tem seu vício próprio.',
  referencia: 'Anexo II — Ato administrativo: conceito, requisitos e atributos'
},

/* --------- Ato administrativo: classificação e espécies — 3 -------------- */
{
  id: 'GCM-060',
  bloco: 'Noções de Direito Administrativo', assunto: 'Ato administrativo: classificação e espécies', dificuldade: 'media',
  enunciado: 'Constituem espécies de atos administrativos NORMATIVOS:',
  alternativas: [
    'decretos regulamentares, regimentos, instruções normativas e resoluções.',
    'licenças, autorizações, permissões e admissões.',
    'certidões, atestados e pareceres.',
    'multas, interdições e apreensões.',
    'portarias de nomeação e de exoneração individual.'
  ],
  correta: 0,
  explicacao: 'Os atos normativos têm conteúdo geral e abstrato e alcançam todos os que se enquadrem na situação descrita — decretos regulamentares, regimentos, instruções normativas e resoluções. Licenças e autorizações são atos NEGOCIAIS; certidões, atestados e pareceres são ENUNCIATIVOS; multas e interdições são punitivos ou de polícia; e portaria de nomeação é ato individual, não normativo.',
  referencia: 'Anexo II — Ato administrativo: classificação e espécies'
},
{
  id: 'GCM-061',
  bloco: 'Noções de Direito Administrativo', assunto: 'Ato administrativo: classificação e espécies', dificuldade: 'dificil',
  enunciado: 'Sobre a distinção entre licença, autorização e permissão, assinale a alternativa correta.',
  alternativas: [
    'A licença é ato discricionário e precário, revogável a qualquer tempo sem indenização.',
    'A licença é ato vinculado e definitivo, ao passo que autorização e permissão são discricionárias e precárias.',
    'A autorização é ato vinculado, e a licença, discricionária.',
    'Permissão e licença são expressões sinônimas, distinguindo-se apenas pela nomenclatura adotada em cada ente.',
    'A autorização gera direito adquirido em favor do particular beneficiado.'
  ],
  correta: 1,
  explicacao: 'A licença é vinculada e definitiva: preenchidos os requisitos legais, o particular tem direito a obtê-la, e ela não se revoga por mera conveniência. Autorização e permissão são discricionárias e precárias, podendo ser revogadas sem indenização quando o interesse público o exigir — e por isso não geram direito adquirido. Trocar licença por autorização é o erro mais frequente do tema.',
  referencia: 'Anexo II — Ato administrativo: classificação e espécies'
},
{
  id: 'GCM-062',
  bloco: 'Noções de Direito Administrativo', assunto: 'Ato administrativo: classificação e espécies', dificuldade: 'media',
  enunciado: 'Quanto à formação da vontade, o ato administrativo que depende da manifestação de dois ou mais órgãos, cujas vontades se fundem para formar um único ato, classifica-se como ato',
  alternativas: [
    'simples.',
    'complexo.',
    'composto.',
    'enunciativo.',
    'precário.'
  ],
  correta: 1,
  explicacao: 'No ato COMPLEXO as vontades de órgãos distintos se fundem para formar um único ato — como na nomeação de dirigente que depende de indicação do Executivo e aprovação do Legislativo. No ato COMPOSTO há um ato principal e outro acessório que apenas o ratifica ou aprova; e o ato simples decorre da manifestação de um único órgão.',
  referencia: 'Anexo II — Ato administrativo: classificação e espécies'
},

/* ------ Invalidação, anulação, revogação e prescrição — 4 ---------------- */
{
  id: 'GCM-063',
  bloco: 'Noções de Direito Administrativo', assunto: 'Invalidação, anulação, revogação e prescrição', dificuldade: 'media',
  enunciado: 'Sobre a revogação do ato administrativo, assinale a alternativa correta.',
  alternativas: [
    'Incide sobre ato ilegal e produz efeitos retroativos à data de sua prática.',
    'Incide sobre ato válido, por razões de conveniência e oportunidade, produzindo efeitos apenas para o futuro.',
    'Pode ser realizada pelo Poder Judiciário em relação a atos do Poder Executivo, no exercício da função jurisdicional.',
    'Alcança livremente os atos que já exauriram seus efeitos.',
    'Independe da competência do órgão que praticou o ato revogado.'
  ],
  correta: 1,
  explicacao: 'A revogação pressupõe ato VÁLIDO que se tornou inconveniente ou inoportuno, e opera ex nunc, preservando os efeitos já produzidos. Ato ilegal se anula, não se revoga. E o Judiciário só revoga os próprios atos administrativos: sobre os atos do Executivo ele exerce controle de legalidade, podendo anulá-los, jamais revogá-los por conveniência.',
  referencia: 'Súmula 473 do STF'
},
{
  id: 'GCM-064',
  bloco: 'Noções de Direito Administrativo', assunto: 'Invalidação, anulação, revogação e prescrição', dificuldade: 'dificil',
  enunciado: 'Assinale a alternativa que apresenta ato administrativo INSUSCETÍVEL de revogação.',
  alternativas: [
    'A autorização de uso de bem público, concedida a título precário.',
    'O ato vinculado, que não comporta juízo de conveniência e oportunidade.',
    'A permissão de uso de área pública para realização de feira temporária.',
    'A designação de servidor para o exercício de função de confiança.',
    'A autorização para realização de evento em via pública municipal.'
  ],
  correta: 1,
  explicacao: 'Não se revogam atos vinculados, porque neles não há margem de conveniência a reavaliar — tampouco atos que já exauriram efeitos, os que geraram direito adquirido e os meros atos administrativos. Autorizações, permissões e designações de confiança são precárias ou discricionárias e, por isso, plenamente revogáveis.',
  referencia: 'Anexo II — Invalidação, anulação, revogação e prescrição'
},
{
  id: 'GCM-065',
  bloco: 'Noções de Direito Administrativo', assunto: 'Invalidação, anulação, revogação e prescrição', dificuldade: 'dificil',
  enunciado: 'Nos termos do art. 54 da Lei nº 9.784/1999, o direito da Administração de anular atos administrativos de que decorram efeitos favoráveis aos destinatários decai em',
  alternativas: [
    'dois anos, contados da data em que foram praticados.',
    'cinco anos, contados da data em que foram praticados, salvo comprovada má-fé do beneficiário.',
    'dez anos, em qualquer hipótese.',
    'três anos, contados da ciência do interessado.',
    'prazo indeterminado, por se tratar de ato nulo de pleno direito.'
  ],
  correta: 1,
  explicacao: 'O prazo decadencial é de cinco anos contados da prática do ato, e só se aplica aos atos que gerem efeitos FAVORÁVEIS ao destinatário. A ressalva é decisiva: comprovada a má-fé do beneficiário, não há decadência, e a Administração pode anular a qualquer tempo. Afirmar prazo indeterminado como regra geral ignora a segurança jurídica que o dispositivo protege.',
  referencia: 'Lei 9.784/1999, art. 54'
},
{
  id: 'GCM-066',
  bloco: 'Noções de Direito Administrativo', assunto: 'Invalidação, anulação, revogação e prescrição', dificuldade: 'media',
  enunciado: 'A convalidação do ato administrativo, prevista no art. 55 da Lei nº 9.784/1999, é possível quando',
  alternativas: [
    'o vício recair sobre a finalidade do ato praticado.',
    'os defeitos forem sanáveis e a convalidação não acarretar lesão ao interesse público nem prejuízo a terceiros.',
    'o objeto do ato for ilícito, desde que haja interesse da Administração.',
    'o vício alcançar competência exclusiva de outra autoridade.',
    'o ato tiver sido praticado com desvio de poder.'
  ],
  correta: 1,
  explicacao: 'A lei admite a convalidação de vícios SANÁVEIS, desde que não haja lesão ao interesse público nem prejuízo a terceiros — tipicamente vícios de forma e de competência não exclusiva. Já os vícios de finalidade, de objeto ilícito e a competência exclusiva são insanáveis: nesses casos só resta a anulação, e é essa fronteira que a questão cobra.',
  referencia: 'Lei 9.784/1999, art. 55'
},

/* --------- Crimes contra a pessoa (arts. 121 a 154 do CP) — 10 ---------- */
{
  id: 'GCM-067',
  bloco: 'Noções de Direito Penal', assunto: 'Crimes contra a pessoa (arts. 121 a 154)', dificuldade: 'facil',
  enunciado: 'O crime de homicídio simples, previsto no art. 121, caput, do Código Penal, é punido com pena de',
  alternativas: [
    'detenção, de 1 a 4 anos.',
    'reclusão, de 6 a 20 anos.',
    'reclusão, de 12 a 30 anos.',
    'reclusão, de 20 a 40 anos.',
    'detenção, de 2 a 8 anos.'
  ],
  correta: 1,
  explicacao: 'O homicídio simples é punido com reclusão de 6 a 20 anos. A pena de 12 a 30 anos corresponde ao homicídio QUALIFICADO, do § 2º, e a de 20 a 40 anos é a do feminicídio, hoje crime autônomo do art. 121-A, com redação dada pela Lei 14.994/2024. Guardar esses três patamares separados resolve boa parte das questões sobre o artigo.',
  referencia: 'CP, art. 121, caput e § 2º'
},
{
  id: 'GCM-068',
  bloco: 'Noções de Direito Penal', assunto: 'Crimes contra a pessoa (arts. 121 a 154)', dificuldade: 'dificil',
  enunciado: 'Após a entrada em vigor da Lei nº 14.994/2024, o feminicídio passou a ser previsto no Código Penal',
  alternativas: [
    'como qualificadora do homicídio, no art. 121, § 2º, VI, com pena de reclusão de 12 a 30 anos.',
    'como crime autônomo, no art. 121-A, com pena de reclusão de 20 a 40 anos.',
    'como causa de aumento de pena aplicável ao homicídio simples.',
    'como crime de menor potencial ofensivo, de competência do juizado especial criminal.',
    'como circunstância agravante genérica do art. 61 do Código Penal.'
  ],
  correta: 1,
  explicacao: 'A Lei 14.994/2024 retirou o feminicídio do rol de qualificadoras e o transformou em tipo AUTÔNOMO, no art. 121-A: matar mulher por razões da condição do sexo feminino, com reclusão de 20 a 40 anos. O crime também foi incluído no rol dos hediondos. A primeira alternativa reproduz a redação ANTERIOR, vigente entre 2015 e 2024 — e é exatamente por isso que material desatualizado leva o candidato ao erro.',
  referencia: 'CP, art. 121-A (Lei 14.994/2024); Lei 8.072/1990'
},
{
  id: 'GCM-069',
  bloco: 'Noções de Direito Penal', assunto: 'Crimes contra a pessoa (arts. 121 a 154)', dificuldade: 'media',
  enunciado: 'Analise os itens a seguir e assinale aqueles que caracterizam lesão corporal de natureza GRAVE, nos termos do art. 129, § 1º, do Código Penal:<br><br>I – Incapacidade para as ocupações habituais por mais de trinta dias.<br>II – Perigo de vida.<br>III – Debilidade permanente de membro, sentido ou função.<br>IV – Incapacidade permanente para o trabalho.<br><br>Assinale a alternativa correta:',
  alternativas: [
    'Apenas os itens I e II estão corretos.',
    'Apenas os itens I, II e III estão corretos.',
    'Apenas os itens III e IV estão corretos.',
    'Os itens I, II, III e IV estão corretos.',
    'Apenas o item IV está correto.'
  ],
  correta: 1,
  explicacao: 'Os itens I, II e III integram o § 1º, que define a lesão GRAVE, ao lado da aceleração de parto. O item IV — incapacidade PERMANENTE para o trabalho — pertence ao § 2º e caracteriza lesão GRAVÍSSIMA, ao lado de enfermidade incurável, perda ou inutilização de membro, sentido ou função, deformidade permanente e aborto. Distinguir os dois parágrafos é a cobrança mais frequente do artigo.',
  referencia: 'CP, art. 129, §§ 1º e 2º'
},
{
  id: 'GCM-070',
  bloco: 'Noções de Direito Penal', assunto: 'Crimes contra a pessoa (arts. 121 a 154)', dificuldade: 'media',
  enunciado: 'O crime de ameaça, previsto no art. 147 do Código Penal, consiste em ameaçar alguém, por palavra, escrito, gesto ou qualquer outro meio simbólico, de causar-lhe mal injusto e grave. Quanto à ação penal, esse crime',
  alternativas: [
    'é de ação penal pública incondicionada.',
    'somente se procede mediante representação do ofendido.',
    'depende de queixa-crime oferecida pelo ofendido.',
    'é inafiançável e imprescritível.',
    'exige, para configurar-se, que a ameaça seja praticada com emprego de arma de fogo.'
  ],
  correta: 1,
  explicacao: 'O parágrafo único do art. 147 é expresso: somente se procede mediante representação. Trata-se de ação penal pública CONDICIONADA, e não incondicionada nem privada — a queixa-crime é instrumento da ação privada, que aqui não se aplica. O meio pode ser palavra, escrito, gesto ou qualquer outro meio simbólico, sem exigência de arma.',
  referencia: 'CP, art. 147 e parágrafo único'
},
{
  id: 'GCM-071',
  bloco: 'Noções de Direito Penal', assunto: 'Crimes contra a pessoa (arts. 121 a 154)', dificuldade: 'dificil',
  enunciado: 'Um indivíduo, mediante grave ameaça, obriga outra pessoa a não ingressar em estabelecimento comercial aberto ao público, sem qualquer intuito de obter vantagem econômica. A conduta configura o crime de',
  alternativas: [
    'roubo, pois houve emprego de grave ameaça.',
    'constrangimento ilegal, pois a vítima foi obrigada a não fazer o que a lei permite.',
    'extorsão, pois houve constrangimento mediante grave ameaça.',
    'ameaça, pois o agente prometeu mal injusto e grave.',
    'exercício arbitrário das próprias razões.'
  ],
  correta: 1,
  explicacao: 'O art. 146 protege a liberdade de autodeterminação: constranger alguém a não fazer o que a lei permite ou a fazer o que ela não manda. A finalidade é o que separa os tipos — se houvesse intuito de vantagem econômica indevida, seria extorsão, do art. 158; se houvesse subtração de coisa alheia móvel, seria roubo, do art. 157. A conduta-meio é parecida nos três, mas o fim do agente decide o enquadramento.',
  referencia: 'CP, arts. 146, 157 e 158'
},
{
  id: 'GCM-072',
  bloco: 'Noções de Direito Penal', assunto: 'Crimes contra a pessoa (arts. 121 a 154)', dificuldade: 'media',
  enunciado: 'Durante uma discussão em via pública, um indivíduo chama outro de "incompetente e imprestável", sem lhe atribuir fato determinado. A conduta caracteriza, em tese, o crime de',
  alternativas: [
    'calúnia, pois houve imputação falsa de fato definido como crime.',
    'difamação, pois houve imputação de fato ofensivo à reputação.',
    'injúria, pois houve ofensa à dignidade ou ao decoro, sem atribuição de fato determinado.',
    'denunciação caluniosa, pois a ofensa se deu publicamente.',
    'constrangimento ilegal, pois houve violência moral.'
  ],
  correta: 2,
  explicacao: 'A injúria, do art. 140, atinge a honra subjetiva: ofende a dignidade ou o decoro sem atribuir fato determinado — é o xingamento puro. Imputar falsamente fato definido como crime é calúnia, do art. 138; imputar fato ofensivo à reputação é difamação, do art. 139. A chave para separar os três é perguntar se houve atribuição de um FATO e se esse fato é criminoso.',
  referencia: 'CP, arts. 138 a 140'
},
{
  id: 'GCM-073',
  bloco: 'Noções de Direito Penal', assunto: 'Crimes contra a pessoa (arts. 121 a 154)', dificuldade: 'media',
  enunciado: 'O crime de omissão de socorro, previsto no art. 135 do Código Penal, configura-se quando o agente deixa de prestar assistência, quando possível fazê-lo SEM RISCO PESSOAL, a',
  alternativas: [
    'criança abandonada ou extraviada, pessoa inválida ou ferida, ao desamparo ou em grave e iminente perigo, ou não pede, nesses casos, o socorro da autoridade pública.',
    'qualquer pessoa que solicite auxílio, ainda que inexistente situação de perigo.',
    'pessoa em perigo, exclusivamente quando o agente for servidor público.',
    'vítima de crime patrimonial, apenas.',
    'pessoa em perigo, ainda que a assistência implique risco de vida ao próprio agente.'
  ],
  correta: 0,
  explicacao: 'O tipo descreve com precisão as vítimas — criança abandonada ou extraviada, pessoa inválida ou ferida, ao desamparo ou em grave e iminente perigo — e prevê conduta alternativa: quem não pode socorrer diretamente deve ao menos pedir socorro à autoridade pública. A ressalva "sem risco pessoal" é essencial, pois a lei não obriga ninguém a se sacrificar, e a última alternativa erra justamente ao suprimi-la.',
  referencia: 'CP, art. 135'
},
{
  id: 'GCM-074',
  bloco: 'Noções de Direito Penal', assunto: 'Crimes contra a pessoa (arts. 121 a 154)', dificuldade: 'dificil',
  enunciado: 'Nos termos do art. 150, § 3º, do Código Penal, NÃO constitui crime de violação de domicílio a entrada ou permanência em casa alheia quando',
  alternativas: [
    'ocorrer durante a noite, sem consentimento do morador, para averiguar mera suspeita.',
    'ocorrer durante o dia com ordem judicial, ou a qualquer hora em caso de flagrante delito, desastre ou para prestar socorro.',
    'houver convite de vizinho, ainda que sem autorização do morador.',
    'tiver por objetivo recuperar objeto que o agente alegue lhe pertencer.',
    'houver autorização verbal de autoridade policial de plantão.'
  ],
  correta: 1,
  explicacao: 'O § 3º reproduz a lógica do art. 5º, XI, da Constituição: não há crime quando a entrada ocorre durante o dia por determinação judicial, ou a qualquer hora em caso de flagrante delito, desastre ou para prestar socorro. Autorização verbal de autoridade policial e mera suspeita não autorizam o ingresso — e é exatamente aí que o agente público pode passar a responder pelo crime.',
  referencia: 'CP, art. 150, § 3º; CF, art. 5º, XI'
},
{
  id: 'GCM-075',
  bloco: 'Noções de Direito Penal', assunto: 'Crimes contra a pessoa (arts. 121 a 154)', dificuldade: 'media',
  enunciado: 'Um guarda municipal divulga a terceiros, sem justa causa, o conteúdo de documento pessoal a que teve acesso em razão da função, causando dano ao titular da informação. A conduta amolda-se ao crime de',
  alternativas: [
    'violação do segredo profissional.',
    'prevaricação.',
    'condescendência criminosa.',
    'advocacia administrativa.',
    'exercício arbitrário das próprias razões.'
  ],
  correta: 0,
  explicacao: 'O art. 154 pune quem revela, sem justa causa, segredo de que teve ciência em razão de função, ministério, ofício ou profissão, quando a revelação possa produzir dano a outrem. Prevaricação, condescendência criminosa e advocacia administrativa são crimes funcionais dos arts. 319, 320 e 321, que exigem condutas diversas — retardar ato de ofício por interesse pessoal, deixar de punir subordinado e patrocinar interesse privado perante a Administração.',
  referencia: 'CP, art. 154'
},
{
  id: 'GCM-076',
  bloco: 'Noções de Direito Penal', assunto: 'Crimes contra a pessoa (arts. 121 a 154)', dificuldade: 'media',
  enunciado: 'A lesão corporal praticada contra ascendente, descendente, irmão, cônjuge ou companheiro, ou prevalecendo-se o agente das relações domésticas, de coabitação ou de hospitalidade, configura',
  alternativas: [
    'lesão corporal de natureza gravíssima, do art. 129, § 2º.',
    'lesão corporal em contexto de violência doméstica e familiar, do art. 129, § 9º, do Código Penal.',
    'a contravenção penal de vias de fato.',
    'o crime de maus-tratos, do art. 136 do Código Penal.',
    'o crime de ameaça, do art. 147 do Código Penal.'
  ],
  correta: 1,
  explicacao: 'O § 9º do art. 129 tipifica a lesão corporal praticada no contexto doméstico e familiar, com pena própria de detenção de 3 meses a 3 anos. Maus-tratos, do art. 136, exige a exposição a perigo de quem está sob autoridade, guarda ou vigilância do agente, para fim de educação, tratamento ou custódia — conduta distinta. Vias de fato é contravenção que pressupõe justamente a ausência de lesão.',
  referencia: 'CP, art. 129, § 9º'
},

/* ------- Crimes contra o patrimônio (arts. 155 a 183 do CP) — 9 --------- */
{
  id: 'GCM-077',
  bloco: 'Noções de Direito Penal', assunto: 'Crimes contra o patrimônio (arts. 155 a 183)', dificuldade: 'facil',
  enunciado: 'Leia o trecho a seguir: <i>"Subtrair, para si ou para outrem, coisa alheia móvel."</i><br><br>O trecho corresponde ao tipo penal de',
  alternativas: [
    'furto, punido com reclusão de 1 a 4 anos e multa.',
    'roubo, punido com reclusão de 4 a 10 anos e multa.',
    'extorsão, punida com reclusão de 4 a 10 anos e multa.',
    'apropriação indébita, punida com reclusão de 1 a 4 anos e multa.',
    'estelionato, punido com reclusão de 1 a 5 anos e multa.'
  ],
  correta: 0,
  explicacao: 'O furto é a subtração de coisa alheia móvel SEM violência ou grave ameaça à pessoa, punido com reclusão de 1 a 4 anos e multa. Havendo violência ou grave ameaça, o crime passa a ser roubo, do art. 157. Apropriar-se de coisa que já se detém legitimamente é apropriação indébita, e induzir a erro mediante artifício é estelionato.',
  referencia: 'CP, art. 155, caput'
},
{
  id: 'GCM-078',
  bloco: 'Noções de Direito Penal', assunto: 'Crimes contra o patrimônio (arts. 155 a 183)', dificuldade: 'media',
  enunciado: 'Um agente subtrai o celular de uma pessoa e, ao ser percebido, emprega violência contra a vítima para assegurar a detenção do objeto subtraído. A conduta configura',
  alternativas: [
    'furto simples, pois a subtração ocorreu sem violência.',
    'roubo impróprio, pois a violência foi empregada logo depois da subtração para assegurar a detenção da coisa.',
    'extorsão, pois houve emprego de violência contra a pessoa.',
    'apropriação indébita, pois o agente já detinha a coisa quando usou a violência.',
    'receptação, pois o agente manteve consigo bem de origem ilícita.'
  ],
  correta: 1,
  explicacao: 'O roubo impróprio, do § 1º do art. 157, ocorre quando a violência ou a grave ameaça é empregada LOGO DEPOIS da subtração, para assegurar a impunidade do crime ou a detenção da coisa. No roubo próprio a violência antecede ou acompanha a subtração. Em ambos a pena é a mesma: reclusão de 4 a 10 anos e multa — e é por isso que a resposta não pode ser furto simples.',
  referencia: 'CP, art. 157, caput e § 1º'
},
{
  id: 'GCM-079',
  bloco: 'Noções de Direito Penal', assunto: 'Crimes contra o patrimônio (arts. 155 a 183)', dificuldade: 'dificil',
  enunciado: 'Se da violência empregada na prática do roubo resulta a morte da vítima, o crime é punido com reclusão de',
  alternativas: [
    '6 a 20 anos.',
    '7 a 18 anos.',
    '12 a 30 anos.',
    '20 a 30 anos.',
    '20 a 40 anos.'
  ],
  correta: 3,
  explicacao: 'O art. 157, § 3º, II, comina reclusão de 20 a 30 anos e multa ao latrocínio — roubo com resultado morte —, crime hediondo. A pena de 7 a 18 anos é a do inciso I, quando da violência resulta lesão corporal grave; 12 a 30 anos é a do homicídio qualificado; e 20 a 40 anos, a do feminicídio do art. 121-A. Registre-se ainda que o latrocínio é julgado pelo juiz singular, e não pelo Tribunal do Júri, conforme a Súmula 603 do STF.',
  referencia: 'CP, art. 157, § 3º, I e II; Súmula 603 do STF'
},
{
  id: 'GCM-080',
  bloco: 'Noções de Direito Penal', assunto: 'Crimes contra o patrimônio (arts. 155 a 183)', dificuldade: 'media',
  enunciado: 'Constranger alguém, mediante violência ou grave ameaça, com o intuito de obter para si ou para outrem indevida vantagem econômica, a fazer, tolerar que se faça ou deixar de fazer alguma coisa, configura o crime de',
  alternativas: [
    'roubo.',
    'extorsão.',
    'furto qualificado.',
    'estelionato.',
    'constrangimento ilegal.'
  ],
  correta: 1,
  explicacao: 'A extorsão, do art. 158, distingue-se do roubo porque nela a vítima COLABORA: é ela quem faz, tolera ou deixa de fazer algo, e essa conduta é imprescindível para a obtenção da vantagem. No roubo, o agente subtrai diretamente, sem depender do comportamento da vítima. E no constrangimento ilegal falta justamente a finalidade de vantagem econômica indevida.',
  referencia: 'CP, art. 158, caput'
},
{
  id: 'GCM-081',
  bloco: 'Noções de Direito Penal', assunto: 'Crimes contra o patrimônio (arts. 155 a 183)', dificuldade: 'dificil',
  enunciado: 'Após a Lei nº 13.964/2019 (Pacote Anticrime), o crime de estelionato, em regra,',
  alternativas: [
    'passou a ser de ação penal pública incondicionada em todas as hipóteses.',
    'somente se procede mediante representação do ofendido, ressalvadas as hipóteses legais.',
    'passou a depender de queixa-crime oferecida pelo ofendido.',
    'tornou-se crime de menor potencial ofensivo.',
    'deixou de ser punível quando praticado por meio eletrônico.'
  ],
  correta: 1,
  explicacao: 'O § 5º do art. 171, incluído pelo Pacote Anticrime, tornou o estelionato crime de ação penal pública CONDICIONADA à representação. As exceções, em que a ação segue incondicionada, alcançam a vítima que seja a Administração Pública, criança ou adolescente, pessoa com deficiência mental e maior de 70 anos. Queixa-crime é instrumento da ação penal privada, que não se aplica ao tipo.',
  referencia: 'CP, art. 171, § 5º (Lei 13.964/2019)'
},
{
  id: 'GCM-082',
  bloco: 'Noções de Direito Penal', assunto: 'Crimes contra o patrimônio (arts. 155 a 183)', dificuldade: 'media',
  enunciado: 'Nos termos do art. 171, § 2º-A, do Código Penal, incluído pela Lei nº 14.155/2021, a fraude cometida com a utilização de informações fornecidas pela vítima ou por terceiro induzido a erro por meio de redes sociais, contatos telefônicos ou correio eletrônico fraudulento é punida com reclusão de',
  alternativas: [
    '1 a 5 anos e multa.',
    '2 a 6 anos e multa.',
    '4 a 8 anos e multa.',
    '6 a 12 anos e multa.',
    '8 a 15 anos e multa.'
  ],
  correta: 2,
  explicacao: 'A pena do estelionato por fraude eletrônica é de reclusão de 4 a 8 anos e multa, bem superior à do caput, que é de 1 a 5 anos — daí ser esta a distratora mais forte. O § 2º-B ainda prevê aumento de um terço a dois terços se o crime é praticado mediante a utilização de servidor mantido fora do território nacional.',
  referencia: 'CP, art. 171, §§ 2º-A e 2º-B (Lei 14.155/2021)'
},
{
  id: 'GCM-083',
  bloco: 'Noções de Direito Penal', assunto: 'Crimes contra o patrimônio (arts. 155 a 183)', dificuldade: 'facil',
  enunciado: 'Adquirir, receber, transportar, conduzir ou ocultar, em proveito próprio ou alheio, coisa que SABE ser produto de crime configura',
  alternativas: [
    'furto.',
    'receptação dolosa.',
    'favorecimento pessoal.',
    'apropriação indébita.',
    'corrupção passiva.'
  ],
  correta: 1,
  explicacao: 'É a receptação dolosa do art. 180, que pressupõe o conhecimento da origem criminosa da coisa. Quando o agente apenas DEVE presumir essa origem, pela natureza do bem ou pela desproporção do preço, configura-se a receptação culposa do § 3º, com pena bem menor. O favorecimento pessoal, do art. 348, protege a pessoa do criminoso, e não o proveito da coisa.',
  referencia: 'CP, art. 180, caput e § 3º'
},
{
  id: 'GCM-084',
  bloco: 'Noções de Direito Penal', assunto: 'Crimes contra o patrimônio (arts. 155 a 183)', dificuldade: 'media',
  enunciado: 'Um particular destrói o mobiliário de uma praça pertencente ao Município. A conduta configura',
  alternativas: [
    'dano simples, de ação penal privada.',
    'dano qualificado, previsto no parágrafo único do art. 163 do Código Penal.',
    'peculato, por atingir bem sob administração do Poder Público.',
    'apropriação indébita de bem público.',
    'fato atípico, por ausência de vítima determinada.'
  ],
  correta: 1,
  explicacao: 'O parágrafo único do art. 163 qualifica o dano quando praticado, entre outras hipóteses, contra o patrimônio da União, dos Estados, dos Municípios, de empresa concessionária de serviços públicos ou de sociedade de economia mista. Peculato não cabe porque exige que o agente seja funcionário público e tenha a posse do bem em razão do cargo — o que não ocorre com o particular.',
  referencia: 'CP, art. 163, parágrafo único'
},
{
  id: 'GCM-085',
  bloco: 'Noções de Direito Penal', assunto: 'Crimes contra o patrimônio (arts. 155 a 183)', dificuldade: 'dificil',
  enunciado: 'A imunidade penal que isenta de pena quem comete crime patrimonial em prejuízo do cônjuge, na constância da sociedade conjugal, ou de ascendente ou descendente, NÃO se aplica',
  alternativas: [
    'quando o crime é praticado sem violência ou grave ameaça à pessoa.',
    'quando o crime é praticado com violência ou grave ameaça, ao estranho que participa do crime, ou se a vítima tem idade igual ou superior a 60 anos.',
    'aos crimes de furto, em qualquer hipótese.',
    'quando o valor do prejuízo for inferior a um salário mínimo.',
    'somente quando houver reincidência específica do agente.'
  ],
  correta: 1,
  explicacao: 'O art. 183 afasta as escusas absolutórias em três situações: crime cometido com violência ou grave ameaça à pessoa, participação de estranho no crime e vítima com 60 anos ou mais. A primeira alternativa inverte o dispositivo — é precisamente a AUSÊNCIA de violência que viabiliza a imunidade, e não o contrário.',
  referencia: 'CP, arts. 181 a 183'
},

/* ------------------- Crimes contra a fé pública — 4 -------------------- */
{
  id: 'GCM-086',
  bloco: 'Noções de Direito Penal', assunto: 'Crimes contra a fé pública', dificuldade: 'media',
  enunciado: 'Falsificar, no todo ou em parte, documento público, ou alterar documento público verdadeiro, é punido, nos termos do art. 297 do Código Penal, com reclusão de',
  alternativas: [
    '1 a 3 anos e multa.',
    '1 a 5 anos e multa.',
    '2 a 6 anos e multa.',
    '3 a 8 anos e multa.',
    '4 a 10 anos e multa.'
  ],
  correta: 2,
  explicacao: 'A falsificação de documento público é punida com reclusão de 2 a 6 anos e multa; a de documento particular, do art. 298, com reclusão de 1 a 5 anos e multa — daí ser esta a distratora mais forte. A pena maior se justifica pela fé pública qualificada do documento oficial. Equiparam-se a documento público, para fins penais, o emanado de entidade paraestatal e o título ao portador transmissível por endosso.',
  referencia: 'CP, arts. 297 e 298'
},
{
  id: 'GCM-087',
  bloco: 'Noções de Direito Penal', assunto: 'Crimes contra a fé pública', dificuldade: 'dificil',
  enunciado: 'Um servidor insere declaração falsa em documento público que ele próprio tinha competência para emitir, sendo o documento autêntico quanto à forma. A conduta caracteriza',
  alternativas: [
    'falsidade material, pois houve adulteração do suporte documental.',
    'falsidade ideológica, pois o documento é formalmente verdadeiro, mas o seu conteúdo é falso.',
    'uso de documento falso, do art. 304 do Código Penal.',
    'estelionato, pois houve emprego de artifício para induzir alguém a erro.',
    'fato atípico, uma vez que o servidor era competente para emitir o documento.'
  ],
  correta: 1,
  explicacao: 'Na falsidade ideológica, do art. 299, o documento é autêntico na forma — elaborado por quem tinha competência para tanto —, mas contém declaração falsa ou omite o que dele deveria constar. Na falsidade material há adulteração ou fabricação do próprio documento. E fazer uso de documento falso produzido por terceiro configura o crime autônomo do art. 304.',
  referencia: 'CP, arts. 297 a 299 e 304'
},
{
  id: 'GCM-088',
  bloco: 'Noções de Direito Penal', assunto: 'Crimes contra a fé pública', dificuldade: 'media',
  enunciado: 'Fazer uso de qualquer dos papéis falsificados ou alterados a que se referem os arts. 297 a 302 do Código Penal sujeita o agente',
  alternativas: [
    'apenas à pena de multa, por se tratar de conduta acessória.',
    'às mesmas penas cominadas à falsificação ou à alteração.',
    'à pena da falsificação reduzida de metade.',
    'a nenhuma pena, caso não tenha sido ele o autor da falsificação.',
    'à pena de detenção de 15 dias a 6 meses.'
  ],
  correta: 1,
  explicacao: 'O art. 304 comina ao usuário do documento falso as MESMAS penas do crime de falsificação correspondente. Quem usa documento público falso responde, portanto, nos limites do art. 297 — reclusão de 2 a 6 anos e multa —, ainda que não tenha participado da falsificação, o que afasta a alternativa que o isentaria.',
  referencia: 'CP, art. 304'
},
{
  id: 'GCM-089',
  bloco: 'Noções de Direito Penal', assunto: 'Crimes contra a fé pública', dificuldade: 'media',
  enunciado: 'Sobre o crime de falsa identidade, previsto no art. 307 do Código Penal, é correto afirmar que',
  alternativas: [
    'aplica-se sempre, ainda que o fato constitua elemento de crime mais grave.',
    'tem caráter subsidiário, aplicando-se somente se o fato não constituir elemento de crime mais grave.',
    'somente se configura quando praticado contra funcionário público em serviço.',
    'exige, para sua configuração, a apresentação de documento falsificado.',
    'aplica-se apenas no curso de processos judiciais em andamento.'
  ],
  correta: 1,
  explicacao: 'O art. 307 é expressamente subsidiário: só incide "se o fato não constitui elemento de crime mais grave". Ele pune a atribuição VERBAL de falsa identidade — havendo apresentação de documento falso, o crime passa a ser o do art. 304. O STF já firmou, em repercussão geral, que invocar autodefesa não afasta a tipicidade da falsa identidade.',
  referencia: 'CP, art. 307'
},

/* ---- Crimes praticados por funcionário público (arts. 312 a 327) — 5 --- */
{
  id: 'GCM-090',
  bloco: 'Noções de Direito Penal', assunto: 'Crimes praticados por funcionário público (arts. 312 a 327)', dificuldade: 'facil',
  enunciado: 'Apropriar-se o funcionário público de dinheiro, valor ou qualquer outro bem móvel, público ou particular, de que tem a posse em razão do cargo, ou desviá-lo em proveito próprio ou alheio, configura o crime de',
  alternativas: [
    'concussão.',
    'peculato.',
    'corrupção passiva.',
    'prevaricação.',
    'advocacia administrativa.'
  ],
  correta: 1,
  explicacao: 'É o peculato do art. 312, punido com reclusão de 2 a 12 anos e multa. O elemento decisivo é a posse do bem EM RAZÃO DO CARGO. Na concussão o funcionário EXIGE vantagem indevida; na corrupção passiva ele SOLICITA, RECEBE ou ACEITA promessa; e na prevaricação retarda ou deixa de praticar ato de ofício para satisfazer interesse ou sentimento pessoal.',
  referencia: 'CP, art. 312'
},
{
  id: 'GCM-091',
  bloco: 'Noções de Direito Penal', assunto: 'Crimes praticados por funcionário público (arts. 312 a 327)', dificuldade: 'dificil',
  enunciado: 'O crime de concussão — exigir, para si ou para outrem, direta ou indiretamente, ainda que fora da função ou antes de assumi-la, mas em razão dela, vantagem indevida — é punido, após a Lei nº 13.964/2019, com reclusão de',
  alternativas: [
    '1 a 4 anos e multa.',
    '2 a 8 anos e multa.',
    '2 a 12 anos e multa.',
    '3 a 8 anos e multa.',
    '4 a 12 anos e multa.'
  ],
  correta: 2,
  explicacao: 'O Pacote Anticrime elevou a pena máxima da concussão de 8 para 12 anos: hoje é reclusão de 2 a 12 anos e multa, a mesma do peculato e da corrupção passiva. A alternativa de 2 a 8 anos reproduz exatamente a redação anterior a 2019 — erro típico de quem estuda por material desatualizado.',
  referencia: 'CP, art. 316, caput (Lei 13.964/2019)'
},
{
  id: 'GCM-092',
  bloco: 'Noções de Direito Penal', assunto: 'Crimes praticados por funcionário público (arts. 312 a 327)', dificuldade: 'media',
  enunciado: 'A diferença essencial entre concussão e corrupção passiva está em que, na concussão, o funcionário público',
  alternativas: [
    'solicita ou recebe vantagem indevida, contando com a adesão do particular.',
    'exige a vantagem indevida, impondo-se sobre o particular, que figura como vítima.',
    'apropria-se de bem de que tem a posse em razão do cargo.',
    'retarda ato de ofício para satisfazer interesse pessoal.',
    'patrocina interesse privado perante a Administração Pública.'
  ],
  correta: 1,
  explicacao: 'O verbo é o que separa os tipos: na concussão o funcionário EXIGE, e o particular figura como vítima do constrangimento; na corrupção passiva ele SOLICITA, RECEBE ou ACEITA promessa, e o particular que adere responde por corrupção ativa. Apropriar-se é peculato; retardar ato de ofício é prevaricação; e patrocinar interesse privado é advocacia administrativa.',
  referencia: 'CP, arts. 316 e 317'
},
{
  id: 'GCM-093',
  bloco: 'Noções de Direito Penal', assunto: 'Crimes praticados por funcionário público (arts. 312 a 327)', dificuldade: 'facil',
  enunciado: 'Retardar ou deixar de praticar, indevidamente, ato de ofício, ou praticá-lo contra disposição expressa de lei, para satisfazer interesse ou sentimento pessoal, configura o crime de',
  alternativas: [
    'prevaricação.',
    'corrupção passiva.',
    'condescendência criminosa.',
    'peculato culposo.',
    'violência arbitrária.'
  ],
  correta: 0,
  explicacao: 'É a prevaricação do art. 319, punida com detenção de 3 meses a 1 ano e multa. O elemento subjetivo é decisivo: o agente age para satisfazer interesse ou sentimento PESSOAL, e não em troca de vantagem — se houvesse vantagem, o crime seria corrupção passiva. Na condescendência criminosa, do art. 320, o funcionário deixa de responsabilizar subordinado por indulgência.',
  referencia: 'CP, art. 319'
},
{
  id: 'GCM-094',
  bloco: 'Noções de Direito Penal', assunto: 'Crimes praticados por funcionário público (arts. 312 a 327)', dificuldade: 'dificil',
  enunciado: 'Para os efeitos penais, considera-se funcionário público, nos termos do art. 327 do Código Penal,',
  alternativas: [
    'apenas o servidor efetivo aprovado em concurso público.',
    'quem, embora transitoriamente ou sem remuneração, exerce cargo, emprego ou função pública.',
    'somente o ocupante de cargo em comissão de livre nomeação.',
    'apenas o agente político investido por eleição direta.',
    'exclusivamente o servidor lotado na Administração direta.'
  ],
  correta: 1,
  explicacao: 'O conceito penal é propositalmente amplo e alcança quem exerce cargo, emprego ou função pública ainda que de forma TRANSITÓRIA ou SEM REMUNERAÇÃO — o que abrange mesários, jurados e estagiários. O § 1º equipara ainda quem trabalha em entidade paraestatal ou em empresa prestadora de serviço contratada para executar atividade típica da Administração.',
  referencia: 'CP, art. 327, caput e § 1º'
},

/* -- Crimes de particular contra a Administração (arts. 328 a 337-A) — 4 -- */
{
  id: 'GCM-095',
  bloco: 'Noções de Direito Penal', assunto: 'Crimes praticados por particular contra a Administração (arts. 328 a 337-A)', dificuldade: 'facil',
  enunciado: 'Durante o cumprimento de ordem legal, um indivíduo emprega violência contra o guarda municipal para impedir a execução do ato. A conduta configura o crime de',
  alternativas: [
    'desobediência.',
    'resistência.',
    'desacato.',
    'usurpação de função pública.',
    'constrangimento ilegal.'
  ],
  correta: 1,
  explicacao: 'A resistência, do art. 329, exige violência ou ameaça contra o funcionário competente para executar o ato. Sem violência ou ameaça, a simples recusa em cumprir ordem legal configura desobediência, do art. 330; e desacato, do art. 331, é ofender a dignidade ou o decoro do funcionário. Atenção a um detalhe que a banca cobra: a resistência pressupõe ato LEGAL — se o ato é ilegal, não há o crime.',
  referencia: 'CP, art. 329'
},
{
  id: 'GCM-096',
  bloco: 'Noções de Direito Penal', assunto: 'Crimes praticados por particular contra a Administração (arts. 328 a 337-A)', dificuldade: 'media',
  enunciado: 'Sobre o crime de desacato, previsto no art. 331 do Código Penal, assinale a alternativa correta.',
  alternativas: [
    'Foi descriminalizado pelo Supremo Tribunal Federal por incompatibilidade com a liberdade de expressão.',
    'Consiste em desacatar funcionário público no exercício da função ou em razão dela, e permanece tipificado, tendo sua constitucionalidade declarada na ADPF 496.',
    'Exige o emprego de violência física contra o funcionário para configurar-se.',
    'Somente se configura quando a vítima for autoridade policial em serviço.',
    'É crime de ação penal privada, dependendo de queixa do ofendido.'
  ],
  correta: 1,
  explicacao: 'Ao julgar a ADPF 496, em 2020, o STF declarou a constitucionalidade do art. 331: o desacato segue tipificado, punido com detenção de 6 meses a 2 anos ou multa. Ele não exige violência física — basta a ofensa à dignidade ou ao decoro — e alcança qualquer funcionário público no exercício da função ou em razão dela, não apenas policiais.',
  referencia: 'CP, art. 331; STF, ADPF 496 (2020)'
},
{
  id: 'GCM-097',
  bloco: 'Noções de Direito Penal', assunto: 'Crimes praticados por particular contra a Administração (arts. 328 a 337-A)', dificuldade: 'media',
  enunciado: 'Usurpar o exercício de função pública configura o crime do art. 328 do Código Penal, punido com detenção de 3 meses a 2 anos e multa. Se o agente AUFERE VANTAGEM do fato,',
  alternativas: [
    'a conduta torna-se atípica, por ausência de prejuízo à Administração.',
    'a pena passa a ser de reclusão, de 2 a 5 anos, e multa.',
    'a pena é reduzida à metade, por se tratar de circunstância atenuante.',
    'aplica-se somente a pena de multa, em dobro.',
    'o crime passa à competência do juizado especial criminal.'
  ],
  correta: 1,
  explicacao: 'O parágrafo único do art. 328 agrava a pena para reclusão de 2 a 5 anos e multa quando o agente aufere vantagem do fato. O tipo interessa diretamente à guarda municipal em sentido inverso: quem se apresenta como agente público sem sê-lo incide nesse crime, e a corporação frequentemente é a primeira a identificar a situação.',
  referencia: 'CP, art. 328, caput e parágrafo único'
},
{
  id: 'GCM-098',
  bloco: 'Noções de Direito Penal', assunto: 'Crimes praticados por particular contra a Administração (arts. 328 a 337-A)', dificuldade: 'media',
  enunciado: 'Um condutor autuado por infração de trânsito oferece dinheiro ao agente para que ele deixe de lavrar o auto. A conduta do condutor configura',
  alternativas: [
    'corrupção passiva, por envolver vantagem indevida ligada a ato de ofício.',
    'corrupção ativa, punida com reclusão de 2 a 12 anos e multa.',
    'concussão, pois houve oferta de vantagem em razão da função.',
    'tráfico de influência, por buscar interferir em ato administrativo.',
    'advocacia administrativa, por patrocinar interesse próprio perante a Administração.'
  ],
  correta: 1,
  explicacao: 'A corrupção ativa, do art. 333, é praticada pelo PARTICULAR que oferece ou promete vantagem indevida a funcionário público para determiná-lo a praticar, omitir ou retardar ato de ofício, e é punida com reclusão de 2 a 12 anos e multa. A corrupção passiva, do art. 317, é o lado do funcionário. Note um ponto fino: não existe corrupção ativa correspondente à concussão, porque quem cede a uma exigência do funcionário é vítima, e não coautor.',
  referencia: 'CP, arts. 317 e 333'
},

/* ------------- Sistema Nacional de Trânsito: composição — 4 ------------- */
{
  id: 'GCM-099',
  bloco: 'Legislação de trânsito', assunto: 'Sistema Nacional de Trânsito: composição', dificuldade: 'media',
  enunciado: 'Leia o trecho a seguir: <i>"Órgão máximo normativo e consultivo do Sistema Nacional de Trânsito, ao qual compete estabelecer as normas regulamentares do Código e as diretrizes da Política Nacional de Trânsito."</i><br><br>Assinale a alternativa que contém o órgão descrito.',
  alternativas: [
    'SENATRAN.',
    'CONTRAN.',
    'CETRAN.',
    'JARI.',
    'Polícia Rodoviária Federal.'
  ],
  correta: 1,
  explicacao: 'O CONTRAN é o órgão máximo NORMATIVO e consultivo do Sistema Nacional de Trânsito. A SENATRAN, que sucedeu o antigo DENATRAN, é o órgão máximo EXECUTIVO da União — executivo, não normativo, e é justamente aí que mora a pegadinha. O CETRAN é normativo e consultivo no âmbito estadual, e a JARI julga recursos contra penalidades aplicadas.',
  referencia: 'CTB, arts. 7º e 12'
},
{
  id: 'GCM-100',
  bloco: 'Legislação de trânsito', assunto: 'Sistema Nacional de Trânsito: composição', dificuldade: 'media',
  enunciado: 'Compete aos órgãos e entidades executivos de trânsito dos Municípios, nos termos do art. 24 do Código de Trânsito Brasileiro,',
  alternativas: [
    'estabelecer as normas regulamentares do Código de Trânsito Brasileiro.',
    'planejar, projetar, regulamentar e operar o trânsito de veículos, de pedestres e de animais, e executar a fiscalização de trânsito no âmbito de sua circunscrição.',
    'julgar os recursos interpostos contra as penalidades por ele aplicadas.',
    'expedir a Carteira Nacional de Habilitação em todo o território nacional.',
    'fiscalizar o trânsito nas rodovias federais que cortem o Município.'
  ],
  correta: 1,
  explicacao: 'O art. 24 confere ao Município o planejamento, a projeção, a regulamentação e a operação do trânsito, além da fiscalização e da autuação por infrações de circulação, estacionamento e parada, sempre no âmbito de sua circunscrição. Estabelecer normas gerais é do CONTRAN; julgar recursos é da JARI; e a fiscalização nas rodovias federais cabe à Polícia Rodoviária Federal.',
  referencia: 'CTB, art. 24'
},
{
  id: 'GCM-101',
  bloco: 'Legislação de trânsito', assunto: 'Sistema Nacional de Trânsito: composição', dificuldade: 'media',
  enunciado: 'A guarda municipal pode exercer a fiscalização de trânsito no território do Município quando',
  alternativas: [
    'houver simples determinação do comandante da corporação, no exercício do poder hierárquico.',
    'o Município integrar o Sistema Nacional de Trânsito e o guarda for designado agente da autoridade de trânsito, na forma do CTB.',
    'houver convênio celebrado com a Polícia Rodoviária Federal.',
    'o guarda for habilitado na categoria D ou superior.',
    'em nenhuma hipótese, por ser atribuição exclusiva da Polícia Militar.'
  ],
  correta: 1,
  explicacao: 'A fiscalização de trânsito cabe ao órgão executivo de trânsito municipal, e o § 4º do art. 280 do CTB admite que servidor civil designado pela autoridade de trânsito lavre o auto de infração — o que alcança o guarda municipal, desde que o Município se tenha integrado ao Sistema Nacional de Trânsito. A Lei 13.022/2014 confirma essa competência no art. 5º, VI. Ordem interna da corporação não basta.',
  referencia: 'CTB, arts. 24 e 280, § 4º; Lei 13.022/2014, art. 5º, VI'
},
{
  id: 'GCM-102',
  bloco: 'Legislação de trânsito', assunto: 'Sistema Nacional de Trânsito: composição', dificuldade: 'media',
  enunciado: 'A Junta Administrativa de Recursos de Infrações (JARI) tem por competência',
  alternativas: [
    'aplicar as penalidades de trânsito em primeira instância administrativa.',
    'julgar os recursos interpostos contra as penalidades aplicadas pelos órgãos e entidades executivos de trânsito.',
    'estabelecer as normas regulamentares do Código de Trânsito Brasileiro.',
    'expedir a Carteira Nacional de Habilitação aos condutores aprovados.',
    'registrar e licenciar os veículos automotores em circulação.'
  ],
  correta: 1,
  explicacao: 'A JARI é órgão colegiado que julga, em primeira instância, os recursos contra penalidades — ela não autua nem aplica penalidade, apenas revê. Quem autua e aplica é o órgão executivo de trânsito; quem normatiza é o CONTRAN; e o registro, o licenciamento e a habilitação cabem aos órgãos executivos estaduais.',
  referencia: 'CTB, arts. 7º, VII, e 16 a 18'
},

/* ---------------- Registro e licenciamento de veículos — 3 -------------- */
{
  id: 'GCM-103',
  bloco: 'Legislação de trânsito', assunto: 'Registro e licenciamento de veículos', dificuldade: 'facil',
  enunciado: 'Nos termos do CTB, todo veículo automotor, elétrico, articulado, reboque ou semirreboque deve ser registrado perante',
  alternativas: [
    'o CONTRAN, órgão máximo do Sistema Nacional de Trânsito.',
    'o órgão executivo de trânsito do Estado ou do Distrito Federal em cujo território o proprietário tenha domicílio ou residência.',
    'a Polícia Rodoviária Federal da circunscrição.',
    'o órgão executivo de trânsito do Município de circulação habitual.',
    'a JARI competente para o domicílio do proprietário.'
  ],
  correta: 1,
  explicacao: 'O registro é feito pelo órgão executivo de trânsito estadual ou distrital do domicílio ou residência do proprietário — na prática, o Detran. O Município NÃO registra veículos: sua competência de trânsito é de planejamento, operação e fiscalização de circulação, estacionamento e parada, conforme o art. 24.',
  referencia: 'CTB, arts. 24 e 120'
},
{
  id: 'GCM-104',
  bloco: 'Legislação de trânsito', assunto: 'Registro e licenciamento de veículos', dificuldade: 'facil',
  enunciado: 'Durante fiscalização, um condutor apresenta apenas o documento que comprova a propriedade do veículo, sem o documento que atesta o licenciamento do exercício. O documento que deveria acompanhar o veículo em circulação é',
  alternativas: [
    'o Certificado de Registro de Veículo (CRV).',
    'o Certificado de Registro e Licenciamento de Veículo (CRLV).',
    'a Carteira Nacional de Habilitação do proprietário.',
    'a nota fiscal de aquisição do veículo.',
    'o comprovante de pagamento do seguro obrigatório.'
  ],
  correta: 1,
  explicacao: 'O CRLV comprova o licenciamento anual e deve acompanhar o veículo em circulação; o CRV é o documento de PROPRIEDADE, usado na transferência e guardado pelo proprietário. Confundir os dois é o erro mais frequente do tema — quem circula portando apenas o CRV não está regular perante a fiscalização.',
  referencia: 'CTB, arts. 121 e 133'
},
{
  id: 'GCM-105',
  bloco: 'Legislação de trânsito', assunto: 'Registro e licenciamento de veículos', dificuldade: 'dificil',
  enunciado: 'Sobre o licenciamento anual de veículos, assinale a alternativa correta.',
  alternativas: [
    'É facultativo para veículos com mais de dez anos de fabricação.',
    'Conduzir veículo não licenciado configura infração gravíssima, com medida administrativa de remoção do veículo.',
    'O licenciamento substitui a necessidade de registro do veículo.',
    'É realizado exclusivamente pelo CONTRAN, em âmbito nacional.',
    'Dispensa o pagamento dos tributos e encargos vinculados ao veículo.'
  ],
  correta: 1,
  explicacao: 'Conduzir veículo não licenciado é infração gravíssima, com multa e medida administrativa de remoção, nos termos do art. 230, V, do CTB. O licenciamento é anual, obrigatório para todo veículo em circulação e pressupõe a quitação de débitos e tributos. Ele não se confunde com o registro, que é ato único de identificação do veículo.',
  referencia: 'CTB, arts. 130, 131 e 230, V'
},

/* ------------------------------ Habilitação — 4 ------------------------ */
{
  id: 'GCM-106',
  bloco: 'Legislação de trânsito', assunto: 'Habilitação', dificuldade: 'media',
  enunciado: 'Com a redação dada pela Lei nº 14.071/2020, os prazos de validade do exame de aptidão física e mental para a habilitação passaram a ser de',
  alternativas: [
    '5 anos para todos os condutores, independentemente da idade.',
    '10 anos para condutores com menos de 50 anos, 5 anos para os de 50 a 69 anos e 3 anos para os de 70 anos ou mais.',
    '10 anos para todos os condutores, independentemente da idade.',
    '3 anos para condutores com menos de 50 anos e 5 anos para os demais.',
    '5 anos para menores de 65 anos e 3 anos para os que tenham 65 anos ou mais.'
  ],
  correta: 1,
  explicacao: 'A Lei 14.071/2020 ampliou os prazos: 10 anos para quem tem menos de 50 anos, 5 anos para quem tem de 50 a 69 anos e 3 anos para quem tem 70 anos ou mais. Antes da mudança o prazo era de 5 anos até os 65 anos e de 3 anos depois disso — redação que ainda circula em material antigo e é a origem do erro na última alternativa.',
  referencia: 'CTB, art. 147, § 2º (Lei 14.071/2020)'
},
{
  id: 'GCM-107',
  bloco: 'Legislação de trânsito', assunto: 'Habilitação', dificuldade: 'dificil',
  enunciado: 'Um condutor recém-aprovado recebe a Permissão para Dirigir, válida por um ano. Ao final desse período, ele obterá a Carteira Nacional de Habilitação se',
  alternativas: [
    'não tiver cometido nenhuma infração de natureza grave ou gravíssima, nem for reincidente em infração de natureza média.',
    'não tiver cometido nenhuma infração, de qualquer natureza, durante o período.',
    'for aprovado novamente nos exames teórico e prático de direção veicular.',
    'houver completado vinte e um anos de idade até o término do período.',
    'comprovar ter percorrido, no mínimo, mil quilômetros no período.'
  ],
  correta: 0,
  explicacao: 'O art. 148, § 3º, do CTB condiciona a habilitação definitiva a não ter havido infração grave ou gravíssima, nem reincidência em infração de natureza média, durante o ano de permissão. Repare na precisão do texto: uma única infração MÉDIA não impede a obtenção da CNH — o que impede é a reincidência nela.',
  referencia: 'CTB, art. 148, §§ 2º e 3º'
},
{
  id: 'GCM-108',
  bloco: 'Legislação de trânsito', assunto: 'Habilitação', dificuldade: 'facil',
  enunciado: 'O condutor habilitado na categoria B está autorizado a conduzir',
  alternativas: [
    'motocicletas, motonetas e ciclomotores.',
    'veículo motorizado de quatro ou mais rodas, com peso bruto total de até 3.500 kg e lotação de até oito lugares, além do motorista.',
    'veículo de transporte de passageiros com mais de oito lugares, além do motorista.',
    'caminhão com peso bruto total superior a 6.000 kg.',
    'combinação de veículos em que a unidade tracionada seja reboque ou semirreboque de grande porte.'
  ],
  correta: 1,
  explicacao: 'A categoria B cobre veículos de quatro ou mais rodas com PBT de até 3.500 kg e até oito lugares além do motorista. Motocicletas exigem categoria A; veículos acima de 3.500 kg, categoria C; transporte de passageiros com mais de oito lugares, categoria D; e combinações com unidade acoplada, categoria E.',
  referencia: 'CTB, art. 143'
},
{
  id: 'GCM-109',
  bloco: 'Legislação de trânsito', assunto: 'Habilitação', dificuldade: 'media',
  enunciado: 'São requisitos para a habilitação de condutor, nos termos do art. 140 do CTB, EXCETO:',
  alternativas: [
    'Ser penalmente imputável.',
    'Saber ler e escrever.',
    'Possuir Cadastro de Pessoa Física (CPF).',
    'Ter concluído o ensino médio e possuir título de eleitor regularizado.',
    'Possuir documento de identidade.'
  ],
  correta: 3,
  explicacao: 'São quatro os requisitos do art. 140: ser penalmente imputável, saber ler e escrever, possuir CPF e possuir documento de identidade. Escolaridade e título de eleitor não constam do dispositivo — daí ser esta a exceção. "Penalmente imputável" significa 18 anos completos, e não 21, como às vezes se supõe.',
  referencia: 'CTB, art. 140'
},

/* -------------- Normas gerais de circulação e conduta — 6 --------------- */
{
  id: 'GCM-110',
  bloco: 'Legislação de trânsito', assunto: 'Normas gerais de circulação e conduta', dificuldade: 'media',
  enunciado: 'Analise o trecho a seguir e assinale a alternativa que completa corretamente as lacunas, conforme o art. 29, § 2º, do Código de Trânsito Brasileiro:<br><br><i>"Os veículos de maior porte serão sempre responsáveis pela segurança dos _________, os motorizados pelos _________ e, juntos, pela incolumidade dos _________."</i>',
  alternativas: [
    'menores – não motorizados – pedestres',
    'pedestres – ciclistas – passageiros',
    'ciclistas – pedestres – motociclistas',
    'não motorizados – menores – condutores',
    'passageiros – pedestres – ciclistas'
  ],
  correta: 0,
  explicacao: 'O dispositivo consagra o princípio da proteção ao mais vulnerável: quem detém maior potencial lesivo assume maior dever de cuidado, e todos respondem pela incolumidade do PEDESTRE, elo mais frágil da cadeia. É norma de conduta permanente, e não regra que só apareça depois de ocorrido o acidente.',
  referencia: 'CTB, art. 29, § 2º'
},
{
  id: 'GCM-111',
  bloco: 'Legislação de trânsito', assunto: 'Normas gerais de circulação e conduta', dificuldade: 'media',
  enunciado: 'Em interseção não sinalizada e sem rotatória, dois veículos se aproximam simultaneamente de direções que se cruzam. Terá preferência de passagem',
  alternativas: [
    'o veículo de maior porte, por representar maior risco em caso de colisão.',
    'o que vier pela direita do condutor.',
    'o que estiver desenvolvendo maior velocidade no momento.',
    'o que primeiro acionar a buzina ou o farol alto.',
    'o veículo de transporte coletivo, em qualquer circunstância.'
  ],
  correta: 1,
  explicacao: 'A regra do art. 29, III, do CTB é a preferência de quem vem pela DIREITA, aplicável na interseção não sinalizada e sem rotatória. Porte, velocidade e sinal sonoro não criam preferência. Atenção ao caso da rotatória, que inverte a lógica: nela a preferência é de quem já está circulando por ela.',
  referencia: 'CTB, art. 29, III'
},
{
  id: 'GCM-112',
  bloco: 'Legislação de trânsito', assunto: 'Normas gerais de circulação e conduta', dificuldade: 'facil',
  enunciado: 'Nos termos do art. 65 do Código de Trânsito Brasileiro, o uso do cinto de segurança é',
  alternativas: [
    'obrigatório apenas para os ocupantes dos bancos dianteiros.',
    'obrigatório para o condutor e todos os passageiros, em vias urbanas e rurais, salvo situações regulamentadas pelo CONTRAN.',
    'facultativo em vias urbanas cuja velocidade máxima permitida seja de até 40 km/h.',
    'exigido somente nas rodovias federais e estaduais.',
    'dispensado para passageiros com mais de 60 anos de idade.'
  ],
  correta: 1,
  explicacao: 'O uso do cinto é obrigatório para condutor e passageiros em todas as vias, ressalvadas as situações regulamentadas pelo CONTRAN. Restringir a exigência ao banco dianteiro reproduz regra revogada há décadas, e não existe dispensa por idade nem por velocidade máxima da via.',
  referencia: 'CTB, art. 65'
},
{
  id: 'GCM-113',
  bloco: 'Legislação de trânsito', assunto: 'Normas gerais de circulação e conduta', dificuldade: 'media',
  enunciado: 'Durante fiscalização, a guarnição aborda motociclista que conduz o veículo sem capacete de segurança. Nos termos do art. 244, I, do CTB, a conduta constitui infração',
  alternativas: [
    'leve, punida apenas com multa em valor reduzido.',
    'média, admitida a substituição por advertência por escrito.',
    'grave, sem repercussão sobre o direito de dirigir.',
    'gravíssima, com penalidade de multa e suspensão do direito de dirigir.',
    'de natureza meramente formal, cabendo apenas orientação verbal ao condutor.'
  ],
  correta: 3,
  explicacao: 'O art. 244, I, classifica como GRAVÍSSIMA a conduta de conduzir motocicleta sem capacete de segurança com viseira ou óculos de proteção, com penalidade de multa e suspensão do direito de dirigir. É uma das infrações mais severas do Código justamente pela letalidade do acidente de motocicleta sem proteção da cabeça — o rigor da sanção acompanha a gravidade do risco.',
  referencia: 'CTB, art. 244, I'
},
{
  id: 'GCM-114',
  bloco: 'Legislação de trânsito', assunto: 'Normas gerais de circulação e conduta', dificuldade: 'media',
  enunciado: 'Nos termos do art. 49 do Código de Trânsito Brasileiro, o embarque e o desembarque de passageiros devem ocorrer',
  alternativas: [
    'por qualquer lado do veículo, conforme a conveniência do passageiro.',
    'sempre pelo lado da calçada, ressalvado o condutor.',
    'exclusivamente pelo lado esquerdo do veículo, para facilitar a visibilidade.',
    'somente com o veículo em movimento lento, junto ao meio-fio.',
    'apenas em pontos sinalizados, em qualquer tipo de via.'
  ],
  correta: 1,
  explicacao: 'O embarque e o desembarque se fazem sempre pelo lado da calçada, ressalvado o condutor. A regra protege quem desce de ser atingido pelo fluxo de veículos — e é por essa finalidade que a alternativa que autoriza "qualquer lado, conforme a conveniência" contraria frontalmente a norma.',
  referencia: 'CTB, art. 49'
},
{
  id: 'GCM-115',
  bloco: 'Legislação de trânsito', assunto: 'Normas gerais de circulação e conduta', dificuldade: 'media',
  enunciado: 'Segundo o art. 182, IV, do Código de Trânsito Brasileiro, é proibido parar',
  alternativas: [
    'nas esquinas e a menos de cinco metros do bordo do alinhamento da via transversal.',
    'em qualquer via de mão dupla, independentemente da sinalização existente.',
    'a mais de dez metros de distância de um cruzamento.',
    'em frente a estabelecimentos comerciais em funcionamento.',
    'em vias dotadas de sinalização horizontal de qualquer espécie.'
  ],
  correta: 0,
  explicacao: 'O inciso IV proíbe parar nas esquinas e a menos de CINCO metros do bordo do alinhamento da via transversal — regra que preserva a visibilidade de quem faz a conversão e do pedestre que atravessa. As demais alternativas descrevem situações permitidas ou irrelevantes para a proibição.',
  referencia: 'CTB, art. 182, IV'
},

/* --------------- Sinalização, segurança e velocidade — 4 --------------- */
{
  id: 'GCM-116',
  bloco: 'Legislação de trânsito', assunto: 'Sinalização, segurança e velocidade', dificuldade: 'media',
  enunciado: 'Um agente de trânsito está posicionado em cruzamento sinalizado por semáforo e determina, por gestos, que os veículos prossigam, embora o semáforo indique sinal vermelho. Nos termos do art. 89 do CTB, o condutor deve',
  alternativas: [
    'obedecer ao semáforo, que prevalece sobre as ordens do agente de trânsito.',
    'obedecer às ordens do agente de trânsito, que prevalecem sobre os demais sinais e sobre as normas de circulação.',
    'permanecer parado até que o semáforo mude, por segurança jurídica.',
    'decidir conforme seu próprio julgamento, pois a lei não estabelece prevalência.',
    'obedecer apenas à sinalização horizontal existente no local.'
  ],
  correta: 1,
  explicacao: 'O agente de trânsito está no topo da hierarquia do art. 89: havendo agente no cruzamento, o condutor obedece a ele ainda que o semáforo indique o contrário. Depois vem o semáforo, em seguida a sinalização vertical e horizontal e, por último, as normas gerais de circulação. Inverter agente e semáforo é a pegadinha clássica do artigo.',
  referencia: 'CTB, art. 89'
},
{
  id: 'GCM-117',
  bloco: 'Legislação de trânsito', assunto: 'Sinalização, segurança e velocidade', dificuldade: 'media',
  enunciado: 'Os sinais de trânsito classificam-se, nos termos do art. 87 do CTB, em',
  alternativas: [
    'apenas verticais e horizontais.',
    'verticais, horizontais, dispositivos de sinalização auxiliar, luminosos, sonoros, gestos do agente de trânsito e gestos do condutor.',
    'permanentes e temporários, apenas.',
    'obrigatórios e facultativos, conforme a via.',
    'municipais, estaduais e federais, conforme o órgão competente.'
  ],
  correta: 1,
  explicacao: 'O art. 87 relaciona sete espécies, e as duas últimas são as mais esquecidas: os gestos do agente de trânsito e os gestos do condutor também são sinais de trânsito juridicamente eficazes — o que explica a hierarquia do art. 89. Reduzir a classificação a vertical e horizontal é o erro mais comum do tema.',
  referencia: 'CTB, art. 87'
},
{
  id: 'GCM-118',
  bloco: 'Legislação de trânsito', assunto: 'Sinalização, segurança e velocidade', dificuldade: 'dificil',
  enunciado: 'Onde não houver sinalização regulamentadora, a velocidade máxima permitida em via urbana COLETORA é de',
  alternativas: [
    '30 km/h.',
    '40 km/h.',
    '60 km/h.',
    '80 km/h.',
    '110 km/h.'
  ],
  correta: 1,
  explicacao: 'O art. 61, § 1º, do CTB fixa, na ausência de sinalização: 80 km/h nas vias urbanas de trânsito rápido, 60 km/h nas arteriais, 40 km/h nas coletoras e 30 km/h nas locais. A distratora de 60 km/h é forte porque muita gente memoriza esse valor como "o padrão urbano", quando ele corresponde apenas às vias arteriais.',
  referencia: 'CTB, art. 61, § 1º'
},
{
  id: 'GCM-119',
  bloco: 'Legislação de trânsito', assunto: 'Sinalização, segurança e velocidade', dificuldade: 'facil',
  enunciado: 'A placa de sinalização vertical destinada a alertar o condutor sobre condição perigosa existente adiante caracteriza-se, em regra, por',
  alternativas: [
    'forma octogonal e cor vermelha.',
    'forma losangular e fundo amarelo.',
    'forma circular e fundo branco com tarja vermelha.',
    'forma retangular e fundo azul.',
    'forma triangular e fundo verde.'
  ],
  correta: 1,
  explicacao: 'As placas de ADVERTÊNCIA são losangulares, com fundo amarelo, e alertam para condição perigosa adiante. A forma octogonal vermelha é exclusiva do sinal "PARE"; a circular com tarja vermelha indica regulamentação, isto é, obrigação ou proibição; e a retangular azul é de indicação ou de serviço auxiliar.',
  referencia: 'CTB, art. 87 e anexos; Manual Brasileiro de Sinalização de Trânsito'
},

/* --------------------- Infrações e penalidades — 5 --------------------- */
{
  id: 'GCM-120',
  bloco: 'Legislação de trânsito', assunto: 'Infrações e penalidades', dificuldade: 'media',
  enunciado: 'Nos termos do art. 259 do CTB, a pontuação atribuída ao condutor infrator, conforme a natureza da infração, é de',
  alternativas: [
    '3 pontos para a leve, 4 para a média, 5 para a grave e 7 para a gravíssima.',
    '2 pontos para a leve, 3 para a média, 4 para a grave e 5 para a gravíssima.',
    '1 ponto para a leve, 2 para a média, 3 para a grave e 4 para a gravíssima.',
    '5 pontos para todas as infrações, independentemente da natureza.',
    '3 pontos para a leve, 5 para a média, 7 para a grave e 10 para a gravíssima.'
  ],
  correta: 0,
  explicacao: 'A escala é 3, 4, 5 e 7 pontos, para as infrações leve, média, grave e gravíssima. Ela importa porque se combina com os limites de suspensão do art. 261, que hoje variam conforme a presença de infrações gravíssimas no prontuário do condutor — decorar a escala isolada não basta.',
  referencia: 'CTB, art. 259'
},
{
  id: 'GCM-121',
  bloco: 'Legislação de trânsito', assunto: 'Infrações e penalidades', dificuldade: 'dificil',
  enunciado: 'Após a Lei nº 14.071/2020, a suspensão do direito de dirigir por somatória de pontos ocorre quando o condutor atinge, no período de 12 meses,',
  alternativas: [
    '20 pontos, em qualquer hipótese, independentemente da natureza das infrações.',
    '20 pontos se houver duas ou mais infrações gravíssimas; 30 pontos se houver uma infração gravíssima; e 40 pontos se não houver nenhuma gravíssima.',
    '40 pontos, em qualquer hipótese.',
    '30 pontos, independentemente da natureza das infrações cometidas.',
    '15 pontos, sempre que houver ao menos uma infração de natureza grave.'
  ],
  correta: 1,
  explicacao: 'A Lei 14.071/2020 substituiu o limite único de 20 pontos por três patamares, conforme a presença de infrações gravíssimas: 20, 30 ou 40 pontos. Marcar "20 pontos em qualquer hipótese" reproduz exatamente a regra vigente até 2021 — é o erro clássico de quem estuda por material desatualizado.',
  referencia: 'CTB, art. 261, § 1º (Lei 14.071/2020)'
},
{
  id: 'GCM-122',
  bloco: 'Legislação de trânsito', assunto: 'Infrações e penalidades', dificuldade: 'dificil',
  enunciado: 'Constitui PENALIDADE de trânsito, nos termos do art. 256 do CTB,',
  alternativas: [
    'a remoção do veículo.',
    'a suspensão do direito de dirigir.',
    'a retenção do veículo.',
    'o recolhimento do documento de habilitação.',
    'o transbordo do excesso de carga.'
  ],
  correta: 1,
  explicacao: 'A distinção entre penalidade e medida administrativa é campeã de erro em prova. São PENALIDADES: advertência por escrito, multa, suspensão do direito de dirigir, cassação da CNH, cassação da permissão e frequência obrigatória em curso de reciclagem. Remoção, retenção, recolhimento de documento e transbordo são MEDIDAS ADMINISTRATIVAS do art. 269, aplicadas ao lado da penalidade, mas de natureza distinta.',
  referencia: 'CTB, arts. 256 e 269'
},
{
  id: 'GCM-123',
  bloco: 'Legislação de trânsito', assunto: 'Infrações e penalidades', dificuldade: 'media',
  enunciado: 'Sobre o valor das multas de trânsito, é correto afirmar que',
  alternativas: [
    'todas as infrações têm idêntico valor de multa, variando apenas a pontuação.',
    'o valor é escalonado conforme a gravidade da infração, e o Código ainda prevê fatores multiplicadores em infrações específicas.',
    'o valor é fixado livremente pelo agente autuador, conforme as circunstâncias do caso.',
    'a multa por infração leve é superior à multa por infração grave.',
    'a multa é automaticamente substituída por advertência em toda infração de natureza leve.'
  ],
  correta: 1,
  explicacao: 'A multa é escalonada por gravidade — leve, média, grave e gravíssima — e o Código prevê fatores multiplicadores em infrações específicas, como a de dirigir sob influência de álcool, cuja multa é multiplicada por dez. O agente não fixa valor: apenas enquadra a conduta. E a advertência por escrito é possibilidade nas infrações leves e médias, sujeita a requisitos legais, jamais automática.',
  referencia: 'CTB, arts. 258 e 267'
},
{
  id: 'GCM-124',
  bloco: 'Legislação de trânsito', assunto: 'Infrações e penalidades', dificuldade: 'dificil',
  enunciado: 'Um condutor abordado em blitz apresenta sinais de embriaguez e recusa-se a submeter-se ao teste do etilômetro. Nos termos dos arts. 165 e 165-A do CTB, é correto afirmar que',
  alternativas: [
    'a recusa impede qualquer autuação, por não se poder comprovar a alteração da capacidade psicomotora.',
    'tanto dirigir sob influência de álcool quanto recusar-se ao teste configuram infração gravíssima, com multa multiplicada por dez e suspensão do direito de dirigir por 12 meses.',
    'a recusa configura apenas infração média, por se tratar de exercício do direito de não produzir prova contra si.',
    'a autuação depende da concentração mínima exigida para a configuração do crime do art. 306.',
    'a conduta constitui exclusivamente crime, sem repercussão administrativa.'
  ],
  correta: 1,
  explicacao: 'O art. 165 classifica dirigir sob influência de álcool como infração gravíssima, com multa multiplicada por dez e suspensão do direito de dirigir por 12 meses, e o art. 165-A sujeita quem se recusa ao teste às MESMAS penalidades. Ponto decisivo: a infração administrativa independe da concentração exigida para o crime do art. 306 — qualquer concentração já a configura, e a recusa não funciona como escudo.',
  referencia: 'CTB, arts. 165 e 165-A'
},

/* -------------------------- Crimes de trânsito — 1 --------------------- */
{
  id: 'GCM-125',
  bloco: 'Legislação de trânsito', assunto: 'Crimes de trânsito', dificuldade: 'media',
  enunciado: 'Praticar homicídio culposo na direção de veículo automotor sujeita o agente, nos termos do art. 302 do CTB, a',
  alternativas: [
    'detenção de 6 meses a 2 anos, sem suspensão do direito de dirigir.',
    'detenção de 2 a 4 anos e suspensão ou proibição de se obter a permissão ou a habilitação para dirigir veículo automotor.',
    'reclusão de 6 a 20 anos e multa.',
    'reclusão de 12 a 30 anos e multa.',
    'apenas multa e suspensão temporária da habilitação.'
  ],
  correta: 1,
  explicacao: 'A pena do art. 302 é detenção de 2 a 4 anos, cumulada com suspensão ou proibição de obter permissão ou habilitação. Se o agente estiver sob influência de álcool ou de outra substância psicoativa, incide o § 3º, com reclusão de 5 a 8 anos. A detenção de 6 meses a 2 anos corresponde à lesão corporal culposa no trânsito, do art. 303 — é a distratora mais forte.',
  referencia: 'CTB, arts. 302 e 303'
},

/* ===== Lei 13.022/2014 — Estatuto Geral das Guardas Municipais — 12 ======
   Assunto mais cobrado da banca: 61 ocorrências nas 15 provas reais de GCM
   da AVANÇASP analisadas (2022–2026). Números conferidos contra as provas
   de Laranjal Paulista/2022 (art. 7º) e Lençóis Paulista/2026 (art. 10).
   ====================================================================== */
{
  id: 'GCM-126',
  bloco: 'Legislação específica', assunto: 'Lei 13.022/2014 — Estatuto Geral das Guardas Municipais', dificuldade: 'media',
  enunciado: 'A Lei nº 13.022/2014 institui normas gerais para as guardas municipais. Sobre a natureza dessas instituições, assinale a alternativa correta.',
  alternativas: [
    'São instituições de caráter militar, uniformizadas e armadas, subordinadas operacionalmente à Polícia Militar do Estado.',
    'São instituições de caráter civil, uniformizadas e armadas conforme previsto em lei, com a função de proteção municipal preventiva.',
    'São instituições de caráter civil, obrigatoriamente desarmadas, destinadas exclusivamente à vigilância patrimonial de prédios.',
    'São órgãos auxiliares da polícia judiciária, competentes para instaurar e presidir inquéritos no âmbito municipal.',
    'São entidades privadas conveniadas com o Município para a prestação de serviços de segurança patrimonial.'
  ],
  correta: 1,
  explicacao: 'O art. 2º define as guardas como instituições de CARÁTER CIVIL, uniformizadas e armadas conforme previsto em lei, com função de proteção municipal preventiva. Duas armadilhas aparecem aqui: chamá-las de militares — não são, e não se subordinam à PM — e afirmar que exercem polícia judiciária, atividade que o STF excluiu expressamente no Tema 656. Também não são desarmadas por definição: o porte é regulado pelo art. 16 da própria lei.',
  referencia: 'Lei 13.022/2014, art. 2º; STF, Tema 656'
},
{
  id: 'GCM-127',
  bloco: 'Legislação específica', assunto: 'Lei 13.022/2014 — Estatuto Geral das Guardas Municipais', dificuldade: 'media',
  enunciado: 'Nos termos do art. 4º da Lei nº 13.022/2014, é competência GERAL das guardas municipais',
  alternativas: [
    'a proteção de bens, serviços, logradouros públicos municipais e instalações do Município.',
    'a apuração de infrações penais praticadas no território do Município.',
    'o policiamento ostensivo em rodovias estaduais que cortem o Município.',
    'a custódia de presos provisórios em delegacias da circunscrição.',
    'a fiscalização exclusiva do cumprimento das leis estaduais de segurança.'
  ],
  correta: 0,
  explicacao: 'O art. 4º fixa a competência geral: proteção de bens, serviços, logradouros públicos municipais e instalações do Município. Repare que o dispositivo acrescenta "logradouros públicos" ao que a Constituição já previa no art. 144, § 8º — ampliação relevante. Apurar infrações penais é polícia judiciária, vedada às guardas; custódia de presos é atribuição da polícia penal; e rodovia estadual está fora da circunscrição municipal.',
  referencia: 'Lei 13.022/2014, art. 4º; CF, art. 144, § 8º'
},
{
  id: 'GCM-128',
  bloco: 'Legislação específica', assunto: 'Lei 13.022/2014 — Estatuto Geral das Guardas Municipais', dificuldade: 'dificil',
  enunciado: 'O art. 3º da Lei nº 13.022/2014 estabelece os princípios mínimos de atuação das guardas municipais. Analise os itens abaixo:<br><br>I – Proteção dos direitos humanos fundamentais, do exercício da cidadania e das liberdades públicas.<br>II – Preservação da vida, redução do sofrimento e diminuição das perdas.<br>III – Patrulhamento preventivo.<br>IV – Uso progressivo da força.<br><br>Assinale a alternativa correta:',
  alternativas: [
    'Apenas os itens I e II estão corretos.',
    'Apenas os itens I, II e III estão corretos.',
    'Apenas os itens III e IV estão corretos.',
    'Todos os itens estão corretos.',
    'Apenas o item I está correto.'
  ],
  correta: 3,
  explicacao: 'Os quatro itens reproduzem princípios do art. 3º, que ainda arrola o compromisso com a evolução social da comunidade. O item mais decisivo para a rotina é o uso progressivo da força: a atuação começa pela presença e pela verbalização e só escala se a resistência exigir, o que dialoga diretamente com a Lei 13.060/2014, sobre instrumentos de menor potencial ofensivo.',
  referencia: 'Lei 13.022/2014, art. 3º'
},
{
  id: 'GCM-129',
  bloco: 'Legislação específica', assunto: 'Lei 13.022/2014 — Estatuto Geral das Guardas Municipais', dificuldade: 'dificil',
  enunciado: 'As guardas municipais não poderão ter efetivo superior aos percentuais estabelecidos no art. 7º da Lei nº 13.022/2014, EXCETO o indicado em:',
  alternativas: [
    '0,4% (quatro décimos por cento) da população, em Municípios com até 50.000 habitantes.',
    '0,3% (três décimos por cento) da população, em Municípios com mais de 50.000 e menos de 500.000 habitantes.',
    '0,2% (dois décimos por cento) da população, em Municípios com mais de 500.000 habitantes.',
    '0,5% (cinco décimos por cento) da população, em Municípios com mais de 500.000 habitantes.',
    'Nos Municípios com mais de 500.000 habitantes, o efetivo não poderá ser inferior ao limite previsto para a faixa anterior.'
  ],
  correta: 3,
  explicacao: 'Os limites do art. 7º são 0,4%, 0,3% e 0,2%, conforme a faixa populacional — não existe patamar de 0,5%. A lei ainda garante um piso: o efetivo da faixa superior não pode ser inferior ao da faixa anterior, evitando que uma cidade grande fique com guarda menor que uma pequena. Atenção ao comando: a questão pede a alternativa que NÃO corresponde à lei.',
  referencia: 'Lei 13.022/2014, art. 7º'
},
{
  id: 'GCM-130',
  bloco: 'Legislação específica', assunto: 'Lei 13.022/2014 — Estatuto Geral das Guardas Municipais', dificuldade: 'media',
  enunciado: 'Danilo tem 18 anos, é brasileiro, está em dia com as obrigações militares e eleitorais, encontra-se no gozo dos direitos políticos, concluiu o ensino fundamental, foi considerado apto em avaliação física, mental e psicológica e teve idoneidade moral comprovada. Ele pretende ingressar na guarda municipal. Considerando os requisitos do art. 10 da Lei nº 13.022/2014, assinale a alternativa correta.',
  alternativas: [
    'Danilo preenche todos os requisitos exigidos para a investidura no cargo.',
    'Danilo não preenche os requisitos, pois a lei exige nível médio completo de escolaridade.',
    'Danilo não preenche os requisitos, pois a idade mínima exigida é de 21 anos.',
    'Danilo preenche os requisitos, pois a idade mínima é de 16 anos e ele já a superou.',
    'Danilo não preenche os requisitos, pois a lei exige curso superior completo.'
  ],
  correta: 1,
  explicacao: 'O art. 10 exige nível MÉDIO completo, e Danilo só concluiu o fundamental — é o único requisito que lhe falta. A idade mínima é de 18 anos, que ele já tem, de modo que as alternativas sobre 21 anos e 16 anos estão erradas, e nenhum dispositivo exige curso superior. Esse é o recorte exato que a AVANÇASP cobrou na prova de Lençóis Paulista em 2026.',
  referencia: 'Lei 13.022/2014, art. 10'
},
{
  id: 'GCM-131',
  bloco: 'Legislação específica', assunto: 'Lei 13.022/2014 — Estatuto Geral das Guardas Municipais', dificuldade: 'dificil',
  enunciado: 'Sobre o controle interno e externo das guardas municipais, previsto na Lei nº 13.022/2014, assinale a alternativa correta.',
  alternativas: [
    'A corregedoria é exigida em todas as guardas, independentemente do efetivo ou do uso de arma de fogo.',
    'A corregedoria é exigida nas guardas com efetivo superior a 50 servidores e em todas as que utilizam arma de fogo; a ouvidoria é exigida qualquer que seja o número de servidores.',
    'A ouvidoria integra a estrutura de direção da guarda, a quem se subordina hierarquicamente.',
    'O controle externo é exercido pela corregedoria, e o interno, pela ouvidoria.',
    'Guardas com menos de 50 servidores estão dispensadas tanto de corregedoria quanto de ouvidoria.'
  ],
  correta: 1,
  explicacao: 'A corregedoria é o controle INTERNO e se torna obrigatória nas guardas com mais de 50 servidores e em todas as que usam arma de fogo — o porte de arma puxa a exigência independentemente do tamanho. A ouvidoria é o controle EXTERNO, obrigatória em qualquer guarda e necessariamente independente da direção; subordiná-la ao comando destruiria sua função. Trocar os papéis de corregedoria e ouvidoria é o erro mais comum.',
  referencia: 'Lei 13.022/2014, art. 13'
},
{
  id: 'GCM-132',
  bloco: 'Legislação específica', assunto: 'Lei 13.022/2014 — Estatuto Geral das Guardas Municipais', dificuldade: 'media',
  enunciado: 'Nos termos do art. 5º da Lei nº 13.022/2014, constitui competência específica das guardas municipais',
  alternativas: [
    'exercer as competências de trânsito que lhes forem conferidas, nas vias e logradouros municipais, nos termos do Código de Trânsito Brasileiro.',
    'presidir inquéritos policiais relativos a infrações cometidas em bens municipais.',
    'determinar a interceptação de comunicações telefônicas em investigações municipais.',
    'aplicar sanções disciplinares a servidores de outros órgãos municipais.',
    'representar o Município em juízo nas ações sobre segurança pública.'
  ],
  correta: 0,
  explicacao: 'O inciso VI do art. 5º autoriza expressamente o exercício das competências de trânsito conferidas ao Município, nas vias e logradouros municipais, nos termos da Lei 9.503/1997. As demais alternativas descrevem atos privativos de outras funções: inquérito e interceptação são polícia judiciária, com reserva de jurisdição no caso da interceptação; disciplina de servidores alheios e representação judicial cabem a outros órgãos.',
  referencia: 'Lei 13.022/2014, art. 5º, VI; CTB'
},
{
  id: 'GCM-133',
  bloco: 'Legislação específica', assunto: 'Lei 13.022/2014 — Estatuto Geral das Guardas Municipais', dificuldade: 'media',
  enunciado: 'Analise os itens abaixo, relativos às competências específicas das guardas municipais previstas no art. 5º da Lei nº 13.022/2014:<br><br>I – Zelar pelos bens, equipamentos e prédios públicos do Município.<br>II – Colaborar, de forma integrada com os órgãos de segurança pública, em ações conjuntas que contribuam com a paz social.<br>III – Colaborar com a pacificação de conflitos que seus integrantes presenciarem, atentando para o respeito aos direitos fundamentais das pessoas.<br><br>Assinale a alternativa correta:',
  alternativas: [
    'Apenas o item I está correto.',
    'Apenas os itens I e II estão corretos.',
    'Apenas os itens II e III estão corretos.',
    'Todos os itens estão corretos.',
    'Nenhum dos itens está correto.'
  ],
  correta: 3,
  explicacao: 'Os três itens reproduzem, respectivamente, os incisos I, IV e V do art. 5º. Vale reter a redação do inciso V, que a banca gosta de cobrar: a guarda COLABORA com a pacificação de conflitos que seus integrantes PRESENCIAREM — não recebe atribuição de mediar conflitos em geral, nem de intervir em situação que não tenha presenciado.',
  referencia: 'Lei 13.022/2014, art. 5º, I, IV e V'
},
{
  id: 'GCM-134',
  bloco: 'Legislação específica', assunto: 'Lei 13.022/2014 — Estatuto Geral das Guardas Municipais', dificuldade: 'dificil',
  enunciado: 'Sobre o uso de arma de fogo pelas guardas municipais, nos termos da Lei nº 13.022/2014 e da Lei nº 10.826/2003, assinale a alternativa correta.',
  alternativas: [
    'Todas as guardas municipais têm porte de arma de fogo, independentemente do porte populacional do Município.',
    'O porte de arma de fogo é assegurado conforme a faixa populacional do Município, na forma do Estatuto do Desarmamento, e depende de submissão a controles de capacitação e de estabilidade psicológica.',
    'O porte de arma de fogo pelas guardas independe de qualquer avaliação psicológica ou treinamento específico.',
    'É vedado às guardas municipais o porte de arma de fogo em qualquer hipótese.',
    'O porte de arma pelas guardas é concedido diretamente pelo Prefeito, sem observância da legislação federal.'
  ],
  correta: 1,
  explicacao: 'O Estatuto do Desarmamento gradua o porte conforme a população do Município, e a Lei 13.022/2014 condiciona o uso de arma de fogo à existência de corregedoria e ouvidoria e ao cumprimento de requisitos de capacitação e de avaliação psicológica periódica. Os dois extremos — porte irrestrito e vedação absoluta — estão errados, e o Prefeito não pode conceder porte à margem da lei federal, que é de competência privativa da União.',
  referencia: 'Lei 13.022/2014, arts. 13 e 16; Lei 10.826/2003, art. 6º, III e IV'
},
{
  id: 'GCM-135',
  bloco: 'Legislação específica', assunto: 'Lei 13.022/2014 — Estatuto Geral das Guardas Municipais', dificuldade: 'media',
  enunciado: 'Sobre a criação e a subordinação da guarda municipal, nos termos da Lei nº 13.022/2014, é correto afirmar que',
  alternativas: [
    'a guarda é criada por decreto do Prefeito e subordina-se ao Secretário de Segurança do Estado.',
    'a guarda é criada por lei municipal e subordina-se ao chefe do Poder Executivo municipal.',
    'a guarda é criada por lei estadual e subordina-se ao Comando da Polícia Militar.',
    'a guarda é criada por resolução da Câmara Municipal e a ela se subordina.',
    'a guarda é criada por convênio com a União e subordina-se ao Ministério da Justiça.'
  ],
  correta: 1,
  explicacao: 'A criação depende de LEI municipal — não de decreto, resolução ou convênio — e a subordinação é ao chefe do Poder Executivo municipal, isto é, ao Prefeito. Subordinar a guarda à Polícia Militar ou ao Estado violaria a autonomia municipal, e vinculá-la à Câmara confundiria as funções legislativa e executiva.',
  referencia: 'Lei 13.022/2014, arts. 6º e 8º'
},
{
  id: 'GCM-136',
  bloco: 'Legislação específica', assunto: 'Lei 13.022/2014 — Estatuto Geral das Guardas Municipais', dificuldade: 'media',
  enunciado: 'A Lei nº 13.022/2014 prevê que a investidura no cargo de guarda municipal exige a aprovação em concurso público e a realização de curso de formação. Sobre o tema, assinale a alternativa correta.',
  alternativas: [
    'O curso de formação é dispensável quando o candidato já possuir experiência em segurança privada.',
    'A investidura depende de aprovação em concurso público de provas ou de provas e títulos e de conclusão de curso de formação específico.',
    'O curso de formação pode ser substituído por estágio probatório de seis meses.',
    'A investidura independe de concurso público quando o efetivo for inferior a 50 servidores.',
    'A formação é atribuição exclusiva da Academia de Polícia Militar do Estado.'
  ],
  correta: 1,
  explicacao: 'A regra do art. 37, II, da Constituição não comporta exceção aqui: a investidura exige concurso público, e a Lei 13.022/2014 acrescenta a exigência de curso de formação. Experiência em segurança privada não substitui formação pública, o estágio probatório é etapa posterior e distinta, e a matriz curricular nacional não reserva a formação à academia militar.',
  referencia: 'Lei 13.022/2014, arts. 11 e 12; CF, art. 37, II'
},
{
  id: 'GCM-137',
  bloco: 'Legislação específica', assunto: 'Lei 13.022/2014 — Estatuto Geral das Guardas Municipais', dificuldade: 'dificil',
  enunciado: 'Durante patrulhamento preventivo em praça municipal, um guarda civil municipal presencia indivíduo furtando equipamentos do parque infantil. Considerando a Lei nº 13.022/2014, o Código de Processo Penal e a jurisprudência do STF, assinale a alternativa correta.',
  alternativas: [
    'O guarda deve apenas comunicar o fato à Polícia Militar, pois lhe é vedado qualquer tipo de abordagem.',
    'O guarda pode efetuar a prisão em flagrante e apresentar o autor à autoridade policial competente, mas não pode presidir inquérito nem realizar atos de polícia judiciária.',
    'O guarda pode efetuar a prisão em flagrante e lavrar o auto de prisão em flagrante na própria sede da guarda.',
    'O guarda só pode agir se houver ordem judicial prévia autorizando a abordagem.',
    'O guarda deve aguardar a chegada da autoridade policial, sendo-lhe vedado deter o autor do fato.'
  ],
  correta: 1,
  explicacao: 'O flagrante é hipótese de prisão que QUALQUER pessoa do povo pode efetuar, e as autoridades policiais e seus agentes DEVEM efetuar, nos termos do art. 301 do CPP — o guarda municipal, com mais razão, atua na proteção de bem público, sua competência nuclear. O limite é o do Tema 656 do STF: lavrar auto de prisão em flagrante e presidir inquérito são atos de polícia judiciária, privativos da autoridade policial, e por isso o autor deve ser apresentado a ela.',
  referencia: 'CPP, art. 301; Lei 13.022/2014, arts. 4º e 5º; STF, Tema 656'
},

/* ======== Lei 10.826/2003 — Estatuto do Desarmamento — 8 =============== */
{
  id: 'GCM-138',
  bloco: 'Legislação específica', assunto: 'Lei 10.826/2003 — Estatuto do Desarmamento', dificuldade: 'media',
  enunciado: 'Carlos possui arma de fogo regularmente registrada, guardada em sua residência. Em determinado momento deixou de adotar as cautelas necessárias, permitindo que um menor de 18 anos se apoderasse da arma. Considerando a Lei nº 10.826/2003, assinale a alternativa correta.',
  alternativas: [
    'A conduta de Carlos é permitida, desde que o menor não efetue disparos com a arma.',
    'A conduta de Carlos configura apenas infração administrativa, sem repercussão penal.',
    'A conduta de Carlos é juridicamente irrelevante, pois a arma estava em sua própria residência.',
    'A conduta de Carlos caracteriza o crime de omissão de cautela, por deixar de observar as cautelas necessárias para impedir que menor de 18 anos se apodere de arma de fogo que esteja sob sua posse ou propriedade.',
    'A conduta de Carlos somente seria punível se o menor utilizasse a arma para a prática de outro crime.'
  ],
  correta: 3,
  explicacao: 'O art. 13 tipifica a omissão de cautela: responde quem deixa de observar as cautelas necessárias para impedir que menor de 18 anos ou pessoa com deficiência mental se apodere de arma de fogo sob sua posse ou propriedade. O crime é culposo e se consuma com o apoderamento — não depende de disparo, de uso em outro crime nem do local onde a arma estava. Registro regular não afasta o dever de guarda.',
  referencia: 'Lei 10.826/2003, art. 13'
},
{
  id: 'GCM-139',
  bloco: 'Legislação específica', assunto: 'Lei 10.826/2003 — Estatuto do Desarmamento', dificuldade: 'dificil',
  enunciado: 'Sobre a distinção entre posse e porte irregular de arma de fogo de uso permitido, na Lei nº 10.826/2003, assinale a alternativa correta.',
  alternativas: [
    'Posse e porte são expressões sinônimas e recebem idêntico tratamento penal.',
    'A posse irregular refere-se a manter arma sob guarda no interior de residência ou local de trabalho, quando o agente é o titular ou responsável, ao passo que o porte diz respeito a trazer a arma consigo fora desses locais.',
    'A posse irregular é punida mais gravemente que o porte ilegal, por indicar armazenamento clandestino.',
    'O porte só se configura quando a arma está municiada e pronta para disparo imediato.',
    'A posse de arma em residência é sempre atípica, ainda que sem registro.'
  ],
  correta: 1,
  explicacao: 'O art. 12 trata da posse — arma mantida no interior da residência ou do local de trabalho, quando o agente é o titular ou responsável — e o art. 14, do porte, que é trazer a arma consigo fora desses limites. A distinção importa porque o porte é punido mais gravemente, e não o contrário. Manter arma sem registro em casa não é atípico: é justamente o tipo do art. 12.',
  referencia: 'Lei 10.826/2003, arts. 12 e 14'
},
{
  id: 'GCM-140',
  bloco: 'Legislação específica', assunto: 'Lei 10.826/2003 — Estatuto do Desarmamento', dificuldade: 'dificil',
  enunciado: 'Nos termos do art. 6º da Lei nº 10.826/2003, o porte de arma de fogo pelos integrantes das guardas municipais é assegurado',
  alternativas: [
    'a todas as guardas municipais, independentemente da população do Município, inclusive fora de serviço.',
    'às guardas dos Municípios com mais de 500.000 habitantes, e às dos Municípios com mais de 50.000 e menos de 500.000 habitantes quando em serviço.',
    'somente às guardas das capitais estaduais.',
    'apenas mediante autorização individual expedida pelo juiz da comarca.',
    'exclusivamente durante operações conjuntas com a Polícia Militar.'
  ],
  correta: 1,
  explicacao: 'O Estatuto gradua o porte pela faixa populacional: nos Municípios com mais de 500 mil habitantes o porte é mais amplo, e nos que têm mais de 50 mil e menos de 500 mil ele é assegurado quando o guarda está EM SERVIÇO. A distinção "em serviço" ou não é justamente o ponto que a banca costuma cobrar, e não há exigência de autorização judicial individual nem restrição a capitais.',
  referencia: 'Lei 10.826/2003, art. 6º, III e IV'
},
{
  id: 'GCM-141',
  bloco: 'Legislação específica', assunto: 'Lei 10.826/2003 — Estatuto do Desarmamento', dificuldade: 'media',
  enunciado: 'O órgão responsável pelo registro das armas de fogo de uso permitido, nos termos da Lei nº 10.826/2003, é',
  alternativas: [
    'o Sistema Nacional de Armas (Sinarm), instituído no âmbito do Ministério da Justiça, por intermédio da Polícia Federal.',
    'o Comando do Exército, por meio do Sistema de Gerenciamento Militar de Armas.',
    'a Secretaria de Segurança Pública de cada Estado.',
    'a guarda municipal do domicílio do proprietário.',
    'o Conselho Nacional de Justiça.'
  ],
  correta: 0,
  explicacao: 'O Sinarm, no âmbito do Ministério da Justiça e operado pela Polícia Federal, registra as armas de uso permitido. O Exército controla, pelo Sigma, as armas de uso restrito e as das Forças Armadas — a divisão de competências entre Sinarm e Exército é cobrança frequente, e trocar os dois é o erro típico.',
  referencia: 'Lei 10.826/2003, arts. 1º e 2º'
},
{
  id: 'GCM-142',
  bloco: 'Legislação específica', assunto: 'Lei 10.826/2003 — Estatuto do Desarmamento', dificuldade: 'media',
  enunciado: 'Analise os itens abaixo sobre os requisitos para a aquisição de arma de fogo, previstos no art. 4º da Lei nº 10.826/2003:<br><br>I – Comprovação de idoneidade, com apresentação de certidões negativas de antecedentes criminais.<br>II – Apresentação de documento comprobatório de ocupação lícita e de residência certa.<br>III – Comprovação de capacidade técnica e de aptidão psicológica para o manuseio de arma de fogo.<br><br>Assinale a alternativa correta:',
  alternativas: [
    'Apenas o item I está correto.',
    'Apenas os itens I e II estão corretos.',
    'Apenas os itens II e III estão corretos.',
    'Todos os itens estão corretos.',
    'Nenhum dos itens está correto.'
  ],
  correta: 3,
  explicacao: 'Os três itens reproduzem os requisitos do art. 4º: idoneidade comprovada por certidões, ocupação lícita e residência certa, e comprovação de capacidade técnica e aptidão psicológica atestadas na forma da regulamentação. A exigência conjunta explica por que a simples ausência de antecedentes não basta para adquirir arma legalmente.',
  referencia: 'Lei 10.826/2003, art. 4º'
},
{
  id: 'GCM-143',
  bloco: 'Legislação específica', assunto: 'Lei 10.826/2003 — Estatuto do Desarmamento', dificuldade: 'dificil',
  enunciado: 'Sobre o crime de disparo de arma de fogo, previsto no art. 15 da Lei nº 10.826/2003, assinale a alternativa correta.',
  alternativas: [
    'Configura-se apenas quando o disparo atinge alguma pessoa.',
    'Consiste em disparar arma de fogo ou acionar munição em lugar habitado ou em suas adjacências, em via pública ou em direção a ela, desde que a conduta não tenha como finalidade a prática de outro crime.',
    'Somente se configura se a arma tiver registro irregular.',
    'É crime culposo, punível apenas a título de negligência.',
    'É absorvido, em qualquer hipótese, pelo crime de porte ilegal.'
  ],
  correta: 1,
  explicacao: 'O art. 15 pune o disparo em lugar habitado ou adjacências, em via pública ou em direção a ela, com a ressalva expressa de que a conduta não tenha por finalidade a prática de outro crime — se o disparo integra um homicídio tentado, por exemplo, é este que se pune. O crime é de perigo: não exige que alguém seja atingido, e independe da regularidade do registro.',
  referencia: 'Lei 10.826/2003, art. 15'
},
{
  id: 'GCM-144',
  bloco: 'Legislação específica', assunto: 'Lei 10.826/2003 — Estatuto do Desarmamento', dificuldade: 'media',
  enunciado: 'Sobre o crime de comércio ilegal de arma de fogo e o de tráfico internacional de arma de fogo, na Lei nº 10.826/2003, é correto afirmar que',
  alternativas: [
    'ambos são crimes de menor potencial ofensivo, de competência do juizado especial criminal.',
    'são crimes autônomos, punidos com reclusão, e a Lei 13.964/2019 elevou suas penas em razão da gravidade da conduta.',
    'somente se configuram quando praticados por pessoa jurídica.',
    'são punidos com detenção e admitem transação penal em qualquer caso.',
    'são modalidades culposas do crime de posse irregular.'
  ],
  correta: 1,
  explicacao: 'Comércio ilegal, do art. 17, e tráfico internacional, do art. 18, são tipos autônomos punidos com reclusão, e o Pacote Anticrime elevou suas penas. Não são infrações de menor potencial ofensivo — a pena máxima afasta essa classificação e, com ela, a transação penal —, nem exigem autoria por pessoa jurídica, nem admitem forma culposa.',
  referencia: 'Lei 10.826/2003, arts. 17 e 18 (Lei 13.964/2019)'
},
{
  id: 'GCM-145',
  bloco: 'Legislação específica', assunto: 'Lei 10.826/2003 — Estatuto do Desarmamento', dificuldade: 'media',
  enunciado: 'A respeito do registro e do porte de arma de fogo, assinale a alternativa correta.',
  alternativas: [
    'O registro autoriza o proprietário a trazer a arma consigo em via pública.',
    'O registro é o ato que legitima a propriedade e a manutenção da arma no interior da residência ou do local de trabalho, ao passo que o porte é autorização distinta, exigida para trazê-la consigo fora desses locais.',
    'Porte e registro são concedidos no mesmo ato administrativo e têm idêntico alcance.',
    'O porte é automático para quem possua registro há mais de cinco anos.',
    'O registro dispensa a comprovação de aptidão psicológica.'
  ],
  correta: 1,
  explicacao: 'Registro e porte são autorizações distintas, e essa é a confusão mais explorada em prova: o registro legitima a propriedade e a permanência da arma na residência ou no local de trabalho; para trazê-la consigo fora desses limites é preciso porte, concedido em ato próprio e excepcional. Ter registro não gera porte, por mais antigo que seja, e a aptidão psicológica é exigida já para a aquisição.',
  referencia: 'Lei 10.826/2003, arts. 4º, 5º e 10'
},

/* ============== Lei 8.069/1990 — ECA — 5 (de 8) ======================= */
{
  id: 'GCM-146',
  bloco: 'Legislação específica', assunto: 'Lei 8.069/1990 — ECA', dificuldade: 'facil',
  enunciado: 'Nos termos do Estatuto da Criança e do Adolescente, considera-se criança e adolescente, respectivamente,',
  alternativas: [
    'a pessoa até 10 anos incompletos e aquela entre 10 e 16 anos de idade.',
    'a pessoa até 12 anos incompletos e aquela entre 12 e 18 anos de idade.',
    'a pessoa até 14 anos incompletos e aquela entre 14 e 21 anos de idade.',
    'a pessoa até 12 anos completos e aquela entre 13 e 21 anos de idade.',
    'a pessoa até 7 anos incompletos e aquela entre 7 e 18 anos de idade.'
  ],
  correta: 1,
  explicacao: 'O art. 2º fixa o corte: criança é a pessoa até 12 anos INCOMPLETOS, e adolescente, a que tem entre 12 e 18 anos. A palavra "incompletos" é decisiva — quem tem 12 anos já é adolescente. O parágrafo único admite, excepcionalmente, a aplicação do Estatuto às pessoas entre 18 e 21 anos, o que explica a distratora que menciona 21 anos.',
  referencia: 'Lei 8.069/1990, art. 2º'
},
{
  id: 'GCM-147',
  bloco: 'Legislação específica', assunto: 'Lei 8.069/1990 — ECA', dificuldade: 'media',
  enunciado: 'De acordo com o Estatuto da Criança e do Adolescente, a precedência de atendimento nos serviços públicos ou de relevância pública é manifestação da garantia de',
  alternativas: [
    'liberdade.',
    'prioridade absoluta.',
    'igualdade formal.',
    'dignidade.',
    'convivência comunitária.'
  ],
  correta: 1,
  explicacao: 'O art. 4º, parágrafo único, detalha a prioridade absoluta em quatro manifestações: primazia de receber proteção e socorro, precedência de atendimento nos serviços públicos, preferência na formulação de políticas sociais e destinação privilegiada de recursos públicos. A precedência de atendimento é justamente a segunda delas — não se trata de liberdade nem de convivência comunitária, que são outros direitos do Estatuto.',
  referencia: 'Lei 8.069/1990, art. 4º, parágrafo único'
},
{
  id: 'GCM-148',
  bloco: 'Legislação específica', assunto: 'Lei 8.069/1990 — ECA', dificuldade: 'dificil',
  enunciado: 'Um guarda municipal encontra, durante a ronda, um adolescente de 15 anos praticando ato infracional análogo a furto em prédio da Prefeitura. Considerando o Estatuto da Criança e do Adolescente, assinale a alternativa correta.',
  alternativas: [
    'O adolescente deve ser preso em flagrante e recolhido a estabelecimento prisional comum.',
    'O adolescente pode ser apreendido em flagrante de ato infracional e deve ser encaminhado à autoridade policial competente, com imediata comunicação à família e à autoridade judiciária.',
    'O adolescente é penalmente imputável e responderá pelo crime de furto.',
    'O adolescente não pode ser apreendido em nenhuma hipótese, devendo apenas ser advertido no local.',
    'A apreensão só é possível mediante prévia ordem escrita da autoridade judiciária, mesmo em flagrante.'
  ],
  correta: 1,
  explicacao: 'Adolescente não comete crime nem é preso: pratica ATO INFRACIONAL e é APREENDIDO, o que pode ocorrer em flagrante ou por ordem escrita e fundamentada da autoridade judiciária. A apreensão exige comunicação imediata à autoridade judiciária e à família ou pessoa indicada, e o adolescente jamais é recolhido a estabelecimento prisional comum. O vocabulário é parte da resposta: trocar apreensão por prisão já denuncia o erro.',
  referencia: 'Lei 8.069/1990, arts. 103, 106, 107 e 171'
},
{
  id: 'GCM-149',
  bloco: 'Legislação específica', assunto: 'Lei 8.069/1990 — ECA', dificuldade: 'media',
  enunciado: 'Analise os itens abaixo, relativos às medidas socioeducativas previstas no art. 112 do Estatuto da Criança e do Adolescente:<br><br>I – Advertência.<br>II – Obrigação de reparar o dano.<br>III – Prestação de serviços à comunidade.<br>IV – Internação em estabelecimento educacional.<br><br>Assinale a alternativa correta:',
  alternativas: [
    'Apenas os itens I e II correspondem a medidas socioeducativas.',
    'Apenas os itens I, II e III correspondem a medidas socioeducativas.',
    'Apenas os itens III e IV correspondem a medidas socioeducativas.',
    'Todos os itens correspondem a medidas socioeducativas.',
    'Nenhum dos itens corresponde a medida socioeducativa.'
  ],
  correta: 3,
  explicacao: 'O art. 112 arrola seis medidas: advertência, obrigação de reparar o dano, prestação de serviços à comunidade, liberdade assistida, inserção em regime de semiliberdade e internação em estabelecimento educacional. Os quatro itens estão no rol. A internação é a mais severa e submete-se aos princípios da brevidade, da excepcionalidade e do respeito à condição peculiar de pessoa em desenvolvimento.',
  referencia: 'Lei 8.069/1990, arts. 112 e 121'
},
{
  id: 'GCM-150',
  bloco: 'Legislação específica', assunto: 'Lei 8.069/1990 — ECA', dificuldade: 'media',
  enunciado: 'O Estatuto da Criança e do Adolescente qualifica como castigo físico a ação de natureza disciplinar ou punitiva aplicada com o uso da força física que resulte em',
  alternativas: [
    'sofrimento físico ou lesão à criança ou ao adolescente.',
    'constrangimento moral, exclusivamente.',
    'prejuízo patrimonial ao menor.',
    'afastamento escolar por mais de trinta dias.',
    'necessidade de internação hospitalar, apenas.'
  ],
  correta: 0,
  explicacao: 'O art. 18-A define castigo físico como a ação disciplinar ou punitiva com uso da força física que resulte em sofrimento físico ou em lesão. Note que basta o SOFRIMENTO: não é preciso lesão visível nem internação hospitalar. O mesmo dispositivo trata do tratamento cruel ou degradante, que humilha, ameaça gravemente ou ridiculariza — e que dispensa contato físico.',
  referencia: 'Lei 8.069/1990, art. 18-A (Lei 13.010/2014)'
},
{
  id: 'GCM-151',
  bloco: 'Legislação específica', assunto: 'Lei 8.069/1990 — ECA', dificuldade: 'media',
  enunciado: 'Durante a ronda, uma guarnição encontra uma criança de 8 anos sozinha em praça pública, aparentemente perdida e sem responsável por perto. Considerando o Estatuto da Criança e do Adolescente, o encaminhamento adequado é',
  alternativas: [
    'conduzir a criança à delegacia de polícia para registro de ocorrência de abandono.',
    'acionar o Conselho Tutelar, órgão encarregado de zelar pelo cumprimento dos direitos da criança e do adolescente, adotando as providências de proteção imediatas.',
    'aplicar à criança medida socioeducativa de advertência.',
    'deixar a criança no local, aguardando que o responsável retorne espontaneamente.',
    'encaminhar a criança diretamente a entidade de acolhimento, independentemente de qualquer comunicação.'
  ],
  correta: 1,
  explicacao: 'O Conselho Tutelar é o órgão permanente e autônomo encarregado de zelar pelo cumprimento dos direitos da criança e do adolescente, sendo o destinatário natural desse tipo de situação. Criança não recebe medida socioeducativa — a ela se aplicam apenas medidas de proteção do art. 101, e as socioeducativas são exclusivas do adolescente autor de ato infracional. O acolhimento institucional é medida excepcional e provisória, que não se decide no local.',
  referencia: 'Lei 8.069/1990, arts. 101, 105 e 131'
},
{
  id: 'GCM-152',
  bloco: 'Legislação específica', assunto: 'Lei 8.069/1990 — ECA', dificuldade: 'dificil',
  enunciado: 'Analise os itens a seguir sobre o adolescente a quem se atribui a prática de ato infracional:<br><br>I – A apreensão pode ocorrer em flagrante de ato infracional ou por ordem escrita e fundamentada da autoridade judiciária competente.<br>II – A internação antes da sentença pode ser determinada pelo prazo máximo de quarenta e cinco dias.<br>III – A internação constitui medida sujeita aos princípios de brevidade, excepcionalidade e respeito à condição peculiar de pessoa em desenvolvimento.<br><br>Assinale a alternativa correta:',
  alternativas: [
    'Apenas o item I está correto.',
    'Apenas os itens I e II estão corretos.',
    'Apenas os itens II e III estão corretos.',
    'Os itens I, II e III estão corretos.',
    'Nenhum dos itens está correto.'
  ],
  correta: 3,
  explicacao: 'Os três itens reproduzem o Estatuto: a apreensão exige flagrante ou ordem judicial escrita e fundamentada, a internação provisória não excede quarenta e cinco dias, e a internação submete-se aos princípios de brevidade, excepcionalidade e respeito à condição peculiar de pessoa em desenvolvimento. O prazo de quarenta e cinco dias é improrrogável e costuma ser cobrado com números trocados.',
  referencia: 'Lei 8.069/1990, arts. 106, 108 e 121'
},
{
  id: 'GCM-153',
  bloco: 'Legislação específica', assunto: 'Lei 8.069/1990 — ECA', dificuldade: 'media',
  enunciado: 'Constituem medidas de proteção aplicáveis à criança e ao adolescente, nos termos do art. 101 do ECA, EXCETO:',
  alternativas: [
    'Encaminhamento aos pais ou responsável, mediante termo de responsabilidade.',
    'Orientação, apoio e acompanhamento temporários.',
    'Matrícula e frequência obrigatórias em estabelecimento oficial de ensino fundamental.',
    'Internação em estabelecimento educacional por prática de ato infracional.',
    'Inclusão em programa oficial ou comunitário de auxílio à família, à criança e ao adolescente.'
  ],
  correta: 3,
  explicacao: 'A internação em estabelecimento educacional é medida SOCIOEDUCATIVA, do art. 112, aplicável apenas ao adolescente autor de ato infracional — não é medida de proteção. As demais alternativas constam do rol do art. 101, que se aplica sempre que os direitos da criança ou do adolescente forem ameaçados ou violados. Confundir os dois róis é o erro central do tema; note que o comando pede a exceção.',
  referencia: 'Lei 8.069/1990, arts. 101 e 112'
},

/* ======= Lei 13.869/2019 — Abuso de autoridade — 7 ==================== */
{
  id: 'GCM-154',
  bloco: 'Legislação específica', assunto: 'Lei 13.869/2019 — Abuso de autoridade', dificuldade: 'media',
  enunciado: 'Nos termos da Lei nº 13.869/2019, os crimes de abuso de autoridade são de ação penal',
  alternativas: [
    'privada, dependendo de queixa-crime do ofendido.',
    'pública incondicionada.',
    'pública condicionada à representação do ofendido.',
    'pública condicionada à requisição do Ministro da Justiça.',
    'privada subsidiária da pública, em qualquer hipótese.'
  ],
  correta: 1,
  explicacao: 'O art. 3º é expresso: os crimes previstos na lei são de ação penal pública incondicionada, o que significa que o Ministério Público pode agir independentemente de manifestação da vítima. A alternativa da ação condicionada à representação é a distratora forte, por ser o regime de vários crimes contra a pessoa — mas não é o desta lei.',
  referencia: 'Lei 13.869/2019, art. 3º'
},
{
  id: 'GCM-155',
  bloco: 'Legislação específica', assunto: 'Lei 13.869/2019 — Abuso de autoridade', dificuldade: 'dificil',
  enunciado: 'Segundo o art. 1º, § 1º, da Lei nº 13.869/2019, as condutas nela descritas constituem crime de abuso de autoridade quando praticadas pelo agente',
  alternativas: [
    'independentemente de qualquer finalidade específica, bastando a prática do ato.',
    'com a finalidade específica de prejudicar outrem ou beneficiar a si mesmo ou a terceiro, ou ainda por mero capricho ou satisfação pessoal.',
    'somente quando houver dano patrimonial efetivo ao ofendido.',
    'apenas na modalidade culposa, por negligência no exercício da função.',
    'exclusivamente quando o agente for autoridade policial.'
  ],
  correta: 1,
  explicacao: 'A lei exige dolo específico: não basta praticar o ato, é preciso a finalidade de prejudicar outrem, beneficiar a si ou a terceiro, ou o mero capricho ou satisfação pessoal. Esse elemento subjetivo é o filtro que separa o abuso do erro ou do rigor legítimo, e o § 2º reforça a ideia ao dispor que a divergência na interpretação de lei ou na avaliação de fatos e provas não configura abuso.',
  referencia: 'Lei 13.869/2019, art. 1º, §§ 1º e 2º'
},
{
  id: 'GCM-156',
  bloco: 'Legislação específica', assunto: 'Lei 13.869/2019 — Abuso de autoridade', dificuldade: 'media',
  enunciado: 'Deixar injustificadamente de comunicar prisão em flagrante à autoridade judiciária no prazo legal constitui crime previsto no art. 12 da Lei nº 13.869/2019, punido com',
  alternativas: [
    'detenção, de 3 meses a 1 ano, e multa.',
    'detenção, de 6 meses a 2 anos, e multa.',
    'detenção, de 1 a 4 anos, e multa.',
    'reclusão, de 2 a 4 anos, e multa.',
    'reclusão, de 4 a 8 anos, e multa.'
  ],
  correta: 1,
  explicacao: 'A pena do art. 12 é detenção de 6 meses a 2 anos, e multa — patamar que a lei adota para boa parte de seus tipos. O parágrafo único estende a mesma pena a quem deixa de comunicar a prisão à família do preso ou à pessoa por ele indicada, e a quem prolonga a execução de pena já extinta. A comunicação imediata da prisão é garantia do art. 5º, LXII, da Constituição.',
  referencia: 'Lei 13.869/2019, art. 12; CF, art. 5º, LXII'
},
{
  id: 'GCM-157',
  bloco: 'Legislação específica', assunto: 'Lei 13.869/2019 — Abuso de autoridade', dificuldade: 'dificil',
  enunciado: 'Sobre o sujeito ativo dos crimes de abuso de autoridade, é correto afirmar que',
  alternativas: [
    'somente policiais civis e militares podem praticá-los.',
    'pode ser qualquer agente público, servidor ou não, da administração direta, indireta ou fundacional de qualquer dos Poderes da União, dos Estados, do Distrito Federal e dos Municípios.',
    'apenas ocupantes de cargo em comissão respondem pelos crimes da lei.',
    'somente autoridades com poder de decisão final podem figurar como autores.',
    'particulares em colaboração com o Poder Público estão excluídos do alcance da lei.'
  ],
  correta: 1,
  explicacao: 'O art. 2º adota conceito amplo de agente público, alcançando servidores e não servidores de qualquer Poder e de qualquer esfera, inclusive membros do Legislativo, do Executivo e do Judiciário, e ainda os particulares em colaboração com o Poder Público, como os prestadores de serviços notariais. O guarda municipal, portanto, está plenamente sujeito à lei.',
  referencia: 'Lei 13.869/2019, art. 2º'
},
{
  id: 'GCM-158',
  bloco: 'Legislação específica', assunto: 'Lei 13.869/2019 — Abuso de autoridade', dificuldade: 'dificil',
  enunciado: 'Analise os itens a seguir, relativos aos efeitos da condenação por crime de abuso de autoridade:<br><br>I – Tornar certa a obrigação de indenizar o dano causado pelo crime.<br>II – A inabilitação para o exercício de cargo, mandato ou função pública pelo período de 1 a 5 anos.<br>III – A perda do cargo, do mandato ou da função pública.<br><br>Assinale a alternativa correta, considerando que os efeitos dos itens II e III são condicionados à reincidência em crime de abuso de autoridade e não são automáticos:',
  alternativas: [
    'Apenas o item I está correto.',
    'Apenas os itens I e II estão corretos.',
    'Apenas os itens II e III estão corretos.',
    'Os itens I, II e III estão corretos.',
    'Nenhum dos itens está correto.'
  ],
  correta: 3,
  explicacao: 'Os três efeitos constam do art. 4º. A distinção que a questão explicita é a que mais gera erro: a obrigação de indenizar é efeito genérico da condenação, ao passo que a perda do cargo e a inabilitação de 1 a 5 anos dependem de reincidência em crime de abuso de autoridade e precisam ser declaradas motivadamente na sentença — não decorrem automaticamente da condenação.',
  referencia: 'Lei 13.869/2019, art. 4º'
},
{
  id: 'GCM-159',
  bloco: 'Legislação específica', assunto: 'Lei 13.869/2019 — Abuso de autoridade', dificuldade: 'media',
  enunciado: 'Um guarda municipal, contrariado com a recusa de um cidadão em se identificar, algema-o sem que haja resistência, receio de fuga ou perigo à integridade física de quem quer que seja, apenas para constrangê-lo diante de terceiros. Considerando a Lei nº 13.869/2019, é correto afirmar que a conduta',
  alternativas: [
    'é regular, pois o uso de algemas é decisão discricionária do agente durante a abordagem.',
    'pode caracterizar crime de abuso de autoridade, uma vez que a algema foi empregada fora das hipóteses que a justificam e com finalidade de satisfação pessoal.',
    'é irrelevante penalmente, por não ter resultado lesão corporal ao abordado.',
    'somente seria ilícita se o cidadão fosse posteriormente liberado sem registro de ocorrência.',
    'configura mera infração disciplinar, sem qualquer repercussão criminal.'
  ],
  correta: 1,
  explicacao: 'O emprego de algemas exige resistência, fundado receio de fuga ou perigo à integridade física, nos termos da Súmula Vinculante 11 do STF. Usá-las fora dessas hipóteses e por capricho reúne os dois elementos do crime: a conduta abusiva e o dolo específico do art. 1º, § 1º. A ausência de lesão não descaracteriza o abuso, porque o bem jurídico protegido é a dignidade e a liberdade, não a integridade física.',
  referencia: 'Lei 13.869/2019, arts. 1º, § 1º, e 13; Súmula Vinculante 11 do STF'
},
{
  id: 'GCM-160',
  bloco: 'Legislação específica', assunto: 'Lei 13.869/2019 — Abuso de autoridade', dificuldade: 'media',
  enunciado: 'Nos termos da Lei nº 13.869/2019, NÃO configura crime de abuso de autoridade',
  alternativas: [
    'a divergência na interpretação de lei ou na avaliação de fatos e provas.',
    'a execução de captura, prisão ou busca e apreensão de pessoa que não esteja em situação de flagrante ou sem ordem escrita de autoridade judiciária.',
    'a submissão do preso a interrogatório policial durante o período de repouso noturno, salvo nas hipóteses legais.',
    'a invasão de imóvel alheio ou de suas dependências, sem determinação judicial e fora das condições legais.',
    'o constrangimento do preso a produzir prova contra si mesmo.'
  ],
  correta: 0,
  explicacao: 'O § 2º do art. 1º é uma cláusula de proteção do agente público: divergir na interpretação da lei ou na valoração de fatos e provas não configura abuso, sob pena de se criminalizar o exercício normal da função. As demais alternativas descrevem condutas expressamente tipificadas na lei. Note que o comando pede a hipótese que NÃO é crime.',
  referencia: 'Lei 13.869/2019, arts. 1º, § 2º, 13, 18 e 22'
},

/* ======= Lei 11.340/2006 — Maria da Penha — 7 ========================= */
{
  id: 'GCM-161',
  bloco: 'Legislação específica', assunto: 'Lei 11.340/2006 — Maria da Penha', dificuldade: 'media',
  enunciado: 'Leia o trecho a seguir: <i>"Qualquer ação ou omissão baseada no gênero que cause à mulher morte, lesão, sofrimento físico, sexual ou psicológico e dano moral ou patrimonial."</i><br><br>De acordo com a Lei nº 11.340/2006, o trecho define',
  alternativas: [
    'violência doméstica e familiar contra a mulher.',
    'assédio moral no ambiente de trabalho.',
    'importunação sexual.',
    'ato infracional análogo a lesão corporal.',
    'violência institucional praticada por agente público.'
  ],
  correta: 0,
  explicacao: 'O art. 5º define violência doméstica e familiar contra a mulher exatamente nesses termos, e delimita três âmbitos de ocorrência: a unidade doméstica, a família e a relação íntima de afeto — esta última independentemente de coabitação. Repare que o conceito abrange dano moral e patrimonial, e não apenas a agressão física.',
  referencia: 'Lei 11.340/2006, art. 5º'
},
{
  id: 'GCM-162',
  bloco: 'Legislação específica', assunto: 'Lei 11.340/2006 — Maria da Penha', dificuldade: 'media',
  enunciado: 'São formas de violência doméstica e familiar contra a mulher previstas no art. 7º da Lei nº 11.340/2006:',
  alternativas: [
    'física, psicológica, sexual, patrimonial e moral.',
    'física, verbal, econômica e institucional.',
    'física e sexual, apenas.',
    'psicológica, moral e digital, apenas.',
    'física, psicológica e ambiental.'
  ],
  correta: 0,
  explicacao: 'São cinco as formas: física, psicológica, sexual, patrimonial e moral. A violência patrimonial é a mais esquecida e alcança condutas como reter, subtrair ou destruir objetos, documentos pessoais e recursos econômicos da mulher. Reduzir o rol à agressão física e sexual é o erro mais comum e deixa de fora a maior parte dos casos atendidos na prática.',
  referencia: 'Lei 11.340/2006, art. 7º'
},
{
  id: 'GCM-163',
  bloco: 'Legislação específica', assunto: 'Lei 11.340/2006 — Maria da Penha', dificuldade: 'dificil',
  enunciado: 'Analise os itens a seguir sobre as medidas protetivas de urgência que obrigam o agressor, previstas no art. 22 da Lei nº 11.340/2006:<br><br>I – Suspensão da posse ou restrição do porte de armas, com comunicação ao órgão competente.<br>II – Afastamento do lar, domicílio ou local de convivência com a ofendida.<br>III – Proibição de aproximação da ofendida, de seus familiares e das testemunhas, com fixação do limite mínimo de distância.<br><br>Assinale a alternativa correta:',
  alternativas: [
    'Apenas o item I está correto.',
    'Apenas os itens I e II estão corretos.',
    'Apenas os itens II e III estão corretos.',
    'Os itens I, II e III estão corretos.',
    'Nenhum dos itens está correto.'
  ],
  correta: 3,
  explicacao: 'Os três itens constam do rol do art. 22, ao lado da proibição de contato por qualquer meio, da restrição ou suspensão de visitas aos dependentes e da prestação de alimentos provisionais. A Lei 14.550/2023 reforçou que as medidas protetivas independem da tipificação penal, do ajuizamento de ação penal ou cível e da existência de inquérito — protegem a mulher pelo risco, não pelo enquadramento.',
  referencia: 'Lei 11.340/2006, art. 22; Lei 14.550/2023'
},
{
  id: 'GCM-164',
  bloco: 'Legislação específica', assunto: 'Lei 11.340/2006 — Maria da Penha', dificuldade: 'dificil',
  enunciado: 'Descumprir decisão judicial que defere medidas protetivas de urgência previstas na Lei nº 11.340/2006 constitui',
  alternativas: [
    'mero ato atentatório à dignidade da justiça, punível apenas com multa civil.',
    'crime autônomo, previsto no art. 24-A da Lei Maria da Penha, punido com detenção de 3 meses a 2 anos.',
    'crime de desobediência comum, do art. 330 do Código Penal.',
    'infração administrativa apurável em processo disciplinar.',
    'conduta atípica, por ausência de previsão legal específica.'
  ],
  correta: 1,
  explicacao: 'O art. 24-A criou tipo penal autônomo para o descumprimento de medida protetiva, com detenção de 3 meses a 2 anos, o que afasta o enquadramento no crime de desobediência comum. O dispositivo veda ainda a concessão de fiança pela autoridade policial — apenas o juiz pode concedê-la —, detalhe que a banca costuma explorar.',
  referencia: 'Lei 11.340/2006, art. 24-A'
},
{
  id: 'GCM-165',
  bloco: 'Legislação específica', assunto: 'Lei 11.340/2006 — Maria da Penha', dificuldade: 'media',
  enunciado: 'Uma guarnição da guarda municipal é acionada e encontra mulher em situação de risco atual e iminente à sua vida, causado por companheiro que se recusa a deixar o imóvel, não havendo juiz disponível no momento. Considerando a Lei nº 11.340/2006, é correto afirmar que',
  alternativas: [
    'nada pode ser feito até a apreciação judicial, devendo a guarnição apenas orientar a vítima a procurar a delegacia no dia seguinte.',
    'a lei prevê o afastamento imediato do agressor do lar quando verificado risco atual ou iminente à vida ou à integridade física da mulher, com posterior comunicação ao juiz.',
    'o afastamento do agressor depende sempre de decisão judicial prévia, sem exceção.',
    'a guarnição deve conduzir a vítima, e não o agressor, para local diverso da residência.',
    'a situação configura conflito familiar de natureza civil, alheio à atuação da segurança pública.'
  ],
  correta: 1,
  explicacao: 'O art. 12-C prevê o afastamento imediato do agressor do lar quando houver risco atual ou iminente à vida ou à integridade física da mulher, medida que pode ser determinada pelo juiz, pelo delegado ou, quando não houver delegado disponível, por policial, com comunicação ao juiz em vinte e quatro horas. A lógica da lei é retirar o agressor, e não deslocar a vítima — e a inversão dessa lógica é justamente a distratora.',
  referencia: 'Lei 11.340/2006, art. 12-C'
},
{
  id: 'GCM-166',
  bloco: 'Legislação específica', assunto: 'Lei 11.340/2006 — Maria da Penha', dificuldade: 'media',
  enunciado: 'Nos termos do art. 41 da Lei nº 11.340/2006, aos crimes praticados com violência doméstica e familiar contra a mulher',
  alternativas: [
    'aplica-se a Lei nº 9.099/1995, admitindo-se transação penal e suspensão condicional do processo.',
    'não se aplica a Lei nº 9.099/1995, independentemente da pena prevista.',
    'aplica-se a Lei nº 9.099/1995 apenas quando a pena máxima não exceder dois anos.',
    'aplica-se a Lei nº 9.099/1995 quando houver reconciliação entre as partes.',
    'aplica-se a Lei nº 9.099/1995 somente nos crimes de menor potencial ofensivo.'
  ],
  correta: 1,
  explicacao: 'O art. 41 afasta integralmente a Lei dos Juizados Especiais, qualquer que seja a pena cominada, o que exclui transação penal, composição civil dos danos e suspensão condicional do processo nesses casos. A vedação foi declarada constitucional pelo STF e é o que impede que a violência doméstica seja tratada como infração de menor potencial ofensivo.',
  referencia: 'Lei 11.340/2006, art. 41'
},
{
  id: 'GCM-167',
  bloco: 'Legislação específica', assunto: 'Lei 11.340/2006 — Maria da Penha', dificuldade: 'media',
  enunciado: 'Sobre os âmbitos em que se configura a violência doméstica e familiar contra a mulher, nos termos do art. 5º da Lei nº 11.340/2006, assinale a alternativa correta.',
  alternativas: [
    'A relação íntima de afeto configura o âmbito de incidência da lei independentemente de coabitação, presente ou passada.',
    'A lei somente se aplica quando agressor e vítima residem sob o mesmo teto.',
    'A lei exige vínculo matrimonial formalmente constituído entre as partes.',
    'A lei alcança apenas as relações entre cônjuges e companheiros heterossexuais.',
    'A lei exclui as agressões praticadas por parentes que não residam na mesma unidade doméstica.'
  ],
  correta: 0,
  explicacao: 'O inciso III do art. 5º alcança a relação íntima de afeto, na qual o agressor conviva ou tenha convivido com a ofendida, INDEPENDENTEMENTE de coabitação — é o que permite aplicar a lei a ex-namorados e ex-companheiros. O parágrafo único acrescenta que as relações pessoais alcançadas independem de orientação sexual, o que afasta a leitura restritiva das demais alternativas.',
  referencia: 'Lei 11.340/2006, art. 5º, III e parágrafo único'
},

/* ==== Lei 10.741/2003 — Estatuto da Pessoa Idosa — 6 ================== */
{
  id: 'GCM-168',
  bloco: 'Legislação específica', assunto: 'Lei 10.741/2003 — Estatuto da Pessoa Idosa', dificuldade: 'facil',
  enunciado: 'A Lei nº 10.741/2003, que passou a denominar-se Estatuto da Pessoa Idosa por força da Lei nº 14.423/2022, destina-se a regular os direitos assegurados às pessoas com idade igual ou superior a',
  alternativas: [
    '55 anos.',
    '60 anos.',
    '62 anos.',
    '65 anos.',
    '70 anos.'
  ],
  correta: 1,
  explicacao: 'O art. 1º fixa o marco em 60 anos. A distratora de 65 anos é forte porque essa é a idade a partir da qual se assegura a gratuidade no transporte coletivo urbano, prevista no art. 39 — mas o Estatuto como um todo protege a partir dos 60. Note ainda que a Lei 14.423/2022 substituiu "idoso" por "pessoa idosa" em todo o texto, e é essa a denominação vigente.',
  referencia: 'Lei 10.741/2003, arts. 1º e 39 (Lei 14.423/2022)'
},
{
  id: 'GCM-169',
  bloco: 'Legislação específica', assunto: 'Lei 10.741/2003 — Estatuto da Pessoa Idosa', dificuldade: 'media',
  enunciado: 'Um guarda municipal é informado por vizinhos de que uma pessoa idosa vem sofrendo maus-tratos por parte de familiar com quem reside. Considerando o Estatuto da Pessoa Idosa, é correto afirmar que',
  alternativas: [
    'a suspeita ou a confirmação de violência praticada contra pessoa idosa deve ser objeto de comunicação obrigatória à autoridade policial e aos demais órgãos indicados na lei.',
    'a comunicação só é obrigatória quando houver lesão corporal comprovada por laudo pericial.',
    'a apuração depende de representação formal da própria pessoa idosa, sem a qual nada pode ser feito.',
    'a situação é matéria exclusivamente familiar, alheia à atuação dos órgãos de segurança pública.',
    'a comunicação é facultativa, cabendo ao agente avaliar a conveniência de formalizá-la.'
  ],
  correta: 0,
  explicacao: 'O art. 19 impõe comunicação obrigatória dos casos de suspeita OU confirmação de violência contra pessoa idosa à autoridade policial, ao Ministério Público e aos Conselhos do Idoso. Basta a suspeita — não se exige laudo nem representação da vítima, que frequentemente depende do próprio agressor e por isso pode não denunciar.',
  referencia: 'Lei 10.741/2003, art. 19'
},
{
  id: 'GCM-170',
  bloco: 'Legislação específica', assunto: 'Lei 10.741/2003 — Estatuto da Pessoa Idosa', dificuldade: 'dificil',
  enunciado: 'Sobre a prioridade assegurada às pessoas idosas, analise os itens a seguir:<br><br>I – É assegurada prioridade na obtenção de proteção judicial e de atendimento preferencial junto aos órgãos públicos e privados prestadores de serviços à população.<br>II – Entre as pessoas idosas, é assegurada prioridade especial às maiores de 80 anos, atendendo-se suas necessidades sempre preferencialmente em relação às demais.<br>III – A prioridade abrange a destinação privilegiada de recursos públicos nas áreas relacionadas com a proteção da pessoa idosa.<br><br>Assinale a alternativa correta:',
  alternativas: [
    'Apenas o item I está correto.',
    'Apenas os itens I e II estão corretos.',
    'Apenas os itens II e III estão corretos.',
    'Os itens I, II e III estão corretos.',
    'Nenhum dos itens está correto.'
  ],
  correta: 3,
  explicacao: 'Os três itens integram o art. 3º. A prioridade especial aos maiores de 80 anos foi inserida pela Lei 13.466/2017 e cria uma segunda camada dentro da própria prioridade — ponto frequentemente cobrado, porque muita gente supõe que todas as pessoas idosas concorrem em igualdade na fila preferencial.',
  referencia: 'Lei 10.741/2003, art. 3º e § 2º (Lei 13.466/2017)'
},
{
  id: 'GCM-171',
  bloco: 'Legislação específica', assunto: 'Lei 10.741/2003 — Estatuto da Pessoa Idosa', dificuldade: 'media',
  enunciado: 'Nos termos do art. 39 do Estatuto da Pessoa Idosa, a gratuidade dos transportes coletivos públicos urbanos e semiurbanos é assegurada',
  alternativas: [
    'a todas as pessoas com 60 anos ou mais, sem qualquer condição.',
    'aos maiores de 65 anos, devendo ser reservados 10% dos assentos, devidamente identificados.',
    'aos maiores de 70 anos, mediante cadastro prévio na concessionária.',
    'apenas às pessoas idosas de baixa renda, comprovada anualmente.',
    'somente nos serviços de transporte seletivo e especial.'
  ],
  correta: 1,
  explicacao: 'A gratuidade do art. 39 alcança os maiores de 65 anos, com reserva de 10% dos assentos, identificados com aviso legível. Aos que têm entre 60 e 65 anos a lei faculta que a legislação local disponha sobre as condições — daí a diferença entre a idade de proteção geral do Estatuto, que é 60, e a idade da gratuidade, que é 65. O dispositivo exclui expressamente os serviços seletivos e especiais quando prestados paralelamente.',
  referencia: 'Lei 10.741/2003, art. 39'
},
{
  id: 'GCM-172',
  bloco: 'Legislação específica', assunto: 'Lei 10.741/2003 — Estatuto da Pessoa Idosa', dificuldade: 'dificil',
  enunciado: 'Apropriar-se de bens, proventos, pensão ou qualquer outro rendimento de pessoa idosa, dando-lhes aplicação diversa da de sua finalidade, configura crime previsto no Estatuto da Pessoa Idosa, punido com',
  alternativas: [
    'detenção de 6 meses a 1 ano e multa.',
    'reclusão de 1 a 4 anos e multa.',
    'detenção de 2 meses a 1 ano e multa.',
    'reclusão de 4 a 8 anos e multa.',
    'apenas multa, por se tratar de crime patrimonial entre familiares.'
  ],
  correta: 1,
  explicacao: 'O art. 102 comina reclusão de 1 a 4 anos e multa a essa apropriação, e a pena se aplica ainda que o autor seja familiar — as escusas absolutórias do Código Penal não valem quando a vítima tem 60 anos ou mais, por força do art. 183, III, do CP. É justamente por isso que a última alternativa está errada.',
  referencia: 'Lei 10.741/2003, art. 102; CP, art. 183, III'
},
{
  id: 'GCM-173',
  bloco: 'Legislação específica', assunto: 'Lei 10.741/2003 — Estatuto da Pessoa Idosa', dificuldade: 'media',
  enunciado: 'Constituem direitos assegurados pelo Estatuto da Pessoa Idosa, EXCETO:',
  alternativas: [
    'A proteção contra qualquer forma de negligência, discriminação, violência, crueldade ou opressão.',
    'O atendimento preferencial imediato e individualizado junto aos órgãos públicos e privados prestadores de serviços à população.',
    'A obrigatoriedade de residir em instituição de longa permanência a partir dos 75 anos de idade.',
    'A garantia de acesso à saúde, por intermédio do Sistema Único de Saúde, com atenção integral.',
    'A prioridade na tramitação dos processos e procedimentos em que figure como parte ou interveniente.'
  ],
  correta: 2,
  explicacao: 'Não existe obrigatoriedade de institucionalização em idade alguma — ao contrário, o Estatuto privilegia a permanência da pessoa idosa junto à família e no convívio comunitário, e o acolhimento institucional é excepcional. As demais alternativas reproduzem direitos previstos na lei. Note que o comando pede o item que NÃO corresponde ao Estatuto.',
  referencia: 'Lei 10.741/2003, arts. 3º, 4º, 15 e 71'
},

/* ======= Lei 11.343/2006 — Lei de Drogas — 2 (de 6) ================== */
{
  id: 'GCM-174',
  bloco: 'Legislação específica', assunto: 'Lei 11.343/2006 — Lei de Drogas', dificuldade: 'dificil',
  enunciado: 'Nos termos do art. 28 da Lei nº 11.343/2006, quem adquire, guarda, tem em depósito, transporta ou traz consigo drogas para consumo pessoal está sujeito às seguintes penas:',
  alternativas: [
    'reclusão de 1 a 3 anos e multa.',
    'detenção de 6 meses a 2 anos e multa.',
    'advertência sobre os efeitos das drogas, prestação de serviços à comunidade e medida educativa de comparecimento a programa ou curso educativo.',
    'prisão simples de 15 dias a 3 meses.',
    'internação compulsória em estabelecimento de saúde.'
  ],
  correta: 2,
  explicacao: 'O art. 28 não comina pena privativa de liberdade: as sanções são advertência, prestação de serviços à comunidade e medida educativa de comparecimento a programa ou curso. Para distinguir consumo pessoal de tráfico, o § 2º manda considerar a natureza e a quantidade da substância, o local e as condições da ação, as circunstâncias sociais e pessoais e a conduta e os antecedentes do agente.',
  referencia: 'Lei 11.343/2006, art. 28 e § 2º'
},
{
  id: 'GCM-175',
  bloco: 'Legislação específica', assunto: 'Lei 11.343/2006 — Lei de Drogas', dificuldade: 'media',
  enunciado: 'Analise os itens a seguir sobre a finalidade do Sistema Nacional de Políticas Públicas sobre Drogas (Sisnad), instituído pela Lei nº 11.343/2006:<br><br>I – Articular, integrar, organizar e coordenar as atividades relacionadas à prevenção do uso indevido, à atenção e à reinserção social de usuários e dependentes de drogas.<br>II – Regulamentar o uso de drogas lícitas no território nacional, sem relação com políticas voltadas a usuários e dependentes.<br>III – Atuar exclusivamente na repressão ao tráfico ilícito, sem atribuições nas áreas de prevenção e reinserção social.<br><br>Assinale a alternativa correta:',
  alternativas: [
    'Apenas o item I está correto.',
    'Apenas os itens I e II estão corretos.',
    'Apenas os itens I e III estão corretos.',
    'Apenas os itens II e III estão corretos.',
    'Os itens I, II e III estão corretos.'
  ],
  correta: 0,
  explicacao: 'Somente o item I reproduz a finalidade do Sisnad. O item II inverte o objeto da lei, que trata de drogas ilícitas, e o item III restringe indevidamente o sistema à repressão — a Lei 11.343/2006 estrutura duas frentes que convivem: prevenção, atenção e reinserção de um lado, repressão à produção e ao tráfico de outro. Essa dualidade é o eixo do diploma.',
  referencia: 'Lei 11.343/2006, arts. 1º e 3º'
},
{
  id: 'GCM-176',
  bloco: 'Legislação específica', assunto: 'Lei 11.343/2006 — Lei de Drogas', dificuldade: 'media',
  enunciado: 'O crime de tráfico de drogas, previsto no art. 33, caput, da Lei nº 11.343/2006, é punido com',
  alternativas: [
    'detenção, de 1 a 3 anos, e multa.',
    'reclusão, de 5 a 15 anos, e pagamento de 500 a 1.500 dias-multa.',
    'reclusão, de 3 a 8 anos, e multa.',
    'detenção, de 6 meses a 2 anos, e prestação de serviços à comunidade.',
    'reclusão, de 12 a 30 anos, e multa.'
  ],
  correta: 1,
  explicacao: 'A pena do tráfico é reclusão de 5 a 15 anos, com multa de 500 a 1.500 dias-multa. O § 4º prevê o chamado tráfico privilegiado, com redução de um sexto a dois terços para o agente primário, de bons antecedentes, que não se dedique a atividades criminosas nem integre organização criminosa — hipótese que o STF já assentou não ter natureza hedionda.',
  referencia: 'Lei 11.343/2006, art. 33, caput e § 4º'
},
{
  id: 'GCM-177',
  bloco: 'Legislação específica', assunto: 'Lei 11.343/2006 — Lei de Drogas', dificuldade: 'dificil',
  enunciado: 'Durante abordagem, um guarda municipal encontra com um indivíduo pequena quantidade de substância entorpecente. Para determinar se a droga destinava-se a consumo pessoal, a Lei nº 11.343/2006 estabelece que o juiz atenderá',
  alternativas: [
    'exclusivamente à quantidade da substância apreendida.',
    'à natureza e à quantidade da substância, ao local e às condições em que se desenvolveu a ação, às circunstâncias sociais e pessoais, bem como à conduta e aos antecedentes do agente.',
    'apenas à confissão do próprio agente quanto à destinação da droga.',
    'somente aos antecedentes criminais do agente.',
    'exclusivamente ao laudo toxicológico definitivo.'
  ],
  correta: 1,
  explicacao: 'O § 2º do art. 28 lista um conjunto de critérios, e nenhum deles isoladamente decide: natureza e quantidade, local e condições da ação, circunstâncias sociais e pessoais, conduta e antecedentes. Reduzir a análise apenas à quantidade — a distratora mais tentadora — é justamente o que a lei não autoriza, embora seja o critério que a intuição sugere.',
  referencia: 'Lei 11.343/2006, art. 28, § 2º'
},
{
  id: 'GCM-178',
  bloco: 'Legislação específica', assunto: 'Lei 11.343/2006 — Lei de Drogas', dificuldade: 'media',
  enunciado: 'Sobre a internação voluntária de usuários e dependentes de drogas, prevista na Lei nº 11.343/2006, julgue os itens a seguir:<br><br>I – Deverá ser precedida de declaração escrita da pessoa solicitante de que optou por esse regime de tratamento.<br>II – Somente poderá ser encerrada por decisão judicial, independentemente da vontade do paciente.<br>III – Poderá ser encerrada a pedido do próprio paciente ou por determinação do médico responsável.<br><br>Assinale a alternativa correta:',
  alternativas: [
    'Apenas o item I está correto.',
    'Apenas os itens I e II estão corretos.',
    'Apenas os itens I e III estão corretos.',
    'Apenas os itens II e III estão corretos.',
    'Os itens I, II e III estão corretos.'
  ],
  correta: 2,
  explicacao: 'Os itens I e III estão corretos: a internação voluntária pressupõe declaração escrita de opção do próprio interessado e pode ser encerrada a seu pedido ou por decisão do médico responsável. O item II é falso e contradiz a natureza do instituto — se dependesse de decisão judicial para terminar, a internação deixaria de ser voluntária.',
  referencia: 'Lei 11.343/2006, art. 23-A, §§ 2º e 3º'
},
{
  id: 'GCM-179',
  bloco: 'Legislação específica', assunto: 'Lei 11.343/2006 — Lei de Drogas', dificuldade: 'media',
  enunciado: 'Constituem princípios do Sistema Nacional de Políticas Públicas sobre Drogas (Sisnad), nos termos da Lei nº 11.343/2006, EXCETO:',
  alternativas: [
    'O respeito aos direitos fundamentais da pessoa humana, especialmente quanto à sua autonomia e à sua liberdade.',
    'A promoção de consensos nacionais e internacionais para o estabelecimento das políticas sobre drogas.',
    'A criminalização do usuário com pena privativa de liberdade, como forma de dissuasão.',
    'O respeito à diversidade e às especificidades populacionais existentes.',
    'A observância do equilíbrio entre as atividades de prevenção do uso indevido e as de repressão à produção e ao tráfico.'
  ],
  correta: 2,
  explicacao: 'A lei não adota a prisão do usuário como princípio — ao contrário, o art. 28 substituiu a pena privativa de liberdade por advertência, prestação de serviços e medida educativa. As demais alternativas reproduzem princípios do art. 4º, entre eles o equilíbrio entre prevenção e repressão, que é o eixo estruturante do Sisnad. O comando pede o item que NÃO é princípio.',
  referencia: 'Lei 11.343/2006, arts. 4º e 28'
},

/* ============ Lei 13.675/2018 — SUSP — 5 ============================== */
{
  id: 'GCM-180',
  bloco: 'Legislação específica', assunto: 'Lei 13.675/2018 — SUSP', dificuldade: 'dificil',
  enunciado: 'Nos termos da Lei nº 13.675/2018, que institui o Sistema Único de Segurança Pública (Susp), as guardas municipais são consideradas',
  alternativas: [
    'integrantes estratégicos do Susp, ao lado da União, dos Estados, do Distrito Federal e dos Municípios.',
    'integrantes operacionais do Susp, ao lado das polícias federais, civis, militares e dos corpos de bombeiros militares.',
    'órgãos externos ao Susp, apenas convidados a colaborar em ações conjuntas.',
    'integrantes exclusivamente consultivos, sem participação operacional.',
    'órgãos de assessoramento das secretarias estaduais de segurança pública.'
  ],
  correta: 1,
  explicacao: 'O § 2º do art. 9º arrola as guardas municipais entre os integrantes OPERACIONAIS do Susp, ao lado das polícias, dos corpos de bombeiros militares, dos órgãos do sistema penitenciário, dos agentes de trânsito e das guardas portuárias. Integrantes estratégicos são os entes federativos e os conselhos de segurança pública — trocar as duas categorias é o erro central do tema.',
  referencia: 'Lei 13.675/2018, art. 9º, §§ 1º e 2º'
},
{
  id: 'GCM-181',
  bloco: 'Legislação específica', assunto: 'Lei 13.675/2018 — SUSP', dificuldade: 'media',
  enunciado: 'A Lei nº 13.675/2018 institui o Sistema Único de Segurança Pública e cria',
  alternativas: [
    'a Política Nacional de Segurança Pública e Defesa Social (PNSPDS).',
    'o Sistema Nacional de Políticas Públicas sobre Drogas.',
    'o Estatuto Geral das Guardas Municipais.',
    'o Sistema Nacional de Trânsito.',
    'o Conselho Nacional de Justiça.'
  ],
  correta: 0,
  explicacao: 'A lei tem duplo objeto: institui o Susp e cria a Política Nacional de Segurança Pública e Defesa Social, disciplinando a atuação integrada dos órgãos. O Sisnad vem da Lei 11.343/2006, o Estatuto Geral das Guardas da Lei 13.022/2014 e o Sistema Nacional de Trânsito do CTB — confundir as leis instituidoras é a armadilha recorrente.',
  referencia: 'Lei 13.675/2018, art. 1º'
},
{
  id: 'GCM-182',
  bloco: 'Legislação específica', assunto: 'Lei 13.675/2018 — SUSP', dificuldade: 'media',
  enunciado: 'Analise os itens a seguir sobre os princípios da Política Nacional de Segurança Pública e Defesa Social, previstos na Lei nº 13.675/2018:<br><br>I – Respeito ao ordenamento jurídico e aos direitos e garantias individuais e coletivos.<br>II – Proteção, valorização e reconhecimento dos profissionais de segurança pública.<br>III – Participação e controle social.<br><br>Assinale a alternativa correta:',
  alternativas: [
    'Apenas o item I está correto.',
    'Apenas os itens I e II estão corretos.',
    'Apenas os itens II e III estão corretos.',
    'Os itens I, II e III estão corretos.',
    'Nenhum dos itens está correto.'
  ],
  correta: 3,
  explicacao: 'Os três itens constam do art. 4º, ao lado da eficiência, da resolutividade, do atendimento humanizado às vítimas e do uso comedido e proporcional da força. A presença simultânea da proteção aos direitos individuais e da valorização dos profissionais mostra o desenho da lei: não há oposição entre garantir direitos e reconhecer quem atua na ponta.',
  referencia: 'Lei 13.675/2018, art. 4º'
},
{
  id: 'GCM-183',
  bloco: 'Legislação específica', assunto: 'Lei 13.675/2018 — SUSP', dificuldade: 'media',
  enunciado: 'Sobre a atuação integrada dos órgãos que compõem o Susp, é correto afirmar que a Lei nº 13.675/2018',
  alternativas: [
    'promove a integração e a interoperabilidade dos órgãos, preservando a autonomia e as competências de cada um.',
    'transfere às polícias federais o comando operacional de todos os órgãos estaduais e municipais.',
    'extingue as competências constitucionais dos órgãos do art. 144 da Constituição Federal.',
    'submete as guardas municipais ao comando direto das polícias militares dos Estados.',
    'condiciona a atuação dos Municípios à autorização prévia do Ministério da Justiça.'
  ],
  correta: 0,
  explicacao: 'O Susp organiza a cooperação sem suprimir competências: integração operacional, compartilhamento de informações e planejamento conjunto convivem com a autonomia de cada órgão e ente federativo. Nenhuma corporação passa a comandar outra — e supor subordinação da guarda municipal à PM contraria tanto a Lei 13.022/2014, que a subordina ao Prefeito, quanto o desenho federativo.',
  referencia: 'Lei 13.675/2018, arts. 5º e 9º; Lei 13.022/2014, art. 8º'
},
{
  id: 'GCM-184',
  bloco: 'Legislação específica', assunto: 'Lei 13.675/2018 — SUSP', dificuldade: 'dificil',
  enunciado: 'Segundo a Lei nº 13.675/2018, são integrantes ESTRATÉGICOS do Sistema Único de Segurança Pública',
  alternativas: [
    'as polícias civis e militares dos Estados.',
    'a União, os Estados, o Distrito Federal e os Municípios, por intermédio dos respectivos órgãos de segurança pública, e os conselhos de segurança pública.',
    'as guardas municipais e os agentes de trânsito.',
    'os institutos oficiais de criminalística, medicina legal e identificação.',
    'as guardas portuárias e os órgãos do sistema penitenciário.'
  ],
  correta: 1,
  explicacao: 'Os integrantes estratégicos são os entes federativos, por meio de seus órgãos de segurança pública, e os conselhos de segurança pública — quem formula e decide. As demais alternativas listam integrantes OPERACIONAIS, que executam. A questão inverte deliberadamente as categorias do art. 9º, § 1º e § 2º, que é onde a banca costuma cobrar.',
  referencia: 'Lei 13.675/2018, art. 9º, § 1º'
},

/* ==== Lei 13.060/2014 — Instrumentos de menor potencial ofensivo — 4 == */
{
  id: 'GCM-185',
  bloco: 'Legislação específica', assunto: 'Lei 13.060/2014 — Instrumentos de menor potencial ofensivo', dificuldade: 'media',
  enunciado: 'Leia o trecho a seguir: <i>"Aqueles projetados especificamente para, com baixa probabilidade de causar mortes ou lesões permanentes, conter, debilitar ou incapacitar temporariamente pessoas."</i><br><br>De acordo com a Lei nº 13.060/2014, o trecho define',
  alternativas: [
    'os instrumentos de menor potencial ofensivo.',
    'as armas de fogo de uso permitido.',
    'os equipamentos de proteção individual.',
    'os dispositivos de sinalização de emergência.',
    'os meios de contenção veicular.'
  ],
  correta: 0,
  explicacao: 'O art. 4º define instrumentos de menor potencial ofensivo exatamente nesses termos. Repare em dois pontos que a banca cobra: "baixa probabilidade" não é ausência de risco, e a incapacitação é TEMPORÁRIA. Equipamento de proteção individual protege quem o usa, e não incapacita terceiros — a finalidade é oposta.',
  referencia: 'Lei 13.060/2014, art. 4º'
},
{
  id: 'GCM-186',
  bloco: 'Legislação específica', assunto: 'Lei 13.060/2014 — Instrumentos de menor potencial ofensivo', dificuldade: 'dificil',
  enunciado: 'Nos termos do art. 2º da Lei nº 13.060/2014, os órgãos de segurança pública deverão priorizar a utilização dos instrumentos de menor potencial ofensivo, observados',
  alternativas: [
    'os princípios da legalidade, necessidade, razoabilidade e proporcionalidade, desde que o uso não coloque em risco a integridade física ou psíquica dos agentes.',
    'exclusivamente o critério da conveniência operacional definido pelo comando da corporação.',
    'a prioridade absoluta do uso de arma de fogo em qualquer abordagem.',
    'a autorização judicial prévia para cada emprego do instrumento.',
    'apenas a disponibilidade orçamentária do órgão para aquisição dos equipamentos.'
  ],
  correta: 0,
  explicacao: 'A prioridade dos instrumentos de menor potencial ofensivo é condicionada e vem acompanhada de quatro princípios: legalidade, necessidade, razoabilidade e proporcionalidade. A ressalva quanto à integridade do agente é o contrapeso — a lei não obriga o profissional a se expor a risco para preservar o agressor. Esse equilíbrio é o núcleo do uso progressivo da força.',
  referencia: 'Lei 13.060/2014, art. 2º'
},
{
  id: 'GCM-187',
  bloco: 'Legislação específica', assunto: 'Lei 13.060/2014 — Instrumentos de menor potencial ofensivo', dificuldade: 'dificil',
  enunciado: 'De acordo com o parágrafo único do art. 2º da Lei nº 13.060/2014, NÃO é legítimo o uso de arma de fogo',
  alternativas: [
    'contra pessoa em fuga que esteja desarmada ou que não represente risco imediato de morte ou de lesão aos agentes ou a terceiros.',
    'em qualquer hipótese, ainda que haja risco atual de morte ao agente.',
    'contra pessoa que ofereça resistência armada ao cumprimento de ordem legal.',
    'em legítima defesa própria, quando houver agressão injusta e atual.',
    'para conter agressão que ameace a vida de terceiros no local.'
  ],
  correta: 0,
  explicacao: 'A lei veda expressamente o disparo contra pessoa em fuga desarmada ou que não represente risco imediato de morte ou lesão, e também contra veículo que desrespeite bloqueio, salvo quando houver esse mesmo risco. A vedação não alcança a legítima defesa nem a contenção de agressão atual — supor proibição absoluta, como faz a segunda alternativa, distorce a norma.',
  referencia: 'Lei 13.060/2014, art. 2º, parágrafo único'
},
{
  id: 'GCM-188',
  bloco: 'Legislação específica', assunto: 'Lei 13.060/2014 — Instrumentos de menor potencial ofensivo', dificuldade: 'media',
  enunciado: 'O uso progressivo da força, princípio que orienta a atuação das guardas municipais e dialoga diretamente com a Lei nº 13.060/2014, significa que o agente deve',
  alternativas: [
    'empregar desde o primeiro contato o meio mais enérgico disponível, para encerrar rapidamente a ocorrência.',
    'graduar a intensidade da intervenção conforme a resistência encontrada, iniciando pela presença e pela verbalização e escalando apenas se necessário.',
    'utilizar exclusivamente instrumentos de menor potencial ofensivo, ainda que sob risco de morte.',
    'aguardar autorização do comando antes de qualquer intervenção física.',
    'aplicar sempre o mesmo nível de força, independentemente da situação concreta.'
  ],
  correta: 1,
  explicacao: 'O uso progressivo parte da presença ostensiva e da verbalização e só escala conforme a resistência encontrada, devendo recuar quando ela cessa. É princípio expresso no art. 3º da Lei 13.022/2014 e se articula com a preferência pelos instrumentos de menor potencial ofensivo. Nem o extremo de começar pelo meio mais enérgico nem o de nunca usar arma sob risco de morte correspondem à norma.',
  referencia: 'Lei 13.022/2014, art. 3º, V; Lei 13.060/2014'
},

/* ------------------------ Crimes de trânsito — 3 ---------------------- */
{
  id: 'GCM-189',
  bloco: 'Legislação de trânsito', assunto: 'Crimes de trânsito', dificuldade: 'dificil',
  enunciado: 'Conduzir veículo automotor com capacidade psicomotora alterada em razão da influência de álcool ou de outra substância psicoativa que determine dependência constitui crime previsto no art. 306 do CTB, punido com',
  alternativas: [
    'detenção, de 6 meses a 3 anos, multa e suspensão ou proibição de se obter a permissão ou a habilitação para dirigir.',
    'reclusão, de 2 a 4 anos, e multa.',
    'detenção, de 15 dias a 3 meses, ou multa.',
    'apenas multa e apreensão do veículo.',
    'reclusão, de 5 a 8 anos, e multa.'
  ],
  correta: 0,
  explicacao: 'A pena do art. 306 é detenção de 6 meses a 3 anos, multa e suspensão ou proibição de obter permissão ou habilitação. O § 1º fixa os parâmetros objetivos de comprovação: concentração igual ou superior a 6 decigramas de álcool por litro de sangue, ou 0,3 miligrama por litro de ar alveolar. A reclusão de 5 a 8 anos é a do homicídio culposo qualificado pela embriaguez, do art. 302, § 3º.',
  referencia: 'CTB, art. 306, caput e § 1º'
},
{
  id: 'GCM-190',
  bloco: 'Legislação de trânsito', assunto: 'Crimes de trânsito', dificuldade: 'media',
  enunciado: 'Nos termos do art. 301 do Código de Trânsito Brasileiro, ao condutor de veículo que, nos casos de acidente de trânsito de que resulte vítima, prestar pronto e integral socorro,',
  alternativas: [
    'não se imporá a prisão em flagrante nem se exigirá fiança.',
    'aplicar-se-á redução obrigatória da pena pela metade.',
    'será concedido perdão judicial automático.',
    'será imposta apenas a suspensão do direito de dirigir.',
    'não haverá qualquer consequência penal pelo fato.'
  ],
  correta: 0,
  explicacao: 'O art. 301 impede a prisão em flagrante e a exigência de fiança para quem presta pronto e integral socorro à vítima — é um estímulo objetivo ao socorro imediato. A regra não extingue a punibilidade nem reduz a pena por si só: o processo segue, e o condutor pode ser condenado. Confundir a não prisão em flagrante com impunidade é o erro típico.',
  referencia: 'CTB, art. 301'
},
{
  id: 'GCM-191',
  bloco: 'Legislação de trânsito', assunto: 'Crimes de trânsito', dificuldade: 'media',
  enunciado: 'Participar, na direção de veículo automotor, em via pública, de corrida, disputa ou competição automobilística não autorizada pela autoridade competente, gerando situação de risco à incolumidade pública ou privada, constitui o crime de',
  alternativas: [
    'racha, previsto no art. 308 do CTB, punido com detenção de 6 meses a 3 anos, multa e suspensão ou proibição de obter a habilitação.',
    'homicídio culposo na direção de veículo automotor.',
    'omissão de socorro no trânsito.',
    'direção sem habilitação, do art. 309 do CTB.',
    'mera infração administrativa de natureza gravíssima, sem repercussão penal.'
  ],
  correta: 0,
  explicacao: 'O art. 308 tipifica o racha, com detenção de 6 meses a 3 anos, multa e suspensão ou proibição de obter a habilitação. Os parágrafos agravam o crime conforme o resultado: reclusão de 3 a 6 anos se resulta lesão corporal de natureza grave, e de 5 a 10 anos se resulta morte. Trata-se de crime de perigo, que se consuma com a geração do risco, e não apenas de infração administrativa.',
  referencia: 'CTB, art. 308'
},

/* ------- Capacidade jurídica (arts. 1º a 10 do Código Civil) — 5 ------ */
{
  id: 'GCM-192',
  bloco: 'Noções de Direito Civil', assunto: 'Capacidade jurídica (arts. 1º a 10 do CC)', dificuldade: 'media',
  enunciado: 'Nos termos do art. 2º do Código Civil, a personalidade civil da pessoa começa',
  alternativas: [
    'do nascimento com vida, pondo a lei a salvo, desde a concepção, os direitos do nascituro.',
    'da concepção, para todos os efeitos civis e patrimoniais.',
    'do registro de nascimento no cartório competente.',
    'ao completar a pessoa dezesseis anos de idade.',
    'ao completar a pessoa dezoito anos de idade.'
  ],
  correta: 0,
  explicacao: 'A personalidade começa do nascimento com vida, mas a lei resguarda desde a concepção os direitos do nascituro — a redação combina as duas ideias, e ignorar a segunda parte é o erro mais comum. O registro é ato declaratório, não constitutivo da personalidade, e os marcos de 16 e 18 anos dizem respeito à capacidade, que é coisa distinta da personalidade.',
  referencia: 'CC, art. 2º'
},
{
  id: 'GCM-193',
  bloco: 'Noções de Direito Civil', assunto: 'Capacidade jurídica (arts. 1º a 10 do CC)', dificuldade: 'dificil',
  enunciado: 'Após as alterações promovidas pela Lei nº 13.146/2015 (Estatuto da Pessoa com Deficiência), são absolutamente incapazes de exercer pessoalmente os atos da vida civil',
  alternativas: [
    'os menores de 16 anos, apenas.',
    'os menores de 18 anos e os pródigos.',
    'os que, por enfermidade ou deficiência mental, não tiverem o necessário discernimento.',
    'os ébrios habituais e os viciados em tóxico.',
    'os que não puderem exprimir sua vontade por causa transitória.'
  ],
  correta: 0,
  explicacao: 'Depois do Estatuto da Pessoa com Deficiência, o art. 3º passou a conter uma única hipótese de incapacidade absoluta: ser menor de 16 anos. As demais alternativas descrevem hipóteses de incapacidade RELATIVA, do art. 4º — ébrios habituais, viciados em tóxico, pródigos e os que não puderem exprimir sua vontade. A deficiência mental deixou de ser, por si só, causa de incapacidade absoluta.',
  referencia: 'CC, arts. 3º e 4º (Lei 13.146/2015)'
},
{
  id: 'GCM-194',
  bloco: 'Noções de Direito Civil', assunto: 'Capacidade jurídica (arts. 1º a 10 do CC)', dificuldade: 'media',
  enunciado: 'Analise os itens a seguir, relativos às hipóteses em que cessa a incapacidade do menor, nos termos do art. 5º do Código Civil:<br><br>I – Pela concessão dos pais, ou de um deles na falta do outro, mediante instrumento público, se o menor tiver 16 anos completos.<br>II – Pelo casamento.<br>III – Pelo exercício de emprego público efetivo.<br><br>Assinale a alternativa correta:',
  alternativas: [
    'Apenas o item I está correto.',
    'Apenas os itens I e II estão corretos.',
    'Apenas os itens II e III estão corretos.',
    'Os itens I, II e III estão corretos.',
    'Nenhum dos itens está correto.'
  ],
  correta: 3,
  explicacao: 'Os três itens integram o rol do parágrafo único do art. 5º, ao lado da colação de grau em curso de ensino superior e do estabelecimento civil ou comercial ou relação de emprego que confira ao menor de 16 anos completos economia própria. São as hipóteses de emancipação, que antecipam a plena capacidade antes dos 18 anos.',
  referencia: 'CC, art. 5º, parágrafo único'
},
{
  id: 'GCM-195',
  bloco: 'Noções de Direito Civil', assunto: 'Capacidade jurídica (arts. 1º a 10 do CC)', dificuldade: 'media',
  enunciado: 'Nos termos do art. 6º do Código Civil, a existência da pessoa natural termina',
  alternativas: [
    'com a morte, presumindo-se esta, quanto aos ausentes, nos casos em que a lei autoriza a abertura de sucessão definitiva.',
    'com o cancelamento do registro civil, independentemente do óbito.',
    'com a decretação judicial de interdição.',
    'com o desaparecimento da pessoa por mais de trinta dias.',
    'com a perda da capacidade civil plena.'
  ],
  correta: 0,
  explicacao: 'A existência da pessoa natural termina com a morte, e a lei admite a morte presumida do ausente quando autoriza a abertura da sucessão definitiva. Interdição e perda de capacidade não extinguem a personalidade — apenas afetam o modo de exercício dos direitos, e a pessoa continua sendo sujeito de direitos.',
  referencia: 'CC, arts. 6º e 7º'
},
{
  id: 'GCM-196',
  bloco: 'Noções de Direito Civil', assunto: 'Capacidade jurídica (arts. 1º a 10 do CC)', dificuldade: 'facil',
  enunciado: 'Segundo o art. 1º do Código Civil,',
  alternativas: [
    'toda pessoa é capaz de direitos e deveres na ordem civil.',
    'somente os maiores de 18 anos são titulares de direitos na ordem civil.',
    'a capacidade de direito depende de reconhecimento judicial.',
    'apenas as pessoas registradas em cartório possuem direitos civis.',
    'a titularidade de direitos civis é restrita aos nacionais.'
  ],
  correta: 0,
  explicacao: 'O art. 1º consagra a capacidade de direito, que é universal: toda pessoa a possui pelo simples fato de existir. Ela não se confunde com a capacidade de fato, ou de exercício, que pode faltar ao menor e ao relativamente incapaz. É por isso que uma criança pode ser proprietária de um imóvel, embora não possa vendê-lo sozinha.',
  referencia: 'CC, art. 1º'
},

/* --- Bens considerados em si mesmos (arts. 79 a 91 do CC) — 4 --------- */
{
  id: 'GCM-197',
  bloco: 'Noções de Direito Civil', assunto: 'Bens considerados em si mesmos (arts. 79 a 91 do CC)', dificuldade: 'media',
  enunciado: 'Nos termos do art. 79 do Código Civil, são bens imóveis',
  alternativas: [
    'o solo e tudo quanto se lhe incorporar natural ou artificialmente.',
    'apenas as edificações construídas mediante alvará municipal.',
    'somente os terrenos urbanos registrados em cartório.',
    'os bens suscetíveis de remoção por força alheia, sem alteração da substância.',
    'as energias que tenham valor econômico.'
  ],
  correta: 0,
  explicacao: 'O art. 79 define imóvel como o solo e tudo quanto se lhe incorporar natural ou artificialmente — árvores, construções e o que se agrega ao terreno. A quarta alternativa descreve os bens MÓVEIS, do art. 82, e as energias com valor econômico são consideradas móveis por força do art. 83, I. O critério é a incorporação ao solo, não o registro.',
  referencia: 'CC, arts. 79, 82 e 83'
},
{
  id: 'GCM-198',
  bloco: 'Noções de Direito Civil', assunto: 'Bens considerados em si mesmos (arts. 79 a 91 do CC)', dificuldade: 'dificil',
  enunciado: 'Leia o trecho a seguir: <i>"Bens móveis que podem substituir-se por outros da mesma espécie, qualidade e quantidade."</i><br><br>De acordo com o Código Civil, o trecho define os bens',
  alternativas: [
    'consumíveis.',
    'fungíveis.',
    'divisíveis.',
    'singulares.',
    'acessórios.'
  ],
  correta: 1,
  explicacao: 'A definição é a de bens fungíveis, do art. 85 — dinheiro e sacas de café são os exemplos clássicos. Consumíveis, do art. 86, são aqueles cujo uso importa destruição imediata da própria substância, o que é critério diverso: um livro é infungível se autografado, mas não é consumível; alimentos são fungíveis e consumíveis ao mesmo tempo.',
  referencia: 'CC, arts. 85 e 86'
},
{
  id: 'GCM-199',
  bloco: 'Noções de Direito Civil', assunto: 'Bens considerados em si mesmos (arts. 79 a 91 do CC)', dificuldade: 'media',
  enunciado: 'Segundo o Código Civil, consideram-se bens divisíveis',
  alternativas: [
    'os que se podem fracionar sem alteração na sua substância, diminuição considerável de valor ou prejuízo do uso a que se destinam.',
    'todos os bens móveis, sem exceção.',
    'apenas os bens que possam ser fisicamente repartidos, ainda que percam valor.',
    'os bens que se destroem com o primeiro uso.',
    'os bens que compõem universalidade de direito.'
  ],
  correta: 0,
  explicacao: 'O art. 87 exige três condições cumulativas para a divisibilidade: preservação da substância, ausência de diminuição considerável de valor e manutenção da destinação. Um diamante pode ser fisicamente partido, mas a fração perde valor desproporcional — por isso é indivisível juridicamente, ainda que divisível fisicamente. A terceira alternativa erra exatamente ao ignorar o requisito do valor.',
  referencia: 'CC, art. 87'
},
{
  id: 'GCM-200',
  bloco: 'Noções de Direito Civil', assunto: 'Bens considerados em si mesmos (arts. 79 a 91 do CC)', dificuldade: 'media',
  enunciado: 'Nos termos do art. 83 do Código Civil, consideram-se MÓVEIS para os efeitos legais',
  alternativas: [
    'as energias que tenham valor econômico, os direitos reais sobre objetos móveis e os direitos pessoais de caráter patrimonial.',
    'os direitos reais sobre imóveis e as ações que os asseguram.',
    'o direito à sucessão aberta.',
    'as edificações que se incorporarem permanentemente ao solo.',
    'as árvores e os frutos pendentes enquanto ligados ao solo.'
  ],
  correta: 0,
  explicacao: 'O art. 83 arrola como móveis por determinação legal as energias com valor econômico, os direitos reais sobre objetos móveis e as ações correspondentes, e os direitos pessoais de caráter patrimonial e respectivas ações. Já os direitos reais sobre imóveis e o direito à sucessão aberta são considerados IMÓVEIS por força do art. 80 — a simetria entre os dois artigos é a cobrança clássica.',
  referencia: 'CC, arts. 80 e 83'
},
{
  id: 'GCM-201',
  bloco: 'Noções de Direito Civil', assunto: 'Bens considerados em si mesmos (arts. 79 a 91 do CC)', dificuldade: 'facil',
  enunciado: 'Nos termos do art. 86 do Código Civil, são bens consumíveis',
  alternativas: [
    'os bens móveis cujo uso importa destruição imediata da própria substância, bem como os destinados à alienação.',
    'os bens que podem ser substituídos por outros da mesma espécie e quantidade.',
    'os bens que se podem fracionar sem perda de valor.',
    'os bens que compõem uma universalidade de fato.',
    'os bens incorporados permanentemente ao solo.'
  ],
  correta: 0,
  explicacao: 'O art. 86 define como consumíveis os móveis cujo uso importa destruição imediata da substância, equiparando a eles os destinados à alienação — daí as mercadorias de uma loja serem juridicamente consumíveis. A segunda alternativa descreve os fungíveis, do art. 85: os conceitos costumam vir juntos na prova, mas respondem a perguntas diferentes.',
  referencia: 'CC, arts. 85 e 86'
},

/* ------- Bens públicos (arts. 98 a 103 do Código Civil) — 4 ----------- */
{
  id: 'GCM-202',
  bloco: 'Noções de Direito Civil', assunto: 'Bens públicos (arts. 98 a 103 do CC)', dificuldade: 'media',
  enunciado: 'Nos termos do art. 98 do Código Civil, são bens públicos',
  alternativas: [
    'os do domínio nacional pertencentes às pessoas jurídicas de direito público interno, sendo particulares todos os demais.',
    'todos os bens situados em território nacional, independentemente da titularidade.',
    'apenas os bens pertencentes à União.',
    'os bens de empresas públicas e sociedades de economia mista, sem exceção.',
    'somente os bens afetados a serviço público essencial.'
  ],
  correta: 0,
  explicacao: 'O critério do art. 98 é a titularidade: bens públicos são os do domínio nacional pertencentes às pessoas jurídicas de direito público interno — União, Estados, Distrito Federal, Municípios, autarquias e fundações públicas de direito público. Todos os demais são particulares, seja qual for a pessoa a que pertençam, o que exclui, em regra, os bens de empresas públicas e sociedades de economia mista, que têm personalidade de direito privado.',
  referencia: 'CC, art. 98'
},
{
  id: 'GCM-203',
  bloco: 'Noções de Direito Civil', assunto: 'Bens públicos (arts. 98 a 103 do CC)', dificuldade: 'dificil',
  enunciado: 'Analise a correspondência entre a classificação dos bens públicos e os exemplos apresentados:<br><br>I – Bens de uso comum do povo: rios, mares, estradas, ruas e praças.<br>II – Bens de uso especial: edifícios ou terrenos destinados a serviço ou estabelecimento da administração, inclusive os de suas autarquias.<br>III – Bens dominicais: os que constituem o patrimônio das pessoas jurídicas de direito público, como objeto de direito pessoal ou real de cada uma dessas entidades.<br><br>Assinale a alternativa correta:',
  alternativas: [
    'Apenas o item I está correto.',
    'Apenas os itens I e II estão corretos.',
    'Apenas os itens II e III estão corretos.',
    'Os itens I, II e III estão corretos.',
    'Nenhum dos itens está correto.'
  ],
  correta: 3,
  explicacao: 'Os três itens reproduzem os incisos do art. 99. A distinção importa na prática: praça é bem de uso comum do povo, e a guarda municipal atua justamente na proteção desses bens e das instalações de uso especial. Os dominicais formam o patrimônio disponível do ente e são os únicos que admitem alienação, observadas as exigências legais.',
  referencia: 'CC, arts. 99 e 101'
},
{
  id: 'GCM-204',
  bloco: 'Noções de Direito Civil', assunto: 'Bens públicos (arts. 98 a 103 do CC)', dificuldade: 'dificil',
  enunciado: 'Um particular ocupa área de praça municipal há mais de vinte anos, de forma mansa e pacífica, e pretende adquirir a propriedade do imóvel por usucapião. Considerando o Código Civil, é correto afirmar que',
  alternativas: [
    'a pretensão procede, pois o prazo da usucapião extraordinária já se completou.',
    'a pretensão não procede, pois os bens públicos não estão sujeitos a usucapião, qualquer que seja o prazo de posse.',
    'a pretensão procede, desde que o particular comprove ter realizado benfeitorias no local.',
    'a pretensão procede, pois praça é bem dominical e, portanto, alienável.',
    'a pretensão depende de autorização do Prefeito para ser deferida judicialmente.'
  ],
  correta: 1,
  explicacao: 'O art. 102 é categórico: os bens públicos não estão sujeitos a usucapião, e a Constituição repete a vedação nos arts. 183, § 3º, e 191, parágrafo único. Não há prazo, benfeitoria ou autorização que supere a regra. Além disso, praça é bem de uso comum do povo, e não dominical — os dominicais podem ser alienados, mas mesmo eles não se adquirem por usucapião.',
  referencia: 'CC, arts. 99, 101 e 102; CF, arts. 183, § 3º, e 191, parágrafo único'
},
{
  id: 'GCM-205',
  bloco: 'Noções de Direito Civil', assunto: 'Bens públicos (arts. 98 a 103 do CC)', dificuldade: 'media',
  enunciado: 'Sobre a alienabilidade dos bens públicos, nos termos do Código Civil, assinale a alternativa correta.',
  alternativas: [
    'Todos os bens públicos são absolutamente inalienáveis, sem exceção.',
    'Os bens de uso comum do povo e os de uso especial são inalienáveis enquanto conservarem essa qualificação; os dominicais podem ser alienados, observadas as exigências da lei.',
    'Os bens dominicais são inalienáveis, e os de uso comum podem ser vendidos livremente.',
    'A alienação de qualquer bem público depende exclusivamente de autorização judicial.',
    'Os bens de uso especial podem ser alienados sem qualquer formalidade, por serem de uso restrito da Administração.'
  ],
  correta: 1,
  explicacao: 'A inalienabilidade dos bens de uso comum e de uso especial é relativa e vinculada à destinação: perdida a afetação, por desafetação legal, o bem passa à categoria de dominical e pode ser alienado nos termos da lei. Os dominicais, por não estarem afetados a uma finalidade pública específica, já são alienáveis observadas as exigências legais — o que afasta tanto a tese da inalienabilidade absoluta quanto a inversão da terceira alternativa.',
  referencia: 'CC, arts. 100 e 101'
},

/* ---------- CPP — fundada suspeita e flagrante — 5 -------------------- */
{
  id: 'GCM-206',
  bloco: 'Processo penal e primeiros socorros', assunto: 'CPP — fundada suspeita e flagrante', dificuldade: 'dificil',
  enunciado: 'Nos termos do art. 244 do Código de Processo Penal, a busca pessoal independerá de mandado',
  alternativas: [
    'em qualquer abordagem, por decisão discricionária do agente de segurança.',
    'quando houver fundada suspeita de que a pessoa esteja na posse de arma proibida ou de objetos ou papéis que constituam corpo de delito, ou no caso de prisão.',
    'somente durante o período diurno e mediante testemunhas.',
    'apenas quando a pessoa consentir expressamente por escrito.',
    'exclusivamente quando houver prévia autorização do Ministério Público.'
  ],
  correta: 1,
  explicacao: 'A dispensa do mandado exige fundada suspeita, que é elemento objetivo e verificável, e não intuição ou aparência do abordado. O STJ tem reiterado que nervosismo, atitude suspeita genérica ou perfil racial não constituem fundada suspeita e podem tornar ilícita a prova obtida. A busca também é possível no caso de prisão, hipótese expressa do próprio artigo.',
  referencia: 'CPP, art. 244'
},
{
  id: 'GCM-207',
  bloco: 'Processo penal e primeiros socorros', assunto: 'CPP — fundada suspeita e flagrante', dificuldade: 'media',
  enunciado: 'Segundo o art. 301 do Código de Processo Penal, em relação à prisão em flagrante,',
  alternativas: [
    'qualquer do povo poderá e as autoridades policiais e seus agentes deverão prender quem quer que seja encontrado em flagrante delito.',
    'somente as autoridades policiais podem efetuar a prisão em flagrante.',
    'a prisão em flagrante depende sempre de ordem judicial prévia.',
    'apenas o ofendido pode efetuar a prisão em flagrante.',
    'a prisão em flagrante é faculdade das autoridades policiais e obrigação de qualquer do povo.'
  ],
  correta: 0,
  explicacao: 'A distinção entre os verbos é o núcleo do artigo: para o particular a prisão em flagrante é FACULDADE — o flagrante facultativo —, ao passo que para as autoridades policiais e seus agentes é DEVER, o flagrante obrigatório. A última alternativa inverte exatamente essa relação, e é a distratora mais eficaz da questão.',
  referencia: 'CPP, art. 301'
},
{
  id: 'GCM-208',
  bloco: 'Processo penal e primeiros socorros', assunto: 'CPP — fundada suspeita e flagrante', dificuldade: 'dificil',
  enunciado: 'Um guarda municipal, minutos após o acionamento, encontra indivíduo portando os objetos subtraídos de um prédio público, em situação que faz presumir ser ele o autor do furto. Nos termos do art. 302 do Código de Processo Penal, trata-se de flagrante',
  alternativas: [
    'próprio, pois o agente está cometendo a infração penal.',
    'presumido ou ficto, pois o agente é encontrado, logo depois, com objetos que fazem presumir ser ele o autor da infração.',
    'impróprio, pois o agente acaba de cometer a infração.',
    'preparado, pois houve provocação da autoridade para a prática do crime.',
    'esperado, por decorrer de campana previamente montada.'
  ],
  correta: 1,
  explicacao: 'O inciso IV do art. 302 descreve o flagrante presumido ou ficto: o agente é encontrado, logo depois, com instrumentos, armas, objetos ou papéis que façam presumir ser ele o autor. O flagrante próprio corresponde aos incisos I e II — está cometendo ou acabou de cometer —, e o impróprio, ao inciso III, da perseguição logo após. O flagrante preparado, por sua vez, é nulo, nos termos da Súmula 145 do STF.',
  referencia: 'CPP, art. 302; Súmula 145 do STF'
},
{
  id: 'GCM-209',
  bloco: 'Processo penal e primeiros socorros', assunto: 'CPP — fundada suspeita e flagrante', dificuldade: 'media',
  enunciado: 'Efetuada a prisão em flagrante, o Código de Processo Penal determina que',
  alternativas: [
    'a prisão seja comunicada imediatamente ao juiz competente, ao Ministério Público e à família do preso ou a pessoa por ele indicada.',
    'a comunicação ao juiz seja feita no prazo de setenta e duas horas, dispensada a ciência da família.',
    'a comunicação seja facultativa quando o preso confessar a autoria.',
    'a prisão seja comunicada apenas ao delegado da circunscrição.',
    'nenhuma comunicação seja necessária antes do oferecimento da denúncia.'
  ],
  correta: 0,
  explicacao: 'O art. 306 impõe comunicação IMEDIATA ao juiz competente, ao Ministério Público e à família do preso ou a pessoa por ele indicada, e o auto de prisão em flagrante deve ser encaminhado ao juiz em até vinte e quatro horas. A regra concretiza o art. 5º, LXII, da Constituição, e nenhuma dessas comunicações é dispensada por confissão.',
  referencia: 'CPP, art. 306; CF, art. 5º, LXII'
},
{
  id: 'GCM-210',
  bloco: 'Processo penal e primeiros socorros', assunto: 'CPP — fundada suspeita e flagrante', dificuldade: 'media',
  enunciado: 'Sobre a audiência de custódia, introduzida no Código de Processo Penal pela Lei nº 13.964/2019, é correto afirmar que',
  alternativas: [
    'a pessoa presa em flagrante deve ser apresentada à autoridade judicial no prazo de até vinte e quatro horas, com a presença do defensor.',
    'a apresentação ao juiz deve ocorrer no prazo de dez dias contados da prisão.',
    'a audiência é dispensável sempre que houver confissão do preso.',
    'a audiência é realizada perante o delegado de polícia que presidiu o flagrante.',
    'a audiência somente é exigida nos crimes punidos com reclusão.'
  ],
  correta: 0,
  explicacao: 'O art. 310 determina a apresentação do preso em flagrante à autoridade JUDICIAL em até vinte e quatro horas, com a presença do defensor, para que o juiz decida entre relaxar a prisão ilegal, converter o flagrante em preventiva ou conceder liberdade provisória. A finalidade é dupla: controlar a legalidade da prisão e verificar eventual maus-tratos, e por isso a audiência não se realiza perante a autoridade policial.',
  referencia: 'CPP, art. 310 (Lei 13.964/2019)'
},

/* ------------------ Noções de primeiros socorros — 4 ------------------ */
{
  id: 'GCM-211',
  bloco: 'Processo penal e primeiros socorros', assunto: 'Noções de primeiros socorros', dificuldade: 'facil',
  enunciado: 'Ao se deparar com uma vítima inconsciente e sem respiração em via pública, a primeira providência do guarda municipal, após verificar a segurança do local, deve ser',
  alternativas: [
    'acionar o serviço médico de emergência e iniciar as compressões torácicas.',
    'oferecer água à vítima para verificar se ela reage.',
    'deslocar imediatamente a vítima para o veículo da guarnição.',
    'aguardar a chegada de familiares antes de qualquer intervenção.',
    'posicionar a vítima sentada e encostada em parede próxima.'
  ],
  correta: 0,
  explicacao: 'Diante de vítima inconsciente e sem respiração, presume-se parada cardiorrespiratória: aciona-se o serviço de emergência e inicia-se de imediato a reanimação com compressões torácicas, pois cada minuto sem circulação reduz drasticamente a chance de sobrevida. Oferecer líquidos a inconsciente causa broncoaspiração, e mover a vítima sem necessidade pode agravar lesões ainda não identificadas.',
  referencia: 'Anexo II — Noções de primeiros socorros'
},
{
  id: 'GCM-212',
  bloco: 'Processo penal e primeiros socorros', assunto: 'Noções de primeiros socorros', dificuldade: 'media',
  enunciado: 'Diante de vítima consciente com hemorragia externa intensa em membro superior, a conduta inicial adequada é',
  alternativas: [
    'aplicar compressão direta sobre o ferimento, preferencialmente com pano limpo, mantendo a pressão de forma contínua.',
    'lavar o ferimento com álcool para desinfecção imediata.',
    'aplicar torniquete como primeira medida, em qualquer sangramento.',
    'retirar corpos estranhos encravados no ferimento antes de comprimir.',
    'aguardar a chegada do socorro sem qualquer intervenção.'
  ],
  correta: 0,
  explicacao: 'A compressão direta e contínua sobre o ferimento é a primeira medida e resolve a maioria dos sangramentos externos. O torniquete é recurso posterior, reservado a hemorragias que não cedem à compressão, pelo risco de comprometer o membro. Retirar corpo estranho encravado pode agravar a hemorragia, pois o objeto às vezes está tamponando o vaso lesionado.',
  referencia: 'Anexo II — Noções de primeiros socorros'
},
{
  id: 'GCM-213',
  bloco: 'Processo penal e primeiros socorros', assunto: 'Noções de primeiros socorros', dificuldade: 'media',
  enunciado: 'Ao atender pessoa em crise convulsiva, o guarda municipal deve',
  alternativas: [
    'proteger a cabeça da vítima, afastar objetos que possam feri-la e aguardar o término da crise, sem conter os movimentos nem introduzir objetos na boca.',
    'conter firmemente os braços e as pernas da vítima, para interromper os movimentos.',
    'introduzir um objeto na boca da vítima, para impedir que ela morda a língua.',
    'oferecer água ou medicamento durante a crise, para abreviá-la.',
    'erguer a vítima e transportá-la imediatamente, ainda durante a convulsão.'
  ],
  correta: 0,
  explicacao: 'A conduta correta é proteger e não intervir: afastar objetos, amparar a cabeça e deixar a crise se resolver. Conter os movimentos pode causar fraturas e luxações; introduzir objetos na boca provoca lesões dentárias e obstrução de via aérea — o mito da língua engolida não se sustenta; e oferecer líquido a pessoa sem consciência plena gera broncoaspiração.',
  referencia: 'Anexo II — Noções de primeiros socorros'
},
{
  id: 'GCM-214',
  bloco: 'Processo penal e primeiros socorros', assunto: 'Noções de primeiros socorros', dificuldade: 'dificil',
  enunciado: 'Constituem condutas adequadas no atendimento pré-hospitalar prestado pelo guarda municipal, EXCETO:',
  alternativas: [
    'Avaliar a segurança da cena antes de se aproximar da vítima, evitando tornar-se uma segunda vítima.',
    'Manter imóvel a vítima com suspeita de trauma na coluna cervical, salvo risco iminente no local.',
    'Aplicar a manobra de desobstrução das vias aéreas em vítima consciente que apresente engasgo com obstrução completa.',
    'Remover o capacete de motociclista acidentado e inconsciente para facilitar a avaliação, ainda que sem treinamento específico.',
    'Acionar o serviço médico de emergência e prestar informações objetivas sobre a vítima e o local.'
  ],
  correta: 3,
  explicacao: 'A remoção do capacete por pessoa sem treinamento é a única conduta inadequada da lista: a manobra exige técnica a quatro mãos e pode agravar lesão cervical existente, devendo ser reservada ao socorro especializado, salvo necessidade absoluta de acesso à via aérea. As demais são corretas — segurança da cena primeiro, imobilização em suspeita de trauma raquimedular, desobstrução no engasgo e acionamento do serviço de emergência. Note que o comando pede a exceção.',
  referencia: 'Anexo II — Noções de primeiros socorros'
}

]);
