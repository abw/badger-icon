# badger-icon

This module implements a React component for rendering SVG icons.

What makes this unique is that icon names can have modifiers to change the
orientation, size, position and style properties of the icon.  For example,
if you have an `arrow` icon defined, pointing up, then specifying the name
as `arrow-right` will rotate it through 90 degrees to point to the right.

Similarly, `arrow-thick` will increase the stroke width and `arrow-thin` will
reduce it.

See the [website](https://badgerpower.com/badger-icon/) for full documentation
and examples.

## Getting Started

Add the `@abw/badger-icon` module to your project using your favourite
package manager.

```bash
## using npm
$ npm add @abw/badger-icon

## using yarn
$ yarn add @abw/badger-icon

## using pnpm
$ pnpm add @abw/badger-icon
```

You can then import the modules and start using them.

```jsx
import { Icon } from '@abw/badger-icon'

const YourComponent = () =>
  <Icon name="arrow-right"/>

export default YourComponent
```

## Notes for Maintainers

Check out the repository.

```bash
$ git clone https://github.com/abw/badger-icon.git
$ cd badger-icon
```

Install the dependencies.

```bash
$ pnpm install
```

To run the development server.

```bash
$ pnpm dev
```

This runs on `http://localhost:3013/badger-icon` by default.  To use https you
need a local certificate, which can be created using
[mkcert](https://github.com/FiloSottile/mkcert).  The server then runs on
`https://badger-icon.local.wardley.org:3013/badger-icon`.

```bash
$ mkdir -p etc/certs && cd etc/certs
$ mkcert badger-icon.local.wardley.org
```

To run the tests.

```bash
$ pnpm test         # run once
$ pnpm test:watch   # watch for changes
$ pnpm test:ui      # vitest UI with coverage
```

To check the types.

```bash
$ pnpm typecheck
```

To build for production.

```bash
$ pnpm build
```

To build just the library code for production.

```bash
$ pnpm build:lib
```

To build just the documentation.

```bash
$ pnpm build:docs
```

To preview the documentation.

```bash
$ pnpm preview
```

Check source code for formatting errors.

```bash
$ pnpm lint
```

## Author

Andy Wardley