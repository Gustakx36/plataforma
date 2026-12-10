# Plataforma de Simulados — Concursos Públicos de Limeira 2026

Plataforma de estudo em HTML + CSS + JavaScript puro. Sem servidor, sem npm,
sem Node, sem internet. Abre com duplo clique no `index.html`.

---

## Como executar

**Jeito mais simples:** duplo clique em `index.html`. Funciona em Chrome, Edge,
Firefox e Safari.

**Se o navegador bloquear o armazenamento local** (acontece em algumas
configurações de Safari e Chrome com `file://`), a plataforma continua
funcionando, mas o progresso some ao fechar a aba — e ela avisa isso na tela
inicial. Para resolver, sirva a pasta por um servidor local:

```bash
# com Python já instalado
cd plataforma
python3 -m http.server 8000
# depois abra http://localhost:8000
```

**Validar o banco de questões fora do navegador** (opcional, exige Node):

```bash
node teste-node.js
```

Esse script carrega o núcleo da plataforma num ambiente simulado, valida todas
as questões, monta simulados para os três cargos, confere se a distribuição por
disciplina bate com o edital, se o gabarito continua correto depois do
embaralhamento das alternativas e se o rodízio não repete questões entre provas.

---

## Fonte dos dados

Tudo foi extraído dos editais publicados no **Jornal Oficial de Limeira nº 7294,
de 31/07/2026**:

- **Edital 01/2026** — páginas 11 a 142 do jornal — Assistente Administrativo e
  Analista de Sistemas
- **Edital 02/2026** — páginas 143 a 197 do jornal — Guarda Civil Municipal – 3ª Classe

Retificações conferidas em 16/08/2026 no site do AVANÇASP:

- Edital 01/2026: Retificação nº 1, de 13/08/2026 — alterou o Capítulo 4, o item
  6.4.5, uma data do cronograma e o Anexo II **apenas de cargos da Educação**.
  Não afetou Assistente Administrativo nem Analista de Sistemas.
- Edital 02/2026: nenhuma retificação publicada.

As inscrições vão até 31/08/2026, então novas retificações ainda são possíveis.
Confira antes da prova:

- https://avancasp.selecao.net.br/informacoes/21/ (Edital 01/2026)
- https://avancasp.selecao.net.br/informacoes/210/ (Edital 02/2026)

---

## Estrutura da prova conforme o edital

| Cargo | Português | Mat./R.L. | Informática | Específicos | Total | Duração |
|---|---|---|---|---|---|---|
| Guarda Civil Municipal – 3ª Classe | 10 | 10 | 5 | 25 | **50** | 3 h |
| Assistente Administrativo | 10 | 5 | 5 | 20 | **40** | 3 h |
| Analista de Sistemas | 10 | 10 | — | 30 | **50** | 3 h |

Nota em ambos os editais: **P = (10 ÷ Q) × TA**, onde Q é o total de questões e
TA é o total de acertos. Nota mínima de habilitação: 5,0.

### Três decisões que divergem do briefing original

1. **Analista de Sistemas não tem Noções de Informática.** O briefing pedia 55
   questões com 5 de Informática. O Capítulo 12 do Edital 01/2026 prevê 50
   questões: 10 + 10 + 30. A plataforma segue o edital.
2. **Legislação municipal da GCM ficou de fora.** A LC 622/2011 e demais normas
   municipais não constam do Anexo II do Edital 02/2026 — aparecem apenas no item
   1.4 e na nota de benefícios. Incluí-las contrariaria o conteúdo programático.
3. **Código de Processo Penal entrou.** O Anexo II da GCM exige "Fundada Suspeita
   e Flagrante", tópico que o briefing não mencionava.

Essas e outras notas de vigência legislativa estão registradas em
`js/data/edital.js` (`NOTAS_AUDITORIA`) e aparecem na tela **Auditoria do banco**.

---

## Arquitetura

Sem ES modules: eles não funcionam em `file://` por causa de CORS. Todos os
scripts são clássicos, com namespace global, carregados na ordem definida no
`index.html`.

```
index.html
css/style.css              direção visual "folha de respostas oficial"
js/
  data/edital.js           CONFIGURAÇÃO AUTORITATIVA — cargos, distribuição,
                           matriz de cobertura, notas de auditoria
  core/store.js            localStorage + fallback em memória
  core/bank.js             registro e validação automática das questões
  core/selector.js         sorteio, rodízio e amostragem estratificada
  core/exam.js             cronômetro, correção e apuração
  data/q-*.js              os sete pools de questões
  ui/comum.js              helpers e o componente folha de respostas
  ui/telas.js              as nove telas
  app.js                   bootstrap e roteador
teste-node.js              validação do banco fora do navegador
```

### Como o rodízio funciona

Não existem "5 provas fixas". A cada simulado o `selector.js`:

1. filtra as questões elegíveis para o cargo;
2. respeita a quantidade por disciplina do edital;
3. dentro de cada disciplina, faz **amostragem estratificada por assunto**,
   proporcional ao peso do assunto no banco — assim um bloco de 10 questões de
   Português não vira 8 de interpretação;
4. prioriza em quatro camadas: nunca vista → errada da última vez → deixada em
   branco → já acertada; desempata por menos vista e vista há mais tempo;
5. embaralha a ordem das questões dentro de cada bloco e a ordem das
   alternativas (respeitando `fixarAlternativas` quando embaralhar quebraria a
   questão).

### Schema de uma questão

```js
{
  id: 'MRL-042',
  bloco: 'Aritmética e proporcionalidade',
  assunto: 'Juros simples',            // precisa bater EXATAMENTE com a MATRIZ
  dificuldade: 'facil',                // facil | media | dificil
  enunciado: '...',                    // aceita HTML
  alternativas: ['A', 'B', 'C', 'D', 'E'],   // exatamente 5
  correta: 2,                          // índice 0 a 4
  explicacao: '...',
  referencia: 'Anexo II — Juro simples',
  fixarAlternativas: false             // opcional
}
```

Os campos `pool`, `disciplina` e `cargos` são injetados automaticamente pelo
`Bank.registrar`.

### O que a validação verifica

Toda vez que a página carrega, o `bank.js` confere: exatamente cinco
alternativas, índice do gabarito entre 0 e 4, id único, enunciado com tamanho
mínimo, presença de explicação e referência, dificuldade válida, alternativas
duplicadas entre si, enunciados quase idênticos dentro do mesmo pool, assuntos
sem nenhuma questão e assuntos que não existem na matriz (típico erro de
digitação). O resultado aparece na tela **Auditoria do banco**.

---

## Estado do banco de questões

Meta total: **910 questões**.

| Pool | Disciplina | Cargos | No banco | Meta |
|---|---|---|---|---|
| `mrl` | Matemática e R.L. | os três | **100** | 100 |
| `info` | Noções de Informática | GCM, Assistente | **50** | 50 |
| `lp_medio` | Português (Médio) | GCM, Assistente | 0 | 100 |
| `lp_superior` | Português (Superior) | Analista | 0 | 110 |
| `esp_gcm` | Específicos GCM | GCM | 0 | 210 |
| `esp_aa` | Específicos Assistente | Assistente | 0 | 130 |
| `esp_as` | Específicos Analista | Analista | 0 | 210 |

**Consequência prática:** o motor está completo e testado, mas o **simulado
completo ainda não gera** para nenhum cargo, porque faltam Português e
Específicos. O modo **Treinar por matéria** já funciona em Matemática e
Informática. A tela de Auditoria mostra exatamente quais assuntos estão vazios.

Para acrescentar questões basta editar os arquivos `js/data/q-*.js`. Nenhuma
outra alteração é necessária: o banco se registra sozinho e a plataforma
recalcula rodízio, filtros e cobertura.

---

## Aviso

Material de estudo não oficial, sem vínculo com a Prefeitura Municipal de
Limeira ou com o AVANÇASP. As questões são autorais, escritas a partir do
conteúdo programático — não são cópias de provas anteriores de banca alguma.
Todo o progresso fica guardado apenas no seu navegador.
