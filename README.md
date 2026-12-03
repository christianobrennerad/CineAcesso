# Sonora AD — O cinema para todos

Versão 3.6 de acessibilidade e inclusão cultural, com audiodescrição pré-gravada sincronizada em tempo real com exibições audiovisuais, programação digital acessível e acesso via QR Code ou link, utilizando Wi-Fi, 4G e 5G.

## Mostra audiovisual

A versão foi preparada para uma sessão com cinco curtas de 3–4 minutos (15–20 minutos de exibição, sem intervalos). A quantidade de curtas é configurável. No modo independente, basta cadastrar os títulos e as faixas MP3 completas com os silêncios correspondentes; não é necessário carregar o vídeo. O operador inicia, pausa, retoma e ajusta a posição em sincronia manual com a projeção externa. O aplicativo sincroniza os visitantes com o relógio do operador. Não há reconhecimento acústico. O modo integrado, com vídeo opcional, permanece disponível.

## Executar localmente

Requer Python 3.10+ e recomenda-se FFmpeg/FFprobe. Execute iniciar-windows.bat no Windows ou ./iniciar-linux-macos.sh no Linux/macOS. Alternativamente:

```sh
python -m venv .venv
# Ative o ambiente virtual conforme o sistema operacional
pip install -r requirements.txt
python server.py
```

Abra http://localhost:8000/admin e copie a chave administrativa exibida no terminal. Conecte os celulares à mesma rede Wi-Fi; verifique o firewall e possíveis bloqueios entre dispositivos. Não exponha diretamente o servidor HTTP à internet.

## Hospedagem pública HTTPS

O Dockerfile permite implantação em uma hospedagem de contêineres. Configure CINE_PUBLIC_URL com a origem HTTPS pública (sem caminho), CINE_TOKEN com uma chave aleatória forte e PORT conforme o serviço. Monte armazenamento persistente em /app/data (ou configure CINE_DATA). Use apenas uma instância/processo, pois a sessão está em memória. Desative a suspensão automática durante a mostra. O painel estará em /admin e o link do visitante em /ouvir. O QR será gerado a partir do endereço público. Não divulgue a chave administrativa. GitHub Pages não executa o servidor Python. A hospedagem pública principal está em https://sonoraad-cinema.onrender.com. O serviço anterior em cineacesso.onrender.com deve ser mantido apenas durante a migração e não deve ser utilizado simultaneamente para a mesma mostra.

Para um ensaio temporário, um túnel HTTPS (por exemplo, cloudflared tunnel --url http://localhost:8000) permite testar dados móveis. O endereço temporário pode mudar; não é indicado como infraestrutura definitiva. Use apenas mídia cuja exposição pública esteja autorizada.

## Durante a sessão

1. Cadastre as cinco audiodescrições e os respectivos títulos, na ordem de exibição. Use MP3 com a duração integral do filme, incluindo silêncios. Não inclua o áudio original se já for reproduzido no ambiente.
2. Ordene com Subir/Descer. Selecione o primeiro curta antes de o público entrar.
3. Gere o QR único e compartilhe também o link /ouvir, por WhatsApp ou programa digital acessível. Ofereça auxílio presencial para quem não consegue localizar o QR.
4. Peça aos visitantes que conectem os fones, ativem o áudio e mantenham a página aberta. Navegadores podem exigir interação adicional.
5. No modo independente, clique em Iniciar / retomar áudio junto com o início do filme; acompanhe pausas e buscas externas. No modo integrado, a reprodução do vídeo controla a sessão.
6. Use Próximo curta para selecionar o próximo e Encerrar sessão ao final.

## Ensaio, indicadores e acessibilidade

O modo ensaio permite testar o áudio sem transmitir ao público. A programação se atualiza nos celulares. O painel informa conexões anônimas recentes, prontidão e desvio estimado. A correção automática recebe o estado por WebSocket e usa consultas HTTP a cada 500 ms como contingência e ajusta desvios superiores a 350 ms (meta, não garantia). O visitante pode ajustar o tempo entre -3 e +3 segundos. Se a conexão falhar, o cliente tenta reconectar. O operador deve manter o painel ativo durante toda a sessão.

O aplicativo inclui controles semânticos, contraste ampliado e ampliação de texto. Ainda requer avaliação com pessoas cegas, VoiceOver e TalkBack, e testes em iOS/Android com Wi-Fi e 4G/5G. O navegador decide quanto áudio pré-carregar; o aplicativo não garante funcionamento offline nem a reprodução automática sem autorização. Cinco faixas de 3–4 minutos a 128 kbps consomem aproximadamente 14,4–19,2 MB, além do tráfego de controle.

## Preparação das faixas

Com FFmpeg e FFprobe instalados, copie tools/trechos-exemplo.json e ajuste os tempos e os nomes dos áudios. Execute:

```sh
python tools/montar_audio.py filme.mp4 trechos.json descricao.mp3
```

A ferramenta preenche silêncios e rejeita sobreposições. A escolha editorial dos tempos exige audiodescrição adequada ao filme.

## Testes

```sh
pip install pytest httpx
python -m pytest -q
```

A pasta data/ fica fora do Git. Não há arquivos reais dos curtas nem das audiodescrições no repositório. Antes da mostra, teste duração, codecs, volume, Bluetooth, troca de filme, conexão móvel, latência, reconexão, carga de visitantes e acessibilidade. Os indicadores não representam certificação de acessibilidade.


## Posicionamento institucional

O Sonora AD nasceu no ambiente universitário e encontra-se em desenvolvimento e validação acadêmica. A disponibilização para eventos acadêmicos depende de solicitação prévia, análise de demanda e viabilidade técnica e operacional. Atualmente não funciona em cinemas comerciais nem possui integração com redes comerciais de exibição ou streaming. O projeto contempla futuras aplicações comerciais e parcerias institucionais, preservando seus princípios de acessibilidade, inclusão e autonomia.

## Acessibilidade 3.0
Tutorial falado, teste de fones por tom suave, preparação em cinco etapas, avisos configuráveis, personalização de texto e paleta, modo simplificado, voz opcional ao foco, vibração opcional, Wake Lock e Media Session quando disponíveis, preparação manual da próxima faixa e manifesto PWA. O service worker armazena apenas recursos estáticos, nunca estado da sessão ou mídia. A instalação e a execução em segundo plano dependem do navegador. A homologação real com leitores de tela e participantes voluntários permanece necessária.

## Acesso administrativo 3.1
Acesse /admin com CINE_TOKEN. O painel só é servido após autenticação. Sessão HttpOnly, SameSite=Strict, Secure em HTTPS e expiração fixa de 8 horas. Cinco tentativas incorretas por IP em cinco minutos. O token por cabeçalho continua disponível para scripts autorizados. Visitantes não precisam de senha. Sessões administrativas são invalidadas em reinício. Use uma chave fixa forte na hospedagem e nunca divulgue a chave. Não saia do painel durante a exibição.

## Senha administrativa 3.2
A tela de login permite mostrar e ocultar a senha digitada. No painel, Alterar senha exige a senha atual e confirmação da nova (mínimo de 12 caracteres). O servidor salva apenas hash PBKDF2-HMAC-SHA256 com salt aleatório, invalida outras sessões e desativa o token antigo por cabeçalho após a alteração. O arquivo admin-password.json fica em CINE_DATA, fora da pasta pública. Sem volume persistente, a mudança pode ser perdida em reinícios ou deploys; mantenha CINE_TOKEN forte no ambiente Render para recuperação operacional. O administrador pode recuperar acesso removendo o arquivo de hash no servidor e reiniciando com um CINE_TOKEN definido. Nunca envie senhas ao GitHub.

## Versão 3.3
A síntese de voz, leitura do site e avisos falados são exclusivos do ambiente público. A administração e o login mantêm acessibilidade semântica e visual, e os recursos de cadastro, teste manual e sincronização de audiodescrição permanecem disponíveis ao operador.

## Recuperação de acesso 3.5
A revisão SONORA_PASSWORD_RESET permite recuperar acesso sem apagar arquivos manualmente. Altere seu valor no Render (por exemplo, de 1 para 2), mantendo CINE_TOKEN com a senha desejada, e implante. O hash interno anterior deixa de ser utilizado; o login volta a usar CINE_TOKEN. Depois, uma nova alteração de senha pelo painel cria um hash associado à revisão atual. A migração 3.5 invalida hashes legados sem revisão. Os logs informam apenas a fonte da credencial e a categoria da recusa, nunca a senha configurada.

## Endereços oficiais da nova hospedagem

- Página inicial: https://sonoraad-cinema.onrender.com/
- Visitantes: https://sonoraad-cinema.onrender.com/ouvir
- Administração: https://sonoraad-cinema.onrender.com/admin

A migração exige validar login, QR Code, acesso móvel e sincronização com áudios reais antes de suspender a hospedagem anterior. As mídias e sessões não são compartilhadas entre os serviços. Não inclua senhas no repositório.

## Versão 3.7 — Programa acessível do evento
O organizador publica o título e o texto completo do programa no painel administrativo. O visitante usa Ler programa do evento para consultar o texto e a ordem dos curtas, ou Ouvir programa completo para leitura sintetizada. A narração não sobrepõe o áudio do filme. O conteúdo é armazenado em CINE_DATA e pode ser perdido em hospedagens sem armazenamento persistente.

## Versão 3.8 — Iris
Assistente virtual local de respostas guiadas na área do visitante, com consulta à programação e estado da sessão, orientação de acessibilidade, perguntas digitadas e leitura em voz alta integrada. Reconhecimento de voz opcional quando suportado pelo navegador, mediante consentimento (o provedor do navegador pode processar áudio remotamente). Conversas não são armazenadas no servidor. Não utiliza LLM nem API paga; não responde livremente a qualquer assunto.

## Versão 3.9 — Voz da Iris
Preferência feminina, masculina ou padrão do dispositivo, salva localmente, com teste de voz. A síntese do navegador não informa gênero de forma padronizada: a seleção usa nomes conhecidos de vozes em português e avisa quando não identifica a preferência. A audiodescrição tem prioridade.

## Versões 3.10–3.12 — Identidade da Iris
Saudação oficial, descrição visual acessível e avatar fornecido pelo autor, otimizado para uso móvel. O visitante pode ouvir as informações com a voz selecionada. A voz do filme tem prioridade. A Iris é uma assistente local de respostas guiadas, não um modelo generativo.

## Versão 3.13 — Voz feminina
A narração sintetizada do site e da Iris usa apenas vozes femininas em português identificadas pelo nome no navegador (preferência por pt-BR e vozes naturais). Se nenhuma for identificada, a narração própria fica indisponível; texto, leitor de tela e audiodescrições MP3 continuam acessíveis. A Iris usa ritmo ligeiramente mais lento e entonação suave. As vozes dos arquivos MP3 e dos leitores de tela externos não são alteradas.

## Versão 3.14 — Iris animada
O retrato utiliza uma camada de boca animada durante eventos de início, pausa, retomada e encerramento da síntese de voz. O movimento é aproximado, não sincronização fonética exata. A opção de redução de movimento desativa a animação; a audiodescrição mantém prioridade.

## Versão 3.15 — Movimento facial
Animação localizada em canvas, acionada por eventos de síntese e monitoramento de speechSynthesis.speaking. A boca alterna abertura durante a fala; não é lip-sync fonético. A imagem original permanece em repouso e quando a redução de movimento está ativa.

## Versão 3.16 — Iris flutuante
Avatar no canto inferior direito desde a página inicial e na área do visitante, com remoção do fundo escuro conectado às bordas em canvas. O painel abre ao tocar no avatar e pode ser fechado pelo botão ou Escape. A área administrativa não apresenta a assistente.

## Versão 4.0 — Iris acessível
Referências: WCAG 2.2 (https://www.w3.org/TR/WCAG22/), WAI-ARIA 1.2 (https://www.w3.org/TR/wai-aria/), NAUR (https://www.w3.org/TR/naur/), W3C COGA Voice (https://www.w3.org/TR/coga-voice/), Microsoft Agent Design (https://learn.microsoft.com/en-us/agents/design-guidelines/accessibility-inclusion). A meta é WCAG 2.2 AA, não certificação. Controles de fala, leitura opcional, histórico local, repetição, privacidade, fonte da resposta, transparência sobre limites, alternativa humana e redução de movimento individual. Não é IA generativa nem ferramenta de orientação física. Testes manuais com leitores de tela e usuários são necessários.

## Versão 4.1 — Iris operacional
Menus de acessibilidade e diagnóstico de áudio com controles reais e comandos explícitos por texto ou ditado revisado. Na página inicial, ações exclusivas da sessão direcionam o visitante à sessão. Testes sonoros não são iniciados durante a exibição. A Iris não altera a projeção, não acessa dispositivos externos e não confirma resultados sem evidência.

## Versão 4.2 — Descoberta e uso da Iris
Atalho textual prioritário no cabeçalho público, opções de entrada imediatas por voz ou texto, apresentação opcional, retorno de foco ao acionador, modo de envio automático de perguntas ditadas (comandos operacionais sempre exigem revisão), autorização de microfone por visita e preservação da prioridade do áudio. Não há escuta contínua em segundo plano. Validação manual com leitores de tela ainda necessária.

## Versão 4.3 — Boas-vindas por voz
Ao abrir Iris por qualquer acionador, a saudação é solicitada imediatamente mediante gesto do visitante, se habilitada. Preferência desativável, alternativa em texto e aviso para leitor de tela, proteção de áudio da sessão. A síntese exige voz feminina em português disponível no dispositivo.

## Versão 4.4 — Hierarquia visual e heurísticas de Nielsen
Cabeçalho com ações prioritárias Iris e Ouvir página, configuração agrupada em aparência, leitura/movimento e tecnologias assistivas. Controles preservados, rótulos claros, estado expandido nativo, fechamento por Escape e retorno de foco. Layout responsivo e suporte a ampliação. Referência: https://www.nngroup.com/articles/ten-usability-heuristics/ . Avaliação heurística parcial; não substitui testes de usabilidade.

## Versão 4.5 — Experiência e diagnóstico
Saudação automática uma vez por carregamento da página, velocidade própria da Iris, diagnóstico de conexão/estado de áudio, preparação recolhível, avaliação anônima agregada, relatório JSON administrativo e preparação voluntária de MP3 em cache. O cache não garante reprodução offline nem sincronização sem rede (requisições parciais ainda dependem da rede). A exportação não é backup integral de mídias. A hospedagem gratuita pode perder dados; guarde originais. IA generativa, voz neural, gestão multi-evento com isolamento e estúdio de produção não estão implementados nesta versão.

## Versão 4.6 — Avaliação final e relatório
Convite voluntário exibido ao encerrar a mostra, formulário anônimo com nota geral, seis critérios opcionais, autonomia, dificuldade e intenção de retorno. Relatório administrativo agregado com distribuição de notas, médias por critério, CSV, impressão/PDF pelo navegador e JSON. Respostas antigas mantidas; os totais acumulam nesta instalação e não são separados por evento. Hospedagem gratuita não garante persistência. Nenhum dado pessoal solicitado.

## Versão 4.6.1 — Estabilidade da fala
Segmentação de texto em frases curtas, transição assíncrona entre trechos, proteção contra callbacks antigos, limite de espera com recuperação manual, redução de anúncios concorrentes e interrupção apenas na transição para exibição. A voz ainda depende do motor do navegador. 

## Versão 4.6.2 — Perguntas por voz
A leitura não inclui o rótulo visual Iris. Reconhecimento em português com ativação direta, aviso de privacidade, indicação de permissão, transcrição parcial, envio após encerramento do microfone, resposta falada opcional e diagnóstico de erros. Comandos continuam sujeitos a revisão. O reconhecimento depende do navegador, microfone, rede e permissões; alternativa pelo ditado do teclado. Não armazena gravações no servidor Sonora AD.

## Versão 4.7 — Novo retrato da Iris
Retrato aprovado com óculos de sol e cabelo cacheado volumoso; descrição acessível atualizada, indicador visual de fala e escuta com movimento reduzível. A animação labial experimental foi substituída por ondas de estado para evitar distorção facial.

## Versão 4.8 — Estabilidade e confiabilidade
Rejeição de snapshots antigos durante conexão; controle de geração para reprodução assíncrona; falhas de mídia separadas de bloqueios de autoplay; reconexão WebSocket com espera progressiva e fallback HTTP; desconexão após 4,5 s sem atualização; presença a cada 5 s; liberação de timers ao sair. Cache versionado, cabeçalhos de segurança, foco e reflow melhorados. Nenhuma garantia de latência, conformidade WCAG ou capacidade sem testes reais. Hospedagem gratuita permanece efêmera.

## Versão 4.9 — Iris híbrida
Modo local permanece padrão e funcional. A camada generativa é opcional e precisa de autorização do visitante e configuração no servidor: `IRIS_AI_ENABLED=1`, `IRIS_OPENAI_API_KEY` (segredo no Render), opcional `IRIS_AI_MODEL` (padrão gpt-4.1-mini). Sem credencial ou autorização, não há chamadas externas. Limites em memória: 60 solicitações/hora por instância, 2 simultâneas e intervalo de 5 s por IP; não constituem teto financeiro persistente. Contexto de até 6 mensagens recentes, informações da mostra limitadas, sem ferramentas de escrita. Fallback local por erro ou durante exibição; comandos continuam determinísticos. Nenhuma contratação ou ativação de API foi realizada. A API pode cobrar por consumo. Não inclua dados pessoais nas perguntas ou programa enviado ao provedor. O modelo pode errar.

## Versão 4.9.1 — Gemini
A camada generativa usa exclusivamente Google Gemini. Configurar no Render `IRIS_AI_ENABLED=1`, `IRIS_GEMINI_API_KEY` (segredo) e `IRIS_AI_MODEL=gemini-2.5-flash-lite`. Criar chave em https://aistudio.google.com/apikey em projeto elegível para modalidade gratuita, sem vincular faturamento. Não há fallback para API paga OpenAI. Cota gratuita depende da conta/modelo e pode mudar. O conteúdo enviado na modalidade gratuita pode ser utilizado pelo Google para melhorar produtos. Não enviar dados pessoais. A chave nunca vai ao cliente. Mantidos limites, consentimento, fallback e prioridade da audiodescrição. Sem chave, somente modo local; não foi realizado teste de API real.

## Versão 4.9.2 — Audiodescrição da própria Iris
Descrição oficial em primeira pessoa, botão de reprodução destacado e leitura textual expansível. Perguntas sobre aparência usam sempre a descrição oficial local, sem enviar ao Gemini. A leitura utiliza a síntese de voz já existente, respeitando a prioridade da audiodescrição dos filmes; não é um MP3 gravado.
