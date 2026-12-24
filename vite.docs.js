import { defineConfig } from 'vite'
import svgr             from 'vite-plugin-svgr'
import react            from '@vitejs/plugin-react'
import mdx              from '@mdx-js/rollup'
import rehypeCodeProps  from 'rehype-mdx-code-props'
import define           from './vite.defs.js'
import aliases          from './aliases.js'
import fs               from 'node:fs'

const HOST = 'badger-icon.local.wardley.org'
const KEY  = `etc/certs/${HOST}-key.pem`
const CERT = `etc/certs/${HOST}.pem`

// The certificates aren't in git.  If they haven't been created (see the
// README) then the development server falls back to http://localhost
const server = fs.existsSync(KEY) && fs.existsSync(CERT)
  ? {
    host: HOST,
    https: {
      key:  fs.readFileSync(KEY),
      cert: fs.readFileSync(CERT),
    }
  }
  : { }

export default defineConfig({
  resolve: {
    alias: aliases
  },
  plugins: [
    {
      enforce: 'pre',
      ...mdx({
        rehypePlugins: [rehypeCodeProps],
        providerImportSource: '@mdx-js/react'
      })
    },
    react(),
    svgr(),
  ],
  define,
  root: 'web',
  base: '/badger-icon',
  envDir: '../',
  build: {
    emptyOutDir: true,
    outDir: '../docs'
  },
  server: {
    port: 3013,
    ...server
  }
})
