const {test,expect}=require('@playwright/test');
const AxeBuilder=require('@axe-core/playwright').default;
test('visitor accessible controls and preferences',async({page})=>{
 await page.goto('/?mode=visitor');
 await expect(page.getByRole('button',{name:'Ativar audiodescrição',exact:true})).toBeVisible();
 await expect(page.getByRole('heading',{name:'Prepare sua experiência'})).toBeHidden();
 await page.getByRole('button',{name:'Sair do modo sessão simplificada'}).click();
 await expect(page.getByRole('heading',{name:'Prepare sua experiência'})).toBeVisible();
 const settings=page.locator('#headerSettings');
 const summary=settings.locator('summary');
 await expect(summary).toBeVisible();
 await expect(summary).toContainText('Acessibilidade');
 await summary.click();
 await expect(settings).toHaveAttribute('open','');
 await expect(page.locator('#textScale')).toBeVisible();
 await page.locator('#textScale').selectOption('2');
 await page.locator('#palette').selectOption('cream');
 await expect(page.locator('html')).toHaveAttribute('data-palette','cream');
 await page.locator('#simpleMode').click();
 await expect(page.locator('html')).toHaveClass(/simple/);
 await page.reload();
 await expect(page.locator('html')).toHaveAttribute('data-palette','cream');
 await expect(page.locator('html')).toHaveClass(/simple/);
});
test('keyboard and labels',async({page})=>{
 await page.goto('/?mode=visitor');
 await page.keyboard.press('Tab');
 await expect(page.getByText('Ir para o conteúdo',{exact:true})).toBeFocused();
 await page.keyboard.press('Enter');
 await expect(page.locator('#main')).toBeFocused();
 await expect(page.getByRole('button',{name:'Testar áudio',exact:true})).toBeVisible();
});
test('axe accessibility WCAG A and AA',async({page})=>{
 for(const path of ['/', '/?mode=visitor','/admin']){
  await page.goto(path);
  const results=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
  expect(results.violations,JSON.stringify(results.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})))).toEqual([]);
 }
});

test('admin login required and logout revokes session',async({page})=>{
 await page.goto('/');
 await expect(page.getByText('Organizar mostra',{exact:true})).toHaveCount(0);
 await page.goto('/admin');
 await expect(page.getByRole('heading',{name:'Acesso administrativo'})).toBeVisible();
 await expect(page.locator('#upload')).toHaveCount(0);
 await page.locator('#adminPassword').fill('ci-test-token');
 await page.getByRole('button',{name:'Entrar na administração'}).click();
 await expect(page.locator('#upload')).toBeVisible();
 page.on('dialog',d=>d.accept());
 await page.getByRole('button',{name:'Sair da administração'}).click();
 await expect(page.getByRole('heading',{name:'Acesso administrativo'})).toBeVisible();
});

test('password visibility is reversible',async({page})=>{
 await page.goto('/admin');
 const field=page.locator('#adminPassword');
 await field.fill('example-not-a-real-password');
 await page.getByRole('button',{name:'Mostrar senha administrativa'}).click();
 await expect(field).toHaveAttribute('type','text');
 await page.getByRole('button',{name:'Ocultar senha administrativa'}).click();
 await expect(field).toHaveAttribute('type','password');
});

test('admin login and panel do not invoke speech synthesis',async({page})=>{
 await page.addInitScript(()=>{window.__spoken=[];Object.defineProperty(window.speechSynthesis,'speak',{value:u=>window.__spoken.push(u.text)});localStorage.setItem('cine-speak-controls','1');localStorage.setItem('sonora-focusVoice','1');localStorage.setItem('sonora-eventVoice','1')});
 await page.goto('/admin');await page.locator('#adminPassword').fill('ci-test-token');await page.getByRole('button',{name:'Mostrar senha administrativa'}).click();await expect(page.locator('.password-toggle svg')).toBeVisible();expect(await page.evaluate(()=>window.__spoken)).toEqual([]);await page.getByRole('button',{name:'Entrar na administração'}).click();await expect(page.locator('#upload')).toBeVisible();await page.getByRole('button',{name:'Alterar senha',exact:true}).click();await expect(page.locator('#currentPassword')).toBeVisible();expect(await page.evaluate(()=>window.__spoken)).toEqual([]);await expect(page.locator('#readPage')).toHaveCount(0);
});


test('visitor can prepare audio and use Iris while waiting on mobile',async({page})=>{
 await page.setViewportSize({width:400,height:670});
 await page.goto('/ouvir');
 await expect(page.locator('#connection')).toHaveText('Conectado à sessão');
 await expect(page.locator('#sessionTimes')).toBeHidden();
 await expect(page.locator('#visitorProgramEmpty')).toBeVisible();
 await page.getByRole('button',{name:'Ativar audiodescrição',exact:true}).click();
 await expect(page.locator('#audioStatus')).toHaveText('Audiodescrição ativada. Aguardando o próximo curta.');
 await expect(page.getByRole('button',{name:'Testar áudio',exact:true})).toBeVisible();
 await expect(page.locator('#irisOpen')).toBeHidden();
 const iris=page.locator('#irisShortcut');
 await iris.click();
 await expect(page.locator('#irisHeading')).toBeFocused();
 await page.keyboard.press('Escape');
 await expect(iris).toBeFocused();
});
