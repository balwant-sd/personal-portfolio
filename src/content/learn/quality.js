// Code quality, testing and monitoring
const quality = {
  name: 'Code quality & testing',
  items: [
    {
      id: 'quality-code-standards',
      kind: 'Concept',
      title: 'Code standards',
      notes: [
        'Code standards are the team’s agreed rules so code reads as if one person wrote it: naming, file and folder structure, error handling, logging, how to write tests, commit messages.',
        'Principles that come up: readable over clever, small focused functions, DRY without premature abstraction, SOLID for object-oriented code, consistent error handling, no magic numbers.',
        'Enforce automatically wherever possible (linters, formatters, type checks in CI), and keep code review for design and logic rather than style.',
        'Supporting practices: pull request templates and checklists, conventional commits, and documented decisions (ADRs) for important architecture choices.',
      ],
    },
    {
      id: 'quality-linting',
      kind: 'Concept',
      title: 'Linting',
      notes: [
        'A linter analyses code without running it and flags likely bugs and bad patterns: unused variables, undefined names, missing await, misuse of hooks, unreachable code.',
        'JavaScript and TypeScript use ESLint (with typescript-eslint), with shared configs and plugins such as react-hooks and jsx-a11y. Other ecosystems: Stylelint for CSS, Pylint or Ruff for Python, PHPStan or Psalm for PHP.',
        'Linting is about correctness and code quality; formatting is a separate tool. Turn off style rules that conflict with the formatter (eslint-config-prettier).',
        'Run it in the editor, on commit (husky with lint-staged checks only changed files), and in CI so nothing unchecked gets merged.',
      ],
    },
    {
      id: 'quality-formatter',
      kind: 'Concept',
      title: 'Formatter',
      notes: [
        'A formatter rewrites code into one consistent style (indentation, quotes, line length, trailing commas), so style is never debated in code review.',
        'Prettier is the standard for JavaScript, TypeScript, CSS, JSON and Markdown; alternatives include Biome (formatter plus linter, very fast). Other languages: Black or Ruff (Python), PHP-CS-Fixer or Pint (PHP), dart format.',
        'Keep the config in the repo, format on save in the editor, and check formatting in CI (prettier --check) so every contributor produces the same output.',
      ],
    },
    {
      id: 'quality-dependency-check',
      kind: 'Concept',
      title: 'Dependency checks',
      notes: [
        'Third-party packages bring known vulnerabilities, abandoned code and licence issues. Dependency checking finds them early.',
        'Tools: npm audit (or pnpm and yarn equivalents), GitHub Dependabot alerts and update pull requests, Renovate, Snyk, and OWASP Dependency-Check for other ecosystems.',
        'Practices: commit the lockfile and install with npm ci in CI; update regularly in small steps instead of rare big jumps; check that a package is maintained before adding it; remove unused dependencies (depcheck or knip).',
        'Supply-chain risk: malicious or hijacked packages and typosquatting (lookalike names). Pin versions, review install scripts, and be careful with new or little-used packages.',
      ],
    },
    {
      id: 'quality-testing-types',
      kind: 'Concept',
      title: 'Testing types',
      notes: [
        'Unit tests check one function or component in isolation, with dependencies mocked. Fast and many. Tools: Jest, Vitest.',
        'Integration tests check that parts work together: an API route with a real test database, or a component with its hooks and context. Tools: Supertest for APIs, React Testing Library for components.',
        'End-to-end tests drive the real app in a browser like a user would: sign up, check out. Slowest and most brittle, so keep them for critical flows. Tools: Playwright, Cypress.',
        'Others worth naming: regression, smoke tests (does it start and do the key pages load), snapshot and visual tests, performance and load tests (k6, JMeter), security tests, accessibility tests (axe), and contract tests between services.',
        'The testing pyramid: many unit tests, fewer integration tests, few end-to-end tests. Test behaviour users rely on, not implementation details, so refactoring doesn’t break tests needlessly.',
      ],
    },
    {
      id: 'quality-monitoring',
      kind: 'Question',
      title: 'Sentry and New Relic (monitoring)',
      notes: [
        'Sentry focuses on errors: it captures exceptions from frontend and backend with stack traces (readable through uploaded source maps), the release and user affected, and breadcrumbs of what happened before. It groups duplicates and alerts on new or spiking issues. It also offers tracing and session replay.',
        'New Relic is a broader APM and observability platform: response times, throughput, slow transactions and database queries, external calls, infrastructure metrics, logs and distributed tracing across services.',
        'They overlap but are usually used for different questions: Sentry answers "what broke and where in the code", New Relic answers "what is slow or unhealthy across the system". Datadog and Grafana with Prometheus and OpenTelemetry are common alternatives.',
        'Good practice: tag errors with release and environment, set alerts on error rate and latency (p95/p99) rather than every single error, and never send passwords, tokens or personal data in logs or error payloads.',
      ],
    },
  ],
}

export default quality
