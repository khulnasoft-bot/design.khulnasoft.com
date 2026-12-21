## Why KhulnasoftUI?

KhulnasoftUI is a production-ready React component library that combines the accessibility rigor of [React Aria](https://react-spectrum.adobe.com/react-aria/) with the utility-first styling of [Tailwind CSS v4](https://tailwindcss.com/). It ships a clean compound component API (`Card.Header`, `Card.Content`, `Select.Item`, …), requires no `<Provider>` wrapper, and works out of the box with React 19 and Next.js.

- **Accessible by default** — Built on React Aria for WCAG-compliant keyboard, focus, and screen-reader behavior
- **Tailwind CSS v4** — Modern engine, no CSS-in-JS runtime, smaller output, faster builds
- **Compound components** — Composable API (`Card.Header`, `Card.Content`) instead of deeply nested props
- **Zero boilerplate** — No Provider wrapper needed (unlike Chakra, MUI)
- **AI-native** — MCP server, `llms.txt`, and agent skills so AI assistants understand your components

## Packages

| Package | Description |
|---|---|
| [`@khulnasoft/react`](https://www.npmjs.com/package/@khulnasoft/react) | Full component bundle |
| [`@khulnasoft/styles`](https://www.npmjs.com/package/@khulnasoft/styles) | Styles / theme only |
| Component subpaths | e.g. `@khulnasoft/react/button`, `@khulnasoft/react/modal` — per-component imports from the published `@khulnasoft/react` package |

## Getting Started

Visit [khulnasoft.com/docs/react/getting-started/quick-start](https://khulnasoft.com/docs/react/getting-started/quick-start) to get started with KhulnasoftUI.

```bash
npm install @khulnasoft/styles @khulnasoft/react
```

## Who Is This For?

KhulnasoftUI is a good fit if you are building:

- **SaaS applications** — forms, tables, overlays, and notifications out of the box
- **Dashboards & admin panels** — data-dense layouts with consistent design tokens
- **E-commerce storefronts** — performant, accessible, SEO-friendly components
- **Marketing sites & landing pages** — polished UI without a heavyweight runtime
- **Any React / Next.js project** that values design quality and accessibility

## AI-Powered Development

KhulnasoftUI is built for the AI-assisted development workflow.

| Tool | What it does |
|---|---|
| **MCP Server** (`@khulnasoft/react-mcp`) | Components that understand your theme — install the server in Cursor, Claude Code, Windsurf, or any MCP-compatible editor |
| **llms.txt** | Available at [khulnasoft.com/llms.txt](https://khulnasoft.com/llms.txt) — structured context for LLMs about every component |
| **AGENTS.md** | Run `npx khulnasoftui-cli@latest agents-md --react` to download React v3 documentation into your project |
| **Agent Skills** | Run `npx skills add khulnasoft/khulnasoftui` to install skills for supported coding agents |

Works with **Cursor**, **Claude Code**, **Windsurf**, **GitHub Copilot**, and any tool that supports MCP or `llms.txt`.

## Compared To

| Library | How KhulnasoftUI differs |
|---|---|
| **shadcn/ui** | KhulnasoftUI is batteries-included with a consistent design system; shadcn is copy-paste-customize |
| **MUI** | KhulnasoftUI is lighter, Tailwind-native, no CSS-in-JS runtime overhead |
| **Chakra UI** | KhulnasoftUI uses React Aria (stronger a11y primitives) and Tailwind v4 (better perf) |
| **Mantine** | KhulnasoftUI has AI tooling (MCP, llms.txt), Tailwind-first styling |

## Documentation

- **Latest (v3)**: [khulnasoft.com](https://khulnasoft.com)
- **v2**: [v2.khulnasoft.com](https://v2.khulnasoft.com)

## Storybook

Visit [storybook-v3.khulnasoft.com](https://storybook-v3.khulnasoft.com/) to view the storybook for all components.

## Roadmap

Visit [khulnasoftuiv3.featurebase.app/roadmap](https://khulnasoftuiv3.featurebase.app/roadmap) to view the roadmap for KhulnasoftUI v3.

## Figma

Visit the [KhulnasoftUI Figma Kit (v3)](https://www.figma.com/community/file/1546526812159103429/khulnasoftui-figma-kit-v3) to view the design kit.

## Community

We're excited to see the community adopt KhulnasoftUI, raise issues, and provide feedback.
Whether it's a feature request, bug report, or a project to showcase, please get involved!

- [Discord](https://discord.gg/9b6yyZKmH4)
- [X](https://x.com/khulnasoft_ui)
- [GitHub Discussions](https://github.com/khulnasoft/design.khulnasoft.com/discussions)

## Contributing

Contributions are always welcome!

See [CONTRIBUTING.md](https://github.com/khulnasoft/design.khulnasoft.com/blob/main/CONTRIBUTING.md) for ways to get started.

Please adhere to this project's [CODE_OF_CONDUCT](https://github.com/khulnasoft/design.khulnasoft.com/blob/main/CODE_OF_CONDUCT.md).

## License

[Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0)
