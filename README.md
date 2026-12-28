<a id="top"></a>

<div align="center">

<img src="public/static/favicon/android-chrome-192x192.png" alt="V2 Portfolio logo" width="80" height="80">

<h1>V2 Portfolio</h1>

<p><strong>A fast, SEO-ready portfolio that shows Muhammad Tanveer Abbas's work to B2B SaaS startups, with project previews and direct contact links.</strong></p>

<p>
  <img src="https://img.shields.io/badge/Next.js-16.5.1-181717?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 16.5.1">
  <img src="https://img.shields.io/badge/React-19.3.1-181717?style=flat-square&logo=react&logoColor=white" alt="React 19.3.1">
  <img src="https://img.shields.io/badge/TypeScript-7.0.2-181717?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 7.0.2">
  <img src="https://img.shields.io/badge/Node.js-20.9+-181717?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js 20.9+">
  <a href="LICENSE"><img src="https://img.shields.io/github/license/MuhammadTanveerAbbas/V2-Portfolio?style=flat-square" alt="License"></a>
</p>

<p>
  <a href="https://tanveer-v2-portfolio.vercel.app/"><img src="https://img.shields.io/badge/Live_app-00C7B7?style=for-the-badge&logo=vercel&logoColor=white" alt="Live app"></a>
</p>

<a href="https://tanveer-v2-portfolio.vercel.app/"><img src="docs/images/og.png" alt="V2 Portfolio: Web developer portfolio for B2B SaaS startups" width="100%"></a>

<p>
  <a href="#features"><img src="https://api.iconify.design/lucide/sparkles.svg?color=%23F59E0B" width="14" height="14" alt=""> Features</a> ·
  <a href="#setup"><img src="https://api.iconify.design/lucide/rocket.svg?color=%23EF4444" width="14" height="14" alt=""> Setup</a> ·
  <a href="#usage"><img src="https://api.iconify.design/lucide/mouse-pointer-click.svg?color=%2310B981" width="14" height="14" alt=""> Usage</a> ·
  <a href="#architecture"><img src="https://api.iconify.design/lucide/network.svg?color=%2306B6D4" width="14" height="14" alt=""> Architecture</a> ·
  <a href="#structure"><img src="https://api.iconify.design/lucide/folder-tree.svg?color=%230EA5E9" width="14" height="14" alt=""> Structure</a> ·
  <a href="#tech-stack"><img src="https://api.iconify.design/lucide/layers.svg?color=%233B82F6" width="14" height="14" alt=""> Tech stack</a> ·
  <a href="#how-it-works"><img src="https://api.iconify.design/lucide/workflow.svg?color=%2314B8A6" width="14" height="14" alt=""> How it works</a> ·
  <a href="#case-study"><img src="https://api.iconify.design/lucide/book-open.svg?color=%2310B981" width="14" height="14" alt=""> Case study</a> ·
  <a href="#deployment"><img src="https://api.iconify.design/lucide/cloud-upload.svg?color=%230EA5E9" width="14" height="14" alt=""> Deployment</a> ·
  <a href="#community"><img src="https://api.iconify.design/lucide/users.svg?color=%2314B8A6" width="14" height="14" alt=""> Community</a>
</p>

</div>

<a id="overview"></a>

## <img src="https://api.iconify.design/lucide/info.svg?color=%230EA5E9" width="22" height="22" alt=""> Overview

**Problem:** A developer's work is spread across links and screenshots, so a visitor cannot see the projects, the stack and the contact options in one place.

**Solution:** V2 Portfolio takes the project list in `data/content/projects.ts`, renders each one as an optimized screenshot with live and source links, and returns a single fast page about Muhammad Tanveer Abbas and his work.

> [!NOTE]
> Status: active development. Last verified on 2026-12-23 at version 1.0.0.

<a id="features"></a>

## <img src="https://api.iconify.design/lucide/sparkles.svg?color=%23F59E0B" width="22" height="22" alt=""> Features

| Feature | What you can do | What you get |
|---|---|---|
| <img src="https://api.iconify.design/lucide/user.svg?color=%230EA5E9" width="14" height="14" alt=""> **Profile card** | Read who Tanveer is and what he builds | A short intro, stack marks, a Book a Call button and social links |
| <img src="https://api.iconify.design/lucide/briefcase.svg?color=%23F97316" width="14" height="14" alt=""> **Work samples** | Browse 7 project screenshots | Each shot links to the live site and the source code |
| <img src="https://api.iconify.design/lucide/image.svg?color=%2310B981" width="14" height="14" alt=""> **Smart images** | Scroll the gallery on any connection | A flat skeleton while loading that can never block the image |
| <img src="https://api.iconify.design/lucide/mouse-pointer-2.svg?color=%2306B6D4" width="14" height="14" alt=""> **Smooth scrolling** | Scroll the page | Lenis easing that switches itself off for reduced motion |
| <img src="https://api.iconify.design/lucide/search.svg?color=%233B82F6" width="14" height="14" alt=""> **SEO head** | Share or search the page | Canonical, Open Graph, X card and JSON-LD from one component |
| <img src="https://api.iconify.design/lucide/smartphone.svg?color=%2314B8A6" width="14" height="14" alt=""> **Responsive layout** | Open it on a phone or a desktop | One column on mobile, sticky profile beside the gallery from 1200px |
| <img src="https://api.iconify.design/lucide/triangle-alert.svg?color=%23EF4444" width="14" height="14" alt=""> **Custom 404** | Open a missing URL | A designed 404 page, marked noindex, with a way home |

<a id="setup"></a>

## <img src="https://api.iconify.design/lucide/rocket.svg?color=%23EF4444" width="22" height="22" alt=""> Setup

**You need:** Node.js 20.9 or newer, pnpm 12.

```bash
git clone https://github.com/MuhammadTanveerAbbas/V2-Portfolio.git
cd V2-Portfolio
pnpm install
```

No environment variables are needed. The site has no database, no API keys and no `.env` file.

Start the app:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). You should see the profile card on the left and the work samples gallery beside it, or stacked below it on a phone.

<details>
<summary><strong>All commands</strong></summary>

| Command | What it does |
|---|---|
| `pnpm dev` | Starts local development with Turbopack |
| `pnpm build` | Creates the production build |
| `pnpm start` | Serves the production build |
| `pnpm typecheck` | Runs `tsc --noEmit` over every TS and TSX file |

There is no lint script and no test suite yet.

</details>

<a id="usage"></a>

## <img src="https://api.iconify.design/lucide/mouse-pointer-click.svg?color=%2310B981" width="22" height="22" alt=""> Usage

1. Open the home page.
2. Scroll the work samples. On a desktop, hover a screenshot to get Preview and Source code. On touch screens they appear as pills under the image.
3. Use Book a Call or the LinkedIn, GitHub and X pills in the profile card to get in touch.
4. Open any URL that does not exist and you get the 404 page with a link home.

<a id="architecture"></a>

## <img src="https://api.iconify.design/lucide/network.svg?color=%2306B6D4" width="22" height="22" alt=""> Architecture

```mermaid
flowchart LR
    U["Visitor"] --> A["Next.js pages"]
    A --> P["ProfilePanel"]
    A --> W["WorkSamples"]
    W --> D["data/content/projects.ts"]
    W --> I["next/image optimizer"]
    A --> L["Lenis smooth scroll"]
    A --> S["PortfolioPage head and JSON-LD"]
```

| Area | Tool and version | Role |
|---|---|---|
| Framework | Next.js 16.5.1 | Static pages router build, image optimizer, fonts |
| Language | TypeScript 7.0.2 | Typed components and data |
| UI | React 19.3.1 | Components and rendering |
| Styling | Plain CSS with PostCSS 8.5.34 and Autoprefixer 10.7.1 | Design tokens and layout in `styles/portfolio.css` |
| Scroll | Lenis 1.3.30 | Smooth scrolling that respects reduced motion |

**Security:** There is no server code, no data store and no secret in the repo. Access control does not apply. External links carry `rel="noopener noreferrer"`, and the only inline script is static JSON-LD built from local constants.

<a id="structure"></a>

## <img src="https://api.iconify.design/lucide/folder-tree.svg?color=%230EA5E9" width="22" height="22" alt=""> Structure

```text
V2-Portfolio/
    components/
        portfolio/
            icons.tsx          inline SVG icons (social, arrows, brand marks)
            PillLink.tsx       rounded link used for CTAs and social pills
            PortfolioPage.tsx  page shell: head SEO tags, JSON-LD, main
            PortfolioTabs.tsx  sticky Work samples bar and panel anchor
            ProfilePanel.tsx   profile card: photo, intro, CTA, socials
            SmartImage.tsx     next/image with a skeleton that never blocks
            SmoothScroll.tsx   Lenis smooth scrolling, reduced-motion aware
            WorkSamples.tsx    project gallery built from the project data
    data/
        content/
            projects.ts        the 7 work samples (title, image, links, tags)
            site.ts            shared site URL, name, handles and author URL
    docs/
        images/
            og.png             social card used at the top of this README
    pages/
        _app.tsx               global CSS, self hosted fonts, SmoothScroll
        _document.tsx          html lang, favicons and web manifest
        404.tsx                custom not-found page, noindex
        index.tsx              home page: profile, tabs, Person JSON-LD
    public/
        static/
            favicon/           favicon set and site.webmanifest
            images/            profile photo, logo, og card, project shots
        llms.txt               short site summary for AI agents
        robots.txt             crawler rules and sitemap location
        sitemap.xml            public pages (only /)
    styles/
        main.css               global base and hidden scrollbars
        portfolio.css          every component style and breakpoint
    types/
        index.ts               the Project type
    LICENSE                    MIT
    next.config.js             URL redirects and image settings
    package.json               scripts, dependencies and metadata
    pnpm-lock.yaml             exact installed versions
    pnpm-workspace.yaml        pnpm settings
    postcss.config.js          Autoprefixer
    tsconfig.json              strict TypeScript
```

### <img src="https://api.iconify.design/lucide/file-code.svg?color=%23F97316" width="18" height="18" alt=""> Key files

| File | What it does | Why it exists | How it connects |
|---|---|---|---|
| `components/portfolio/PortfolioPage.tsx` | Renders title, description, canonical, robots, Open Graph, X card and WebPage JSON-LD | Every page needs the same head tags in one place | Used by `pages/index.tsx` and `pages/404.tsx` |
| `components/portfolio/WorkSamples.tsx` | Maps the project list to screenshots with Preview and Source code links | The gallery is the core of the portfolio | Reads `data/content/projects.ts`, uses `SmartImage` |
| `components/portfolio/SmartImage.tsx` | Wraps `next/image` with a skeleton under the image and an already-loaded check | An image that loads before hydration would otherwise keep a skeleton forever | Used by `WorkSamples` |
| `components/portfolio/SmoothScroll.tsx` | Starts Lenis with `autoRaf: false` and its own animation frame loop | Smooth scrolling without a second animation loop from Lenis | Mounted once in `pages/_app.tsx` |
| `data/content/projects.ts` | The 7 work samples as typed objects | One place to edit the gallery | Typed by `types/index.ts`, read by `WorkSamples` |
| `data/content/site.ts` | Site URL, name, handles and the author URL | Stops the same constants from drifting apart | Used by the page head and profile panel |
| `pages/_document.tsx` | Sets `lang="en"` and the favicon and manifest links | These tags cannot come from `next/head` | Wraps every page |
| `next.config.js` | Redirects old asset URLs, sets image formats and cache time | Moved public files keep working | Read by the Next.js server |

<a id="tech-stack"></a>

## <img src="https://api.iconify.design/lucide/layers.svg?color=%233B82F6" width="22" height="22" alt=""> Tech stack

| Tool | Role |
|---|---|
| <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" width="20" height="20" alt="Next.js"> **Next.js 16.5.1** | Pages router, static rendering, image optimizer, fonts |
| <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" width="20" height="20" alt="React"> **React 19.3.1** | Components and rendering |
| <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" width="20" height="20" alt="TypeScript"> **TypeScript 7.0.2** | Type checking in strict mode |
| <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" width="20" height="20" alt="Node.js"> **Node.js 20.9+** | JavaScript runtime that Next.js runs on |
| **Lenis 1.3.30** | Smooth scrolling, reduced-motion aware |

<a id="how-it-works"></a>

## <img src="https://api.iconify.design/lucide/workflow.svg?color=%2314B8A6" width="22" height="22" alt=""> How it works

1. **Boot:** `pages/_app.tsx` loads the two stylesheets, self hosts Be Vietnam Pro and DM Mono with `next/font`, and mounts `SmoothScroll`, which runs Lenis in one animation frame loop.
2. **Page:** `pages/index.tsx` wraps everything in `PortfolioPage`, which writes the head tags and JSON-LD, then renders `ProfilePanel` and `PortfolioTabs`.
3. **Gallery:** `WorkSamples` reads the typed list from `data/content/projects.ts` and renders one `SmartImage` per project. `next/image` serves WebP sized to the viewport, and the overlay links appear on hover or focus, or as pills on touch screens.
4. **Loading and failure:** the skeleton sits under the image, so it is visible only while loading. If an image fails, `SmartImage` hides the skeleton and the browser shows the alt text.
5. **Missing page:** `pages/404.tsx` reuses the same shell with `noindex`, no canonical URL and a link home.

<a id="case-study"></a>

## <img src="https://api.iconify.design/lucide/book-open.svg?color=%2310B981" width="22" height="22" alt=""> Case study

**Context:** A personal portfolio for Muhammad Tanveer Abbas, a web developer working with B2B SaaS startups. The live site is [tanveer-v2-portfolio.vercel.app](https://tanveer-v2-portfolio.vercel.app/).

**Problem:** Visitors should see the projects, the stack and the contact options quickly, and the site should stay cheap to run and simple to maintain.

**Constraints:** Next.js Pages Router only, no database, no API routes, static content, deployed on Vercel.

**Approach:** One home page with a sticky profile card and a screenshot gallery, typed content files, plain CSS with design tokens, and a shared head component for SEO.

| Decision | Chosen | Alternative | Reason | Cost of this choice |
|---|---|---|---|---|
| Content location | Typed data in `data/content/projects.ts` | One JSX block per project | One shape for every card, enforced by `types/index.ts` | A content change needs a deploy |
| Styling | Plain CSS with tokens in `styles/portfolio.css` | A utility framework | The repo installs no CSS framework and the design has its own look | More hand written CSS |
| Images | `next/image` for every screenshot | Plain `img` tags | Automatic WebP and viewport sizing from `next.config.js` | Needs the Next.js optimizer at runtime |
| Skeleton | Under the image, in `SmartImage.tsx` | Over the image | It can never block the image, even without JavaScript | One extra wrapper element |
| Fonts | `next/font` self hosted | A Google Fonts link | No third party request on load | Fonts are tied to the Next.js build |
| Scroll | Lenis with `autoRaf: false` | CSS `scroll-behavior` | Anchor support and a reduced-motion option | One dependency and a frame loop |
| Assets | Lowercase folders under `public/static` with redirects | Old mixed-case names | Clear names, and shared URLs keep working through `next.config.js` | A longer redirect list |

**Outcome:** No metrics were measured for this project, so here is what now works: the home page renders at 360, 768, 1024 and 1440 px with no sideways scroll, the gallery links to 7 live projects, the 404 page returns status 404 and is noindex, and the head carries canonical, Open Graph, X card and JSON-LD.

<a id="deployment"></a>

## <img src="https://api.iconify.design/lucide/cloud-upload.svg?color=%230EA5E9" width="22" height="22" alt=""> Deployment

Deploy to Vercel, where the site already runs:

```bash
vercel
```

Then check:

1. [ ] The home page loads and the gallery shows 7 screenshots
2. [ ] `/nope` shows the 404 page with status 404
3. [ ] Old asset URLs redirect, for example `/static/misc/og.png`
4. [ ] `robots.txt`, `sitemap.xml` and `llms.txt` are served

<a id="limitations"></a>

## <img src="https://api.iconify.design/lucide/triangle-alert.svg?color=%23F59E0B" width="22" height="22" alt=""> Limitations

1. Content lives in code (`data/content/projects.ts`), so there is no CMS or admin.
2. There are no tests and no lint script, only `pnpm typecheck` and `pnpm build`.
3. The Work samples view is the only tab, so the tab bar has a single item.
4. Projects are screenshots only, with no per-project detail pages.

<a id="contributing"></a>

## <img src="https://api.iconify.design/lucide/git-pull-request.svg?color=%2322C55E" width="22" height="22" alt=""> Contributing

Make one focused change per pull request and run `pnpm typecheck` and `pnpm build` first. Report security issues privately to muhammadtanveerabbas.contact@gmail.com.

<a id="license"></a>

## <img src="https://api.iconify.design/lucide/scale.svg?color=%233B82F6" width="22" height="22" alt=""> License

Released under the MIT license. See [LICENSE](LICENSE).

<a id="community"></a>

## <img src="https://api.iconify.design/lucide/users.svg?color=%2314B8A6" width="22" height="22" alt=""> Community

<a href="https://github.com/MuhammadTanveerAbbas/V2-Portfolio"><img src="https://api.iconify.design/lucide/star.svg?color=%23F59E0B" width="14" height="14" alt=""> Star the repo</a> ·
<a href="https://github.com/MuhammadTanveerAbbas/V2-Portfolio/issues"><img src="https://api.iconify.design/lucide/message-circle.svg?color=%230EA5E9" width="14" height="14" alt=""> Feature requests</a> ·
<a href="https://github.com/MuhammadTanveerAbbas/V2-Portfolio/releases"><img src="https://api.iconify.design/lucide/rocket.svg?color=%23EF4444" width="14" height="14" alt=""> Releases</a> ·
<a href="https://muhammadtanveerabbas.vercel.app"><img src="https://api.iconify.design/lucide/globe.svg?color=%2310B981" width="14" height="14" alt=""> Website</a> ·
<a href="https://tanveer-resume.netlify.app"><img src="https://api.iconify.design/lucide/file-text.svg?color=%23F97316" width="14" height="14" alt=""> Resume</a> ·
<a href="https://github.com/muhammadtanveerabbas"><img src="https://api.iconify.design/skill-icons/github-light.svg" width="16" height="16" alt=""> GitHub</a> ·
<a href="https://x.com/m_tanveerabbas"><img src="https://api.iconify.design/simple-icons/x.svg?color=%2394A3B8" width="14" height="14" alt=""> X</a> ·
<a href="https://linkedin.com/in/muhammadtanveerabbas"><img src="https://api.iconify.design/logos/linkedin-icon.svg" width="15" height="15" alt=""> LinkedIn</a> ·
<a href="https://github.com/MuhammadTanveerAbbas/V2-Portfolio/pulls"><img src="https://api.iconify.design/lucide/code.svg?color=%2306B6D4" width="14" height="14" alt=""> Contribute</a>
