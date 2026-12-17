import fs from 'node:fs';
import puppeteer from 'puppeteer-core';
const URL = 'http://127.0.0.1:4321/rayuela-dulce/';
const browser = await puppeteer.launch({ executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless:'new', args:['--no-sandbox'] });
const edges=[330,560,790,1020,1250,1480,1710,1940,2200];
async function play(mode){
  const page=await browser.newPage();
  const errs=[]; page.on('pageerror',e=>errs.push(String(e)));
  if(mode==='touch'){ await page.setViewport({width:390,height:844,deviceScaleFactor:1,isMobile:true,hasTouch:true}); }
  else await page.setViewport({width:960,height:600,deviceScaleFactor:1});
  await page.goto(URL,{waitUntil:'networkidle0'});
  await new Promise(r=>setTimeout(r,300));
  if(mode==='touch'){ const btn=await page.$('#startBtn'); await btn.tap(); } else { await page.click('#startBtn'); }
  await new Promise(r=>setTimeout(r,200));
  const t0=Date.now(); let jumps=0,res=null;
  while(Date.now()-t0<75000){
    const s=await page.evaluate(()=>({...window.__recreo.state, lastResult:window.__recreo.lastResult||null}));
    if(s.phase==='ended'){res=s.lastResult;break;}
    if(s.phase==='playing'&&s.grounded){ const ei=edges.findIndex(b=>b>=s.worldX-2); if(ei>=0&&edges[ei]-s.worldX>=0&&edges[ei]-s.worldX<58){ if(mode==='touch'){ await page.touchscreen.tap(195,360); } else { await page.keyboard.press('Space'); } jumps++; } }
    await new Promise(r=>setTimeout(r,22));
  }
  await page.close();
  return {mode, jumps, wallSec:+((Date.now()-t0)/1000).toFixed(1), result:res, errs};
}
const out=[await play('keyboard'),await play('touch')];
fs.writeFileSync('/Volumes/太叔/DeepSeek/hf-portfolio/qa/results-input.json',JSON.stringify({meta:{generatedAt:new Date().toISOString(),note:'Real input path QA: Space keydown and touchscreen tap; not direct jump() calls'},results:out},null,2));
console.log(JSON.stringify(out,null,1));
await browser.close();
