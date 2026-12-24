// These mirror the "paths" in tsconfig.json.  They're defined as Vite aliases
// because they're also imported by .jsx and .mdx files which the TypeScript
// config doesn't cover.
import { fileURLToPath } from 'node:url'

const dir = path => fileURLToPath(new URL(path, import.meta.url))

export default {
  '@/lib':      dir('./lib'),
  '@/web':      dir('./web'),
  '@/examples': dir('./web/examples'),
  '@/site':     dir('./web/site'),
  '@/svg':      dir('./web/svg'),
  '@/ui':       dir('./web/ui'),
}
