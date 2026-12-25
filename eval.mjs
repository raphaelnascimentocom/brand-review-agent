// Runs the agent on the example pages and compares its reports with the answer key.
// Usage: node eval.mjs [runs per page]
import { execFile } from 'node:child_process'
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const runs = Number(process.argv[2] ?? 3)
const expected = JSON.parse(readFileSync('example/expected.json', 'utf8'))

// The agent works in a copy that has no answer key, and every page has the same name.
function room(page) {
  const folder = mkdtempSync(join(tmpdir(), 'brand-review-'))
  mkdirSync(join(folder, 'site'))
  cpSync('.claude/agents', join(folder, '.claude/agents'), { recursive: true })
  cpSync('brand.md', join(folder, 'brand.md'))
  for (const photo of ['lamp-off.webp', 'lamp-night.webp', 'lamp-on.webp']) cpSync(`example/${photo}`, join(folder, 'site', photo))
  cpSync(`example/${page}`, join(folder, 'site/page.html'))
  return folder
}

const review = (page) => new Promise((resolve, reject) => {
  const folder = room(page)
  const options = ['-p', 'Review site/page.html', '--agent', 'brand-reviewer', '--tools', 'Read,Grep,Glob', '--strict-mcp-config', '--setting-sources', 'project']
  const job = execFile('claude', options, { cwd: folder, timeout: 240_000, maxBuffer: 1e7 }, (error, stdout) => {
    rmSync(folder, { recursive: true, force: true })
    if (error) reject(error)
    else resolve(stdout.trim())
  })
  job.stdin.end()
})

function rulesToFix(report) {
  const section = report.match(/## Fix before publishing\n([\s\S]*?)(?=\n## |$)/)?.[1]
  if (section === undefined) throw new Error('the report came in another format')
  return [...new Set([...section.matchAll(/^- \[(\d+)\]/gm)].map((m) => Number(m[1])))]
}

const results = await Promise.all(Object.entries(expected).map(async ([page, planted]) => {
  const reports = []
  reports.push(...await Promise.all(Array.from({ length: runs }, () => review(page))))
  const rows = reports.map((report) => {
    const reported = rulesToFix(report)
    return {
      found: planted.filter((rule) => reported.includes(rule)).length,
      missed: planted.filter((rule) => !reported.includes(rule)),
      invented: reported.filter((rule) => !planted.includes(rule)),
    }
  })
  return { page, planted, rows, reports }
}))

for (const { page, planted, rows } of results) {
  rows.forEach((r, i) => console.log(`${page} run ${i + 1}: found ${r.found} of ${planted.length}, missed [${r.missed}], invented [${r.invented}]`))
}
writeFileSync('example/report.md', `${results[0].reports[0].replaceAll('site/page.html', 'example/before.html')}\n`)
