// The Engaze still cover, cut from the same scene as the hover preview (src/film/loops/engaze.tsx), so the two cannot drift.
// Used by tools/covers/engaze-still.mjs with the vite dev server running.
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/geist'
import '@fontsource-variable/plus-jakarta-sans'
import AnimThumbLoop from '../../../src/components/ds/AnimThumbLoop'
const w = window as unknown as Record<string, unknown>
w.__cover = true; w.__cam1 = true; w.__loopT = Number(new URLSearchParams(location.search).get('t') ?? 6.2)
createRoot(document.getElementById('r')!).render(<AnimThumbLoop id="engaze" />)
