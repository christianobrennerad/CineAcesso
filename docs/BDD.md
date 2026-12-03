# BDD e garantia de qualidade — Sonora AD

Cucumber executa cenários Gherkin em português de `features/interface.feature` com Chromium via Playwright. `features/resiliencia.feature` permanece catálogo de riscos e critérios, não está ligado integralmente a steps Cucumber. Os testes pytest e Playwright existentes continuam ativos. Selenium não é necessário neste projeto: Playwright já cobre navegador e evidências.

## Executar localmente

```sh
pip install -r requirements.txt pytest httpx
npm install --no-save @playwright/test@1.51.1 @axe-core/playwright@4.10.2 @cucumber/cucumber@11.3.0
npx playwright install chromium
mkdir -p artifacts
python -m pytest -q --junitxml=artifacts/pytest.xml
npx playwright test
npx cucumber-js --config cucumber.cjs
python tools/quality_report.py
```

## Evidências e resultados

GitHub Actions registra todas as etapas; testes independentes continuam quando uma suíte falha. O artefato de cada execução guarda resultados de sucesso, falha, ignorados, HTML, XML, JSON, resumo, screenshots, vídeo e trace das falhas de navegador quando possível. Capturas não são produzidas para falhas sem navegador. Os relatórios são de ambiente isolado com credencial fictícia, IA desativada e dados de teste, sem tráfego real do visitante. Retenção: 30 dias.

Consulte [Registro de correções](REGISTRO_DE_CORRECOES.md). O resultado do axe não constitui certificação WCAG. Sincronização real, perda de conexão física, autoplay móvel, voz real, armazenamento persistente, carga e homologação humana ainda exigem testes adicionais; não se deve confundir cenários documentados com testes aprovados.
