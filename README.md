# smithers-hello-world-workflows

A minimal public Smithers workflow for testing the [smithers.directory](https://smithers.directory) install loop.

## Workflow

- `hello-world` — returns a durable greeting via an Effect-based Smithers Flow

## Install

```bash
npx smithers-directory add ralfboltshauser/smithers-hello-world-workflows
```

## Run

```bash
npm install --ignore-scripts --no-audit --no-fund
npm run typecheck
npm test -- --run
```

Not affiliated with [smithers.sh](https://smithers.sh).

The `@smthrs/*` dependencies currently use local `file:` paths to
`/Users/williamcory/flows/flows`; repoint them when the packages are published.
