# Testes e homologação do Sonora AD

**Versão de referência 4.9.6 · 3 de dezembro de 2026**

O registro cobre a sessão pública verificada manualmente em 4.9.5, os retestes locais em 4.9.6 e a comparação visual com 4.9.4. A [matriz WCAG 2.2 AA](VALIDACAO_WCAG_22_AA.md) preserva o resultado por critério. As [telas dos bugs](evidencias/4.9.6/README.md) mostram a reprodução e o reteste.

## Testes manuais executados

A sessão pública foi exercitada com teclado no Chrome sobre Linux, enquanto a mostra estava em espera. O conteúdo exibido pertencia à programação vazia da instância pública.

| Caso | Passos | Resultado observado |
| --- | --- | --- |
| MAN-01 · Entrada e salto de conteúdo | Abra `/ouvir`. Use Tab e Enter no link **Ir para o conteúdo**. | O título da aba identificou a sessão e o foco chegou ao conteúdo principal. |
| MAN-02 · Abertura e fechamento da Iris | Abra **Conversar com Iris**, pressione Tab e depois Escape. | O foco foi para **Fechar Iris** dentro do diálogo. Escape fechou o diálogo e devolveu o foco ao acionador. |
| MAN-03 · Ativação em espera | Pressione Espaço em **Ativar audiodescrição**. | A sessão mostrou “Audiodescrição ativada. Aguardando o próximo curta.” |
| MAN-04 · Programa do evento | Abra o programa com Enter e use **Fechar programa**. | O foco foi ao título do painel. A página explicou que o programa ainda não tinha sido publicado. Ao fechar, o foco voltou a **Ler programa do evento**. |

A revisão visual em 320 × 700 px encontrou um corte adicional no seletor da 4.9.5. A versão 4.9.6 foi capturada novamente após o ajuste. [Comparação das três versões](evidencias/4.9.6/README.md#qa-005-e-qa-007--seletor-com-texto-a-200)

## Testes automatizados

| Suíte | Resultado | Cobertura da execução | Comando |
| --- | --- | --- | --- |
| Backend | 23 aprovados | API, administração, mídia, sessão, QR Code e avaliação | `python -m pytest -q` |
| Navegador | 9 aprovados | Preferências, atalhos, Iris, ampliação, títulos, login e auditoria axe | `npm test` |
| Cenários BDD | 12 aprovados, 60 passos | Interface, conjunto de casos de voz e comportamento do visitante | `npm run test:bdd` |
| Sintaxe | Aprovada | Scripts da aplicação e do service worker | `node --check web/app.js && node --check web/sw.js` |
| Varredura complementar | 12 estados sem violações detectadas, com pontos de contraste para revisão manual | Estados abertos da Iris, programação, preparação, avaliação, menus e painel | Chromium e axe em uma instância local isolada |
| Sessão com faixa de teste | Aprovada no ensaio local | Entrada no tempo do filme, pausa e encerramento com modo leitor de tela ligado | Ensaio local com trilha sintética e inspeção de reprodução |

Confira o [fluxo de qualidade no GitHub Actions](https://github.com/christianobrennerad/Sonora-AD/actions/workflows/quality.yml) para os artefatos e resultados de cada execução na CI. Siga a [configuração de desenvolvimento](../README.md#qualidade-e-acessibilidade) para rodar as suítes.

## Tecnologias assistivas

O **Modo leitor de tela** do Sonora AD controla a voz integrada da interface. O leitor de tela do sistema é executado separadamente. No ensaio local, o modo silenciou a voz integrada sem impedir a reprodução da faixa sincronizada.

Em Debian 13, o **Orca 48.1** gerou o anúncio do título da sessão no Chromium 156. O Speech Dispatcher 0.12 e o eSpeak NG confirmaram o início da síntese no registro do ensaio. O áudio foi direcionado a uma saída virtual. Os anúncios de controles, mudanças de estado e avaliação ficaram sem evidência suficiente nessa combinação. [Trechos do registro](evidencias/4.9.6/orca-chromium.txt)

**NVDA, VoiceOver e TalkBack seguem pendentes.** O ambiente de teste não disponibilizou Windows, iOS, macOS ou Android.

O [roteiro por combinação de leitor e navegador](LEITORES_DE_TELA.md) descreve como verificar nome e estado de controles, anúncios e foco, inclusive nas transições da mostra. A validação da plataforma depende também do conteúdo exibido e das combinações de sistemas usados pelo público.
