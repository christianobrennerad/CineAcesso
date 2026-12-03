# Validação de acessibilidade WCAG 2.2 AA

**Sonora AD 4.9.4 · 3 de dezembro de 2026 · commit `e299f9b`**

A amostra apresentou barreiras de acesso por teclado e de apresentação com texto ampliado. O resultado é uma avaliação técnica parcial. A conformidade integral com o nível AA não está demonstrada.

## Reteste da versão 4.9.6

A captura intermediária mostrou que o seletor cabia na janela de 320 px na versão 4.9.5, mas cortava a opção “Normal” com texto a 200%. A versão 4.9.6 preserva os 320 px e exibe o texto da opção. O teste de navegador agora verifica espaço para a opção mais longa, incluindo a reserva para a seta do controle. [Resultados executados](TESTES_E_HOMOLOGACAO.md) · [Capturas e medições](evidencias/4.9.6/README.md)

## Reteste da versão 4.9.5

| Achado da versão 4.9.4 | Resultado do reteste |
| --- | --- |
| Foco encoberto pela Iris | Corrigido no Chromium. A Iris usa um diálogo modal. Tab não alcança controles atrás do diálogo, e a árvore de acessibilidade exclui esses controles enquanto ele está aberto. Escape fecha a Iris e devolve o foco ao acionador. |
| Rolagem horizontal em 320 px com texto a 200% | Corrigida na configuração reproduzida. A página e o diálogo cabem na largura disponível com a barra de leitura aberta. |
| Títulos de aba genéricos | Corrigidos na amostra. Home, sessão, login administrativo e painel autenticado têm títulos próprios. As duas URLs da sessão apresentam o mesmo título descritivo. |

Passaram 23 testes de backend, 9 testes de navegador e 12 cenários BDD. Em 12 estados de tela, o axe não encontrou violações e sinalizou pontos de contraste para revisão manual. Em uma sessão local com uma trilha de teste, a reprodução sincronizada, a pausa e o encerramento funcionaram com o **Modo leitor de tela** ligado. Nesse modo, as boas-vindas da Iris foram disponibilizadas em texto e nenhuma fala integrada foi acionada no roteiro. O teste observou a árvore de acessibilidade e as chamadas à síntese do navegador.

A matriz abaixo preserva a avaliação da versão 4.9.4. Naquela rodada, a validação se limitou à árvore de acessibilidade do navegador. Consulte a [matriz de leitores de tela](LEITORES_DE_TELA.md) para o estado atual por plataforma.

## Escopo e método

- Página inicial, área do visitante em `/ouvir`, programação, preparação, Iris, avaliação após o encerramento, login e painel da organização. Os estados com dados administrativos e encerramento foram exercitados em uma instância local com dados de teste.
- O HTML público de `/ouvir` apresentou a versão 4.9.4. Os arquivos JavaScript e CSS publicados foram comparados byte a byte com o commit avaliado.
- Chromium 159 com Playwright e axe. Foram inspecionados navegação por teclado, nomes e estados expostos pelo navegador, cores, larguras de 320 e 1280 px, texto a 200%, espaçamento e cores forçadas. Os resultados referem-se às configurações e aos estados verificados.
- A avaliação usa os critérios de sucesso do W3C e o conceito de amostra representativa da WCAG-EM. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Metodologia de avaliação](https://www.w3.org/WAI/test-evaluate/conformance/wcag-em/)

## Achados reproduzíveis

| Critério | Como reproduzir | Efeito e correção indicada |
| --- | --- | --- |
| **2.4.11** · Foco visível sem obstrução | Em `/ouvir`, use uma tela de 320 × 700 px. Abra **Conversar com Iris** e percorra os controles com Tab até o foco voltar à sessão, mantendo a Iris aberta. | O painel encobre totalmente controles focados na página, como **Ler programa do evento** e **Ouvir programação**. Adotar interação modal com o fundo inerte e foco restaurado ao fechar, ou usar um painel que não cubra o conteúdo. |
| **1.4.4 e 1.4.10** · Texto ampliado e redistribuição | Em `/ouvir`, com 320 px e boas-vindas da Iris ativas, selecione texto de 200% no menu **Acessibilidade**, feche o menu e abra a Iris. | A largura rolável chegou a 385 px. O seletor **Velocidade da voz** estendeu-se até x=385. Na mesma largura, o estado padrão da Iris coube em 320 px. Fazer a barra de leitura quebrar linha e conter seus campos na largura disponível. |
| **2.4.2** · Títulos de página | Compare o título da aba em `/`, `/ouvir` e `/admin`. | As três rotas usam “Sonora AD — Cinema para todos”. O título não identifica a finalidade da sessão nem do acesso administrativo. Gerar títulos específicos, incluindo o estado autenticado. |

## Contraste

No tema claro com alto contraste ativo, a medição após a transição confirmou texto branco sobre azul escuro nos controles principais. As paletas disponíveis passaram nas verificações automatizadas de contraste executadas na home sem emulação de cores forçadas. A leitura durante a transição produziu um alerta de contraste que desapareceu após a estabilização.

Com cores forçadas e paleta creme, o axe sinalizou dois controles usando cores diferentes das que o Chromium reportou como efetivas. Os valores efetivos foram preto sobre branco em **Conversar com Iris** e azul escuro sobre branco em **Entrar na sessão**. O resultado dessa combinação fica pendente de confirmação visual em alto contraste no Windows.

## Matriz de critérios de sucesso

**Verificado na amostra** significa que o comportamento descrito foi observado. **Falha** aponta barreira reproduzível. **Parcial** indica evidência de parte do critério. **Pendente** indica que falta avaliação suficiente. **Fora da amostra** identifica conteúdo ou mecanismo ausente nos estados exercitados e exige reavaliação se for incluído.

| Critério | Resultado | Evidência ou teste pendente |
| --- | --- | --- |
| 1.1.1 A · Alternativas de texto | Parcial | Avatar da Iris tem alternativa textual. O QR Code tem endereço em texto na área administrativa. Revisar equivalência de todos os elementos não textuais. |
| 1.2.1 A · Áudio ou vídeo isolado gravado | Pendente | Revisar a disponibilidade de equivalentes textuais ou sonoros onde houver conteúdo gravado que os exija. |
| 1.2.2 A · Legendas gravadas | Pendente | Examinar o conteúdo audiovisual usado em uma mostra real e as faixas disponíveis. |
| 1.2.3 A · Audiodescrição ou alternativa | Parcial | A trilha foi acionada e sincronizada em ensaio local. A cobertura descritiva depende das obras da mostra. |
| 1.2.4 AA · Legendas ao vivo | Fora da amostra | O ensaio testou sincronização de uma trilha gravada. Avaliar caso haja transmissão de audiovisual ao vivo. |
| 1.2.5 AA · Audiodescrição de vídeo gravado | Parcial | A plataforma reproduz trilhas de audiodescrição. Revisar conteúdo, cobertura e sincronização com as obras. |
| 1.3.1 A · Estrutura e relações | Parcial | Títulos, regiões e controles aparecem na árvore de acessibilidade. Revisar a lista vazia e os agrupamentos da Iris apontados pelo axe. |
| 1.3.2 A · Sequência de leitura | Parcial | A entrada da sessão expõe estado e controles principais antes da ajuda. Conferir a ordem de leitura em leitores reais. |
| 1.3.3 A · Características sensoriais | Parcial | As ações principais são nomeadas por função. Revisar as instruções dos modos avançados e das mostras. |
| 1.3.4 AA · Orientação | Parcial | A interface funcionou em formatos de tela estreito e largo. Testar rotação em dispositivos. |
| 1.3.5 AA · Finalidade de campos pessoais | Parcial | Revisar os tokens de preenchimento automático nos formulários de autenticação e alteração de senha. |
| 1.4.1 A · Uso da cor | Parcial | O estado de audiodescrição e da conexão tem texto. Revisar os demais estados e paletas. |
| 1.4.2 A · Controle de áudio | Parcial | O teste acionado pelo usuário tem botão de parada. Medir a fala automática desde o carregamento e verificar acesso à interrupção com leitores reais. |
| 1.4.3 AA · Contraste de texto | Parcial | Ver detalhes da medição e limitações abaixo. |
| 1.4.4 AA · Ampliação de texto | Parcial, com barreira | Em 320 px com texto de 200%, o seletor da leitura extrapola a janela ao abrir a Iris. |
| 1.4.5 AA · Imagens de texto | Parcial | Chamadas, instruções e controles principais são texto HTML. Revisar as opções de conteúdo dos eventos. |
| 1.4.10 AA · Redistribuição | Parcial | As páginas do roteiro couberam em 320 px com tamanho padrão. A combinação com texto ampliado produziu rolagem horizontal na Iris. |
| 1.4.11 AA · Contraste de componentes | Pendente | Medir indicadores, bordas de controles e foco em temas, paletas e estados diferentes. |
| 1.4.12 AA · Espaçamento de texto | Parcial | Testes da sessão e da Iris com altura de linha de 1,5, espaço após parágrafos de 2 em, letras de 0,12 em e palavras de 0,16 em não geraram rolagem horizontal. Conferir cortes de texto e funcionalidade nos demais estados. |
| 1.4.13 AA · Conteúdo ao apontar ou focar | Pendente | Verificar conteúdos adicionais disparados por ponteiro ou foco e sua persistência e dispensa. |
| 2.1.1 A · Teclado | Parcial | Link de salto, alternância de áudio, teste sonoro e Escape foram exercitados. Revisar os fluxos administrativos por teclado, inclusive arquivos. |
| 2.1.2 A · Saída por teclado | Parcial | Escape fechou a Iris e as configurações e devolveu o foco ao acionador. Exercitar todos os estados internos e fluxos administrativos. |
| 2.1.4 A · Atalho de uma tecla | Fora da amostra | Não se identificou atalho global de uma tecla imprimível no roteiro. |
| 2.2.1 A · Limites de tempo | Pendente | Verificar duração da autenticação, aviso e recuperação de dados. O tempo da projeção requer análise de sua natureza ao vivo. |
| 2.2.2 A · Pausar, parar, ocultar | Parcial | O projeto oferece redução de movimento. Revisar duração e controle das animações e atualizações nos diferentes estados. |
| 2.3.1 A · Limites de flashes | Pendente | Revisar animações da Iris e mídias exibidas com metodologia de flashes. |
| 2.4.1 A · Saltar blocos | Verificado na amostra | O primeiro Tab na página inicial expõe o link de salto e Enter move o foco ao conteúdo. |
| 2.4.2 A · Título da página | Falha | O mesmo título genérico aparece na home, sessão e administração. |
| 2.4.3 A · Ordem do foco | Parcial | Ao fechar configurações, programação e Iris, o foco voltou ao acionador. Com a Iris aberta, a sequência chegou aos controles atrás do painel. |
| 2.4.4 A · Propósito de links | Parcial | Os links públicos de entrada, programação e solicitação têm propósitos identificáveis. Revisar links em todos os estados. |
| 2.4.5 AA · Várias formas de localizar páginas | Parcial | A sessão pode ser acessada pela home e pelo link direto compartilhável. Avaliar as demais páginas e as exceções para etapas de processo. |
| 2.4.6 AA · Títulos e rótulos | Parcial | Os controles principais têm nomes funcionais. Revisar títulos e rótulos das áreas de configuração e avaliação. |
| 2.4.7 AA · Foco visível | Parcial | A navegação por teclado expôs os indicadores em caminhos testados. Revisar todos os temas, paletas e elementos personalizados. |
| 2.4.11 AA · Foco sem obstrução | Falha | Tab alcança controles atrás do painel móvel aberto da Iris. |
| 2.5.1 A · Gestos do ponteiro | Parcial | A ativação principal usa um botão de toque simples. Testar todos os controles com tecnologia assistiva móvel. |
| 2.5.2 A · Cancelamento do ponteiro | Parcial | Ações primárias usam botões nativos. Testar cancelamento dos controles personalizados e sensíveis. |
| 2.5.3 A · Rótulo no nome | Parcial | Os nomes dos controles principais incluem o texto apresentado. O axe pediu revisão do botão de fechar identificado por “×”. |
| 2.5.4 A · Acionamento por movimento | Fora da amostra | O roteiro não encontrou ação que exija movimentar o dispositivo. |
| 2.5.7 AA · Alternativa a arrastar | Parcial | A organização dispõe de botões para reordenar obras. Revisar componentes personalizados com ponteiro. |
| 2.5.8 AA · Tamanho do alvo | Parcial | O axe foi executado com a tag `wcag22aa`. Medir alvos pequenos e seus espaçamentos nas combinações móveis. |
| 3.1.1 A · Idioma da página | Verificado na amostra | O documento usa `lang="pt-BR"`. |
| 3.1.2 AA · Idioma de trechos | Pendente | Revisar títulos, programas e textos em outros idiomas adicionados pela organização. |
| 3.2.1 A · Comportamento ao focar | Parcial | O foco no link de salto e nos controles principais não acionou navegação antes da ativação. Revisar os demais campos e configurações. |
| 3.2.2 A · Comportamento ao editar | Parcial | A alteração do tamanho de texto não mudou de página. Revisar formulários completos e mudanças dependentes de seleção. |
| 3.2.3 AA · Navegação consistente | Parcial | Marca e controles principais mantêm ordem na home e na sessão. Revisar todos os estados e tamanhos. |
| 3.2.4 AA · Identificação consistente | Parcial | Iris e configurações principais mantêm nomes reconhecíveis na home e na sessão. Revisar funções repetidas na amostra inteira. |
| 3.2.6 A · Ajuda consistente | Parcial | A Iris aparece no cabeçalho da home e da sessão. Revisar a ordem dos mecanismos de ajuda nas demais páginas públicas. |
| 3.3.1 A · Identificação de erros | Parcial | Os formulários expõem regiões de status. Validar mensagens de falhas em autenticação, upload e avaliação. |
| 3.3.2 A · Rótulos e instruções | Parcial | Login, campos de áudio e controles principais têm rótulos identificáveis. Revisar estados completos dos formulários. |
| 3.3.3 AA · Sugestões para corrigir erros | Pendente | Simular credencial inválida, formato de mídia incorreto e falha de envio, verificando recuperação. |
| 3.3.4 AA · Prevenção de erros em dados | Pendente | Avaliar mecanismo de confirmação ou reversão ao excluir mídia e alterar dados armazenados. |
| 3.3.7 A · Entrada redundante | Pendente | Percorrer cadastro e edição de obras para verificar repetição de dados na mesma operação. |
| 3.3.8 AA · Autenticação acessível | Parcial | O acesso local aceitou credencial em campo padrão e possui opção de mostrar senha. Testar colagem, gerenciadores de senha e recuperação. |
| 4.1.2 A · Nome, função e valor | Parcial | O Chromium expôs botão, nome e estado pressionado da audiodescrição. A lista vazia e dois agrupamentos na Iris requerem revisão. |
| 4.1.3 AA · Mensagens de estado | Parcial | Conexão e ativação em espera têm papel `status` e texto atualizado. Validar o anúncio real, a prioridade e a ausência de repetição com leitores de tela. |

## Validação com tecnologias assistivas

Os testes usaram a árvore de acessibilidade do Chromium. O ambiente Linux não tinha leitor de tela instalado e não disponibilizou NVDA, JAWS, Narrador, VoiceOver ou TalkBack. Nenhum anúncio real desses leitores foi ouvido ou registrado.

As primeiras verificações em dispositivos são a entrada na sessão, o anúncio de conexão e de mudança do curta, o teste de áudio, a abertura e o fechamento da Iris e a chegada ao formulário após o encerramento. A configuração **Modo leitor de tela** deve ser exercitada ligada e desligada, incluindo o efeito da voz integrada sobre os anúncios da tecnologia assistiva. [Roteiro de leitores de tela](LEITORES_DE_TELA.md)
