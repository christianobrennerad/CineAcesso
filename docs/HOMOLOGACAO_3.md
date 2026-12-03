# Homologação Sonora AD 3.0
## Cenários BDD
- Dado que um visitante chega à sessão, quando inicia o tutorial ou o teste de fones, então recebe instruções em português ou uma amostra sonora e pode confirmar a audição.
- Dado um filme em reprodução, quando inicia um teste, então o teste é bloqueado; se o filme começa durante o teste, o teste para.
- Dado o modo leitor de tela, quando o visitante navega, então os anúncios sintetizados adicionais são suprimidos e a audiodescrição permanece disponível.
- Dado um visitante com baixa visão, quando muda tamanho, espaçamento ou paleta, então o conteúdo se adapta e as preferências são preservadas.
- Dado um WebSocket indisponível, quando o navegador perde o canal, então usa consultas HTTP; sem estado recente, pausa o áudio e tenta reconectar.
- Dado o fim da sessão, quando o operador encerra, então os visitantes recebem estado encerrado.
- Dado um navegador compatível, quando o visitante ativa proteção de tela, então solicita Wake Lock; se indisponível, informa a limitação.
- Dado um próximo curta, quando o usuário prepara a faixa, então solicita pré-carregamento sem garantir o buffer completo.
- Dado um navegador compatível, quando o visitante instala o aplicativo, então a PWA oferece acesso direto; não há sessão offline.
## Testes
`python -m pytest -q` e `npx playwright test` (após instalar @playwright/test e @axe-core/playwright). GitHub Actions configurado para execução a cada push. A existência do workflow não comprova aprovação.
## Pendências externas
Validar com usuários voluntários, NVDA/JAWS/Narrador, VoiceOver/TalkBack, 200%/400% de zoom, áudio real, rede móvel, múltiplos participantes e permissões de voz. O servidor usa uma instância com estado em memória. Armazenamento persistente exige configuração da hospedagem ou execução local com volume; não foi contratado. O plano gratuito pode suspender ou perder arquivos. Não implantar durante o evento. Não há certificação WCAG.
