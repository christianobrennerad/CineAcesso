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
