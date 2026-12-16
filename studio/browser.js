const {chromium}=require('playwright')
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs')
const {PNG}=require('pngjs')
const root=path.resolve(__dirname,'../mech-atlas')
;(async()=>{
  const browser=await chromium.launch()
  try{
    const page=await browser.newPage({viewport:{width:1360,height:900},reducedMotion:'reduce'})
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    await page.goto('file://'+root+'/index.html')
    await page.waitForSelector('.frame')
    const snap=async name=>{if(process.env.SNAPSHOTS)await page.screenshot({path:path.join(process.env.SNAPSHOTS,name+'.png'),fullPage:true})}
    await snap('home')
    for(const [j,[a,n]]of Object.entries({idle:16,walk:16,attack:20,hurt:10,defend:16}).entries()){
      await page.keyboard.press(String(j+1))
      assert.equal(await page.locator('.frame').count(),n)
      for(let i=0;i<n;i++){
        const samples=await page.evaluate(i=>{
          document.querySelectorAll('.frame')[i].click()
          return [...document.querySelectorAll('.cell canvas')].map(c=>c.toDataURL().split(',')[1])
        },i)
        for(const [k,id] of ['bolt','dash','petal','moss','ember','frost'].entries()){
          const expected=PNG.sync.read(fs.readFileSync(path.join(root,id,a,String(i).padStart(2,'0')+'.png')))
          assert.ok(PNG.sync.read(Buffer.from(samples[k],'base64')).data.equals(expected.data),id+' '+a+' '+i)
        }
      }
    }
    await page.goto('file://'+root+'/index.html#defend')
    await page.reload()
    await page.waitForSelector('.frame')
    assert.equal(await page.locator('#clip').textContent(),'Thunderlock')
    assert.equal(await page.locator('.frame').count(),16)
    await page.click('.frame:nth-child(8)')
    await snap('block')
    const board=page.getByRole('button',{name:'Board Moss'})
    await board.click()
    assert.equal(await page.locator('#actor').textContent(),'Moss')
    assert.equal(await page.locator('.cell:visible').count(),1)
    assert.equal(await page.locator('.frame').count(),24)
    assert.equal(await page.locator('#play').getAttribute('aria-label'),'Pause')
    for(let i=0;i<24;i++){
      const sample=await page.evaluate(i=>{
        document.querySelectorAll('.frame')[i].click()
        return document.querySelector('.cell.active canvas').toDataURL().split(',')[1]
      },i)
      const expected=PNG.sync.read(fs.readFileSync(path.join(root,'moss','board',String(i).padStart(2,'0')+'.png')))
      assert.ok(PNG.sync.read(Buffer.from(sample,'base64')).data.equals(expected.data),'moss board '+i)
      if(i===12)await snap('boarding')
    }
    await page.keyboard.press('ArrowLeft')
    assert.equal(await page.locator('#position').textContent(),'23 / 24')
    await page.click('#play')
    await page.waitForFunction(()=>document.getElementById('clip').textContent==='Idle')
    assert.equal(await page.locator('#actor').textContent(),'Moss')
    assert.equal(await page.locator('.frame').count(),16)
    await page.keyboard.press('6')
    await page.click('#actors button:first-child')
    assert.equal(await page.locator('#actor').textContent(),'Bolt')
    assert.equal(await page.locator('#clip').textContent(),'Idle')
    await board.click()
    await page.keyboard.press('Escape')
    assert.equal(await page.locator('.cell:visible').count(),6)
    assert.equal(await page.locator('#clip').textContent(),'Idle')
    await page.click('#actions button:nth-child(3)')
    await page.click('.frame:nth-child(11)')
    await snap('attack')
    await page.click('.cell:nth-of-type(6)')
    await page.click('#one')
    await page.click('#more')
    await snap('focus')
    assert.equal(await page.locator('.cell:visible').count(),1)
    assert.equal(await page.locator('#actor').textContent(),'Frost')
    assert.equal(await page.locator('#zoom').textContent(),'4×')
    for(const id of ['download','atlas']){
      const [d]=await Promise.all([page.waitForEvent('download'),page.click('#'+id)])
      const expected=fs.readFileSync(path.join(root,'frost',id==='download'?'attack/10.png':'spritesheet.png'))
      assert.ok(PNG.sync.read(fs.readFileSync(await d.path())).data.equals(PNG.sync.read(expected).data))
    }
    await page.keyboard.press('ArrowRight')
    assert.equal(await page.locator('#position').textContent(),'12 / 20')
    await page.keyboard.press('Escape')
    await page.selectOption('#rate','2')
    await page.click('#play')
    await page.waitForFunction(()=>document.getElementById('position').textContent!=='12 / 20')
    await page.click('#play')
    await page.click('[data-bg=paper]')
    for(const [width,height] of [[1280,800],[820,1024],[390,844],[360,750]]){
      await page.setViewportSize({width,height})
      await page.click('#actions button:first-child')
      await page.waitForTimeout(60)
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'horizontal overflow at '+width)
      assert.equal(await page.locator('.cell:visible').count(),6)
      if(width===390)await snap('mobile')
    }
    assert.deepEqual(errors,[])
    console.log('Offline preview verified • 492 canvas frames, boarding transition, controls, downloads and responsive layouts')
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)})
