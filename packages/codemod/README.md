<p align="center">
  <a href="https://khulnasoft.com">
      <img width="20%" src="https://raw.githubusercontent.com/khulnasoft/design.khulnasoft.com/v3/apps/docs/public/icons/readme-logo.png" alt="khulnasoftui" />
      <h1 align="center">@khulnasoft/codemod</h1>
  </a>
</p>

<br />

The CLI provides a comprehensive suite of tools to migrate your codebase from KhulnaSoft to KhulnasoftUI. It renames `@nextui-org/*` packages and APIs to `@khulnasoft/*`. It does not upgrade a project to KhulnasoftUI v3. For the v3 migration guides, run `khulnasoftui agents-md --migration`.

## Quick Start

> **Note**: `@khulnasoft/codemod` requires [Node.js](https://nodejs.org/en) 22.22.0 or later
>
> **Note**: If running in monorepo, you need to run the command in the root of your monorepo

You can start using @khulnasoft/codemod in one of the following ways:

### Npx

```bash
npx @khulnasoft/codemod@latest
```

### Global Installation

```bash
npm install -g @khulnasoft/codemod
```

## Usage

```bash
Usage: @khulnasoft/codemod [command]

KhulnasoftUI Codemod provides transformations to help migrate your codebase from KhulnaSoft to KhulnasoftUI

Arguments:
  codemod                Specify which codemod to run
                         Codemods: import-khulnasoftui, package-json-package-name, khulnasoftui-provider, tailwindcss-khulnasoftui, css-variables, npmrc

Options:
  -v, --version          Output the current version
  -d, --debug            Enable debug mode
  -h, --help             Display help for command
  -f, --format           Format the affected files with Prettier

Commands:
  migrate [projectPath] Migrates your codebase to use the khulnasoftui
```

## Codemod Arguments

### import-khulnasoftui

Updates all import statements from `@nextui-org/*` packages to their `@khulnasoft/*` equivalents.

```bash
khulnasoftui-codemod import-khulnasoftui
```

Example:

1. `import { Button } from "@nextui-org/button"` to `import { Button } from "@khulnasoft/button"`

### package-json-package-name

Renames `@nextui-org/*` entries in `dependencies` and `devDependencies` to `@khulnasoft/*`, and sets each version to the latest release. If that lookup fails, the version is set to `latest`.

```bash
khulnasoftui-codemod package-json-package-name
```

Example:

1. `"@nextui-org/button": "2.4.8"` to `"@khulnasoft/button": "<latest>"`

### khulnasoftui-provider

Migrate `KhulnaSoftProvider` to `KhulnasoftUIProvider`.

```bash
khulnasoftui-codemod khulnasoftui-provider
```

Example:

1. `import { KhulnaSoftProvider } from "@nextui-org/react"` to `import { KhulnasoftUIProvider } from "@khulnasoft/react"`

2. `<KhulnaSoftProvider>...</KhulnaSoftProvider>` to `<KhulnasoftUIProvider>...</KhulnasoftUIProvider>`

### tailwindcss-khulnasoftui

Updates `tailwind.config.js` and `tailwind.config.ts` to use the `@khulnasoft` package.

```bash
khulnasoftui-codemod tailwindcss-khulnasoftui
```

Example:

1. `const {nextui} = require('@nextui-org/theme')` to `const {khulnasoftui} = require('@khulnasoft/theme')`

2. `plugins: [nextui({...})]` to `plugins: [khulnasoftui({...})]`

3. `content: ['./node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}']` to `content: ['./node_modules/@khulnasoft/theme/dist/**/*.{js,ts,jsx,tsx}']`

### css-variables

Rewrites CSS variables that start with `--nextui-` to `--khulnasoftui-` in the scanned source files.

```bash
khulnasoftui-codemod css-variables
```

Example:

1. `className="text-[var(--nextui-primary-500)]"` to `className="text-[var(--khulnasoftui-primary-500)]"`

### npmrc (Pnpm only)

Migrate the `.npmrc` file to use the `@khulnasoft` package.

```bash
khulnasoftui-codemod npmrc
```

Example:

1. `public-hoist-pattern[]=*@nextui-org/theme*` to `public-hoist-pattern[]=*@khulnasoft/theme*`

## Migrate Command

Migrate your entire codebase from KhulnaSoft to KhulnasoftUI. Each step asks before it changes files.

```bash
khulnasoftui-codemod migrate [projectPath] [--format]
```

Example:

```bash
khulnasoftui-codemod migrate ./my-nextui-app
```

The npmrc step runs only for pnpm. Remaining `@nextui-org` references are offered when any are left. Formatting is offered unless you pass `--format`, which formats without asking. Dependencies are reinstalled only after `package.json` changes.

Output:

```bash
KhulnasoftUI Codemod <version>

┌  Starting to migrate KhulnaSoft to KhulnasoftUI
│
◇  1. Migrating "package.json"
│
◇  Do you want to migrate package.json?
│  Yes
│
◇  2. Migrating import "nextui" to "khulnasoftui"
│
◇  Do you want to migrate import nextui to khulnasoftui?
│  Yes
│
◇  3. Migrating "KhulnaSoftProvider" to "KhulnasoftUIProvider"
│
◇  Do you want to migrate KhulnaSoftProvider to KhulnasoftUIProvider?
│  Yes
│
◇  4. Migrating "tailwindcss"
│
◇  Do you want to migrate tailwindcss?
│  Yes
│
◇  5. Migrating "css variables"
│
◇  Do you want to migrate css variables?
│  Yes
│
◇  6. Migrating "npmrc" (Pnpm only)
│
◇  Do you want to migrate npmrc (Pnpm only) ?
│  Yes
│
◇  7. Remaining files with "@nextui-org" (1)
│
│  src/theme.ts
│
◇  Do you want to replace all remaining instances of "@nextui-org" with "@khulnasoft"?
│  Yes
│
◇  8. Formatting affected files (Optional)
│
◇  Do you want to format affected files? (12)
│  Yes
│
◇  9. Reinstalling the dependencies
│
◇  Do you want to reinstall the dependencies?
│  Yes
│
└  ✅ Migration completed!
```

### Community

We're excited to see the community adopt KhulnasoftUI CLI, raise issues, and provide feedback.
Whether it's a feature request, bug report, or a project to showcase, please get involved!

- [Discord](https://discord.gg/9b6yyZKmH4)
- [X](https://x.com/khulnasoft_ui)
- [GitHub Discussions](https://github.com/khulnasoft/design.khulnasoft.com/discussions)

## Contributing

Contributions are always welcome!

See [CONTRIBUTING.md](https://github.com/khulnasoft/design.khulnasoft.com/blob/main/CONTRIBUTING.md) for ways to get started.

Please adhere to this project's [CODE_OF_CONDUCT](https://github.com/khulnasoft/design.khulnasoft.com/blob/main/CODE_OF_CONDUCT.md).

## License

[MIT](https://github.com/khulnasoft/design.khulnasoft.com/blob/main/license)
