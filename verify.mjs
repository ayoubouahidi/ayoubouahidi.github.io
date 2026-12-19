import {chromium} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{});
try{
 const context=await browser.newContext();const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const base=process.env.TEST_URL||'http://127.0.0.1:3217';
 page.on('response', response => {
   if (response.url().startsWith(base + '/') && response.status() >= 400) {
     errors.push(response.status() + ' ' + response.url());
   }
 });
 for(const width of [390,768,1440]){
 await page.setViewportSize({width,height:900});await page.goto(base);
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 }
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.locator('.rail').scrollIntoViewIfNeeded();
 await page.waitForFunction(() => document.querySelector('.rail').scrollLeft > 50, null, {timeout:12000});
 await page.evaluate(() => document.fonts.ready);
 const icon = await page.locator('link[rel="icon"]').first().getAttribute('href');
 assert(icon && (await page.request.get(new URL(icon, base).href)).ok());
 assert.equal((await (await page.request.get(base+'/CNAME')).text()).trim(),'ayoubouahidi.me');
 await page.emulateMedia({reducedMotion:'reduce'});
 const audit=async()=>{const r=await new AxeBuilder({page}).analyze();console.log(JSON.stringify(r.violations.map(v=>[v.id,v.nodes.map(n=>n.target)])));assert.equal(r.violations.length,0)};
 await audit();
 for(const name of ['Mobile','AI / ML','Systems & 42','Web','All projects']){await page.getByRole('button',{name,exact:true}).click();assert(await page.locator('article').count()>0)}
 for(const card of await page.locator('.card').all()){await card.click();assert(await page.locator('dialog').isVisible());await page.getByText('Next step').click();await page.keyboard.press('Escape')}
 await page.getByLabel('Passer en français').click();await page.getByLabel('Changer de thème').click();await page.reload();await page.waitForFunction(()=>document.documentElement.lang==='fr'&&document.documentElement.dataset.theme==='light');await audit();
 const pdf=await page.request.get(base+'/Ayoub-OUAHIDI-CV.pdf');assert.equal((await pdf.body()).subarray(0,4).toString(),'%PDF');
 assert.deepEqual(errors,[]);console.log('Responsive, filtering, case studies, workflow controls, preferences, PDF and accessibility checks passed.');
}finally{await browser.close()}


