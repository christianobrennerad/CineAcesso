import os, json, pathlib, xml.etree.ElementTree as ET
root=pathlib.Path('artifacts')
root.mkdir(exist_ok=True)
rows=[]
for name,filename in [('API','pytest.xml'),('Playwright','playwright.xml'),('BDD','bdd.xml')]:
    path=root/filename
    if not path.exists():
        rows.append({'suite':name,'status':'sem relatório','testes':[]})
        continue
    try:
        tree=ET.parse(path)
        tests=[]
        for case in tree.iter('testcase'):
            failure=case.find('failure')
            if failure is None: failure=case.find('error')
            status='falha' if failure is not None else 'ignorado' if case.find('skipped') is not None else 'sucesso'
            tests.append({'nome':case.get('name'),'status':status,'erro':None if failure is None else (failure.get('message') or failure.text or '')[:3000]})
        rows.append({'suite':name,'status':'falha' if any(t['status']=='falha' for t in tests) else 'relatório gerado','testes':tests})
    except ET.ParseError as exc: rows.append({'suite':name,'status':'relatório inválido','erro':str(exc),'testes':[]})
outcomes={k:os.getenv(k,'') for k in ('API','SYNTAX','DEPS','CHROMIUM','BROWSER','BDD')}
data={'commit':os.getenv('GITHUB_SHA'),'execucao':os.getenv('GITHUB_RUN_ID'),'etapas':outcomes,'suites':rows,'evidencias':[str(p.relative_to(root)) for p in root.rglob('*') if p.is_file() and p.suffix in ('.png','.zip','.webm')]}
(root/'resultado.json').write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf-8')
lines=['# Relatório de qualidade Sonora AD','','| Suíte | Sucesso | Falha | Ignorado | Estado |','|---|---:|---:|---:|---|']
for row in rows:
    counts={k:sum(t['status']==k for t in row['testes']) for k in ('sucesso','falha','ignorado')}
    lines.append(f"| {row['suite']} | {counts['sucesso']} | {counts['falha']} | {counts['ignorado']} | {row['status']} |")
lines+=['','## Etapas',*[f'- {k}: {v or "não executada"}' for k,v in outcomes.items()],'','## Falhas']
for row in rows:
    for t in row['testes']:
        if t['status']=='falha': lines.append('- '+row['suite']+': '+str(t['nome']).replace('\n',' ')+' — '+str(t['erro']).split('\n')[0][:400])
lines+=['','Evidências: baixe o artefato da execução. Falhas de API não têm tela; consulte XML e logs. Correções são registradas manualmente em docs/REGISTRO_DE_CORRECOES.md após diagnóstico e novo teste.']
report='\n'.join(lines)+'\n'
(root/'RESUMO.md').write_text(report,encoding='utf-8')
if os.getenv('GITHUB_STEP_SUMMARY'):
    with open(os.environ['GITHUB_STEP_SUMMARY'],'a',encoding='utf-8') as f:f.write(report)
