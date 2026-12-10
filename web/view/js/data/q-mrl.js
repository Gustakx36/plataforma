/* =============================================================================
   MATEMÁTICA E RACIOCÍNIO LÓGICO — 100 questões
   Atende os três cargos: o conteúdo programático é literalmente idêntico nos
   níveis Médio, Médio/Técnico e Superior dos Editais 01/2026 e 02/2026.
   ========================================================================== */
Bank.registrar('mrl', [

/* ------------------------------- Operações com números reais (7) ---------- */
{
  id: 'MRL-001',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Operações com números reais', dificuldade: 'facil',
  enunciado: 'O valor da expressão <span class="cod">12 + 3 × 4 − 6 ÷ 2</span> é',
  alternativas: ['15', '21', '24', '27', '54'],
  correta: 1,
  explicacao: 'Multiplicação e divisão vêm antes de adição e subtração: 3 × 4 = 12 e 6 ÷ 2 = 3. Sobra 12 + 12 − 3 = 21. Quem resolve da esquerda para a direita sem respeitar a precedência chega a 27.',
  referencia: 'Anexo II — Operações com números reais'
},
{
  id: 'MRL-002',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Operações com números reais', dificuldade: 'media',
  enunciado: 'Um setor recebeu R$ 4.800,00 para gastar. Usou 1/4 do valor em material de escritório e 2/5 do valor em material de limpeza. Quanto sobrou?',
  alternativas: ['R$ 1.200,00', 'R$ 1.680,00', 'R$ 1.920,00', 'R$ 2.400,00', 'R$ 3.120,00'],
  correta: 1,
  explicacao: 'Escritório: 4800 ÷ 4 = 1200. Limpeza: 4800 × 2/5 = 1920. Gasto total 3120, e 4800 − 3120 = 1680. Também dá para somar as frações: 1/4 + 2/5 = 13/20, sobrando 7/20 de 4800 = 1680.',
  referencia: 'Anexo II — Operações com números reais'
},
{
  id: 'MRL-003',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Operações com números reais', dificuldade: 'media',
  enunciado: 'O valor de <span class="cod">(0,2 + 0,05) × 4</span> é',
  alternativas: ['0,1', '0,25', '0,8', '1', '1,2'],
  correta: 3,
  explicacao: 'Dentro dos parênteses, 0,2 + 0,05 = 0,25. Multiplicando por 4 chega-se a 1. Uma conferência rápida: 0,25 é um quarto, e quatro quartos formam um inteiro.',
  referencia: 'Anexo II — Operações com números reais'
},
{
  id: 'MRL-004',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Operações com números reais', dificuldade: 'facil',
  enunciado: 'Qual dos números a seguir é irracional?',
  alternativas: ['0,75', '√25', '√7', '−3', '8/2'],
  correta: 2,
  explicacao: 'Número irracional não pode ser escrito como fração de inteiros e tem representação decimal infinita e não periódica. √7 é irracional, enquanto √25 = 5, 8/2 = 4, −3 e 0,75 = 3/4 são todos racionais.',
  referencia: 'Anexo II — Operações com números reais'
},
{
  id: 'MRL-005',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Operações com números reais', dificuldade: 'media',
  enunciado: 'Em uma prova, um candidato acertou 34 questões e errou 16. A razão entre acertos e erros, na forma irredutível, é',
  alternativas: ['16/34', '17/8', '8/17', '34/50', '17/25'],
  correta: 1,
  explicacao: 'A razão pedida é acertos sobre erros, ou seja, 34/16. Dividindo os dois termos por 2, chega-se a 17/8. Inverter a ordem daria 8/17, que é a razão entre erros e acertos.',
  referencia: 'Anexo II — Operações com números reais'
},
{
  id: 'MRL-006',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Operações com números reais', dificuldade: 'dificil',
  enunciado: 'O valor de <span class="cod">2³ + √81 − (−5)</span> é',
  alternativas: ['12', '17', '22', '4', '−22'],
  correta: 2,
  explicacao: '2³ = 8 e √81 = 9. Subtrair um número negativo equivale a somar: −(−5) = +5. Assim 8 + 9 + 5 = 22. O erro comum é tratar −(−5) como −5 e chegar a 12.',
  referencia: 'Anexo II — Operações com números reais'
},
{
  id: 'MRL-007',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Operações com números reais', dificuldade: 'dificil',
  enunciado: 'Um almoxarifado tinha 1.250 resmas de papel. Foram distribuídas 3/5 do total e, em seguida, adquiridas mais 180 resmas. Quantas resmas o almoxarifado passou a ter?',
  alternativas: ['500', '680', '750', '930', '1.070'],
  correta: 1,
  explicacao: 'Distribuídas: 1250 × 3/5 = 750. Restaram 1250 − 750 = 500. Com a compra de 180, o estoque passou a 680. Quem esquece de somar a aquisição para em 500.',
  referencia: 'Anexo II — Operações com números reais'
},

/* -------------------------------------------------- MMC e MDC (5) -------- */
{
  id: 'MRL-008',
  bloco: 'Aritmética e proporcionalidade', assunto: 'MMC e MDC', dificuldade: 'facil',
  enunciado: 'O mínimo múltiplo comum entre 12 e 18 é',
  alternativas: ['6', '24', '36', '54', '216'],
  correta: 2,
  explicacao: 'Decompondo: 12 = 2² × 3 e 18 = 2 × 3². O MMC toma cada fator com o maior expoente: 2² × 3² = 36. O número 6 é o MDC, e 216 é o produto dos dois números.',
  referencia: 'Anexo II — Mínimo múltiplo comum e máximo divisor comum'
},
{
  id: 'MRL-009',
  bloco: 'Aritmética e proporcionalidade', assunto: 'MMC e MDC', dificuldade: 'media',
  enunciado: 'Duas viaturas saem da base no mesmo instante. A primeira retorna a cada 40 minutos e a segunda, a cada 60 minutos. Depois de quanto tempo elas voltarão a se encontrar na base?',
  alternativas: ['80 minutos', '100 minutos', '120 minutos', '160 minutos', '240 minutos'],
  correta: 2,
  explicacao: 'Encontros simultâneos pedem o MMC. Como 40 = 2³ × 5 e 60 = 2² × 3 × 5, o MMC é 2³ × 3 × 5 = 120 minutos, isto é, 2 horas.',
  referencia: 'Anexo II — Mínimo múltiplo comum e máximo divisor comum'
},
{
  id: 'MRL-010',
  bloco: 'Aritmética e proporcionalidade', assunto: 'MMC e MDC', dificuldade: 'media',
  enunciado: 'Um servidor precisa dividir 48 pastas azuis e 72 pastas verdes em lotes iguais, sem misturar as cores e sem sobrar pasta alguma, usando o maior número possível de pastas por lote. Quantas pastas terá cada lote?',
  alternativas: ['6', '12', '18', '24', '36'],
  correta: 3,
  explicacao: 'Como se busca o maior tamanho de lote que divide as duas quantidades, o caminho é o MDC. Com 48 = 2⁴ × 3 e 72 = 2³ × 3², o MDC é 2³ × 3 = 24.',
  referencia: 'Anexo II — Mínimo múltiplo comum e máximo divisor comum'
},
{
  id: 'MRL-011',
  bloco: 'Aritmética e proporcionalidade', assunto: 'MMC e MDC', dificuldade: 'dificil',
  enunciado: 'Sabendo que o produto de dois números é 720 e que o máximo divisor comum entre eles é 6, o mínimo múltiplo comum desses números é',
  alternativas: ['60', '90', '120', '144', '360'],
  correta: 2,
  explicacao: 'Vale a relação MDC × MMC = produto dos dois números. Logo 6 × MMC = 720, o que dá MMC = 120.',
  referencia: 'Anexo II — Mínimo múltiplo comum e máximo divisor comum'
},
{
  id: 'MRL-012',
  bloco: 'Aritmética e proporcionalidade', assunto: 'MMC e MDC', dificuldade: 'dificil',
  enunciado: 'Três alarmes de um prédio público tocam a cada 15, 20 e 25 minutos, respectivamente, e soaram juntos às 8h. A próxima vez em que soarão juntos será às',
  alternativas: ['9h00', '10h00', '11h00', '13h00', '14h00'],
  correta: 3,
  explicacao: '15 = 3 × 5, 20 = 2² × 5 e 25 = 5². O MMC é 2² × 3 × 5² = 300 minutos, ou 5 horas. Somando às 8h, chega-se às 13h.',
  referencia: 'Anexo II — Mínimo múltiplo comum e máximo divisor comum'
},

/* ------------------------------------------- Razão e proporção (6) ------- */
{
  id: 'MRL-013',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Razão e proporção', dificuldade: 'facil',
  enunciado: 'Em uma equipe de 45 servidores, a razão entre homens e mulheres é 4/5. Quantas mulheres há na equipe?',
  alternativas: ['20', '22', '25', '27', '30'],
  correta: 2,
  explicacao: 'A razão 4/5 divide o total em 4 + 5 = 9 partes. Cada parte vale 45 ÷ 9 = 5. As mulheres correspondem a 5 partes: 5 × 5 = 25. Os homens são 20.',
  referencia: 'Anexo II — Razão e proporção'
},
{
  id: 'MRL-014',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Razão e proporção', dificuldade: 'media',
  enunciado: 'Uma quantia de R$ 2.700,00 será dividida entre três setores, em partes diretamente proporcionais a 2, 3 e 4. A maior parte corresponde a',
  alternativas: ['R$ 600,00', 'R$ 900,00', 'R$ 1.200,00', 'R$ 1.350,00', 'R$ 1.800,00'],
  correta: 2,
  explicacao: 'A soma dos pesos é 2 + 3 + 4 = 9, então cada unidade vale 2700 ÷ 9 = 300. A maior parte tem peso 4: 4 × 300 = 1200.',
  referencia: 'Anexo II — Razão e proporção'
},
{
  id: 'MRL-015',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Razão e proporção', dificuldade: 'media',
  enunciado: 'Se <span class="cod">x/12 = 15/20</span>, então x vale',
  alternativas: ['6', '8', '9', '10', '16'],
  correta: 2,
  explicacao: 'Multiplicando em cruz: 20x = 12 × 15 = 180, logo x = 9. Outro caminho: 15/20 simplifica para 3/4, e 3/4 de 12 é 9.',
  referencia: 'Anexo II — Razão e proporção'
},
{
  id: 'MRL-016',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Razão e proporção', dificuldade: 'media',
  enunciado: 'Em um mapa, a escala é 1:50.000. Dois pontos separados por 6 cm no mapa correspondem, no terreno, a',
  alternativas: ['300 m', '500 m', '3 km', '5 km', '30 km'],
  correta: 2,
  explicacao: 'Cada centímetro do mapa vale 50.000 cm reais. Assim 6 cm equivalem a 300.000 cm, que são 3.000 m, ou seja, 3 km.',
  referencia: 'Anexo II — Razão e proporção'
},
{
  id: 'MRL-017',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Razão e proporção', dificuldade: 'dificil',
  enunciado: 'Uma gratificação de R$ 5.100,00 foi dividida entre dois servidores em partes inversamente proporcionais aos dias de falta de cada um: 2 e 3 dias. Quanto recebeu o servidor que faltou 3 dias?',
  alternativas: ['R$ 1.700,00', 'R$ 2.040,00', 'R$ 2.550,00', 'R$ 3.060,00', 'R$ 3.400,00'],
  correta: 1,
  explicacao: 'Divisão inversamente proporcional usa os inversos: 1/2 e 1/3, cuja soma é 5/6. Quem faltou 3 dias fica com a fração (1/3) ÷ (5/6) = 2/5 do total. Assim 5100 × 2/5 = 2040. Quem faltou 2 dias recebe 3060 — mais, coerente com a proporcionalidade inversa.',
  referencia: 'Anexo II — Razão e proporção'
},
{
  id: 'MRL-018',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Razão e proporção', dificuldade: 'dificil',
  enunciado: 'A razão entre o número de viaturas e o de motocicletas de uma corporação é 3/7. Se há 24 viaturas a menos que motocicletas, o total de veículos é',
  alternativas: ['42', '48', '54', '60', '70'],
  correta: 3,
  explicacao: 'Sejam 3k viaturas e 7k motocicletas. A diferença é 7k − 3k = 4k = 24, logo k = 6. Há 18 viaturas e 42 motocicletas, num total de 60 veículos.',
  referencia: 'Anexo II — Razão e proporção'
},

/* ---------------------------------------------------- Porcentagem (9) ---- */
{
  id: 'MRL-019',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Porcentagem', dificuldade: 'facil',
  enunciado: 'Quanto é 15% de R$ 1.200,00?',
  alternativas: ['R$ 80,00', 'R$ 120,00', 'R$ 150,00', 'R$ 180,00', 'R$ 200,00'],
  correta: 3,
  explicacao: '15% equivale a 0,15. Multiplicando, 1200 × 0,15 = 180. Um atalho: 10% são 120 e 5% são 60; somando, 180.',
  referencia: 'Anexo II — Porcentagem'
},
{
  id: 'MRL-020',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Porcentagem', dificuldade: 'media',
  enunciado: 'Um equipamento custava R$ 2.500,00 e passou a custar R$ 2.900,00. O aumento percentual foi de',
  alternativas: ['13,8%', '16%', '18%', '20%', '40%'],
  correta: 1,
  explicacao: 'O aumento em reais foi 2900 − 2500 = 400. O percentual se calcula sobre o valor inicial: 400 ÷ 2500 = 0,16, ou seja, 16%. Dividir pelo valor final levaria a 13,8%, que é o erro mais comum.',
  referencia: 'Anexo II — Porcentagem'
},
{
  id: 'MRL-021',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Porcentagem', dificuldade: 'media',
  enunciado: 'Em uma prova de 50 questões, um candidato acertou 68%. Quantas questões ele errou?',
  alternativas: ['12', '14', '16', '18', '32'],
  correta: 2,
  explicacao: 'Acertos: 50 × 0,68 = 34. Erros: 50 − 34 = 16. Também se pode calcular direto o complemento: 32% de 50 = 16.',
  referencia: 'Anexo II — Porcentagem'
},
{
  id: 'MRL-022',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Porcentagem', dificuldade: 'media',
  enunciado: 'Um produto que custa R$ 800,00 recebe desconto de 25%. O valor final é',
  alternativas: ['R$ 200,00', 'R$ 575,00', 'R$ 600,00', 'R$ 640,00', 'R$ 775,00'],
  correta: 2,
  explicacao: 'O desconto é 800 × 0,25 = 200, restando 600. Direto: pagar com 25% de desconto é pagar 75%, e 800 × 0,75 = 600.',
  referencia: 'Anexo II — Porcentagem'
},
{
  id: 'MRL-023',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Porcentagem', dificuldade: 'dificil',
  enunciado: 'Uma mercadoria sofreu aumento de 20% e, depois, desconto de 20% sobre o novo preço. Em relação ao preço original, o preço final ficou',
  alternativas: [
    'igual ao original',
    '4% menor',
    '4% maior',
    '2% menor',
    '40% maior'
  ],
  correta: 1,
  explicacao: 'Os fatores se multiplicam: 1,20 × 0,80 = 0,96. O preço final é 96% do original, ou seja, 4% menor. Percentuais sucessivos não se somam nem se anulam, porque incidem sobre bases diferentes.',
  referencia: 'Anexo II — Porcentagem'
},
{
  id: 'MRL-024',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Porcentagem', dificuldade: 'dificil',
  enunciado: 'Após um reajuste de 8%, o vencimento de um servidor passou a ser R$ 3.564,00. Qual era o vencimento antes do reajuste?',
  alternativas: ['R$ 3.100,00', 'R$ 3.279,00', 'R$ 3.300,00', 'R$ 3.400,00', 'R$ 3.480,00'],
  correta: 2,
  explicacao: 'O valor novo é 108% do antigo: 1,08 × x = 3564, logo x = 3564 ÷ 1,08 = 3300. Descontar 8% de 3564 daria 3278,88, resposta incorreta porque o percentual incide sobre o valor antigo, não sobre o novo.',
  referencia: 'Anexo II — Porcentagem'
},
{
  id: 'MRL-025',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Porcentagem', dificuldade: 'media',
  enunciado: 'De 250 processos protocolados em um mês, 60 foram indeferidos. O percentual de indeferimentos foi de',
  alternativas: ['12%', '18%', '24%', '30%', '40%'],
  correta: 2,
  explicacao: '60 ÷ 250 = 0,24, ou seja, 24%. Uma verificação: 25% de 250 seriam 62,5, então 60 tem de ficar um pouco abaixo de 25%.',
  referencia: 'Anexo II — Porcentagem'
},
{
  id: 'MRL-026',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Porcentagem', dificuldade: 'media',
  enunciado: 'Se 30% de um valor correspondem a R$ 450,00, esse valor é',
  alternativas: ['R$ 1.200,00', 'R$ 1.350,00', 'R$ 1.500,00', 'R$ 1.800,00', 'R$ 2.250,00'],
  correta: 2,
  explicacao: 'Basta dividir: 450 ÷ 0,30 = 1500. Conferindo, 30% de 1500 são exatamente 450.',
  referencia: 'Anexo II — Porcentagem'
},
{
  id: 'MRL-027',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Porcentagem', dificuldade: 'dificil',
  enunciado: 'O número de atendimentos de um setor caiu de 400 para 340. Para voltar ao patamar de 400, o número de atendimentos precisará crescer, aproximadamente,',
  alternativas: ['15%', '17,6%', '18,5%', '20%', '25%'],
  correta: 1,
  explicacao: 'A recuperação se calcula sobre a base atual: (400 − 340) ÷ 340 = 60 ÷ 340 ≈ 0,176, ou seja, cerca de 17,6%. A queda foi de 15%, mas o aumento necessário para desfazê-la é maior, porque parte de uma base menor.',
  referencia: 'Anexo II — Porcentagem'
},

/* ------------------------------- Regra de três simples e composta (9) ---- */
{
  id: 'MRL-028',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Regra de três simples e composta', dificuldade: 'facil',
  enunciado: 'Se 4 impressoras produzem 800 cópias em uma hora, quantas cópias 7 impressoras iguais produzirão no mesmo tempo?',
  alternativas: ['1.100', '1.200', '1.400', '1.600', '2.800'],
  correta: 2,
  explicacao: 'Grandezas diretamente proporcionais: cada impressora faz 800 ÷ 4 = 200 cópias por hora. Com 7 impressoras, 7 × 200 = 1400.',
  referencia: 'Anexo II — Regra de três simples e composta'
},
{
  id: 'MRL-029',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Regra de três simples e composta', dificuldade: 'media',
  enunciado: 'Seis servidores organizam um arquivo em 15 dias. Mantido o mesmo ritmo, quantos dias levarão 10 servidores?',
  alternativas: ['6 dias', '9 dias', '12 dias', '18 dias', '25 dias'],
  correta: 1,
  explicacao: 'Mais servidores, menos dias: grandezas inversamente proporcionais. O trabalho total é 6 × 15 = 90 servidores-dia. Com 10 servidores, 90 ÷ 10 = 9 dias.',
  referencia: 'Anexo II — Regra de três simples e composta'
},
{
  id: 'MRL-030',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Regra de três simples e composta', dificuldade: 'media',
  enunciado: 'Um veículo percorre 240 km com 20 litros de combustível. Quantos litros consumirá para percorrer 372 km, mantido o mesmo rendimento?',
  alternativas: ['26 litros', '28 litros', '31 litros', '33 litros', '35 litros'],
  correta: 2,
  explicacao: 'O rendimento é 240 ÷ 20 = 12 km por litro. Para 372 km: 372 ÷ 12 = 31 litros.',
  referencia: 'Anexo II — Regra de três simples e composta'
},
{
  id: 'MRL-031',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Regra de três simples e composta', dificuldade: 'media',
  enunciado: 'Se 3 kg de papel custam R$ 42,00, quanto custarão 5,5 kg do mesmo papel?',
  alternativas: ['R$ 63,00', 'R$ 70,00', 'R$ 77,00', 'R$ 84,00', 'R$ 91,00'],
  correta: 2,
  explicacao: 'O preço por quilo é 42 ÷ 3 = 14. Para 5,5 kg: 5,5 × 14 = 77.',
  referencia: 'Anexo II — Regra de três simples e composta'
},
{
  id: 'MRL-032',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Regra de três simples e composta', dificuldade: 'dificil',
  enunciado: 'Oito servidores, trabalhando 6 horas por dia, concluem um levantamento em 10 dias. Em quantos dias 12 servidores concluiriam o mesmo levantamento trabalhando 8 horas por dia?',
  alternativas: ['4 dias', '5 dias', '6 dias', '7 dias', '8 dias'],
  correta: 1,
  explicacao: 'O serviço equivale a 8 × 6 × 10 = 480 horas-servidor. Com 12 servidores e 8 horas diárias, produzem-se 96 horas-servidor por dia, e 480 ÷ 96 = 5 dias. Tanto o número de servidores quanto a jornada são inversamente proporcionais ao prazo.',
  referencia: 'Anexo II — Regra de três simples e composta'
},
{
  id: 'MRL-033',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Regra de três simples e composta', dificuldade: 'dificil',
  enunciado: 'Cinco máquinas produzem 3.000 peças em 4 dias. Quantas peças 8 máquinas iguais produzirão em 6 dias?',
  alternativas: ['4.800', '5.400', '6.000', '7.200', '9.600'],
  correta: 3,
  explicacao: 'Produção é diretamente proporcional ao número de máquinas e aos dias. Uma máquina produz 3000 ÷ (5 × 4) = 150 peças por dia. Assim, 8 × 6 × 150 = 7200.',
  referencia: 'Anexo II — Regra de três simples e composta'
},
{
  id: 'MRL-034',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Regra de três simples e composta', dificuldade: 'media',
  enunciado: 'Uma torneira enche um reservatório em 9 horas. Quanto tempo levariam 3 torneiras iguais, abertas ao mesmo tempo?',
  alternativas: ['1 hora', '3 horas', '6 horas', '12 horas', '27 horas'],
  correta: 1,
  explicacao: 'Mais torneiras, menos tempo: relação inversa. Com o triplo da vazão, o prazo cai a um terço: 9 ÷ 3 = 3 horas.',
  referencia: 'Anexo II — Regra de três simples e composta'
},
{
  id: 'MRL-035',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Regra de três simples e composta', dificuldade: 'dificil',
  enunciado: 'Uma equipe de 15 guardas cobre 45 pontos de patrulhamento em 3 turnos. Quantos pontos serão cobertos por 20 guardas em 4 turnos, mantidas as mesmas condições?',
  alternativas: ['60', '75', '80', '90', '120'],
  correta: 2,
  explicacao: 'Cada guarda cobre 45 ÷ (15 × 3) = 1 ponto por turno. Logo, 20 guardas em 4 turnos cobrem 20 × 4 × 1 = 80 pontos.',
  referencia: 'Anexo II — Regra de três simples e composta'
},
{
  id: 'MRL-036',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Regra de três simples e composta', dificuldade: 'media',
  enunciado: 'Para atender 120 pessoas são necessários 18 kg de alimento. Para atender 200 pessoas, mantida a mesma proporção, serão necessários',
  alternativas: ['24 kg', '27 kg', '30 kg', '33 kg', '36 kg'],
  correta: 2,
  explicacao: 'Cada pessoa consome 18 ÷ 120 = 0,15 kg. Para 200 pessoas: 200 × 0,15 = 30 kg.',
  referencia: 'Anexo II — Regra de três simples e composta'
},

/* --------------------------- Média aritmética simples e ponderada (5) ---- */
{
  id: 'MRL-037',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Média aritmética simples e ponderada', dificuldade: 'facil',
  enunciado: 'A média aritmética simples dos números 7, 10, 12 e 15 é',
  alternativas: ['10', '11', '11,5', '12', '44'],
  correta: 1,
  explicacao: 'A soma é 7 + 10 + 12 + 15 = 44, e dividindo por 4 valores chega-se a 11.',
  referencia: 'Anexo II — Média aritmética simples e ponderada'
},
{
  id: 'MRL-038',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Média aritmética simples e ponderada', dificuldade: 'media',
  enunciado: 'Em um processo seletivo, a prova objetiva tem peso 3 e a prova prática, peso 2. Um candidato obteve 8,0 na objetiva e 6,0 na prática. Sua média ponderada é',
  alternativas: ['6,8', '7,0', '7,2', '7,5', '8,0'],
  correta: 2,
  explicacao: 'Multiplica-se cada nota pelo seu peso e divide-se pela soma dos pesos: (8 × 3 + 6 × 2) ÷ 5 = (24 + 12) ÷ 5 = 36 ÷ 5 = 7,2. A média simples daria 7,0 — valor menor, porque ignoraria o peso maior da nota mais alta.',
  referencia: 'Anexo II — Média aritmética simples e ponderada'
},
{
  id: 'MRL-039',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Média aritmética simples e ponderada', dificuldade: 'media',
  enunciado: 'A média de atendimentos diários de um setor, em cinco dias, foi 42. Nos quatro primeiros dias houve 38, 45, 40 e 44 atendimentos. Quantos atendimentos houve no quinto dia?',
  alternativas: ['39', '41', '43', '45', '47'],
  correta: 2,
  explicacao: 'A soma dos cinco dias tem de ser 42 × 5 = 210. Os quatro primeiros somam 38 + 45 + 40 + 44 = 167, então o quinto dia teve 210 − 167 = 43 atendimentos.',
  referencia: 'Anexo II — Média aritmética simples e ponderada'
},
{
  id: 'MRL-040',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Média aritmética simples e ponderada', dificuldade: 'dificil',
  enunciado: 'Uma turma de 20 alunos teve média 6,0 em uma avaliação. Outra turma, de 30 alunos, teve média 8,0. A média das duas turmas reunidas é',
  alternativas: ['6,8', '7,0', '7,2', '7,5', '8,0'],
  correta: 2,
  explicacao: 'A média conjunta é ponderada pelo número de alunos: (20 × 6 + 30 × 8) ÷ 50 = (120 + 240) ÷ 50 = 360 ÷ 50 = 7,2. Fazer a média simples entre 6 e 8 daria 7,0, ignorando que a turma maior é a de melhor desempenho.',
  referencia: 'Anexo II — Média aritmética simples e ponderada'
},
{
  id: 'MRL-041',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Média aritmética simples e ponderada', dificuldade: 'dificil',
  enunciado: 'Um candidato fez quatro provas com pesos 1, 2, 3 e 4, obtendo respectivamente 5,0, 6,0, 7,0 e x. Para que a média ponderada seja exatamente 7,0, o valor de x deve ser',
  alternativas: ['6,0', '7,0', '7,5', '8,0', '8,5'],
  correta: 3,
  explicacao: 'A soma dos pesos é 1 + 2 + 3 + 4 = 10, então a soma ponderada precisa valer 7,0 × 10 = 70. As três primeiras contribuem com 5 × 1 + 6 × 2 + 7 × 3 = 5 + 12 + 21 = 38. Falta 32, que vem de 4x, logo x = 8,0. Conferindo: (5 + 12 + 21 + 32) ÷ 10 = 70 ÷ 10 = 7,0.',
  referencia: 'Anexo II — Média aritmética simples e ponderada'
},

/* -------------------------------------------------- Juros simples (5) ---- */
{
  id: 'MRL-042',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Juros simples', dificuldade: 'facil',
  enunciado: 'Um capital de R$ 2.000,00 é aplicado a juros simples de 2% ao mês. Qual o valor dos juros após 5 meses?',
  alternativas: ['R$ 100,00', 'R$ 150,00', 'R$ 200,00', 'R$ 250,00', 'R$ 400,00'],
  correta: 2,
  explicacao: 'No regime simples, J = C × i × t = 2000 × 0,02 × 5 = 200. Os juros incidem sempre sobre o capital inicial, sem capitalização.',
  referencia: 'Anexo II — Juro simples'
},
{
  id: 'MRL-043',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Juros simples', dificuldade: 'media',
  enunciado: 'Aplicando R$ 5.000,00 a juros simples de 1,5% ao mês durante 8 meses, o montante final será',
  alternativas: ['R$ 5.400,00', 'R$ 5.600,00', 'R$ 5.750,00', 'R$ 6.000,00', 'R$ 6.600,00'],
  correta: 1,
  explicacao: 'Juros: 5000 × 0,015 × 8 = 600. Montante é capital mais juros: 5000 + 600 = 5600. Cuidado para não confundir juros com montante.',
  referencia: 'Anexo II — Juro simples'
},
{
  id: 'MRL-044',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Juros simples', dificuldade: 'media',
  enunciado: 'Em quantos meses um capital de R$ 3.000,00 rende R$ 540,00 de juros simples, à taxa de 3% ao mês?',
  alternativas: ['4 meses', '5 meses', '6 meses', '8 meses', '10 meses'],
  correta: 2,
  explicacao: 'De J = C × i × t, tem-se 540 = 3000 × 0,03 × t, ou seja, 540 = 90t, logo t = 6 meses.',
  referencia: 'Anexo II — Juro simples'
},
{
  id: 'MRL-045',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Juros simples', dificuldade: 'dificil',
  enunciado: 'Um capital aplicado a juros simples de 2% ao mês durante 1 ano e meio produziu montante de R$ 8.160,00. O capital aplicado foi de',
  alternativas: ['R$ 6.000,00', 'R$ 6.400,00', 'R$ 6.800,00', 'R$ 7.000,00', 'R$ 7.200,00'],
  correta: 0,
  explicacao: 'Um ano e meio são 18 meses, então os juros equivalem a 0,02 × 18 = 0,36 do capital. O montante é capital mais juros: 1,36 × C = 8160, logo C = 8160 ÷ 1,36 = 6000. Conferindo: 6000 × 0,36 = 2160 de juros, e 6000 + 2160 = 8160.',
  referencia: 'Anexo II — Juro simples'
},
{
  id: 'MRL-046',
  bloco: 'Aritmética e proporcionalidade', assunto: 'Juros simples', dificuldade: 'dificil',
  enunciado: 'A que taxa mensal de juros simples um capital de R$ 4.500,00 deve ser aplicado para render R$ 810,00 em 6 meses?',
  alternativas: ['1,5% ao mês', '2% ao mês', '2,5% ao mês', '3% ao mês', '3,5% ao mês'],
  correta: 3,
  explicacao: 'De 810 = 4500 × i × 6, vem 810 = 27000 i, logo i = 0,03, ou seja, 3% ao mês.',
  referencia: 'Anexo II — Juro simples'
},

/* --------------------------- Sistema de equações do 1º grau (6) ---------- */
{
  id: 'MRL-047',
  bloco: 'Álgebra, grandezas e medidas', assunto: 'Sistema de equações do 1º grau', dificuldade: 'facil',
  enunciado: 'Resolvendo o sistema <span class="cod">x + y = 20</span> e <span class="cod">x − y = 4</span>, os valores de x e y são, respectivamente,',
  alternativas: ['10 e 10', '12 e 8', '14 e 6', '16 e 4', '18 e 2'],
  correta: 1,
  explicacao: 'Somando as duas equações elimina-se y: 2x = 24, logo x = 12. Substituindo na primeira, y = 8. Conferindo: 12 + 8 = 20 e 12 − 8 = 4.',
  referencia: 'Anexo II — Sistema de equações do 1º grau'
},
{
  id: 'MRL-048',
  bloco: 'Álgebra, grandezas e medidas', assunto: 'Sistema de equações do 1º grau', dificuldade: 'media',
  enunciado: 'Em um estacionamento há carros e motos, num total de 40 veículos e 130 rodas. Quantas motos há?',
  alternativas: ['10', '15', '20', '25', '30'],
  correta: 1,
  explicacao: 'Com c + m = 40 e 4c + 2m = 130, substitui-se c = 40 − m: 4(40 − m) + 2m = 130, ou 160 − 2m = 130, logo m = 15. Há 15 motos e 25 carros.',
  referencia: 'Anexo II — Sistema de equações do 1º grau'
},
{
  id: 'MRL-049',
  bloco: 'Álgebra, grandezas e medidas', assunto: 'Sistema de equações do 1º grau', dificuldade: 'media',
  enunciado: 'Três canetas e duas borrachas custam R$ 19,00. Duas canetas e três borrachas custam R$ 16,00. O preço de uma caneta é',
  alternativas: ['R$ 2,00', 'R$ 3,00', 'R$ 4,00', 'R$ 5,00', 'R$ 6,00'],
  correta: 3,
  explicacao: 'De 3c + 2b = 19 e 2c + 3b = 16, somando obtém-se 5c + 5b = 35, logo c + b = 7. Subtraindo as originais: c − b = 3. Somando as duas últimas, 2c = 10 e c = 5. A borracha custa R$ 2,00.',
  referencia: 'Anexo II — Sistema de equações do 1º grau'
},
{
  id: 'MRL-050',
  bloco: 'Álgebra, grandezas e medidas', assunto: 'Sistema de equações do 1º grau', dificuldade: 'media',
  enunciado: 'A soma de dois números é 96 e um deles é o triplo do outro. O menor deles é',
  alternativas: ['18', '24', '32', '48', '72'],
  correta: 1,
  explicacao: 'Com x + 3x = 96, tem-se 4x = 96 e x = 24. O maior é 72, e a soma confere.',
  referencia: 'Anexo II — Sistema de equações do 1º grau'
},
{
  id: 'MRL-051',
  bloco: 'Álgebra, grandezas e medidas', assunto: 'Sistema de equações do 1º grau', dificuldade: 'dificil',
  enunciado: 'Um setor comprou pastas a R$ 6,00 e blocos a R$ 4,00, num total de 90 itens e R$ 460,00 de despesa. Quantas pastas foram compradas?',
  alternativas: ['30', '40', '50', '55', '60'],
  correta: 2,
  explicacao: 'Sejam p pastas e b blocos: p + b = 90 e 6p + 4b = 460. Substituindo b = 90 − p: 6p + 360 − 4p = 460, ou 2p = 100, logo p = 50. Foram 50 pastas e 40 blocos.',
  referencia: 'Anexo II — Sistema de equações do 1º grau'
},
{
  id: 'MRL-052',
  bloco: 'Álgebra, grandezas e medidas', assunto: 'Sistema de equações do 1º grau', dificuldade: 'dificil',
  enunciado: 'A idade de um pai é o quádruplo da idade do filho. Daqui a 12 anos, será o dobro. A idade atual do filho é',
  alternativas: ['4 anos', '5 anos', '6 anos', '8 anos', '10 anos'],
  correta: 2,
  explicacao: 'Sejam f a idade do filho e 4f a do pai. Em 12 anos: 4f + 12 = 2(f + 12), ou 4f + 12 = 2f + 24, logo 2f = 12 e f = 6. Hoje o pai tem 24; em 12 anos serão 36 e 18, e 36 é o dobro de 18.',
  referencia: 'Anexo II — Sistema de equações do 1º grau'
},

/* --------------------- Relação entre grandezas: tabelas e gráficos (7) --- */
{
  id: 'MRL-053',
  bloco: 'Álgebra, grandezas e medidas', assunto: 'Relação entre grandezas: tabelas e gráficos', dificuldade: 'facil',
  enunciado: 'A tabela mostra o número de atendimentos de um posto em quatro meses.<pre>Mês        Atendimentos\nJaneiro         320\nFevereiro       280\nMarço           410\nAbril           390</pre>O total de atendimentos no período foi de',
  alternativas: ['1.200', '1.300', '1.400', '1.480', '1.500'],
  correta: 2,
  explicacao: 'Somando: 320 + 280 = 600; 410 + 390 = 800; total 1.400 atendimentos.',
  referencia: 'Anexo II — Relação entre grandezas: tabelas e gráficos'
},
{
  id: 'MRL-054',
  bloco: 'Álgebra, grandezas e medidas', assunto: 'Relação entre grandezas: tabelas e gráficos', dificuldade: 'media',
  enunciado: 'Considere a tabela de ocorrências registradas por turno.<pre>Turno      Ocorrências\nManhã            45\nTarde            60\nNoite            95</pre>O percentual de ocorrências registradas no turno da noite, em relação ao total, é de',
  alternativas: ['32,5%', '38%', '42,5%', '47,5%', '52%'],
  correta: 3,
  explicacao: 'O total é 45 + 60 + 95 = 200. À noite: 95 ÷ 200 = 0,475, ou seja, 47,5%.',
  referencia: 'Anexo II — Relação entre grandezas: tabelas e gráficos'
},
{
  id: 'MRL-055',
  bloco: 'Álgebra, grandezas e medidas', assunto: 'Relação entre grandezas: tabelas e gráficos', dificuldade: 'media',
  enunciado: 'Um gráfico de setores representa a distribuição de 720 processos entre quatro setores. O setor A ocupa um ângulo central de 90°. Quantos processos estão no setor A?',
  alternativas: ['90', '120', '160', '180', '240'],
  correta: 3,
  explicacao: 'O círculo inteiro tem 360° e representa os 720 processos. Um setor de 90° corresponde a 90/360 = 1/4 do total, ou seja, 180 processos.',
  referencia: 'Anexo II — Relação entre grandezas: tabelas e gráficos'
},
{
  id: 'MRL-056',
  bloco: 'Álgebra, grandezas e medidas', assunto: 'Relação entre grandezas: tabelas e gráficos', dificuldade: 'media',
  enunciado: 'A tabela mostra o consumo de combustível de quatro viaturas.<pre>Viatura   Km rodados   Litros\nA             480         40\nB             540         45\nC             620         50\nD             336         28</pre>A viatura com <b>maior</b> rendimento, em quilômetros por litro, é a',
  alternativas: ['A', 'B', 'C', 'D', 'A e B, empatadas'],
  correta: 2,
  explicacao: 'Rendimento é quilômetros divididos por litros: A = 480 ÷ 40 = 12; B = 540 ÷ 45 = 12; C = 620 ÷ 50 = 12,4; D = 336 ÷ 28 = 12. O maior é o da viatura C. Comparar apenas a quilometragem levaria a escolher C também, mas por motivo errado — quem rodou mais não é necessariamente quem rende mais.',
  referencia: 'Anexo II — Relação entre grandezas: tabelas e gráficos'
},
{
  id: 'MRL-057',
  bloco: 'Álgebra, grandezas e medidas', assunto: 'Relação entre grandezas: tabelas e gráficos', dificuldade: 'dificil',
  enunciado: 'Um gráfico de barras mostra o número de multas aplicadas em quatro meses: 120, 150, 180 e 210. Sobre esses dados, é correto afirmar que',
  alternativas: [
    'a média mensal foi de 150 multas.',
    'o crescimento entre meses consecutivos foi sempre de 30 multas, e a média mensal foi de 165.',
    'o crescimento percentual entre meses consecutivos foi constante.',
    'o total do período foi de 640 multas.',
    'o mês de maior crescimento percentual foi o último.'
  ],
  correta: 1,
  explicacao: 'As diferenças são todas de 30, e a soma 120 + 150 + 180 + 210 = 660 dividida por 4 dá média 165. O crescimento percentual, porém, cai a cada mês: 25%, 20% e cerca de 16,7% — crescimento absoluto constante não significa crescimento percentual constante.',
  referencia: 'Anexo II — Relação entre grandezas: tabelas e gráficos'
},
{
  id: 'MRL-058',
  bloco: 'Álgebra, grandezas e medidas', assunto: 'Relação entre grandezas: tabelas e gráficos', dificuldade: 'media',
  enunciado: 'Duas grandezas são inversamente proporcionais quando',
  alternativas: [
    'ao dobrar uma, a outra também dobra.',
    'ao dobrar uma, a outra se reduz à metade, mantendo constante o produto entre elas.',
    'a soma entre elas permanece constante.',
    'a diferença entre elas permanece constante.',
    'ambas crescem, mas em ritmos diferentes.'
  ],
  correta: 1,
  explicacao: 'Na proporcionalidade inversa o produto das grandezas é constante: se uma dobra, a outra cai pela metade. Na proporcionalidade direta é o quociente que se mantém constante.',
  referencia: 'Anexo II — Relação entre grandezas: tabelas e gráficos'
},
{
  id: 'MRL-059',
  bloco: 'Álgebra, grandezas e medidas', assunto: 'Relação entre grandezas: tabelas e gráficos', dificuldade: 'dificil',
  enunciado: 'A tabela mostra processos protocolados e concluídos em três meses.<pre>Mês       Protocolados   Concluídos\nAbril           180           150\nMaio            200           170\nJunho           160           190</pre>Considerando que no início de abril não havia processos pendentes, o estoque de processos pendentes ao final de junho era de',
  alternativas: ['0', '10', '20', '30', '40'],
  correta: 3,
  explicacao: 'Entram 180 + 200 + 160 = 540 processos e saem 150 + 170 + 190 = 510. O estoque pendente é 540 − 510 = 30 processos.',
  referencia: 'Anexo II — Relação entre grandezas: tabelas e gráficos'
},

/* ------------------------------------ Sistemas de medidas usuais (4) ----- */
{
  id: 'MRL-060',
  bloco: 'Álgebra, grandezas e medidas', assunto: 'Sistemas de medidas usuais', dificuldade: 'facil',
  enunciado: 'Quantos mililitros há em 2,5 litros?',
  alternativas: ['25 ml', '250 ml', '2.500 ml', '25.000 ml', '250.000 ml'],
  correta: 2,
  explicacao: 'Um litro tem 1.000 mililitros, então 2,5 × 1.000 = 2.500 ml.',
  referencia: 'Anexo II — Sistemas de medidas usuais'
},
{
  id: 'MRL-061',
  bloco: 'Álgebra, grandezas e medidas', assunto: 'Sistemas de medidas usuais', dificuldade: 'media',
  enunciado: 'Um terreno tem 1.500 m². Sua área, em hectares, é',
  alternativas: ['0,015 ha', '0,15 ha', '1,5 ha', '15 ha', '150 ha'],
  correta: 1,
  explicacao: 'Um hectare equivale a 10.000 m². Assim, 1.500 ÷ 10.000 = 0,15 ha.',
  referencia: 'Anexo II — Sistemas de medidas usuais'
},
{
  id: 'MRL-062',
  bloco: 'Álgebra, grandezas e medidas', assunto: 'Sistemas de medidas usuais', dificuldade: 'media',
  enunciado: 'Uma viatura percorreu 3.400 metros. Essa distância, em quilômetros, é',
  alternativas: ['0,34 km', '3,4 km', '34 km', '340 km', '3.400 km'],
  correta: 1,
  explicacao: 'Um quilômetro tem 1.000 metros, então 3.400 ÷ 1.000 = 3,4 km.',
  referencia: 'Anexo II — Sistemas de medidas usuais'
},
{
  id: 'MRL-063',
  bloco: 'Álgebra, grandezas e medidas', assunto: 'Sistemas de medidas usuais', dificuldade: 'dificil',
  enunciado: 'Um plantão teve início às 22h40 de uma terça-feira e terminou às 6h20 da quarta-feira. A duração do plantão foi de',
  alternativas: ['6h20min', '7h20min', '7h40min', '8h20min', '8h40min'],
  correta: 2,
  explicacao: 'De 22h40 até a meia-noite passam-se 1h20. Da meia-noite até 6h20 passam-se mais 6h20. Somando: 7h40min.',
  referencia: 'Anexo II — Sistemas de medidas usuais'
},

/* --------------------------------------------------- Geometria (11) ----- */
{
  id: 'MRL-064',
  bloco: 'Geometria', assunto: 'Noções de geometria: perímetro, área, volume, ângulo e Pitágoras', dificuldade: 'facil',
  enunciado: 'Um terreno retangular mede 20 m de comprimento por 12 m de largura. Seu perímetro é',
  alternativas: ['32 m', '44 m', '64 m', '120 m', '240 m'],
  correta: 2,
  explicacao: 'O perímetro do retângulo é a soma dos quatro lados: 2 × (20 + 12) = 64 m. O valor 240 seria a área, em metros quadrados.',
  referencia: 'Anexo II — Noções de geometria: forma, perímetro, área'
},
{
  id: 'MRL-065',
  bloco: 'Geometria', assunto: 'Noções de geometria: perímetro, área, volume, ângulo e Pitágoras', dificuldade: 'facil',
  enunciado: 'A área de um quadrado cujo lado mede 9 cm é',
  alternativas: ['18 cm²', '36 cm²', '72 cm²', '81 cm²', '90 cm²'],
  correta: 3,
  explicacao: 'A área do quadrado é o lado ao quadrado: 9 × 9 = 81 cm². O valor 36 seria o perímetro, em centímetros.',
  referencia: 'Anexo II — Noções de geometria: área'
},
{
  id: 'MRL-066',
  bloco: 'Geometria', assunto: 'Noções de geometria: perímetro, área, volume, ângulo e Pitágoras', dificuldade: 'media',
  enunciado: 'Um triângulo retângulo tem catetos de 9 cm e 12 cm. A hipotenusa mede',
  alternativas: ['13 cm', '14 cm', '15 cm', '18 cm', '21 cm'],
  correta: 2,
  explicacao: 'Pelo Teorema de Pitágoras, h² = 9² + 12² = 81 + 144 = 225, logo h = 15 cm. É o conhecido triângulo 3-4-5, aqui multiplicado por 3.',
  referencia: 'Anexo II — Noções de geometria: teorema de Pitágoras'
},
{
  id: 'MRL-067',
  bloco: 'Geometria', assunto: 'Noções de geometria: perímetro, área, volume, ângulo e Pitágoras', dificuldade: 'media',
  enunciado: 'Uma caixa em forma de paralelepípedo mede 40 cm × 30 cm × 25 cm. Seu volume, em litros, é',
  alternativas: ['3 litros', '15 litros', '30 litros', '95 litros', '300 litros'],
  correta: 2,
  explicacao: 'O volume é 40 × 30 × 25 = 30.000 cm³. Como 1 litro equivale a 1.000 cm³, o resultado é 30 litros.',
  referencia: 'Anexo II — Noções de geometria: volume'
},
{
  id: 'MRL-068',
  bloco: 'Geometria', assunto: 'Noções de geometria: perímetro, área, volume, ângulo e Pitágoras', dificuldade: 'media',
  enunciado: 'Dois ângulos são complementares e um deles mede 37°. O outro mede',
  alternativas: ['43°', '53°', '63°', '143°', '153°'],
  correta: 1,
  explicacao: 'Ângulos complementares somam 90°, então o outro mede 90° − 37° = 53°. Se fossem suplementares, somariam 180° e o outro mediria 143°.',
  referencia: 'Anexo II — Noções de geometria: ângulo'
},
{
  id: 'MRL-069',
  bloco: 'Geometria', assunto: 'Noções de geometria: perímetro, área, volume, ângulo e Pitágoras', dificuldade: 'media',
  enunciado: 'A área de um triângulo de base 14 cm e altura 9 cm é',
  alternativas: ['23 cm²', '46 cm²', '63 cm²', '126 cm²', '252 cm²'],
  correta: 2,
  explicacao: 'A área do triângulo é base vezes altura dividido por dois: (14 × 9) ÷ 2 = 126 ÷ 2 = 63 cm².',
  referencia: 'Anexo II — Noções de geometria: área'
},
{
  id: 'MRL-070',
  bloco: 'Geometria', assunto: 'Noções de geometria: perímetro, área, volume, ângulo e Pitágoras', dificuldade: 'dificil',
  enunciado: 'Uma sala retangular de 6 m por 4,5 m será revestida com pisos quadrados de 30 cm de lado. Desconsiderando perdas, quantos pisos serão necessários?',
  alternativas: ['180', '250', '300', '360', '450'],
  correta: 2,
  explicacao: 'A área da sala é 6 × 4,5 = 27 m². Cada piso tem 0,30 × 0,30 = 0,09 m². Dividindo, 27 ÷ 0,09 = 300 pisos.',
  referencia: 'Anexo II — Noções de geometria: área'
},
{
  id: 'MRL-071',
  bloco: 'Geometria', assunto: 'Noções de geometria: perímetro, área, volume, ângulo e Pitágoras', dificuldade: 'dificil',
  enunciado: 'Um reservatório em forma de paralelepípedo tem base de 2 m por 1,5 m e altura de 1,2 m. Se estiver com 3/4 de sua capacidade, o volume de água nele contido é de',
  alternativas: ['1.800 litros', '2.400 litros', '2.700 litros', '3.000 litros', '3.600 litros'],
  correta: 2,
  explicacao: 'A capacidade total é 2 × 1,5 × 1,2 = 3,6 m³, ou 3.600 litros, já que 1 m³ equivale a 1.000 litros. Três quartos disso são 2.700 litros.',
  referencia: 'Anexo II — Noções de geometria: volume'
},
{
  id: 'MRL-072',
  bloco: 'Geometria', assunto: 'Noções de geometria: perímetro, área, volume, ângulo e Pitágoras', dificuldade: 'media',
  enunciado: 'A soma dos ângulos internos de um triângulo qualquer é sempre',
  alternativas: ['90°', '180°', '270°', '360°', 'variável, conforme o tipo de triângulo'],
  correta: 1,
  explicacao: 'Em qualquer triângulo plano, os ângulos internos somam 180°. O valor 360° corresponde à soma dos ângulos internos de um quadrilátero.',
  referencia: 'Anexo II — Noções de geometria: ângulo'
},
{
  id: 'MRL-073',
  bloco: 'Geometria', assunto: 'Noções de geometria: perímetro, área, volume, ângulo e Pitágoras', dificuldade: 'dificil',
  enunciado: 'Uma escada de 5 m de comprimento está apoiada em uma parede, com a base afastada 3 m do pé da parede. A que altura da parede a escada se apoia?',
  alternativas: ['2 m', '3,5 m', '4 m', '4,5 m', '8 m'],
  correta: 2,
  explicacao: 'A escada é a hipotenusa e a distância até a parede é um cateto. Por Pitágoras, altura² = 5² − 3² = 25 − 9 = 16, logo a altura é 4 m.',
  referencia: 'Anexo II — Noções de geometria: teorema de Pitágoras'
},
{
  id: 'MRL-074',
  bloco: 'Geometria', assunto: 'Noções de geometria: perímetro, área, volume, ângulo e Pitágoras', dificuldade: 'media',
  enunciado: 'Um terreno quadrado tem área de 400 m². Quantos metros de tela são necessários para cercá-lo por completo?',
  alternativas: ['20 m', '40 m', '60 m', '80 m', '160 m'],
  correta: 3,
  explicacao: 'Se a área é 400 m², o lado mede √400 = 20 m. O perímetro é 4 × 20 = 80 m de tela.',
  referencia: 'Anexo II — Noções de geometria: perímetro e área'
},

/* ------------------- Estruturas lógicas e lógica de argumentação (8) ----- */
{
  id: 'MRL-075',
  bloco: 'Raciocínio lógico', assunto: 'Estruturas lógicas e lógica de argumentação', dificuldade: 'media',
  enunciado: 'A negação da proposição "Todos os servidores compareceram à reunião" é',
  alternativas: [
    'Nenhum servidor compareceu à reunião.',
    'Pelo menos um servidor não compareceu à reunião.',
    'Todos os servidores não compareceram à reunião.',
    'Alguns servidores compareceram à reunião.',
    'Poucos servidores compareceram à reunião.'
  ],
  correta: 1,
  explicacao: 'A negação de uma proposição universal afirmativa é uma particular negativa. Basta que um servidor tenha faltado para que "todos compareceram" seja falsa. Dizer que nenhum compareceu é afirmação bem mais forte do que a simples negação.',
  referencia: 'Anexo II — Estruturas lógicas, lógicas de argumentação'
},
{
  id: 'MRL-076',
  bloco: 'Raciocínio lógico', assunto: 'Estruturas lógicas e lógica de argumentação', dificuldade: 'media',
  enunciado: 'Considere a proposição: "Se chover, então a operação será cancelada". Sabe-se que a operação <b>não</b> foi cancelada. Conclui-se logicamente que',
  alternativas: [
    'choveu.',
    'não choveu.',
    'pode ter chovido ou não.',
    'a operação foi adiada.',
    'nada se pode concluir.'
  ],
  correta: 1,
  explicacao: 'É o modus tollens: negando o consequente, nega-se o antecedente. Se a chuva levasse necessariamente ao cancelamento e não houve cancelamento, então não choveu.',
  referencia: 'Anexo II — Estruturas lógicas, lógicas de argumentação'
},
{
  id: 'MRL-077',
  bloco: 'Raciocínio lógico', assunto: 'Estruturas lógicas e lógica de argumentação', dificuldade: 'dificil',
  enunciado: 'A negação de "Se o processo é urgente, então ele tem prioridade" é',
  alternativas: [
    'Se o processo não é urgente, então ele não tem prioridade.',
    'O processo é urgente e não tem prioridade.',
    'Se o processo tem prioridade, então ele é urgente.',
    'O processo não é urgente ou tem prioridade.',
    'O processo não é urgente e não tem prioridade.'
  ],
  correta: 1,
  explicacao: 'A condicional só é falsa quando o antecedente é verdadeiro e o consequente é falso. Negar "se P então Q" equivale a afirmar "P e não Q". As alternativas com "se... então" são a inversa e a recíproca, que não são negações.',
  referencia: 'Anexo II — Estruturas lógicas, lógicas de argumentação'
},
{
  id: 'MRL-078',
  bloco: 'Raciocínio lógico', assunto: 'Estruturas lógicas e lógica de argumentação', dificuldade: 'media',
  enunciado: 'A proposição "João é servidor <b>e</b> Maria é servidora" é falsa. Conclui-se com certeza que',
  alternativas: [
    'os dois não são servidores.',
    'pelo menos um dos dois não é servidor.',
    'João não é servidor.',
    'Maria não é servidora.',
    'os dois são servidores.'
  ],
  correta: 1,
  explicacao: 'A conjunção só é verdadeira quando as duas partes são verdadeiras. Sendo falsa, ao menos uma delas é falsa — mas não se sabe qual, e é possível que ambas sejam.',
  referencia: 'Anexo II — Estruturas lógicas, lógicas de argumentação'
},
{
  id: 'MRL-079',
  bloco: 'Raciocínio lógico', assunto: 'Estruturas lógicas e lógica de argumentação', dificuldade: 'dificil',
  enunciado: 'A negação de "Algum documento foi extraviado" é',
  alternativas: [
    'Todos os documentos foram extraviados.',
    'Nenhum documento foi extraviado.',
    'Alguns documentos não foram extraviados.',
    'Poucos documentos foram extraviados.',
    'Nem todos os documentos foram extraviados.'
  ],
  correta: 1,
  explicacao: 'A negação de uma particular afirmativa é uma universal negativa. Se é falso que exista ao menos um documento extraviado, então nenhum foi.',
  referencia: 'Anexo II — Estruturas lógicas, lógicas de argumentação'
},
{
  id: 'MRL-080',
  bloco: 'Raciocínio lógico', assunto: 'Estruturas lógicas e lógica de argumentação', dificuldade: 'media',
  enunciado: 'A proposição "Vou de carro <b>ou</b> vou de ônibus", no sentido inclusivo, é falsa somente quando',
  alternativas: [
    'vou de carro e não vou de ônibus.',
    'vou de ônibus e não vou de carro.',
    'vou dos dois modos.',
    'não vou de carro nem de ônibus.',
    'nunca é falsa.'
  ],
  correta: 3,
  explicacao: 'A disjunção inclusiva é verdadeira se pelo menos uma das partes for verdadeira, inclusive se ambas forem. Só é falsa quando as duas são falsas.',
  referencia: 'Anexo II — Estruturas lógicas, lógicas de argumentação'
},
{
  id: 'MRL-081',
  bloco: 'Raciocínio lógico', assunto: 'Estruturas lógicas e lógica de argumentação', dificuldade: 'dificil',
  enunciado: 'Considere as premissas: "Todo guarda usa colete" e "Carlos usa colete". Sobre a conclusão "Carlos é guarda", é correto afirmar que',
  alternativas: [
    'decorre logicamente das premissas.',
    'não decorre das premissas, pois outras pessoas também podem usar colete.',
    'decorre, desde que Carlos trabalhe na Prefeitura.',
    'é a negação das premissas.',
    'é logicamente equivalente à primeira premissa.'
  ],
  correta: 1,
  explicacao: 'É a falácia da afirmação do consequente. As premissas garantem que todo guarda está no grupo dos que usam colete, mas não que só guardas usem. Carlos pode ser motociclista, agente de trânsito ou qualquer outra pessoa.',
  referencia: 'Anexo II — Lógicas de argumentação'
},
{
  id: 'MRL-082',
  bloco: 'Raciocínio lógico', assunto: 'Estruturas lógicas e lógica de argumentação', dificuldade: 'media',
  enunciado: 'A proposição equivalente a "Se estuda, então é aprovado" é',
  alternativas: [
    'Se é aprovado, então estuda.',
    'Se não é aprovado, então não estuda.',
    'Se não estuda, então não é aprovado.',
    'Estuda e é aprovado.',
    'Estuda ou é aprovado.'
  ],
  correta: 1,
  explicacao: 'A contrapositiva — negar e inverter os termos — é sempre equivalente à condicional original. A recíproca e a inversa, presentes nas outras alternativas, não são.',
  referencia: 'Anexo II — Estruturas lógicas, lógicas de argumentação'
},

/* ------------------------------------------- Diagramas lógicos (6) ------- */
{
  id: 'MRL-083',
  bloco: 'Raciocínio lógico', assunto: 'Diagramas lógicos', dificuldade: 'media',
  enunciado: 'Em um setor de 50 servidores, 30 falam inglês, 20 falam espanhol e 8 falam os dois idiomas. Quantos não falam nenhum dos dois?',
  alternativas: ['2', '5', '8', '10', '12'],
  correta: 2,
  explicacao: 'Quem fala ao menos um idioma: 30 + 20 − 8 = 42. Logo, 50 − 42 = 8 servidores não falam nenhum. Somar 30 + 20 sem descontar a interseção contaria os bilíngues duas vezes.',
  referencia: 'Anexo II — Diagramas lógicos'
},
{
  id: 'MRL-084',
  bloco: 'Raciocínio lógico', assunto: 'Diagramas lógicos', dificuldade: 'media',
  enunciado: 'Em uma turma de 60 candidatos, 35 fizeram curso de Português, 28 fizeram curso de Matemática e 5 não fizeram curso nenhum. Quantos fizeram os dois cursos?',
  alternativas: ['5', '8', '10', '12', '15'],
  correta: 1,
  explicacao: 'Quem fez ao menos um curso: 60 − 5 = 55. Pela fórmula da união, 35 + 28 − x = 55, logo x = 8 candidatos fizeram os dois.',
  referencia: 'Anexo II — Diagramas lógicos'
},
{
  id: 'MRL-085',
  bloco: 'Raciocínio lógico', assunto: 'Diagramas lógicos', dificuldade: 'facil',
  enunciado: 'Sabendo que todo guarda civil municipal é servidor público, e que nem todo servidor público é guarda civil municipal, o diagrama correto representa',
  alternativas: [
    'dois conjuntos totalmente separados.',
    'o conjunto dos guardas inteiramente contido no dos servidores públicos.',
    'o conjunto dos servidores públicos inteiramente contido no dos guardas.',
    'dois conjuntos idênticos.',
    'dois conjuntos que se cruzam parcialmente, sem que um contenha o outro.'
  ],
  correta: 1,
  explicacao: 'Uma proposição do tipo "todo A é B" coloca A dentro de B. Como nem todo servidor é guarda, o conjunto dos servidores é maior e engloba o dos guardas.',
  referencia: 'Anexo II — Diagramas lógicos'
},
{
  id: 'MRL-086',
  bloco: 'Raciocínio lógico', assunto: 'Diagramas lógicos', dificuldade: 'dificil',
  enunciado: 'De 100 processos analisados, 55 tinham pendência documental, 40 tinham pendência de assinatura e 25 tinham as duas pendências. Quantos processos tinham exatamente <b>uma</b> pendência?',
  alternativas: ['30', '40', '45', '55', '70'],
  correta: 2,
  explicacao: 'Só documental: 55 − 25 = 30. Só assinatura: 40 − 25 = 15. Somando as duas exclusividades, 30 + 15 = 45. Note que 70 seria o total com ao menos uma pendência.',
  referencia: 'Anexo II — Diagramas lógicos'
},
{
  id: 'MRL-087',
  bloco: 'Raciocínio lógico', assunto: 'Diagramas lógicos', dificuldade: 'dificil',
  enunciado: 'Considere verdadeiras as afirmações: "Nenhum A é B" e "Todo C é B". Conclui-se necessariamente que',
  alternativas: [
    'todo C é A.',
    'nenhum C é A.',
    'algum C é A.',
    'todo A é C.',
    'nada se pode concluir.'
  ],
  correta: 1,
  explicacao: 'Se C está inteiramente dentro de B, e A não tem elemento nenhum em B, então A e C não podem se tocar. Logo, nenhum C é A.',
  referencia: 'Anexo II — Diagramas lógicos'
},
{
  id: 'MRL-088',
  bloco: 'Raciocínio lógico', assunto: 'Diagramas lógicos', dificuldade: 'media',
  enunciado: 'Numa pesquisa com 200 pessoas, 120 leem o jornal X, 90 leem o jornal Y e todas leem pelo menos um dos dois. Quantas leem os dois jornais?',
  alternativas: ['0', '10', '20', '30', '40'],
  correta: 1,
  explicacao: 'Como todas leem ao menos um, a união vale 200. Pela fórmula, 120 + 90 − x = 200, logo x = 10 pessoas leem os dois jornais.',
  referencia: 'Anexo II — Diagramas lógicos'
},

/* ------------------------- Sequências numéricas e figurais (6) ----------- */
{
  id: 'MRL-089',
  bloco: 'Raciocínio lógico', assunto: 'Sequências numéricas e figurais', dificuldade: 'facil',
  enunciado: 'Qual é o próximo termo da sequência 3, 7, 11, 15, 19, ...?',
  alternativas: ['21', '22', '23', '24', '25'],
  correta: 2,
  explicacao: 'Trata-se de uma progressão aritmética de razão 4. Somando 4 a 19, chega-se a 23.',
  referencia: 'Anexo II — Identificação de regularidades de uma sequência'
},
{
  id: 'MRL-090',
  bloco: 'Raciocínio lógico', assunto: 'Sequências numéricas e figurais', dificuldade: 'media',
  enunciado: 'Na sequência 2, 6, 18, 54, ..., o próximo termo é',
  alternativas: ['108', '112', '148', '162', '216'],
  correta: 3,
  explicacao: 'Cada termo é o triplo do anterior, uma progressão geométrica de razão 3. Assim, 54 × 3 = 162.',
  referencia: 'Anexo II — Identificação de regularidades de uma sequência'
},
{
  id: 'MRL-091',
  bloco: 'Raciocínio lógico', assunto: 'Sequências numéricas e figurais', dificuldade: 'dificil',
  enunciado: 'Considere a sequência 1, 4, 9, 16, 25, ... Qual é o oitavo termo?',
  alternativas: ['49', '56', '64', '72', '81'],
  correta: 2,
  explicacao: 'São os quadrados perfeitos: 1², 2², 3², e assim por diante. O oitavo termo é 8² = 64.',
  referencia: 'Anexo II — Identificação de regularidades de uma sequência'
},
{
  id: 'MRL-092',
  bloco: 'Raciocínio lógico', assunto: 'Sequências numéricas e figurais', dificuldade: 'dificil',
  enunciado: 'Na sequência 1, 1, 2, 3, 5, 8, 13, ..., o termo seguinte é',
  alternativas: ['16', '18', '21', '24', '26'],
  correta: 2,
  explicacao: 'É a sequência de Fibonacci: cada termo é a soma dos dois anteriores. Assim, 8 + 13 = 21.',
  referencia: 'Anexo II — Identificação de regularidades de uma sequência'
},
{
  id: 'MRL-093',
  bloco: 'Raciocínio lógico', assunto: 'Sequências numéricas e figurais', dificuldade: 'media',
  enunciado: 'Em uma progressão aritmética de primeiro termo 5 e razão 7, o décimo termo é',
  alternativas: ['68', '70', '72', '75', '77'],
  correta: 0,
  explicacao: 'O termo geral é a₁ + (n − 1) × r. Para n = 10: 5 + 9 × 7 = 5 + 63 = 68. O erro clássico é multiplicar por 10 em vez de 9.',
  referencia: 'Anexo II — Identificação de regularidades de uma sequência'
},
{
  id: 'MRL-094',
  bloco: 'Raciocínio lógico', assunto: 'Sequências numéricas e figurais', dificuldade: 'dificil',
  enunciado: 'Uma figura é montada com palitos: a 1ª tem 4 palitos, a 2ª tem 7, a 3ª tem 10 e assim por diante, acrescentando sempre 3 palitos. Quantos palitos terá a 20ª figura?',
  alternativas: ['58', '61', '64', '67', '70'],
  correta: 1,
  explicacao: 'É progressão aritmética com primeiro termo 4 e razão 3. Para n = 20: 4 + 19 × 3 = 4 + 57 = 61 palitos.',
  referencia: 'Anexo II — Identificação de regularidades de uma sequência, numérica ou figural'
},

/* ----------------- Estrutura lógica de relações arbitrárias (6) ---------- */
{
  id: 'MRL-095',
  bloco: 'Raciocínio lógico', assunto: 'Estrutura lógica de relações arbitrárias', dificuldade: 'media',
  enunciado: 'Ana, Bruno e Célia trabalham no Protocolo, no Almoxarifado e na Tesouraria, não necessariamente nessa ordem. Sabe-se que Ana não trabalha na Tesouraria e que Bruno trabalha no Almoxarifado. Logo, Célia trabalha',
  alternativas: ['no Protocolo', 'no Almoxarifado', 'na Tesouraria', 'no Protocolo ou na Tesouraria', 'em nenhum dos três setores'],
  correta: 2,
  explicacao: 'Bruno ocupa o Almoxarifado. Ana, que não está na Tesouraria, só pode estar no Protocolo. Sobra a Tesouraria para Célia.',
  referencia: 'Anexo II — Estrutura lógica das relações arbitrárias'
},
{
  id: 'MRL-096',
  bloco: 'Raciocínio lógico', assunto: 'Estrutura lógica de relações arbitrárias', dificuldade: 'dificil',
  enunciado: 'Três viaturas — azul, branca e prata — foram designadas para os setores Norte, Sul e Centro. A viatura azul não foi para o Centro. A viatura que foi para o Sul não é a branca. A prata foi para o Norte. A viatura designada para o Centro é a',
  alternativas: ['azul', 'branca', 'prata', 'azul ou branca', 'não é possível determinar'],
  correta: 1,
  explicacao: 'A prata ficou no Norte, então azul e branca dividem Sul e Centro. Como a azul não foi ao Centro, ela foi ao Sul — o que é compatível com a informação de que a do Sul não é a branca. Sobra o Centro para a branca.',
  referencia: 'Anexo II — Estrutura lógica das relações arbitrárias'
},
{
  id: 'MRL-097',
  bloco: 'Raciocínio lógico', assunto: 'Estrutura lógica de relações arbitrárias', dificuldade: 'media',
  enunciado: 'Quatro servidores estão em fila. Paulo está imediatamente à frente de Rita. Sandra é a primeira da fila. Tiago é o último. A posição de Paulo é a',
  alternativas: ['primeira', 'segunda', 'terceira', 'quarta', 'indeterminada'],
  correta: 1,
  explicacao: 'Sandra ocupa a primeira posição e Tiago a quarta. Sobram a segunda e a terceira para Paulo e Rita, e como Paulo vem imediatamente antes de Rita, ele é o segundo e ela a terceira.',
  referencia: 'Anexo II — Estrutura lógica das relações arbitrárias'
},
{
  id: 'MRL-098',
  bloco: 'Raciocínio lógico', assunto: 'Estrutura lógica de relações arbitrárias', dificuldade: 'dificil',
  enunciado: 'Em uma escala de plantão, sabe-se que: se Marcos trabalha, então Lúcia folga; Lúcia não folgou. Conclui-se que',
  alternativas: [
    'Marcos trabalhou.',
    'Marcos não trabalhou.',
    'Lúcia trabalhou e Marcos também.',
    'ninguém trabalhou.',
    'nada se pode concluir.'
  ],
  correta: 1,
  explicacao: 'Aplicando o modus tollens: como o consequente ("Lúcia folga") é falso, o antecedente também tem de ser falso. Portanto Marcos não trabalhou.',
  referencia: 'Anexo II — Estrutura lógica das relações arbitrárias'
},
{
  id: 'MRL-099',
  bloco: 'Raciocínio lógico', assunto: 'Estrutura lógica de relações arbitrárias', dificuldade: 'media',
  enunciado: 'Cinco processos foram empilhados. O processo B está acima de C. O processo A está no topo. O processo E está na base. D está imediatamente acima de C. A ordem, do topo para a base, é',
  alternativas: [
    'A, B, D, C, E',
    'A, D, B, C, E',
    'A, B, C, D, E',
    'A, C, D, B, E',
    'A, D, C, B, E'
  ],
  correta: 0,
  explicacao: 'A ocupa o topo e E a base, restando as posições 2, 3 e 4 para B, C e D. D fica imediatamente acima de C, formando o par D-C, e B precisa estar acima de C. A única disposição compatível é B na 2ª, D na 3ª e C na 4ª.',
  referencia: 'Anexo II — Estrutura lógica das relações arbitrárias'
},
{
  id: 'MRL-100',
  bloco: 'Raciocínio lógico', assunto: 'Estrutura lógica de relações arbitrárias', dificuldade: 'dificil',
  enunciado: 'Três servidores fizeram declarações sobre quem protocolou determinado documento, e sabe-se que apenas uma delas é verdadeira. João disse: "Fui eu". Pedro disse: "João não foi". Carlos disse: "Não fui eu". Quem protocolou o documento?',
  alternativas: ['João', 'Pedro', 'Carlos', 'João ou Pedro', 'não é possível determinar'],
  correta: 2,
  explicacao: 'Se João tivesse protocolado, a declaração dele e a de Carlos seriam verdadeiras — duas verdades, o que a condição não permite. Se Pedro tivesse protocolado, Pedro e Carlos estariam certos — de novo duas verdades. Restando Carlos como autor, a declaração dele é falsa, a de João é falsa e só a de Pedro é verdadeira, exatamente uma verdade.',
  referencia: 'Anexo II — Estrutura lógica das relações arbitrárias'
}

]);
