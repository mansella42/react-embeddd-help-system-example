/**
 * Build-time script: reads help markdown files and YAML config,
 * outputs src/generated/help.js with helpContent (key → markdown) and helpConfig.
 * Run before dev/build so the app can import the generated module.
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import yaml from 'js-yaml'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const helpDir = path.join(root, 'help')
const configPath = path.join(root, 'help.config.yaml')
const outPath = path.join(root, 'src', 'generated', 'help.js')

// File name to help key: "FormSection-generalSettings.md" → "FormSection.generalSettings"
// "Subscribers.md" in pages → "pages.Subscribers"
function fileToKey(dirName, baseName) {
  const withoutExt = baseName.replace(/\.md$/i, '')
  if (dirName === 'pages') {
    return `pages.${withoutExt}`
  }
  if (dirName === 'components') {
    const firstHyphen = withoutExt.indexOf('-')
    if (firstHyphen > 0) {
      return `${withoutExt.slice(0, firstHyphen)}.${withoutExt.slice(firstHyphen + 1).replace(/-/g, '.')}`
    }
    return withoutExt
  }
  return withoutExt
}

function loadHelpContent() {
  const helpContent = {}
  if (!fs.existsSync(helpDir)) {
    return helpContent
  }
  for (const subdir of ['pages', 'components']) {
    const dir = path.join(helpDir, subdir)
    if (!fs.existsSync(dir)) continue
    for (const name of fs.readdirSync(dir)) {
      if (!name.endsWith('.md')) continue
      const fullPath = path.join(dir, name)
      if (!fs.statSync(fullPath).isFile()) continue
      const key = fileToKey(subdir, name)
      helpContent[key] = fs.readFileSync(fullPath, 'utf8').trim()
    }
  }
  return helpContent
}

function loadGuideContent() {
  const guideContent = {}
  const guidesDir = path.join(helpDir, 'guides')
  if (!fs.existsSync(guidesDir)) return guideContent

  function walk(dir, prefix = '') {
    const entries = fs.readdirSync(dir, { withFileTypes: true })
    for (const e of entries) {
      const rel = prefix ? `${prefix}.${e.name}` : e.name
      if (e.isDirectory()) {
        walk(path.join(dir, e.name), rel)
      } else if (e.isFile() && /\.md$/i.test(e.name)) {
        const key = rel.replace(/\.md$/i, '')
        const fullPath = path.join(dir, e.name)
        guideContent[key] = fs.readFileSync(fullPath, 'utf8').trim()
      }
    }
  }
  walk(guidesDir)
  return guideContent
}

function loadHelpConfig() {
  if (!fs.existsSync(configPath)) {
    return { enabled: true, keys: {} }
  }
  const raw = fs.readFileSync(configPath, 'utf8')
  const parsed = yaml.load(raw)
  const help = parsed?.help ?? parsed ?? {}
  const keys = help.keys ?? {}
  return {
    enabled: help.enabled !== false,
    keys: typeof keys === 'object' ? keys : {},
  }
}

function generateModule(helpContent, helpConfig) {
  const contentJson = JSON.stringify(helpContent, null, 0).replace(/\//g, '\\/')
  const configJson = JSON.stringify(helpConfig, null, 0)
  return `/**
 * Generated at build time by scripts/generate-help.js
 * Do not edit by hand.
 */
export const helpContent = ${contentJson.replace(/\\\\/g, '\\\\')}

export const helpConfig = ${configJson}
`
}

// Escape string for embedding in JS: newlines and backslashes
function escapeForJs(str) {
  return str
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/\r/g, '\\r')
    .replace(/'/g, "\\'")
}

function generateModuleWithStrings(helpContent, helpConfig, guideContent) {
  const contentEntries = Object.entries(helpContent)
    .map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`)
    .join(',\n')
  const configJson = JSON.stringify(helpConfig, null, 2)
  const guideEntries = Object.entries(guideContent)
    .map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`)
    .join(',\n')
  return `/**
 * Generated at build time by scripts/generate-help.js
 * Do not edit by hand.
 */
export const helpContent = {\n${contentEntries}\n}

export const helpConfig = ${configJson}

export const guideContent = {\n${guideEntries}\n}
`
}

function main() {
  const helpContent = loadHelpContent()
  const helpConfig = loadHelpConfig()
  const guideContent = loadGuideContent()
  const code = generateModuleWithStrings(helpContent, helpConfig, guideContent)
  const outDir = path.dirname(outPath)
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true })
  }
  fs.writeFileSync(outPath, code, 'utf8')
  console.log('Generated', outPath, 'with', Object.keys(helpContent).length, 'help keys and', Object.keys(guideContent).length, 'guides')
}

main()
