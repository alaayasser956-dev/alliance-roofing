// Renders the still pictures of the 3D house. Run `npx vite --port 5199` first, then `node scripts/stills.cjs`.
// Needs Playwright with Chromium, and ImageMagick or Pillow to turn the PNGs into WebP.
const { chromium } = require('playwright')
const out = process.argv[2] ?? '.'
const shots = [
  ['house', 1600, 1200, 'mh=13.5'],
  ['worn-roof', 1700, 1250, 'worn&noground&az=24&el=24&mh=7.6&ty=7.1&sx=.19&sy=-.02'],
  ['flat-roof', 1700, 1250, 'extension&noground&az=56&el=23&mh=12.6&ty=4.3&sx=-.1'],
]
;(async () => {
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
  await Promise.all(shots.map(async ([name, width, height, query]) => {
    const page = await browser.newPage({ viewport: { width, height } })
    await page.goto(`http://localhost:5199/stills.html?${query}`)
    await page.waitForSelector('body[data-ready]', { state: 'attached', timeout: 50000 })
    await page.screenshot({ path: `${out}/${name}.png`, omitBackground: true })
  }))
  await browser.close()
})()
