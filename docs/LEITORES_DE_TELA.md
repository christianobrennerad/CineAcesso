# Homologação com leitores de tela

O Sonora AD usa texto, HTML semântico e atributos ARIA para expor os controles aos leitores de tela do sistema. Em **Acessibilidade → Modo leitor de tela**, o visitante pode desligar a fala integrada da interface e manter o áudio do filme. A configuração é manual.

## Combinações de teste

| Plataforma | Leitor e navegador | Estado |
| --- | --- | --- |
| Linux | Orca 48.1 e Chromium 156 | Parcial. Anúncio do título registrado. Consulte as limitações no [relatório](TESTES_E_HOMOLOGACAO.md#tecnologias-assistivas). |
| Linux | Orca 48.1 e Firefox 159 | Bloqueado. Os processos do Firefox encerraram ao iniciar no ambiente isolado. |
| Windows | NVDA em Firefox e Chrome | Pendente em dispositivo Windows. |
| Windows | JAWS em Edge e Chrome | Pendente em dispositivo com JAWS. |
| Windows | Narrador em Edge | Pendente em dispositivo Windows. |
| iOS e macOS | VoiceOver em Safari | Pendente em dispositivo Apple. |
| Android | TalkBack em Chrome | Pendente em dispositivo Android. |

## Roteiro de execução

Prepare uma sessão de ensaio com dois curtas, faixas de teste e programa publicado. Anote a versão do sistema, leitor, navegador e Sonora AD. Compare com e sem **Modo leitor de tela** quando ambos puderem ser usados com a tecnologia escolhida.

| ID | Ação | Resultado esperado |
| --- | --- | --- |
| LT-01 | Abra `/ouvir`. Use o link de salto e navegue por títulos, regiões e botões. | O leitor identifica a sessão. O salto move o foco ao conteúdo, de onde é possível encontrar **Ativar audiodescrição** e **Testar áudio**. |
| LT-02 | Abra a Iris, percorra as ações do diálogo e feche com Escape ou **Fechar Iris**. | O leitor identifica o diálogo pelo nome. A navegação fica nele até ser fechado. O foco volta a **Conversar com Iris**. |
| LT-03 | Ative a audiodescrição antes de iniciar o filme. Inicie, pause e avance para o segundo curta pela organização. | Mudanças de estado e de curta são anunciadas com clareza. O anúncio de uma mesma condição não se repete em cada atualização. |
| LT-04 | Execute e interrompa o teste de áudio. Abra a programação e retorne à sessão. | Teste e programação têm controles rotulados. As mensagens aparecem na ordem esperada e o foco retorna ao ponto de abertura. |
| LT-05 | Compare a voz integrada com o modo leitor de tela ligado e desligado. | Com o modo ligado, a voz integrada fica desativada e a faixa de audiodescrição permanece disponível. |
| LT-06 | Encerre a mostra e navegue até a avaliação. | O encerramento é anunciado e o formulário pode ser acessado, lido e concluído sem perder o contexto. |

Em dispositivos móveis, repita com gestos, rotor ou controles de leitura do sistema. Repita as verificações visuais com zoom a 200% e 400%, cores forçadas, texto espaçado e redução de movimento onde houver suporte. Registre o texto efetivamente falado, a ordem, repetições, ações que perderam foco e impacto no áudio. [Matriz WCAG 2.2 AA](VALIDACAO_WCAG_22_AA.md)
