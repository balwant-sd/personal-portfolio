// Build tools and frameworks
const buildTools = {
  name: 'Build tools & frameworks',
  items: [
    {
      id: 'build-cra',
      kind: 'Concept',
      title: 'What is CRA (Create React App)?',
      notes: [
        'Create React App was the official zero-config way to start a React single-page app: one command gave you webpack, Babel, ESLint, Jest and a dev server, all hidden behind react-scripts.',
        'It produces a client-side rendered SPA: one HTML shell plus a JavaScript bundle. No server rendering, no routing or data fetching built in.',
        'The React team deprecated it for new apps in February 2025. It stopped keeping up: slow dev server and builds on webpack, old pinned dependencies (which is why security scanners flag so many packages), and changing config meant ejecting or tools like CRACO.',
        'Today: for an SPA use Vite; for a full app with routing, server rendering and data loading use a framework such as Next.js or React Router’s framework mode. Existing CRA apps usually migrate to Vite.',
      ],
    },
    {
      id: 'build-vite',
      kind: 'Concept',
      title: 'What is Vite?',
      notes: [
        'Vite is a fast build tool and dev server for modern web apps, framework-agnostic (React, Vue, Svelte, Solid, plain JS).',
        'Dev server: serves your source as native ES modules, transforming only the files the browser requests, so it starts almost instantly and hot module replacement stays fast as the app grows.',
        'Production: bundles and optimises for deployment (code splitting, tree shaking, minification, hashed file names). Since Vite 8 (March 2026) a single Rust-based bundler, Rolldown, handles both dev and build, replacing the earlier esbuild-plus-Rollup pairing.',
        'Configured in vite.config.js with plugins (@vitejs/plugin-react, etc.). Environment variables use import.meta.env and must start with VITE_ to reach the browser.',
        'Vite on its own builds client-side apps; frameworks like Astro, SvelteKit, Nuxt and React Router’s framework mode build on top of it to add routing and server rendering.',
      ],
    },
    {
      id: 'build-astro',
      kind: 'Concept',
      title: 'What is Astro?',
      notes: [
        'Astro is a web framework built for content-heavy sites: marketing sites, blogs, documentation, portfolios.',
        'It renders pages to static HTML and ships zero JavaScript by default. Interactive parts become “islands”: a component only hydrates in the browser when you add a client directive such as client:load (immediately), client:idle (when the browser is idle) or client:visible (when it scrolls into view).',
        'Server islands (server:defer) render dynamic parts separately on the server while the rest of the page is served immediately, useful for personalised bits on otherwise static pages.',
        'You can write components in Astro’s own syntax or use React, Preact, Vue, Svelte or Solid, even mixed in one project. Content collections give typed Markdown/MDX content.',
        'It supports static output and server rendering through adapters (Node, Vercel, Netlify, Cloudflare). Less suited to highly interactive app-like products, where Next.js or a Vite SPA fits better.',
      ],
    },
    {
      id: 'build-which-when',
      kind: 'Question',
      title: 'CRA vs Vite vs Next.js vs Astro: which and when',
      notes: [
        'CRA: don’t start new projects with it (deprecated in 2025). Only maintain or migrate existing ones.',
        'Vite (React SPA): app-like products behind a login, dashboards, admin panels, internal tools, where SEO and first-load HTML don’t matter and you want simple static hosting.',
        'Next.js: full-stack React apps that need SEO and fast first load with dynamic data: e-commerce, marketplaces, SaaS marketing plus app, pages with personalised content. Gives server components, server rendering, ISR, API routes and Server Actions, at the cost of more complexity and usually a Node or serverless host.',
        'Astro: content-first sites (blogs, docs, marketing, portfolios) where most pages are static and only small parts are interactive. Fastest pages with the least JavaScript.',
        'Rule of thumb: mostly content → Astro; app behind login → Vite SPA; public, dynamic and SEO-sensitive → Next.js. For this portfolio, Vite (or Astro, if rebuilt as a content site) would replace CRA.',
      ],
    },
  ],
}

export default buildTools
