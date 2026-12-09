// Resources · AI Stack. Six shelves of things for building with AI.
// Entries are named projects and publishers with their own links. Picks and one-line notes are for Amit's review.

export interface StackItem { name: string; by?: string; note: string; href?: string; command?: string; mine?: boolean }
export interface StackShelf { id: string; title: string; line: string; items: StackItem[]; stages?: { stage: string; items: StackItem[] }[] }

const gh = (r: string) => `https://github.com/${r}`

export const shelves: StackShelf[] = [
  {
    id: 'skills', title: 'Skills for Design',
    line: 'Instructions you add to an AI coding assistant so it designs with more care. Several of these are installed on this site\'s own project.',
    items: [
      { name: 'Hallmark', by: 'Nutlope', note: 'A design skill for Claude Code, Cursor and Codex that aims to avoid generic, AI-looking output. It can also audit existing code and study a design you admire.', href: gh('Nutlope/hallmark'), mine: true },
      { name: 'Agent Skills from Anthropic', by: 'Anthropic', note: 'Reference skills for Claude, from creative and design work to document handling and testing web apps.', href: gh('anthropics/skills') },
      { name: 'GSAP skills', by: 'GreenSock', note: 'The official skills for GSAP: core tweens, timelines, ScrollTrigger, plugins, React and performance.', href: gh('greensock/gsap-skills'), mine: true },
      { name: 'Design engineering skill', by: 'Emil Kowalski', note: 'A philosophy for interface polish: press and hover states, transitions, and the small details that make software feel good.', href: gh('emilkowalski/skills'), mine: true },
      { name: 'Unslop', by: 'heydamir', note: 'Turns an AI-looking interface into one with its own character, fixing spacing, colour, type, copy and motion in order.', href: gh('heydamir/unslop'), mine: true },
      { name: 'Hairline', by: 'lucasmarkes', note: 'Draws isometric line figures that answer the pointer, as a single self-contained HTML file.', href: gh('lucasmarkes/hairline'), mine: true },
      { name: 'Three.js skills', by: 'CloudAI-X (community)', note: 'A community set covering scenes, geometry, materials, lighting, shaders and performance for 3D work in the browser.', href: gh('CloudAI-X/threejs-skills'), mine: true },
    ],
  },
  {
    id: 'repos', title: 'Must-clone repos',
    line: 'A short list worth keeping on disk: references you will open again and again.',
    items: [
      { name: 'anthropics/skills', note: 'Public repository for Agent Skills, with examples to copy from when you write your own.', href: gh('anthropics/skills'), command: 'git clone https://github.com/anthropics/skills.git' },
      { name: 'agentskills/agentskills', note: 'The open specification for Agent Skills: the format a skill folder follows, so one skill works across agents.', href: gh('agentskills/agentskills'), command: 'git clone https://github.com/agentskills/agentskills.git' },
      { name: 'modelcontextprotocol/servers', note: 'Reference implementations of MCP servers, useful to learn how an agent reaches tools and data.', href: gh('modelcontextprotocol/servers'), command: 'git clone https://github.com/modelcontextprotocol/servers.git' },
      { name: 'Nutlope/hallmark', note: 'A full design skill with rules and references you can read as a design checklist.', href: gh('Nutlope/hallmark'), command: 'git clone https://github.com/Nutlope/hallmark.git' },
      { name: 'shadcn-ui/ui', note: 'The component source behind shadcn/ui: components you own and edit, not a package you depend on.', href: gh('shadcn-ui/ui'), command: 'git clone https://github.com/shadcn-ui/ui.git' },
      { name: 'greensock/gsap-skills', note: 'Official GSAP skills: a compact reference for scroll-driven and timeline animation.', href: gh('greensock/gsap-skills'), command: 'git clone https://github.com/greensock/gsap-skills.git' },
    ],
  },
  {
    id: 'plugins', title: 'Plugins',
    line: 'Connect your AI assistant to the tools where design work already lives.',
    stages: [
      { stage: 'For Claude', items: [
        { name: 'Figma plugin', by: 'Figma', note: 'Skills for turning a Figma design into code, generating designs from code and building design systems, backed by the Figma MCP server.', href: 'https://www.figma.com' },
        { name: 'Official plugin marketplace', by: 'Anthropic', note: 'Anthropic-managed directory of Claude Code plugins. Browse it with /plugin, then install with /plugin install name@claude-plugins-official.', href: gh('anthropics/claude-plugins-official') },
        { name: 'Knowledge-work plugins', by: 'Anthropic', note: 'Role-based plugins for work such as design, data and research, installed as a marketplace.', href: gh('anthropics/knowledge-work-plugins') },
      ] },
      { stage: 'For ChatGPT', items: [
        { name: 'Figma app', by: 'Figma', note: 'Turns prompts into FigJam diagrams, Figma Slides decks and Figma Buzz assets that you open and edit in Figma. Say "Figma" at the start of a prompt.', href: 'https://openai.com/business/apps/figma/' },
        { name: 'Canva, Miro and Dovetail', note: 'Design and research apps you can connect to ChatGPT, so it can work with your boards, assets and research.', href: 'https://composio.dev/learning/best-apps-for-chatgpt-designers' },
      ] },
    ],
    items: [],
  },
  {
    id: 'tools', title: 'Builders\' Tool-Stack',
    line: 'One stack in seven stages, from research to analytics. The ones marked "used here" are what this portfolio was built with.',
    stages: [
      { stage: 'Research', items: [
        { name: 'Perplexity', note: 'Answers with cited sources, for fast desk research.', href: 'https://www.perplexity.ai' },
        { name: 'Dovetail', note: 'A repository for interviews and research notes.', href: 'https://dovetail.com' },
      ] },
      { stage: 'Synthesis', items: [
        { name: 'NotebookLM', note: 'Ask questions of your own sources and get answers grounded in them.', href: 'https://notebooklm.google.com' },
        { name: 'Claude Projects', note: 'Keep documents and instructions together so synthesis builds on earlier work.', href: 'https://claude.ai' },
      ] },
      { stage: 'Prototype', items: [
        { name: 'Figma', note: 'Design, flows and prototypes. Used here.', href: 'https://www.figma.com', mine: true },
        { name: 'Claude artifacts', note: 'Working prototypes from a prompt, shareable as a link.', href: 'https://claude.ai' },
      ] },
      { stage: 'Build', items: [
        { name: 'Claude Code', note: 'An agent that works in your repository. Used here.', href: 'https://claude.com/product/claude-code', mine: true },
        { name: 'Cursor', note: 'An editor with AI built in.', href: 'https://cursor.com' },
        { name: 'React, Vite, Tailwind and GSAP', note: 'The front-end stack of this site.', mine: true },
      ] },
      { stage: 'Test', items: [
        { name: 'Playwright', note: 'Scripted browsers for screenshots and checks at several screen sizes. Used here.', href: 'https://playwright.dev', mine: true },
        { name: 'Maze', note: 'Unmoderated usability tests with a prototype.', href: 'https://maze.co' },
      ] },
      { stage: 'Launch', items: [
        { name: 'Vercel', note: 'Preview and production deploys from a git branch. Used here.', href: 'https://vercel.com', mine: true },
      ] },
      { stage: 'Analytics', items: [
        { name: 'Vercel Web Analytics', note: 'Page views and referrers next to your deploys.', href: 'https://vercel.com/analytics' },
        { name: 'PostHog', note: 'Product analytics, session replay and experiments.', href: 'https://posthog.com' },
      ] },
    ],
    items: [],
  },
  {
    id: 'reading', title: 'Reading List: AI Books',
    line: 'Six books for understanding what AI is, how to work with it and what can go wrong.',
    items: [
      { name: 'Co-Intelligence', by: 'Ethan Mollick', note: 'Living and working with AI as a collaborator.' },
      { name: 'Human Compatible', by: 'Stuart Russell', note: 'The case for building AI that stays under human control.' },
      { name: 'The Alignment Problem', by: 'Brian Christian', note: 'How machine learning systems come to differ from what people intend.' },
      { name: 'Prediction Machines', by: 'Ajay Agrawal, Joshua Gans and Avi Goldfarb', note: 'The economics of AI: cheaper prediction and what it changes for decisions.' },
      { name: 'Human + Machine', by: 'Paul Daugherty and H. James Wilson', note: 'Reimagining work around people and AI working together.' },
      { name: 'Architects of Intelligence', by: 'Martin Ford', note: 'Interviews with people who have shaped the field.' },
    ],
  },
  {
    id: 'research', title: 'Research Library',
    line: 'Where leading organisations publish their thinking on AI, interaction and agents. Open the source, then read it yourself.',
    items: [
      { name: 'People + AI Guidebook', by: 'Google PAIR', note: 'Methods, best practices and examples for designing with AI, with a workshop kit.', href: 'https://pair.withgoogle.com/guidebook' },
      { name: 'HAX Toolkit', by: 'Microsoft', note: 'Eighteen guidelines for human-AI interaction, with a design library and a workbook.', href: 'https://www.microsoft.com/en-us/haxtoolkit/' },
      { name: 'AI Index Report', by: 'Stanford HAI', note: 'An annual, data-driven view of where AI stands.', href: 'https://hai.stanford.edu/ai-index' },
      { name: 'Anthropic research', by: 'Anthropic', note: 'Research on model behaviour, safety and how people use AI.', href: 'https://www.anthropic.com/research' },
      { name: 'OpenAI research', by: 'OpenAI', note: 'Research publications and updates.', href: 'https://openai.com/research' },
      { name: 'Google DeepMind research', by: 'Google DeepMind', note: 'Publications across AI systems and science.', href: 'https://deepmind.google/research/' },
      { name: 'Model Context Protocol', by: 'MCP project', note: 'The open protocol that lets agents reach tools and data.', href: 'https://modelcontextprotocol.io' },
      { name: 'Agent Skills', by: 'Agent Skills project', note: 'The open format for giving agents repeatable skills.', href: 'https://agentskills.io' },
      { name: 'Nielsen Norman Group', by: 'NN/g', note: 'Research-based articles on UX, including how people use AI tools.', href: 'https://www.nngroup.com' },
    ],
  },
]
