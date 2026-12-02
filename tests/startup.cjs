const assert=require('node:assert/strict');const {chromium}=require('playwright');
(async()=>{const browser=await chromium.launch({headless:true,args:['--no-sandbox']});try{
 for(const width of [1280,390]){
  const page=await browser.newPage({viewport:{width,height:844}}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const url=(process.env.SWORD_URL||'http://127.0.0.1:8765').replace(/\/$/,'');
  await page.goto(url+'/',{waitUntil:'networkidle',timeout:45000});
  for(const path of ['/src/main.js','/styles/main.css','/assets/scenes/default.svg']){
   const r=await page.request.get(url+path);assert.equal(r.status(),200,path);
  }
  await page.locator('#new-game-btn').click();
  await page.locator('#char-creation').waitFor({state:'visible'});
  assert.ok(await page.locator('#char-creation').getByRole('button').count()>0,'character creation has choices');
  assert.deepEqual(errors,[]);
  console.log('PASS title -> playable character creation; width='+width);
  await page.close();
 }
}finally{await browser.close()}})().catch(e=>{console.error(e.stack||e);process.exitCode=1;});
