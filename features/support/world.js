const {BeforeAll,AfterAll,Before,After,Status,setDefaultTimeout}=require('@cucumber/cucumber');
const {chromium}=require('@playwright/test');
const fs=require('node:fs/promises');
const path=require('node:path');
const {spawn}=require('node:child_process');
const os=require('node:os');
let browser,server,dir;
const port=process.env.SONORA_BDD_PORT||'8001';
const base='http://127.0.0.1:'+port;
setDefaultTimeout(20000);
BeforeAll(async()=>{
 dir=await fs.mkdtemp(path.join(os.tmpdir(),'sonora-bdd-'));
 await fs.mkdir('artifacts/bdd-evidence',{recursive:true});
 server=spawn('python',['server.py'],{env:{...process.env,PORT:port,CINE_TOKEN:'ci-test-token',CINE_DATA:dir,IRIS_AI_ENABLED:'0'},stdio:['ignore','ignore','inherit']});
 let ready=false;for(let i=0;i<80;i++){try{if((await fetch(base+'/api/state')).ok){ready=true;break}}catch{}await new Promise(r=>setTimeout(r,250))}
 if(!ready)throw Error('Servidor BDD indisponível');
 browser=await chromium.launch({headless:true});
});
Before(async function({pickle,testCaseStartedId}){
 this.evidence=path.join('artifacts/bdd-evidence',testCaseStartedId.replace(/[^a-z0-9-]/gi,'_'));
 await fs.mkdir(this.evidence,{recursive:true});
 this.context=await browser.newContext({baseURL:base,viewport:{width:1280,height:900},recordVideo:{dir:this.evidence}});
 await this.context.tracing.start({screenshots:true,snapshots:true,sources:true});
 this.page=await this.context.newPage();
 this.errors=[];this.page.on('pageerror',e=>this.errors.push(e.message));
 this.page.on('console',m=>{if(m.type()==='error')this.errors.push(m.text())});
 this.page.on('requestfailed',r=>this.errors.push('Request failed: '+new URL(r.url()).pathname+' '+r.failure()?.errorText));
});
After(async function({pickle,result}){
 const failed=result?.status!==Status.PASSED;const evidence=[];
 if(this.page&&failed){try{const png=await this.page.screenshot({path:path.join(this.evidence,'falha.png'),fullPage:true,timeout:5000});await this.attach(png,'image/png');evidence.push('falha.png')}catch(e){this.errors.push('Screenshot indisponível: '+e.message)}}
 if(this.context){try{await this.context.tracing.stop(failed?{path:path.join(this.evidence,'trace.zip')}:{}) ;if(failed)evidence.push('trace.zip')}catch(e){this.errors.push('Trace indisponível: '+e.message)}await this.context.close()}
 if(!failed){for(const file of await fs.readdir(this.evidence)){if(file.endsWith('.webm'))await fs.unlink(path.join(this.evidence,file))}}
 else for(const file of await fs.readdir(this.evidence)){if(file.endsWith('.webm'))evidence.push(file)}
 const entry={cenario:pickle.name,status:result?.status||'UNKNOWN',erro:result?.message||null,evidencias:evidence,console:this.errors||[],correcao:failed?'Pendente de diagnóstico e validação; registrar em docs/REGISTRO_DE_CORRECOES.md':null};
 await fs.writeFile(path.join(this.evidence,'resultado.json'),JSON.stringify(entry,null,2));
 await this.attach(JSON.stringify(entry,null,2),'application/json');
});
AfterAll(async()=>{await browser?.close();if(server){server.kill();await new Promise(r=>{if(server.exitCode!==null||server.signalCode!==null)return r();server.once('exit',r)})}if(dir)await fs.rm(dir,{recursive:true,force:true})});
