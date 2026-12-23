import { readdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const page = await readFile(path.join(dist, 'index.html'), 'utf8')
const jsPath = page.match(/<script[^>]+src="([^"]+)"/)?.[1]
const cssPath = page.match(/<link[^>]+stylesheet[^>]+href="([^"]+)"/)?.[1]
if (!jsPath || !cssPath) throw new Error('Could not find the built JS and CSS in dist/index.html. Run npm run build first.')

const js = await readFile(path.join(dist, 'assets', path.basename(jsPath)), 'utf8')
const css = await readFile(path.join(dist, 'assets', path.basename(cssPath)), 'utf8')
const assetsRoot = path.join(dist, 'sea-media')
const media = {}
const recruiterRoot = path.join(dist, 'assets', 'recruiters')

async function collect(folder, prefix = '') {
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    const rel = path.posix.join(prefix, entry.name)
    const abs = path.join(folder, entry.name)
    if (entry.isDirectory()) await collect(abs, rel)
    else if (entry.isFile() && entry.name.endsWith('.webp')) {
      const bytes = await readFile(abs)
      media[rel.replaceAll('\\', '/')] = `data:image/webp;base64,${bytes.toString('base64')}`
    }
  }
}

await collect(assetsRoot)
for (let index = 1; index <= 11; index++) {
  const filename = `r${index}.jpg`
  const bytes = await readFile(path.join(recruiterRoot, filename))
  media[`recruiters/${filename}`] = `data:image/jpeg;base64,${bytes.toString('base64')}`
}
const snaRoot = path.join(dist, 'assets', 'sna-nss')
for (const filename of await readdir(snaRoot)) {
  if (!filename.toLowerCase().endsWith('.jpg')) continue
  const bytes = await readFile(path.join(snaRoot, filename))
  media[`sna-nss/${filename}`] = `data:image/jpeg;base64,${bytes.toString('base64')}`
}
const placementsRoot = path.join(dist, 'assets', 'placements')
for (const filename of await readdir(placementsRoot)) {
  if (!filename.toLowerCase().endsWith('.jpg')) continue
  const bytes = await readFile(path.join(placementsRoot, filename))
  media[`placements/${filename}`] = `data:image/jpeg;base64,${bytes.toString('base64')}`
}
const map = JSON.stringify(media)
const bootstrap = `(()=>{const seaMedia=${map};const resolveSeaMedia=value=>{if(typeof value!=="string")return value;let marker="/sea-media/";let at=value.indexOf(marker);if(at>=0)return seaMedia[value.slice(at+marker.length)]||value;marker="/assets/";at=value.indexOf(marker);if(at>=0)return seaMedia[value.slice(at+marker.length)]||value;return value};const nativeSetAttribute=Element.prototype.setAttribute;Element.prototype.setAttribute=function(name,value){if(this instanceof HTMLImageElement&&String(name).toLowerCase()==="src")value=resolveSeaMedia(value);return nativeSetAttribute.call(this,name,value)};const srcDescriptor=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,"src");if(srcDescriptor?.set)Object.defineProperty(HTMLImageElement.prototype,"src",{...srcDescriptor,set(value){return srcDescriptor.set.call(this,resolveSeaMedia(value))}})})();`
const safeJs = js.replaceAll('</script', '<\\/script')
const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#10243a">
  <meta name="description" content="SEA College of Nursing website preview. Courses, admissions, campus, faculty, events and contact information.">
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml;base64,${(await readFile(path.join(root, 'public/favicon.svg'))).toString('base64')}">
  <title>SEA College of Nursing — Website Preview</title>
  <style>${css}</style>
</head>
<body>
  <div id="root"></div>
  <script>${bootstrap}</script>
  <script type="module">${safeJs}</script>
</body>
</html>
`
const output = path.join(root, 'SEA-Nursing-College-Preview.html')
await writeFile(output, html, 'utf8')
const showcase = path.join(root, 'SEA-Nursing-College-Showcase.html')
const showcaseHtml = html.replace(/<title>[^<]*<\/title>/, '<title>SEA College of Nursing — Showcase</title>')
await writeFile(showcase, showcaseHtml, 'utf8')
console.log(`Created ${path.basename(output)} and ${path.basename(showcase)} (${(Buffer.byteLength(html) / 1_000_000).toFixed(1)} MB each, ${Object.keys(media).length} embedded images).`)
