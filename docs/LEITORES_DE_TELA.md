# Compatibilidade com tecnologias assistivas — CineAcesso 2.4

O site não incorpora NVDA, JAWS, VoiceOver, TalkBack ou Narrador. Eles são executados no dispositivo e interpretam HTML semântico e atributos ARIA. Modo leitor de tela desliga apenas a síntese de voz dos controles e cancela a leitura em andamento; os áudios dos filmes permanecem disponíveis. Não há detecção automática de leitor de tela. O usuário pode selecionar modo escuro ou claro sem perder o contraste, e as escolhas anteriores são preservadas.

## Homologação manual (a executar)
| Tecnologia | Navegador | Cenários |
|---|---|---|
| NVDA / Windows | Firefox, Chrome | Tab, Shift+Tab, Enter, Espaço; títulos, regiões, botões, estados |
| JAWS / Windows | Edge, Chrome | Navegação virtual, formulários, lista de curtas, mensagens |
| VoiceOver / iOS e macOS | Safari | Gestos, rotor, foco, ativação de áudio |
| TalkBack / Android | Chrome | Deslizar, toque duplo, lista e mudanças de sessão |
| Narrador / Windows | Edge | Teclado, controles, estados e mensagens |

Dado um leitor ativo, quando o usuário navega pelo cabeçalho, então o nome e o estado dos controles devem ser anunciados. Dado o modo leitor de tela, quando o usuário clica num controle, então não deve haver voz sintetizada adicional. Dado um curta ativo, quando a sessão muda, então seu título deve ser anunciado sem repetir a cada consulta. Dado um tema claro ou escuro, quando o contraste está ativo, então texto, foco e limites dos controles devem permanecer distinguíveis. Testar também zoom a 200% e 400%, redução de movimento e cores forçadas. Estas mudanças seguem princípios de acessibilidade; não constituem certificação WCAG ou validação real dos leitores.
