# Registro de falhas e correções

Cada falha deve ter ID da execução, commit, cenário, resultado esperado/obtido, link para evidências, causa, alteração, commit de correção, execução de reteste e status. Não registrar como corrigida antes de reteste aprovado. Não incluir dados pessoais, credenciais reais ou mídias de participantes.

| ID | Evidência | Causa | Correção | Reteste | Status |
|---|---|---|---|---|---|
| QA-001 | [Run 157](https://github.com/christianobrennerad/Sonora-AD/actions/runs/47064105110) | Seletor procurava nome antigo do menu de acessibilidade; timeout 30 s | Commit 8b8432e: seletor estável e verificação de abertura | [Run 158](https://github.com/christianobrennerad/Sonora-AD/actions/runs/47064917506) | Aprovado |

A execução 157 não tinha captura automática configurada. Não há screenshot histórico a recuperar. A partir da nova configuração, falhas de navegador geram screenshot, vídeo e trace quando tecnicamente possível. Artefatos têm retenção de 30 dias. Registros de correção permanecem no Git.

## Procedimento
1. Abrir Actions e identificar execução e cenário.
2. Baixar o artefato de qualidade, consultar resumo, JSON, relatórios HTML/XML e evidências.
3. Reproduzir em ambiente isolado, corrigir código ou teste sem reduzir a exigência.
4. Publicar commit e repetir testes; incluir link do reteste e evidência posterior quando necessário.
5. Atualizar esta tabela com o diagnóstico e o resultado real. Falhas sem captura (por exemplo, instalação ou backend) usam logs e XML.

## QA-002 — Instalação do Chromium
- Execução: [159](https://github.com/christianobrennerad/Sonora-AD/actions/runs/47065434438), commit `9472e5b`.
- Evidência: [artefato de qualidade](https://github.com/christianobrennerad/Sonora-AD/actions/runs/47065434438/artifacts/15699337529) e logs da instalação. Sem screenshot: navegador não iniciou.
- Esperado: instalação do Chromium e execução das suítes de navegador.
- Obtido: Playwright 1.51.1 não suporta Ubuntu 26.04; 23 testes pytest passaram; Playwright e Cucumber não executados.
- Correção: fixar runner Ubuntu 24.04, compatível com a versão do Playwright, e incluir instalação de dependências e Chromium no resumo de resultados.
- Status: reteste automatizado aprovado na [execução 161](https://github.com/christianobrennerad/Sonora-AD/actions/runs/47101676565).

## QA-003 — Voz da Iris indisponível (relato do usuário)
- Evidência: relato de ausência de som; sem screenshot ou gravação fornecida.
- Causa identificada na revisão: filtro exigia nome feminino conhecido e retornava sem solicitar síntese quando a lista estava vazia ou a voz tinha nome genérico. Outras causas de som no dispositivo não foram descartadas.
- Correção 4.9.3: preferência feminina com fallback português/padrão, nova tentativa antes do início em falha de voz, mensagens locais de bloqueio, início sem atraso artificial e atualização do estado na página inicial.
- Reteste: features/voz.feature (simulação), features/HOMOLOGACAO_VOZ.md (audição manual pendente).
- Status: reteste automatizado aprovado na [execução 161](https://github.com/christianobrennerad/Sonora-AD/actions/runs/47101676565); audição real pendente.


## QA-004 a QA-007 · Acessibilidade da sessão e da leitura

| ID | Reprodução e causa | Correção | Reteste |
| --- | --- | --- | --- |
| QA-004 · Foco encoberto pela Iris | 4.9.4, em 320 px. A Iris sobrepunha a página e Tab alcançava controles totalmente cobertos. | 4.9.5, commit `005413d`. Diálogo modal com retorno de foco ao fechar. | Aprovado em 4.9.6. [Antes e depois](evidencias/4.9.6/README.md#qa-004--foco-atrás-da-iris) |
| QA-005 · Rolagem horizontal no leitor | 4.9.4, em 320 px e texto a 200%. A largura mínima do seletor deixou a página com 385 px. | 4.9.5, commit `005413d`. Limite de largura do seletor e redistribuição dos controles. | Aprovado quanto à rolagem. A revisão visual abriu o QA-007. [Medição](evidencias/4.9.6/medicoes.json) |
| QA-006 · Títulos genéricos | 4.9.4. Home, sessão e administração compartilhavam o mesmo título de aba. | 4.9.5, commit `005413d`. Títulos específicos por rota e estado administrativo. | Aprovado em 4.9.6. [Títulos registrados](evidencias/4.9.6/README.md#qa-006--título-da-aba) |
| QA-007 · Opção cortada no seletor | 4.9.5, em 320 px e texto a 200%. O seletor cabia na janela, mas cortava a opção “Normal”. | 4.9.6. Em telas estreitas, o rótulo e o seletor ocupam linhas inteiras e o campo tem menor preenchimento lateral. | Aprovado visualmente e por teste de espaço para a opção mais longa. [Três versões](evidencias/4.9.6/README.md#qa-005-e-qa-007--seletor-com-texto-a-200) |
