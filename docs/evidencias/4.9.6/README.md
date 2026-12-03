# Evidências dos bugs de acessibilidade

Capturas da área do visitante em Chromium 159 com janela de 320 × 700 px e dados locais de teste. A coluna **Antes** usa o commit `e299f9b` (4.9.4). A coluna **Depois** usa a versão 4.9.6. As medidas registradas durante a captura estão no [JSON](medicoes.json).

## QA-004 · Foco atrás da Iris

Abra **Conversar com Iris** e percorra os controles com Tab. Na versão 4.9.4, o foco chegou ao link de condições de utilização no rodapé, completamente coberto pelo painel. Na versão 4.9.6, o foco voltou a **Fechar Iris**. Escape fechou o diálogo e devolveu o foco ao acionador.

| Antes · 4.9.4 | Depois · 4.9.6 |
| --- | --- |
| ![Painel da Iris aberto sobre o rodapé, com o link focado encoberto.](foco-iris-antes.png) | ![Diálogo da Iris com contorno de foco amarelo sobre Fechar Iris.](foco-iris-depois.png) |

## QA-005 e QA-007 · Seletor com texto a 200%

Em **Acessibilidade**, selecione texto a **200%**. Abra a Iris com boas-vindas por voz habilitadas para exibir os controles de leitura. A medida da página é feita com a Iris aberta. Para fotografar o seletor, feche a Iris e role até **Velocidade da voz**.

| Antes · 4.9.4 | Intermediário · 4.9.5 | Depois · 4.9.6 |
| --- | --- | --- |
| ![Seletor ultrapassa a borda direita da janela.](texto-ampliado-antes.png) | ![Seletor cabe na janela, mas o texto Normal aparece cortado.](texto-ampliado-intermediario.png) | ![Seletor contido na janela com a opção Normal por inteiro.](texto-ampliado-depois.png) |
| Área rolável de **385 px**. | Área rolável de **320 px**, com corte na opção selecionada. | Área rolável de **320 px** e opção legível. |

A mensagem de síntese indisponível que aparece em algumas imagens corresponde ao navegador sem voz do conjunto de capturas. A saída do leitor de tela é tratada na [homologação](../../TESTES_E_HOMOLOGACAO.md).

## QA-006 · Título da aba

Os títulos foram registrados pelo navegador em `document.title`. A captura da página pelo Playwright não inclui a barra de abas. [Medições](medicoes.json)

| Rota | 4.9.4 | 4.9.6 |
| --- | --- | --- |
| `/` | Sonora AD — Cinema para todos | Sonora AD — Cinema para todos |
| `/ouvir` | Sonora AD — Cinema para todos | Sessão de audiodescrição \| Sonora AD |
| `/admin` sem sessão | Sonora AD — Cinema para todos | Acesso administrativo \| Sonora AD |
