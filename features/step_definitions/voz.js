const {Given,When,Then}=require('@cucumber/cucumber');
const {expect}=require('@playwright/test');
async function mock(page,voices){await page.addInitScript(list=>{
 localStorage.setItem('iris-welcome-auto','0');localStorage.setItem('cine-speak-controls','0');localStorage.setItem('sonora-eventVoice','0');localStorage.setItem('sonora-focusVoice','0');localStorage.setItem('cine-screen-reader','0');
 window.__irisSpeech=[];
 const engine=window.speechSynthesis;
 Object.defineProperty(engine,'getVoices',{value:()=>list.map(v=>({...v}))});
 Object.defineProperty(engine,'speak',{value:u=>{window.__irisSpeech.push({text:u.text,lang:u.lang,voice:u.voice?.name||null});setTimeout(()=>{u.onstart?.({});u.onend?.({})},5)}});
 Object.defineProperty(engine,'cancel',{value:()=>{}});
 // Atribuição de uma voz sintética é simulada; não é reprodução de áudio real.
 window.SpeechSynthesisUtterance=class {constructor(text){this.text=text;this.lang='';this.voice=null;this.rate=1;this.pitch=1;this.volume=1}};
 },voices);await page.goto('/');await page.locator('#irisShortcut').click()}
Given('um navegador com voz portuguesa de nome genérico',async function(){await mock(this.page,[{name:'Google português do Brasil',lang:'pt-BR'}])});
Given('um navegador com lista de vozes vazia',async function(){await mock(this.page,[])});
Given('um navegador com voz portuguesa genérica e uma voz Maria',async function(){await mock(this.page,[{name:'Google português do Brasil',lang:'pt-BR'},{name:'Maria',lang:'pt-BR'}])});
When('o visitante solicita o teste de voz da Iris',async function(){await this.page.locator('#irisVoiceTest').click()});
Then('a síntese é solicitada em português',async function(){await expect.poll(()=>this.page.evaluate(()=>window.__irisSpeech.length)).toBeGreaterThan(0);expect(await this.page.evaluate(()=>window.__irisSpeech[0].lang)).toBe('pt-BR')});
Then('a síntese tenta a voz padrão em português',async function(){await expect.poll(()=>this.page.evaluate(()=>window.__irisSpeech.length)).toBeGreaterThan(0);expect(await this.page.evaluate(()=>window.__irisSpeech[0])).toMatchObject({lang:'pt-BR',voice:null})});
Then('a voz Maria é selecionada',async function(){await expect.poll(()=>this.page.evaluate(()=>window.__irisSpeech.length)).toBeGreaterThan(0);expect(await this.page.evaluate(()=>window.__irisSpeech[0].voice)).toBe('Maria')});
When('o visitante abre Iris durante uma sessão simulada em reprodução',async function(){await this.page.evaluate(()=>document.dispatchEvent(new CustomEvent('sonora:session',{detail:{playing:true,online:true}})));await this.page.locator('#irisVoiceTest').click();await expect(this.page.locator('#irisWelcomeStatus')).toContainText('audiodescrição do filme')});
Then('a síntese não é solicitada',async function(){expect(await this.page.evaluate(()=>window.__irisSpeech)).toEqual([])});
When('o visitante solicita voz com modo leitor de tela ativado',async function(){await this.page.locator('#irisCloseTop').click();await this.page.locator('#headerSettings summary').click();await this.page.locator('#screenReaderMode').click();await this.page.locator('#closeHeaderSettings').click();await this.page.locator('#irisShortcut').click();await this.page.locator('#irisVoiceTest').click()});
Then('a Iris explica como reativar sua voz',async function(){await expect(this.page.locator('#irisWelcomeStatus')).toContainText('Desative esse modo')});
