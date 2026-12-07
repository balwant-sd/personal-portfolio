// JavaScript (and TypeScript)
const javascript = {
  name: 'JavaScript',
  items: [
    {
      id: 'js-event-loop-browser',
      kind: 'Concept',
      title: 'Event loop (in the browser)',
      notes: [
        'JavaScript runs on one main thread with a call stack. Async work (timers, network, events) is handled by the browser, and its callbacks are queued to run later.',
        'Each turn: run one macrotask (a script, a setTimeout callback, an event handler), then drain the whole microtask queue (promise callbacks, await continuations, queueMicrotask), then the browser may render a frame.',
        'So promise callbacks always run before the next setTimeout: console.log(1); setTimeout(() => log(2)); Promise.resolve().then(() => log(3)); log(4) prints 1, 4, 3, 2.',
        'requestAnimationFrame runs just before the browser paints, which makes it the right place for visual updates.',
        'Long tasks (over 50ms) block clicks, typing and rendering, which hurts INP. Break work into chunks, move it to a Web Worker, or yield to the browser between chunks. Node’s event loop has its own phases; see the Node.js section.',
      ],
    },
    {
      id: 'js-es6-ecmascript',
      kind: 'Concept',
      title: 'ES6 and ECMAScript',
      notes: [
        'ECMAScript is the language standard; JavaScript is its implementation in browsers and Node. ES6 (ES2015) was the big modernisation; since then a new edition ships every year (ES2016, ES2017 …).',
        'ES6 essentials: let and const (block scope), arrow functions (no own this), template literals, destructuring, default and rest parameters, spread, classes, modules (import/export), Promise, Map/Set, Symbol, iterators and generators, for…of.',
        'Later highlights: async/await (ES2017), object rest/spread (ES2018), optional chaining ?. and nullish coalescing ?? (ES2020), Promise.allSettled (ES2020), Array.prototype.at and top-level await (ES2022), non-mutating array methods toSorted, toReversed, with (ES2023).',
        'Common questions: var vs let vs const (function vs block scope, hoisting and the temporal dead zone, reassignment); arrow vs regular functions (this, arguments, can’t be used with new); == vs === (type coercion).',
      ],
    },
    {
      id: 'js-dom',
      kind: 'Concept',
      title: 'DOM',
      notes: [
        'The DOM is the browser’s tree of objects representing the page. JavaScript reads and changes it through APIs: querySelector, createElement, append, classList, setAttribute, textContent.',
        'Events travel in three phases: capture (window down to the target), target, then bubble (back up). addEventListener(type, fn, { capture, once, passive }) controls this; stopPropagation stops it travelling further, preventDefault cancels the browser’s default action.',
        'Event delegation: attach one listener to a parent and check event.target, instead of one listener per child. Works for elements added later and uses less memory.',
        'Performance: reading layout (offsetHeight, getBoundingClientRect) right after writing styles forces a synchronous layout (layout thrashing). Batch reads, then writes; animate transform and opacity rather than top or width.',
        'Security: setting innerHTML with untrusted data allows XSS. Use textContent, or sanitise the HTML.',
      ],
    },
    {
      id: 'js-promises',
      kind: 'Concept',
      title: 'Promises',
      notes: [
        'A Promise represents a future value and is pending, then fulfilled or rejected, and never changes after settling. .then and .catch return new promises, which is what makes chaining work.',
        'async/await is syntax over promises: an async function always returns a promise, and await pauses that function (not the thread) until the promise settles. Wrap awaits in try/catch, or a rejection becomes unhandled.',
        'Combinators: Promise.all (all succeed, or fails fast on the first rejection), allSettled (wait for every result), race (first to settle), any (first to succeed).',
        'Pitfalls: forgetting to return inside .then breaks the chain; awaiting in a loop runs things one after another when Promise.all could run them in parallel; forEach does not wait for async callbacks.',
        'Classic task: write a promisified sleep, a timeout wrapper with Promise.race, or a simple Promise.all from scratch.',
      ],
    },
    {
      id: 'js-closures',
      kind: 'Concept',
      title: 'Closures',
      notes: [
        'A closure is a function together with the variables from the scope where it was created. The inner function keeps access to those variables even after the outer function has returned.',
        'Uses: private state (a counter created by makeCounter()), factory functions, partial application and currying, and callbacks or handlers that remember their context. Hooks in React depend on closures too.',
        'Classic bug: for (var i = 0; i < 3; i++) setTimeout(() => console.log(i)) prints 3, 3, 3 because all callbacks share one var. With let, each iteration gets its own binding and it prints 0, 1, 2.',
        'Watch-outs: closures keep their variables alive, so a long-lived closure holding a large object prevents it being garbage-collected (a memory leak); and stale closures in React read an old value of state.',
      ],
    },
    {
      id: 'js-mutable-immutable',
      kind: 'Concept',
      title: 'Mutable and immutable',
      notes: [
        'Primitives (string, number, boolean, null, undefined, symbol, bigint) are immutable and copied by value. Objects and arrays are mutable and passed by reference, so two variables can point to the same object.',
        'const stops reassigning the variable, not changing the object: const user = {}; user.name = "A" is allowed. Object.freeze makes it shallowly immutable.',
        'Copies: spread ({ ...obj }, [...arr]) and Object.assign are shallow, so nested objects are still shared. structuredClone(obj) makes a deep copy.',
        'Mutating vs non-mutating: push, pop, splice, sort and reverse change the array; map, filter, slice, concat, and the newer toSorted, toReversed and with return new ones.',
        'Why immutability matters: React and Redux detect changes by reference, so mutating state in place means no re-render. Immutable updates also make code predictable and easier to debug.',
      ],
    },
    {
      id: 'js-typescript',
      kind: 'Concept',
      title: 'TypeScript',
      notes: [
        'TypeScript is JavaScript plus a static type system. It compiles to plain JavaScript; types exist only at compile time and are erased at runtime, so data from outside (APIs, forms) still needs runtime validation (Zod, for example).',
        'type vs interface: both describe object shapes. Interfaces can be extended and merged by declaring them again; type aliases can also express unions, intersections and mapped or conditional types.',
        'Key features: union types with narrowing (typeof, in, discriminated unions), generics, utility types (Partial, Pick, Omit, Record, ReturnType), readonly, and never for exhaustive checks.',
        'any switches type checking off; unknown is the safe version that forces you to narrow before use. Prefer unknown, and turn on strict mode.',
        'Why teams adopt it: catches errors before runtime, makes refactoring safe, and gives editor autocomplete and inline documentation.',
      ],
    },
    {
      id: 'js-this-call-apply-bind',
      kind: 'Concept',
      title: 'this, call, apply and bind',
      notes: [
        'this is decided by how a function is called, not where it is written: as a method (obj.fn()) this is obj; as a plain call (fn()) this is undefined in strict mode and modules (the global object otherwise); with new it is the new object.',
        'Arrow functions have no this of their own; they use this from the surrounding scope. Good for callbacks inside methods, wrong as object methods that need this.',
        'call and apply invoke a function with a chosen this: fn.call(ctx, a, b) and fn.apply(ctx, [a, b]). bind returns a new function permanently tied to ctx (and optionally some arguments).',
        'Classic bug: passing a method as a callback loses its object (setTimeout(obj.fn) or onClick={this.handle} in class components). Fix with bind or an arrow function.',
        'Common task: write your own bind, or explain what this logs in a small snippet.',
      ],
    },
    {
      id: 'js-prototypes',
      kind: 'Concept',
      title: 'Prototypes and inheritance',
      notes: [
        'Every object has an internal link to a prototype object. When a property isn’t found on the object, JavaScript looks it up along the prototype chain until it reaches null.',
        'Constructor functions put shared methods on Fn.prototype, so every instance created with new shares one copy. Object.create(proto) makes an object with a chosen prototype.',
        'class syntax (ES6) is a cleaner way to write the same prototype-based model: extends sets up the chain and super calls the parent constructor or methods.',
        'Methods on the prototype are shared; properties set in the constructor belong to each instance. hasOwnProperty (or Object.hasOwn) tells them apart.',
        'Mention composition over deep inheritance: small objects or functions combined, rather than long class hierarchies.',
      ],
    },
    {
      id: 'js-hoisting-tdz',
      kind: 'Concept',
      title: 'Hoisting and the temporal dead zone',
      notes: [
        'Declarations are processed before code runs. var declarations are hoisted and initialised to undefined, so reading one before its line gives undefined rather than an error.',
        'let, const and class are hoisted too but not initialised: accessing them before the declaration throws a ReferenceError. The gap from the start of the scope to the declaration is the temporal dead zone (TDZ).',
        'Function declarations are hoisted completely and can be called before they appear. Function expressions and arrow functions assigned to variables follow the rules of that variable.',
        'Practical rule: declare before use, prefer const, then let; avoid var.',
      ],
    },
    {
      id: 'js-debounce-throttle',
      kind: 'Concept',
      title: 'Debounce vs throttle',
      notes: [
        'Both limit how often a function runs in response to rapid events.',
        'Debounce waits until the events stop for a set time, then runs once. Good for search-as-you-type, autosave, and window resize finishing.',
        'Throttle runs at most once per interval while events keep coming. Good for scroll and mousemove handlers, infinite scroll checks, rate-limiting button presses.',
        'Common task: write debounce from scratch using setTimeout and clearTimeout inside a closure; mention leading and trailing options, and cancelling on unmount in React.',
      ],
    },
    {
      id: 'js-memory-leaks',
      kind: 'Bottleneck',
      title: 'Garbage collection and memory leaks',
      notes: [
        'JavaScript frees memory automatically with mark-and-sweep: anything that can no longer be reached from the roots (globals, the current call stack) gets collected.',
        'A leak is memory that stays reachable by accident. Common causes: event listeners and timers never removed, growing caches or arrays without a limit, closures holding large objects, references to removed DOM nodes, and accidental globals.',
        'In React: subscriptions and intervals created in useEffect without a cleanup. In Node: module-level caches that grow forever, listeners added per request.',
        'Finding leaks: Chrome DevTools Memory panel (compare heap snapshots, allocation timeline), and in Node, heap snapshots or watching heap usage grow over time.',
        'WeakMap and WeakRef hold references that don’t prevent collection, useful for caches keyed by objects.',
      ],
    },
  ],
}

export default javascript
