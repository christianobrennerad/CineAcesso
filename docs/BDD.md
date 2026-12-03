# Auditoria BDD — CineAcesso 2.2
Cenários em Gherkin: `features/resiliencia.feature`. Testes de API: `tests/test_server.py`. Os testes de mídia usam uma sonda simulada para isolar a lógica de validação; a verificação real requer FFprobe. Não há equivalência automática entre todos os cenários Gherkin e os testes pytest.

| Risco | Tratamento | Validação |
|---|---|---|
| JSON inválido, título nulo | Resposta 400 | pytest |
| Mídia vazia, corrompida ou substituição inválida | Rejeição antes de substituir; FFprobe obrigatório para upload | pytest com sonda simulada; teste real pendente |
| Fim da faixa | Estado de reprodução encerrado | pytest |
| QR sem host ou com credenciais | Rejeição | pytest |
| HTML em cache | Cache-Control no-store, versão dos assets | pytest |
| Conexão interrompida | Invalidação do estado e pausa; nova consulta | Ensaio em celular pendente |
| Autoplay bloqueado | Botão de ativação e prevenção de chamadas concorrentes | Ensaio iOS/Android pendente |
| Heartbeats atrasados | Posição calculada no envio, limitação de fila | Ensaio de latência pendente |
| Tema e contraste | Preferências com proteção contra falha de armazenamento | Ensaio visual pendente |
| Leitura simultânea | Interrupção no evento play | Ensaio com voz real pendente |
| Perda de dados em plano gratuito | Risco de infraestrutura não resolvido; backup e plano persistente | Pendente |
| Sincronização com vídeo externo | Depende do operador; sem reconhecimento automático | Ensaio presencial pendente |

Executar: `pip install -r requirements.txt pytest httpx && python -m pytest -q`.
Antes do evento: testar cinco MP3 reais, Wi-Fi/4G/5G, interrupção de rede, troca de filme, VoiceOver/TalkBack, fones Bluetooth e armazenamento persistente. Não iniciar nova implantação durante a sessão.
