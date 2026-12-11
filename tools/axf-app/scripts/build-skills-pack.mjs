import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'

const root = process.cwd()
const data = JSON.parse(readFileSync(join(root, 'lib/axf/data/skills.json'), 'utf8'))

const work = join(tmpdir(), 'axf-skills-build')
const pack = join(work, 'axf-skills-pack')
rmSync(work, { recursive: true, force: true })

const figjamNote = [
  '## Tools',
  '',
  'Requires the Figma MCP server. Create or open the FigJam board named by `--board`,',
  'then draw with FigJam stickies, shapes, sections and connectors. Never invent content',
  'that is not in the input file; mark anything assumed with an "Assumed" tag.',
  '',
]

function skillFile(s, figjam) {
  return [
    '---',
    `name: ${s.name}`,
    `description: ${s.builds} for the Agent Experience Design practice, chapter ${s.chapter}. Reads ${s.reads}.`,
    '---',
    '',
    `# ${s.name}`,
    '',
    `Builds: ${s.builds}`,
    `Chapter: ${s.chapter}`,
    '',
    '## Input',
    '',
    s.reads,
    '',
    '## Steps',
    '',
    ...s.steps.map((step, i) => `${i + 1}. ${step}`),
    '',
    '## Output',
    '',
    s.writes,
    '',
    ...(figjam ? figjamNote : []),
    '## Decision gate',
    '',
    `Stop and ask the person: ${s.gate}. Do not continue until they answer.`,
    '',
    '## Evidence',
    '',
    'Tag every claim as measured, from a person, simulated or assumed.',
    '',
  ].join('\n')
}

for (const platform of data.platforms) {
  const list = platform.id === 'figjam' ? data.figjam : data.core
  for (const s of list) {
    const dir = join(pack, platform.folder, s.name)
    mkdirSync(dir, { recursive: true })
    writeFileSync(join(dir, 'SKILL.md'), skillFile(s, platform.id === 'figjam'))
  }
}

const readme = [
  '# Agent Experience Design Handbook: skills pack',
  '',
  ...data.platforms.flatMap((p) => [`## ${p.label}`, '', p.lead, '', '```sh', p.install, '```', '']),
].join('\n')
writeFileSync(join(pack, 'README.md'), readme)

const outDir = join(root, 'public/downloads')
mkdirSync(outDir, { recursive: true })
const out = join(outDir, 'axf-skills-pack.zip')
rmSync(out, { force: true })
execFileSync('zip', ['-rqX', out, 'axf-skills-pack'], { cwd: work })
console.log('Wrote', out)
