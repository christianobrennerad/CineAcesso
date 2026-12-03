# Homologação manual — voz da Iris (4.9.3)

Execute em uma instalação de teste, com sessão parada, volume de mídia audível e navegador sem bloqueio de som. Não use credenciais reais nas evidências. Registre data, versão, dispositivo, navegador, voz escolhida, resultado, screenshot se houver erro e descrição do som ouvido. Não marque aprovado sem ouvir.

| ID | Procedimento | Esperado | Resultado |
|---|---|---|---|
| VOZ-M01 | Chrome Windows: abrir Iris e clicar Experimentar voz | Voz audível em português, preferencialmente feminina | Pendente |
| VOZ-M02 | Edge Windows: ouvir boas-vindas e minha audiodescrição | Texto completo, sem interrupção | Pendente |
| VOZ-M03 | Android Chrome: pergunta digitada, Ouvir última resposta | Resposta audível | Pendente |
| VOZ-M04 | iOS Safari: testar voz e repetir | Fala ou mensagem explícita de incompatibilidade | Pendente |
| VOZ-M05 | Ativar modo leitor de tela e tentar voz | Mensagem clara; sem sobreposição | Pendente |
| VOZ-M06 | Iniciar audiodescrição e tentar voz | Prioridade do filme; Iris silenciosa | Pendente |
| VOZ-M07 | Encerrar filme e testar novamente | Voz volta a funcionar | Pendente |
| VOZ-M08 | Pergunta por microfone e resposta falada | Transcrição e resposta; sem eco | Pendente |
| VOZ-M09 | Testar áudio na sessão com fones | Tom audível; confirmação pelo visitante | Pendente |

Os testes Cucumber em voz.feature simulam a Web Speech API; comprovam seleção, chamadas e bloqueios, não a emissão sonora física. A revisão manual do código identificou bloqueio indevido por nome da voz. A audição em dispositivo real não foi executada pelo agente.
