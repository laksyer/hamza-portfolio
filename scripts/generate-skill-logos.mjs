import { readFile, writeFile } from 'node:fs/promises'

const source = await readFile(new URL('../src/data/skills.ts', import.meta.url), 'utf8')
const names = [...new Set([...source.matchAll(/brand\('[^']+', '(Si[^']+)'\)/g)].map(match => match[1]))]
const icons = await Promise.all(names.map(async name => {
  const path = new URL('../node_modules/@icons-pack/react-simple-icons/icons/' + name + '.mjs', import.meta.url)
  const module = await readFile(path, 'utf8')
  const color = module.match(/const defaultColor = "(#[A-Fa-f0-9]+)"/)?.[1]
  const paths = [...module.matchAll(/jsx\("path", \{ d: "([^"]+)"/g)].map(match => match[1])
  if (!color || !paths.length) throw new Error('Cannot read icon ' + name)
  return '<symbol id="' + name + '" viewBox="0 0 24 24">' +
    paths.map(d => '<path fill="' + color + '" d="' + d + '"/>').join('') + '</symbol>'
}))
// Fetch one cacheable SVG instead of importing the icon library into the application bundle.
await writeFile(new URL('../public/skills-logos.svg', import.meta.url),
  '<svg xmlns="http://www.w3.org/2000/svg"><!-- Selected Simple Icons. See skills-logos.LICENSE.txt. -->' + icons.join('') + '</svg>\n')
const license = await readFile(new URL('../node_modules/@icons-pack/react-simple-icons/LICENSE', import.meta.url), 'utf8')
await writeFile(new URL('../public/skills-logos.LICENSE.txt', import.meta.url),
  'Selected SVG paths from @icons-pack/react-simple-icons. Regenerate with node scripts/generate-skill-logos.mjs.\n' + license)
console.log('Generated ' + icons.length + ' brand logos.')
