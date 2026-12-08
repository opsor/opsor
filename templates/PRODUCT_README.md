<!--
  PRODUCT README TEMPLATE (v3)

  Follows the shared README structure used by one, pilot, bat, add and trade.

  How to use:
  1. Copy this file to the project root as README.md and replace every {{PLACEHOLDER}}.
  2. Screenshots go to docs/screenshots/*.png: overview.png first, then 1-3 of the most
     distinctive views, 1440x900, purely fictional demo data (no real names, accounts,
     servers, IPs, paths with a user name, balances or tokens).
  3. Drop sections that do not apply: Screenshots (no UI), Configuration (no .env.example),
     Architecture (single process), License (no LICENSE file).
  4. Badges are plain shields.io text badges, colour 18181b on label 09090b, no logos.
  5. Every command and path must work as written; every feature must be verifiable in code.
  6. No emojis, no marketing fluff, no "Made with love" footers. Keep it under ~250 lines.
  Delete this comment when done.
-->

<p align="center"><img src="docs/screenshots/overview.png" alt="{{NAME}} overview" width="900"></p>

<h1 align="center">{{NAME}}</h1>
<p align="center">{{ONE_LINE_VALUE_PROPOSITION}}</p>
<p align="center">
  <img src="https://img.shields.io/badge/platform-Windows%2010%20%7C%2011-18181b?labelColor=09090b" alt="Platform: Windows 10 and 11">
  <img src="https://img.shields.io/badge/{{STACK}}-{{VERSION}}-18181b?labelColor=09090b" alt="{{STACK}} {{VERSION}}">
  <img src="https://img.shields.io/badge/license-{{LICENSE}}-18181b?labelColor=09090b" alt="License: {{LICENSE}}">
</p>

## Overview

{{2_TO_4_SENTENCES: WHAT IT IS, WHO IT IS FOR, WHAT MAKES IT USEFUL.}}

## Features

**{{GROUP_1}}**
- **{{FEATURE}}.** {{ONE_FACTUAL_SENTENCE}}
- **{{FEATURE}}.** {{ONE_FACTUAL_SENTENCE}}

**{{GROUP_2}}**
- **{{FEATURE}}.** {{ONE_FACTUAL_SENTENCE}}
- **{{FEATURE}}.** {{ONE_FACTUAL_SENTENCE}}

## Screenshots

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/{{VIEW_1}}.png" alt="{{VIEW_1_ALT}}"></td>
    <td width="50%"><img src="docs/screenshots/{{VIEW_2}}.png" alt="{{VIEW_2_ALT}}"></td>
  </tr>
  <tr>
    <td>{{ONE_LINE_CAPTION}}</td>
    <td>{{ONE_LINE_CAPTION}}</td>
  </tr>
</table>

## Tech stack

| Layer | Technology |
| :-- | :-- |
| {{LAYER}} | {{TECHNOLOGY_AND_VERSION}} |
| {{LAYER}} | {{TECHNOLOGY_AND_VERSION}} |
| Tests | {{TEST_TOOLS}} |

## Getting started

### Prerequisites

- {{OS_AND_VERSION}}
- {{RUNTIME_AND_EXACT_VERSION_FROM_ENGINES}}

### Install

```bash
npm ci
```

### Run in development

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

## Configuration

Copy `.env.example` to `.env` and fill in the values.

| Key | Required | Description |
| :-- | :-: | :-- |
| `{{KEY}}` | yes | {{WHAT_IT_DOES}} |
| `{{KEY}}` | no | {{WHAT_IT_DOES_AND_DEFAULT}} |

## Project structure

```
{{name}}/
  {{dir}}/        {{what lives here}}
  {{dir}}/        {{what lives here}}
  docs/           screenshots and longer guides
```

## Architecture

```mermaid
flowchart LR
  renderer["Renderer (UI)"] -->|IPC| preload["Preload bridge"]
  preload --> main["Main process"]
  main --> server["{{LOCAL_SERVER_OR_ENGINE}}"]
  server --> external["{{EXTERNAL_API}}"]
```

## Security

{{ONE_SHORT_PARAGRAPH: PROCESS HARDENING, WHERE SECRETS LIVE, HOW TO REPORT ISSUES (POINT TO SECURITY.md IF IT EXISTS).}}

## Scripts

| Script | What it does |
| :-- | :-- |
| `npm run dev` | {{WHAT_IT_DOES}} |
| `npm run build` | {{WHAT_IT_DOES}} |
| `npm run lint` | {{WHAT_IT_DOES}} |
| `npm test` | {{WHAT_IT_DOES}} |

## License

{{LICENSE_NAME}}, see [LICENSE](LICENSE).
