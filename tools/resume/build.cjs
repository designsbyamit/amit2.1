const { chromium } = require('playwright'); const path = require('path')
;(async () => {
  const b = await chromium.launch(); const p = await b.newPage()
  await p.goto('file://' + path.resolve(__dirname, 'resume.html')); await p.waitForTimeout(800)
  const over = await p.evaluate(() => ({ worksTop: document.querySelector('.works').getBoundingClientRect().top, pageBottom: document.querySelector('.page').getBoundingClientRect().bottom, h: document.body.scrollHeight }))
  console.log(JSON.stringify(over))
  await p.pdf({ path: path.resolve(__dirname, '../../public/downloads/Amit-Kumar-Tiwari-Resume.pdf'), format: 'A4', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } })
  await p.screenshot({ path: '/tmp/qa4/resume.png', fullPage: false }); await b.close()
})()
