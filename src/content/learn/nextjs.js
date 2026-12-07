// Next.js, rendering strategies and headless CMS
const nextjs = {
  name: 'Next.js & rendering',
  items: [
    {
      id: 'next-overview',
      kind: 'Concept',
      title: 'Next.js',
      notes: [
        'Next.js is a React framework that adds routing, server rendering, data fetching, API routes, image and font optimisation, and a production build setup.',
        'Two routers: the older Pages Router (pages/ folder, getServerSideProps, getStaticProps) and the App Router (app/ folder, the current default) built on React Server Components.',
        'In the App Router components are Server Components by default: they run only on the server, can fetch data and read the database directly, and send no JavaScript to the browser. Add "use client" only to components that need state, effects or browser APIs.',
        'Other App Router pieces: nested layouts, loading.js and error.js per route, Route Handlers (route.js) for APIs, Server Actions for form submissions and mutations, and middleware for redirects and auth checks.',
        'Caching is a common interview topic: what is cached (fetch results, rendered routes) and how to revalidate (by time, or on demand by path or tag). The defaults have changed between versions, so state the version you used.',
      ],
    },
    {
      id: 'next-csr-ssr',
      kind: 'Question',
      title: 'Client-side vs server-side rendering',
      notes: [
        'CSR: the server sends an almost empty HTML page plus JavaScript; the browser builds the page. Simple hosting and rich interactivity, but slower first content, a blank page until JS loads, and weaker SEO and link previews. (This portfolio is CSR.)',
        'SSR: the server renders HTML for each request, so content is visible immediately and crawlable; then JavaScript hydrates it to make it interactive. Costs server time per request, and time to first byte depends on data fetching.',
        'SSG (static generation): HTML built once at build time and served from a CDN. Fastest and cheapest, for content that rarely changes.',
        'ISR (incremental static regeneration): static pages that are rebuilt in the background after a time or on demand, a mix of SSG speed and fresh data.',
        'Hydration mismatch: if server and client render different output (dates, Math.random, reading window), React warns and may re-render. Keep the first render identical on both sides.',
        'How to choose: SSG or ISR for marketing and blogs, SSR for personalised or frequently changing pages that need SEO, CSR for app screens behind login.',
      ],
    },
    {
      id: 'next-headless-cms',
      kind: 'Concept',
      title: 'Headless CMS',
      notes: [
        'A headless CMS manages content but has no built-in frontend. It serves content through an API (REST or GraphQL) and any frontend (Next.js, a mobile app) renders it. A traditional CMS like classic WordPress couples content and theme.',
        'Examples: Contentful, Sanity, Strapi (self-hosted), Payload, Storyblok, and WordPress used headless through its REST or GraphQL API.',
        'Benefits: one content source for web, mobile and other channels; developers choose the frontend stack; editors work in a familiar UI; good fit with static generation and CDNs.',
        'Trade-offs: preview of unpublished content needs extra setup, content models must be designed carefully, and costs grow with usage on hosted plans.',
        'Common pattern: Next.js fetches CMS content at build time or with ISR, and a CMS webhook triggers revalidation when an editor publishes.',
      ],
    },
  ],
}

export default nextjs
