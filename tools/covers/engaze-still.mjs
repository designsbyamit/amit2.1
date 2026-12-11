// Renders the Engaze still cover (public/images/covers/engaze-1600.webp and -640.webp) from the hover-preview scene.
// Run: npx vite --port 5199 &   then   node tools/covers/engaze-still.mjs   (needs playwright and python3 with Pillow)
import { createRequire } from 'node:module'
const { chromium } = createRequire(import.meta.url)('playwright')
import { execFileSync } from 'node:child_process'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
const here = dirname(fileURLToPath(import.meta.url))
const out = resolve(here, '../../public/images/covers')
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1800, height: 1000 } })
await p.goto(`http://localhost:${process.env.PORT || 5199}/tools/covers/engaze-frame.html?t=${process.env.T || 6.2}`)
await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1500)
await p.locator('#r').screenshot({ path: '/tmp/cover-engaze.png' })
execFileSync('python3', ['-c', `from PIL import Image;im=Image.open('/tmp/cover-engaze.png').convert('RGB');im.resize((1600,889),Image.LANCZOS).save('${out}/engaze-1600.webp','WEBP',quality=86,method=6);im.resize((640,356),Image.LANCZOS).save('${out}/engaze-640.webp','WEBP',quality=84,method=6)`])
console.log('built engaze'); await b.close()
