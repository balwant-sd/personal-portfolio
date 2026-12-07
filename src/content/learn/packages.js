// Package management
const packages = {
  name: 'Package management',
  items: [
    {
      id: 'pkg-npm',
      kind: 'Concept',
      title: 'What is npm?',
      notes: [
        'npm is Node’s package manager and the public registry behind it (npmjs.com). It installs packages into node_modules, records them in package.json and package-lock.json, and runs project scripts.',
        'Everyday commands: npm install (all dependencies), npm install pkg (add one), npm install -D pkg (dev dependency), npm uninstall pkg, npm run build (a script), npm ci (clean install exactly from the lockfile, for CI), npm outdated, npm audit.',
        'Versions follow semantic versioning MAJOR.MINOR.PATCH: a major change can break things, minor adds features, patch fixes bugs. ^1.2.3 accepts minor and patch updates; ~1.2.3 only patches; 1.2.3 exactly that version.',
        'Alternatives with the same registry: Yarn and pnpm (pnpm saves disk space with a shared content store and strict dependency resolution); Bun also installs packages.',
      ],
    },
    {
      id: 'pkg-npx',
      kind: 'Concept',
      title: 'What is npx?',
      notes: [
        'npx runs a package’s command-line tool without installing it globally. It uses the project’s local copy if there is one (node_modules/.bin), otherwise downloads it temporarily.',
        'Typical uses: scaffolding (npx create-vite, npx create-next-app), one-off tools (npx prettier --write .), or running a specific version (npx some-cli@2).',
        'npm vs npx: npm installs and manages packages and runs scripts; npx executes package binaries. Under the hood npx is npm exec.',
        'Caution: running an unknown package with npx executes its code on your machine, so check the exact name (typosquatting) before running it.',
      ],
    },
    {
      id: 'pkg-package-json',
      kind: 'Concept',
      title: 'What is package.json?',
      notes: [
        'The project’s manifest: name, version, scripts, dependencies and settings. Every Node or frontend project has one at its root.',
        'dependencies are needed to run the app; devDependencies are only needed to build, test or lint it (bundlers, test runners, linters); peerDependencies say “the host project must provide this” (a React component library lists react as a peer).',
        'scripts define commands run with npm run (start, build, test, lint); pre and post hooks run around them automatically.',
        'Other common fields: type ("module" for ES modules), main and exports (entry points for libraries), engines (required Node version), private: true (prevents accidental publishing), and tool config such as browserslist.',
        'Version ranges here (^, ~) describe what is allowed; the lockfile records what is actually installed.',
      ],
    },
    {
      id: 'pkg-package-lock',
      kind: 'Concept',
      title: 'What is package-lock.json?',
      notes: [
        'The lockfile records the exact version, download URL and integrity hash of every installed package, including dependencies of dependencies.',
        'Why it matters: package.json allows ranges (^4.2.0), so without a lockfile two installs on different days can get different versions. The lockfile makes every install identical on every machine and in CI.',
        'Commit it to the repository. In CI and deployments use npm ci, which installs exactly what the lockfile says and fails if it doesn’t match package.json.',
        'It changes when you add, remove or update packages; review those changes like code, since they are what actually ships. Merge conflicts in it are usually resolved by regenerating it with npm install.',
        'Other managers have their own lockfiles: yarn.lock, pnpm-lock.yaml, bun.lock. Use one package manager per project.',
      ],
    },
  ],
}

export default packages
