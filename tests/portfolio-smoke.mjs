import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';

const base = 'http://127.0.0.1:4173';
const server = spawn('npm', ['run','preview','--','--host','127.0.0.1','--port','4173','--strictPort'], {stdio:'inherit'});
let browser;
try {
  for(let n=0;n<60;n++){try{if((await fetch(base)).ok)break;}catch{} if(n===59)throw new Error('Preview server unavailable');await new Promise(r=>setTimeout(r,500));}
  browser=await chromium.launch({headless:true});
  const errors=[];
  const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
  page.on('pageerror',e=>errors.push(e.message));
  async function visit(path){const response=await page.goto(base+path);assert.equal(response.status(),200);await page.locator('main h1').waitFor();assert.equal(await page.locator('main h1').count(),1);}
  await visit('/');assert.match(await page.locator('h1').innerText(),/Nawaraj\s*Karki/);assert.equal(await page.locator('.selected-grid article').count(),3);
  await page.screenshot({path:'qa-home-desktop.png',fullPage:true});
  await visit('/work');assert.equal(await page.locator('.archive-grid article').count(),9);
  await page.getByRole('button',{name:'Live & client',exact:true}).click();assert.equal(await page.locator('.archive-grid article').count(),2);
  await page.getByRole('button',{name:'All',exact:true}).click();assert.equal(await page.locator('.archive-grid article').count(),9);
  for(const id of ['yatramind','retail-inventory-platform','cutroom','nexgoal','retail-pos','dubai-cleaning','astrology-app','medivault-ai','forma','freedombajar']){
    await visit('/work/'+id);assert.notEqual(await page.locator('h1').innerText(),'A wrong turn.');
    await page.getByRole('button',{name:'Engineering',exact:true}).click();assert.equal(await page.getByRole('heading',{name:'Technology',exact:true}).count(),1);
    await page.getByRole('button',{name:'Process',exact:true}).click();assert.equal(await page.getByRole('heading',{name:'Challenges & lessons'}).count(),1);
  }
  await visit('/lab');const sell=page.getByRole('button',{name:'Sell 1',exact:true});for(let i=0;i<24;i++)await sell.click();assert.equal(await sell.isDisabled(),true);await page.getByRole('button',{name:'Restock +5'}).click();assert.equal(await sell.isEnabled(),true);await page.getByRole('button',{name:'Reset',exact:true}).click();
  await page.getByRole('button',{name:'Clear walls'}).click();assert.match(await page.locator('.path-result').innerText(),/13 steps/);
  await page.getByRole('button',{name:'Row 1, column 1, open',exact:true}).click();assert.equal(await page.getByRole('button',{name:'Row 1, column 1, wall',exact:true}).getAttribute('aria-pressed'),'true');
  await page.screenshot({path:'qa-lab-desktop.png',fullPage:true});
  for(const path of ['/about','/services','/contact','/not-a-real-route'])await visit(path);
  await visit('/contact');await page.getByLabel('Subject').fill('Test');await page.getByLabel('Message').fill('Test message');
  await page.context().grantPermissions(['clipboard-read','clipboard-write']);await page.getByRole('button',{name:'Copy project brief'}).click();await page.getByText('Draft copied.').waitFor();assert.match(await page.evaluate(()=>navigator.clipboard.readText()),/Test message/);
  for(const width of [320,390,768,1440]){
    await page.setViewportSize({width,height:844});
    for(const path of ['/','/work','/work/retail-pos','/lab','/about','/contact']){
      await visit(path);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'Horizontal overflow '+width+' '+path);
    }
    if(width===390){await visit('/');await page.screenshot({path:'qa-home-mobile.png',fullPage:true});await page.getByRole('button',{name:'Menu +',exact:true}).click();await page.keyboard.press('Escape');assert.equal(await page.getByRole('button',{name:'Menu +',exact:true}).getAttribute('aria-expanded'),'false');}
  }
  assert.deepEqual(errors,[]);console.log('PASS: route, filter, case study, inventory, BFS, clipboard, responsive width and mobile navigation smoke checks');
} finally {await browser?.close();server.kill();}
