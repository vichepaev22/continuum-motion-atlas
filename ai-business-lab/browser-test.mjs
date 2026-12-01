import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true});
try{
  for(const width of [375,768,1440]){
    const page=await browser.newPage({viewport:{width,height:900}});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.goto(process.env.SITE_URL || new URL('./index.html',import.meta.url).href);
    await page.locator('#hours').fill('10');
    await page.locator('#share').fill('50');
    await page.locator('#rate').fill('500');
    assert.match(await page.locator('#saved').innerText(), /^20\s*ч$/);
    await page.locator('#task').selectOption('sales');
    assert.match(await page.locator('#experiment').innerText(),/20 обезличенных/);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),'Horizontal overflow');
    assert.deepEqual(errors,[]);
    const axe=await new AxeBuilder({page}).analyze();
    console.log(width,'axe violations:',axe.violations.map(v=>v.id));
    assert.equal(axe.violations.length,0);
    await page.close();
  }
}finally{await browser.close()}
