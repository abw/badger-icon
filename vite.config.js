import { defineConfig } from 'vitest/config'
import react            from '@vitejs/plugin-react'
import copy             from 'rollup-plugin-copy'
import dts              from 'vite-plugin-dts'
import aliases          from './aliases.js'

export default defineConfig({
  resolve: {
    alias: aliases
  },
  plugins: [
    react(),
    dts({
      tsconfigPath: './tsconfig.json',
      include: ['lib'],
    })
  ],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './test/setup.js',
    include: ['test/**/*.{js,jsx,ts,tsx}'],
    exclude: ['test/setup.js', 'test/types'],
    coverage: {
      include: ['lib/**/*']
    }
  },
  build: {
    minify: true,
    sourcemap: false,
    lib: {
      entry: 'lib/index.ts',
      // name of the global variable for the UMD build
      name: 'BadgerIcon',
      fileName: 'badger-icon',
    },
    rolldownOptions: {
      // NOTE: @abw/react-one-louder is deliberately bundled.  It holds the
      // React context for the Theme that we export.  If it was external then
      // that context would be shared with any other library that uses it (e.g.
      // badger-react-ui, which wraps our Icon in its own themed Icon) and the
      // theme for an Icon would be applied twice.
      external: [
        'react',
        'react-dom',
        'react/jsx-runtime'
      ],
      output: {
        globals: {
          'react': 'React',
          'react-dom': 'ReactDOM',
          'react/jsx-runtime': 'ReactJSXRuntime'
        },
      },
      plugins: [
        copy({
          hook: 'writeBundle',
          targets: [
            {
              src: 'styles/*',
              dest: 'dist/styles',
            }
          ]
        })
      ]
    }
  },
})
