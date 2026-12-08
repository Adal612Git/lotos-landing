const { chromium } = require('playwright');
const { AxeBuilder } = require('@axe-core/playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
(async () => {
  fs.mkdirSync('qa-output', { recursive: true });
  const browser = await chromium.launch();
  const report = [];
  const failures = [];
  const check = (ok, label) => { if (!ok) failures.push(label); };
  try {
    const base = 'http://127.0.0.1:8000';
    for (let i=0;i<30;i++) {
      try { if ((await fetch(base)).ok) break; } catch {}
      await new Promise(r=>setTimeout(r,500));
    }
    for (const width of [320,375,768,1024,1440,1920]) {
      const context = await browser.newContext({ viewport: {width,height:900}, reducedMotion:'reduce' });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', e=>errors.push(String(e)));
      const response = await page.goto(base);
      check(response.ok(), width+' HTTP');
      const metrics = await page.evaluate(() => ({
        viewport: innerWidth, document: document.documentElement.scrollWidth,
        broken: [...document.querySelectorAll('a[href^="#"]')].map(a=>a.hash).filter(h=>!document.getElementById(h.slice(1))),
        mailto: document.querySelectorAll('a[href^="mailto:contacto@lotostec.com"]').length,
        title: document.title,
        canonical: document.querySelector('link[rel=canonical]')?.href
      }));
      check(metrics.document<=width, width+' horizontal overflow: '+metrics.document);
      check(!metrics.broken.length,width+' broken fragments');
      check(metrics.mailto>0,width+' missing contact');
      check(metrics.canonical==='https://lotostec.com/',width+' canonical');
      await page.keyboard.press('Tab');
      check(await page.locator('.skip-link').evaluate(e=>e===document.activeElement),width+' first keyboard focus');
      if(width<=620){
        const button=page.locator('.menu-toggle');
        await button.focus();
        await page.keyboard.press('Enter');
        check(await button.getAttribute('aria-expanded')==='true',width+' menu open');
        await page.keyboard.press('Escape');
        check(await button.getAttribute('aria-expanded')==='false',width+' menu close');
        check(await button.evaluate(e=>e===document.activeElement),width+' focus return');
      }
      const axe=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
      const violations=axe.violations.map(v=>({id:v.id,impact:v.impact,targets:v.nodes.map(n=>n.target)}));
      check(!violations.length,width+' axe: '+violations.map(v=>v.id).join(','));
      check(!errors.length,width+' runtime errors '+errors.join(','));
      await page.screenshot({path:'qa-output/site-'+width+'.png',fullPage:true});
      report.push({width,metrics,violations,errors});
      await context.close();
    }
    const nojs=await browser.newPage({javaScriptEnabled:false,viewport:{width:320,height:900}});
    await nojs.goto(base);
    check(await nojs.locator('#site-nav').isVisible(),'no-JS mobile navigation');
    await nojs.close();
    for(const path of ['/favicon.svg','/robots.txt','/sitemap.xml']){
      check((await fetch(base+path)).ok,'missing '+path);
    }
  } finally {
    fs.writeFileSync('qa-output/report.json',JSON.stringify({report,failures},null,2));
    await browser.close();
  }
  assert.deepEqual(failures,[]);
})().catch(e=>{console.error(e);process.exitCode=1;});
