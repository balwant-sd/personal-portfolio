// React
const react = {
  name: 'React',
  items: [
    {
      id: 'react-state-management',
      kind: 'Question',
      title: 'State management: Context vs Redux',
      notes: [
        'Start local: useState or useReducer in the component that needs it, lifted to the nearest common parent when siblings share it.',
        'Context passes a value down the tree without prop drilling. Good for values that change rarely: theme, current user, locale. Every consumer re-renders when the value changes, so one big context with frequently changing state causes many re-renders; split contexts or memoise the value.',
        'Redux (today, Redux Toolkit) keeps global state in one store, updated by dispatched actions through reducers. Components subscribe to slices with selectors, so only what changed re-renders. Brings devtools, middleware and predictable updates; worth it for large shared client state.',
        'Lighter stores like Zustand or Jotai give selector-based subscriptions with far less boilerplate.',
        'Server data (API responses) is a separate concern: libraries like TanStack Query or RTK Query handle caching, refetching and loading states better than putting responses in global state.',
      ],
    },
    {
      id: 'react-essential-derived-state',
      kind: 'Concept',
      title: 'Essential and derived state',
      notes: [
        'Essential state is the minimum you must store: what the user typed, what the server returned, which item is selected.',
        'Derived state is anything you can calculate from essential state or props: a filtered list, a total, a fullName from first and last names, isValid from form values. Calculate it during render instead of storing it.',
        'Storing derived state creates two sources of truth that drift apart, and usually adds a useEffect just to keep them in sync, which also means an extra render.',
        'If the calculation is genuinely expensive, wrap it in useMemo; do not move it into state.',
        'Related smell: copying props into state (useState(props.value)). The state ignores later prop changes; use the prop directly, or reset with a key.',
      ],
    },
    {
      id: 'react-diffing',
      kind: 'Concept',
      title: 'Diffing algorithm (reconciliation)',
      notes: [
        'When state changes, React renders a new element tree and compares it with the previous one to find the minimal DOM changes. Comparing two arbitrary trees is O(n³), so React uses heuristics that make it O(n).',
        'Heuristic 1: different element types mean different trees. If a <div> becomes a <section>, or ComponentA becomes ComponentB, React destroys the old subtree (and its state) and builds a new one.',
        'Heuristic 2: keys identify list items between renders. With stable keys (ids) React moves, inserts or removes only what changed. Using the array index as key breaks when items are reordered or inserted: state and inputs attach to the wrong rows.',
        'Same type, same position: React keeps the instance and its state and updates only changed props. Changing a component’s key forces a fresh instance, a handy way to reset state.',
        'Fiber (React 16+) splits rendering into interruptible units of work, which enables concurrent features like transitions; the diffing rules are the same.',
      ],
    },
    {
      id: 'react-css-in-js',
      kind: 'Concept',
      title: 'CSS-in-JS and styled-components',
      notes: [
        'CSS-in-JS writes styles in JavaScript next to the component. styled-components and Emotion generate unique class names, so styles are scoped automatically, and they can change based on props (e.g. a variant or an active state).',
        'styled-components: const Button = styled.button` padding: 8px; color: ${(p) => p.primary ? "white" : "black"}; ` gives a React component with its styles attached. Supports theming through a ThemeProvider.',
        'Trade-offs: runtime cost (styles are generated in the browser), a larger bundle, and extra setup for server rendering. Runtime CSS-in-JS also fits poorly with React Server Components.',
        'Alternatives: CSS Modules (scoped classes, zero runtime), Tailwind, or zero-runtime CSS-in-JS (vanilla-extract, Linaria, Panda) that extracts static CSS at build time.',
      ],
    },
    {
      id: 'react-webpack',
      kind: 'Concept',
      title: 'Webpack',
      notes: [
        'Webpack is a bundler: starting from entry files it follows every import, transforms files with loaders, and outputs optimised bundles for the browser.',
        'Core ideas: entry, output, loaders (transform files: babel-loader for JSX and modern JS, css-loader and sass-loader for styles), plugins (whole-build tasks: HtmlWebpackPlugin, minifiers, env variables), and mode (development or production).',
        'Optimisations: tree shaking (drops unused exports from ES modules), code splitting with dynamic import() to load parts on demand, content hashes in file names for long-term caching, and minification (Terser).',
        'Create React App and older Next.js versions use webpack under the hood. Newer tools focus on speed: Vite (esbuild in dev, Rollup for builds) and Turbopack (Next.js).',
      ],
    },
    {
      id: 'react-hooks',
      kind: 'Concept',
      title: 'Hooks: useEffect, useMemo, useCallback',
      notes: [
        'Rules of hooks: call them only at the top level of components or custom hooks, never inside conditions or loops, because React matches hooks by call order.',
        'useEffect synchronises a component with something outside React (subscriptions, timers, the DOM, network). It runs after render; the dependency array decides when it re-runs; the returned function cleans up before the next run and on unmount. Missing dependencies cause stale values; objects or functions created during render as dependencies cause it to run every time.',
        'Many effects are unnecessary: calculating values from props or state, or reacting to a user action, belongs in render or in the event handler, not an effect.',
        'useMemo caches a calculated value between renders until its dependencies change. useCallback caches a function. Both are optimisations: useful when the result feeds React.memo children or other hooks’ dependencies, or the calculation is expensive; otherwise they add complexity for nothing.',
        'In Strict Mode during development React runs effects twice (mount, unmount, mount) to surface missing cleanups. It does not happen in production.',
      ],
    },
    {
      id: 'react-promise-in-useeffect',
      kind: 'Edge case',
      title: 'Promises in useEffect',
      notes: [
        'The effect callback itself cannot be async, because an async function returns a promise and React expects either nothing or a cleanup function. Define an async function inside the effect and call it.',
        'Race condition: if the input changes quickly (typing a search), responses can arrive out of order and an old response overwrites a newer one. Guard with a flag: let ignore = false; … if (!ignore) setData(result); return () => { ignore = true }.',
        'Better: cancel the request itself with AbortController, passing signal to fetch and calling controller.abort() in the cleanup.',
        'Also handle loading and error states, and avoid setting state after unmount (the same cleanup handles this).',
        'In real apps, data fetching libraries (TanStack Query, SWR) or framework data loading (Next.js server components) handle caching, deduplication and races, so hand-written fetch effects are best kept small.',
      ],
    },
    {
      id: 'react-component-types',
      kind: 'Concept',
      title: 'Stateless, pure and error boundary components',
      notes: [
        'Stateless (presentational) components only render props and hold no state. With hooks, every function component can hold state, so the term now just describes components that don’t.',
        'Pure components render the same output for the same props. Class PureComponent and React.memo for function components skip re-rendering when props are shallowly equal. Passing a new object or function every render defeats this; combine with useMemo and useCallback.',
        'Error boundaries catch errors thrown while rendering their children and show a fallback UI instead of unmounting the whole app. They must be class components (getDerivedStateFromError, componentDidCatch); the react-error-boundary package wraps this for function components.',
        'Error boundaries do not catch errors in event handlers, async code (setTimeout, promises), or server rendering; handle those with try/catch.',
        'Styled components: see the CSS-in-JS item.',
      ],
    },
    {
      id: 'react-lifecycle',
      kind: 'Concept',
      title: 'Component lifecycle',
      notes: [
        'Three stages: mounting (inserted into the DOM), updating (props or state change), unmounting (removed).',
        'Class methods: constructor → render → componentDidMount; on update shouldComponentUpdate → render → getSnapshotBeforeUpdate → componentDidUpdate; then componentWillUnmount.',
        'Hooks equivalents: useEffect(fn, []) for mount, useEffect with dependencies for updates, the cleanup function for unmount; React.memo for shouldComponentUpdate; useLayoutEffect when you must measure the DOM before the browser paints.',
        'Better mental model with hooks: don’t think in lifecycle events, think “which external thing does this effect keep in sync, and with which values?”',
      ],
    },
    {
      id: 'react-concurrent-features',
      kind: 'Concept',
      title: 'Concurrent features: transitions, Suspense, the use hook',
      notes: [
        'React 18 made rendering interruptible. Updates can be marked as urgent (typing, clicking) or non-urgent, so heavy re-renders don’t freeze input.',
        'useTransition and startTransition mark an update as non-urgent; React keeps the current UI responsive and shows isPending meanwhile. useDeferredValue gives a lagging copy of a value, e.g. to filter a big list without slowing the input.',
        'Suspense shows a fallback while part of the tree waits for code (React.lazy) or data (with a framework or a Suspense-ready library). Nested boundaries let parts of the page load independently; on the server it powers streaming HTML.',
        'React 19 (Dec 2024) added the use hook (read a promise or context during render, inside Suspense), Actions with useActionState, useFormStatus and useOptimistic for forms and mutations, and ref as a normal prop.',
        'React 19.2 added Activity (hide part of the UI while keeping its state) and useEffectEvent (read the latest values inside an effect without making them dependencies).',
      ],
    },
    {
      id: 'react-performance',
      kind: 'Bottleneck',
      title: 'Performance profiling and large lists',
      notes: [
        'Measure before optimising: the React DevTools Profiler shows which components rendered, why, and how long each took. "Highlight updates when components render" makes wasted renders visible.',
        'Common causes of slow UIs: state kept too high (one update re-renders a huge tree), new objects or functions passed as props every render to memoised children, a large context that changes often, and expensive calculations during render.',
        'Fixes: move state down to where it is used, split components, React.memo with stable props (useMemo, useCallback), split contexts, and transitions for heavy non-urgent updates.',
        'React Compiler (stable since October 2025) memoises components and values automatically at build time, which removes most hand-written useMemo, useCallback and React.memo where it is enabled.',
        'Long lists: render only the visible rows with virtualisation (react-window, TanStack Virtual), paginate or load more, and always use stable keys. Also lazy-load heavy routes and components to cut initial JavaScript.',
      ],
    },
    {
      id: 'react-controlled-uncontrolled',
      kind: 'Concept',
      title: 'Controlled vs uncontrolled forms',
      notes: [
        'Controlled: React state is the single source of truth. value comes from state and onChange updates it. Easy to validate as the user types, format input, and enable or disable buttons, but each keystroke re-renders.',
        'Uncontrolled: the DOM keeps the value; read it when needed with a ref or from the form’s FormData on submit, and set the starting value with defaultValue.',
        'Don’t switch an input between the two: going from value={undefined} to a string causes React’s "changing an uncontrolled input to be controlled" warning. Initialise state with an empty string.',
        'Large forms usually use a library such as React Hook Form (mostly uncontrolled, fast) or Formik, with schema validation (Zod, Yup). React 19 form Actions also work well with uncontrolled inputs.',
      ],
    },
    {
      id: 'react-custom-hooks',
      kind: 'Concept',
      title: 'Custom hooks',
      notes: [
        'A custom hook is a function whose name starts with use and which calls other hooks. It shares stateful logic between components, not the state itself: each component that calls it gets its own state.',
        'Good candidates: logic repeated across components, such as useDebounce, useLocalStorage, useMediaQuery, useOnClickOutside, or a data-fetching hook with loading and error states.',
        'Keep them focused and name them by purpose; return what callers need (a value, a [value, setter] pair, or an object for several values).',
        'Don’t extract a hook just to shorten a component, or to wrap a single useState; a hook earns its place when it hides real complexity or is reused.',
        'They follow the rules of hooks, and are tested with React Testing Library’s renderHook.',
      ],
    },
  ],
}

export default react
