// Node.js
const nodejs = {
  name: 'Node.js',
  items: [
    {
      id: 'node-event-loop-what-blocks',
      kind: 'Bottleneck',
      title: 'Event loop blocking: what blocks it',
      notes: [
        'Node runs your JavaScript on one thread. While a piece of synchronous code runs, nothing else does: no other request is handled, no timer fires, no I/O callback runs. "Blocking" means any synchronous work long enough to delay everything else.',
        'Common causes: heavy CPU loops (often O(n²) over user-supplied data); JSON.parse or JSON.stringify on large payloads (tens of MB can take a second or more); synchronous core APIs such as fs.readFileSync, crypto.pbkdf2Sync, zlib.inflateSync, child_process.execSync; and regular expressions with catastrophic backtracking (ReDoS), e.g. nested quantifiers like (a+)* on crafted input.',
        'Async I/O (network, async fs, DB drivers) does not block: Node hands it to the OS or libuv’s thread pool and gets a callback later. The risk is CPU work, not waiting.',
        'Interview angle: say clearly that Node is single-threaded for JS but not for I/O, then name concrete blockers and that one slow request hurts every user, not just its own caller.',
      ],
    },
    {
      id: 'node-event-loop-phases',
      kind: 'Concept',
      title: 'Event loop phases, microtasks and macrotasks',
      notes: [
        'Each loop iteration runs phases in order: timers (setTimeout/setInterval) → pending callbacks (some deferred system errors) → idle/prepare (internal) → poll (fetch new I/O events and run their callbacks) → check (setImmediate) → close callbacks (e.g. socket close).',
        'Between operations Node drains two microtask queues: first the process.nextTick queue, then promise callbacks (.then, await continuations). They run after the current operation finishes, before the loop moves on, regardless of phase.',
        'Starvation: because those queues are drained completely, a recursive process.nextTick (or an endless chain of resolved promises) never lets the loop reach the poll phase, so I/O stalls even though no single step is slow.',
        'setImmediate vs nextTick: nextTick runs before the loop continues; setImmediate runs in the next check phase. The Node docs recommend setImmediate in most cases because it is easier to reason about and cannot starve I/O.',
        'Classic output-order question: console.log → process.nextTick → Promise.then → setTimeout(0) / setImmediate. The relative order of setTimeout(0) and setImmediate is not guaranteed from the main module, but inside an I/O callback setImmediate always runs first.',
      ],
    },
    {
      id: 'node-event-loop-detecting',
      kind: 'Question',
      title: 'Detecting event loop blocking',
      notes: [
        'Symptoms: latency rises for all routes at once, p99 spikes while CPU sits near 100% on one core, health checks time out, timers fire late.',
        'Measure lag: perf_hooks.monitorEventLoopDelay() returns a histogram; call enable(), then read percentile(99), mean and max (values are in nanoseconds). Alert when p99 delay crosses a threshold.',
        'Measure saturation: performance.eventLoopUtilization() reports how much of the time the loop was active vs idle. Utilisation close to 1 means the process is CPU-bound and needs work moved off the main thread or more instances.',
        'Find the culprit: profile with node --cpu-prof (open in Chrome DevTools) or tools like clinic.js doctor/flame, which show which functions hold the thread. In production, APM tools (New Relic, Datadog) expose event loop metrics too.',
      ],
    },
    {
      id: 'node-event-loop-fixing',
      kind: 'Question',
      title: 'Fixing event loop blocking',
      notes: [
        'Use async APIs: replace every *Sync call in request paths (fs, crypto, zlib, child_process).',
        'Move CPU work off the main thread: worker_threads (or a pool such as Piscina) for hashing, image processing, parsing, heavy calculations. Data crossing to a worker is copied unless you transfer it, so pass compact inputs.',
        'Move it out of the request: push long jobs to a queue (BullMQ on Redis, SQS) and process them in a separate worker process; respond to the client immediately with a job id.',
        'Partition work that must stay on the loop: process a large array in chunks and yield between chunks with setImmediate so other requests get a turn.',
        'Bound inputs and stream: cap payload sizes, avoid untrusted regexes (or use a linear-time engine like RE2), and stream large files or JSON instead of buffering the whole thing in memory.',
      ],
    },
    {
      id: 'node-race-check-then-act',
      kind: 'Race condition',
      title: 'Check-then-act (lost updates)',
      notes: [
        'Single-threaded does not mean race-free. Every await is a point where other requests run. Pattern: read a value, await something, then write based on the old read. Two requests interleave, both read the same value, and one update is lost (wallet balance, stock count, seat booking).',
        'Fix at the database, not in JS memory: atomic updates (UPDATE accounts SET balance = balance - 10 WHERE id = ? AND balance >= 10, or MongoDB $inc with a condition), and check the affected row count.',
        'When several rows must change together, use a transaction with the right isolation, or lock the row (SELECT … FOR UPDATE) for the short critical section.',
        'Optimistic locking: keep a version column, update WHERE version = the one you read, and retry if zero rows changed. Good when conflicts are rare and you want no long locks.',
      ],
    },
    {
      id: 'node-race-duplicate-requests',
      kind: 'Race condition',
      title: 'Duplicate requests (double submits and retries)',
      notes: [
        'Users double-click, mobile networks retry, clients and gateways time out and resend, webhooks are delivered more than once. Without protection the same order, payment or email happens twice.',
        'Idempotency keys: the client sends a unique key per logical action; the server stores the key with its result and returns the stored result for repeats. Store the key atomically (unique insert) before doing the work, so two concurrent repeats can’t both start.',
        'Unique constraints are the last line of defence: e.g. a unique index on (user_id, external_payment_id) turns a duplicate into a handled error instead of a second row.',
        'For webhooks and queue consumers, assume at-least-once delivery: record processed event ids and make handlers safe to run twice.',
      ],
    },
    {
      id: 'node-race-promise-pitfalls',
      kind: 'Edge case',
      title: 'Promise pitfalls',
      notes: [
        'Missing await: the code continues before the work finishes, errors escape the try/catch, and the response may be sent before the write happens. Lint rules like no-floating-promises catch this.',
        'Promise.all rejects on the first failure, but the other promises keep running and their results are lost. Use Promise.allSettled when you need every outcome, and plan for partial success (some writes done, some not).',
        'Unbounded concurrency: Promise.all over thousands of items opens thousands of DB connections or API calls at once. Limit it with a pool (p-limit, or batches).',
        'Ordering assumptions: async callbacks do not finish in the order they started, e.g. forEach with an async callback does not wait. Use for…of with await for sequential work.',
        'Unhandled rejections: since Node 15 an unhandled rejection crashes the process by default. Always handle errors, and log process-level unhandledRejection events.',
      ],
    },
    {
      id: 'node-race-multi-instance',
      kind: 'Race condition',
      title: 'Races across multiple instances',
      notes: [
        'With several processes, containers or pods (cluster mode, PM2, Kubernetes), in-memory state is per instance. An in-memory lock, counter, rate limiter or cache protects nothing once a second instance exists.',
        'Keep shared state in a shared store: the database (with the atomic updates and constraints above) or Redis for counters, rate limits and caches.',
        'Distributed locks (e.g. Redis SET key value NX PX ttl, or Redlock) can guard a critical section, but a lock can expire while its holder is still working (GC pause, slow network). Use short sections, fencing tokens or a DB-level check so a stale holder can’t overwrite newer data.',
        'Scheduled jobs: a cron in every instance runs N times. Run it in one place (a dedicated worker, leader election, or a queue with a single consumer per job).',
      ],
    },
    {
      id: 'node-express-vs-fastify',
      kind: 'Question',
      title: 'Express vs Fastify',
      notes: [
        'Both are HTTP frameworks for Node. Express is the long-standing default: minimal, huge middleware ecosystem, and most teams know it. Fastify was built for performance and structure.',
        'Fastify is noticeably faster in benchmarks, mainly because it compiles JSON schemas into fast validators and serialisers, and uses a faster router.',
        'Fastify has built-in schema validation for body, query and params (JSON Schema), and serialises responses from schemas, which also strips fields you did not declare. In Express you add validation yourself (Joi, Zod, express-validator).',
        'Structure: Fastify uses encapsulated plugins with decorators and lifecycle hooks (onRequest, preHandler, onSend). Express uses one linear middleware chain.',
        'Async errors: Fastify has always handled async handlers and rejected promises. Express 4 needed try/catch or .catch(next); Express 5 (stable since late 2024) forwards rejected promises to the error handler automatically.',
        'Answering "which would you pick": Express for familiarity, ecosystem and simple apps; Fastify when throughput, built-in validation and a structured plugin architecture matter.',
      ],
    },
    {
      id: 'node-monolith-vs-microservices',
      kind: 'Concept',
      title: 'Monolithic vs microservices',
      notes: [
        'Monolith: one codebase, one deployable, usually one database. Simple to develop, test, debug and deploy; calls between modules are plain function calls. At scale everything deploys together, one hot module forces scaling the whole app, and boundaries tend to erode.',
        'Microservices: independent services, each owning its data and deployed separately, talking over HTTP/gRPC or a message broker. Teams ship and scale independently, and a failure can be contained to one service.',
        'The costs: network calls that fail and add latency, distributed data (no cross-service transactions, so sagas and eventual consistency), harder debugging (distributed tracing, central logs), and much more DevOps.',
        'Modular monolith is the common middle ground: one deployable with strict module boundaries, so parts can be extracted into services later when there is a real reason.',
        'Good answer shape: start with a monolith or modular monolith; extract a service when a part needs independent scaling, deployment, a different stack or a separate team. Name what must exist first: API gateway, service discovery, observability, clear data ownership.',
      ],
    },
    {
      id: 'node-streams-backpressure',
      kind: 'Concept',
      title: 'Streams and backpressure',
      notes: [
        'Streams process data in chunks instead of loading everything into memory: reading a 2GB file, proxying an upload, generating a large CSV. Four types: Readable, Writable, Duplex (both, e.g. a socket) and Transform (modifies data passing through, e.g. gzip).',
        'Backpressure: when the consumer is slower than the producer, data piles up in memory. write() returns false when the buffer is full; the producer should pause until the drain event.',
        'pipeline() from node:stream (or stream/promises) connects streams, handles backpressure automatically, and cleans up and reports errors from any stage. Prefer it over chaining .pipe(), which does not forward errors.',
        'Typical interview example: stream a file to the HTTP response instead of readFile then send, keeping memory flat regardless of file size.',
      ],
    },
    {
      id: 'node-cluster-vs-worker-threads',
      kind: 'Question',
      title: 'cluster vs worker_threads',
      notes: [
        'cluster forks several Node processes that share one server port, usually one per CPU core. It scales request handling across cores. Each process has its own memory, so in-memory state is not shared. PM2 cluster mode does the same.',
        'worker_threads run JavaScript on extra threads inside one process. Use them for CPU-heavy tasks (hashing, image processing, parsing) so the main event loop stays free. Data is copied between threads unless transferred, or shared through SharedArrayBuffer.',
        'In containers (Kubernetes, ECS) the usual approach is one Node process per container and more containers, rather than cluster inside a container.',
        'Short answer: cluster for throughput across cores, worker_threads for offloading CPU work from a single process.',
      ],
    },
    {
      id: 'node-graceful-shutdown',
      kind: 'Edge case',
      title: 'Graceful shutdown',
      notes: [
        'When a deploy or scaler stops a process it sends SIGTERM (Ctrl+C sends SIGINT), then kills it after a grace period. Without handling it, in-flight requests fail and jobs stop halfway.',
        'On SIGTERM: stop accepting new connections (server.close()), let in-flight requests finish, stop taking new queue jobs, finish or release current ones, close database and Redis connections, then exit.',
        'Add a timeout that forces exit if cleanup hangs, kept shorter than the platform’s grace period. Mark the instance unhealthy first so the load balancer stops sending traffic.',
        'Long-lived connections (keep-alive, WebSockets) can keep server.close() waiting; close idle connections (server.closeIdleConnections) or tell clients to reconnect.',
      ],
    },
    {
      id: 'node-error-handling',
      kind: 'Concept',
      title: 'Error handling and process crashes',
      notes: [
        'Operational errors are expected failures (network timeout, invalid input, file missing): handle them, return proper responses, retry where safe. Programmer errors are bugs (undefined is not a function): let them fail loudly and fix the code.',
        'Async code: use try/catch around await, return or await every promise, and in Express send errors to the error middleware (automatic for async handlers in Express 5).',
        'uncaughtException and unhandledRejection mean the process may be in an unknown state. Log them, then exit and let the process manager (PM2, Kubernetes, systemd) restart it; don’t keep running as if nothing happened.',
        'Use custom error classes with status codes, a central error handler that hides internal details from clients, and send errors to monitoring (Sentry) with a request id.',
      ],
    },
    {
      id: 'node-security-basics',
      kind: 'Concern',
      title: 'Security basics for Node APIs',
      notes: [
        'Validate and sanitise all input at the edge (Zod, Joi, Fastify schemas) and limit request body size. Never trust client data.',
        'Injection: use parameterised queries or an ORM for SQL; for MongoDB block operator injection (e.g. a body of { "$gt": "" }) by validating types. Never build shell commands from user input.',
        'Headers and transport: HTTPS only, helmet for security headers, strict CORS (no wildcard with credentials).',
        'Abuse: rate-limit logins and expensive endpoints, lock or slow down after repeated failures, hash passwords with bcrypt or argon2.',
        'Secrets in environment variables or a secrets manager, never in code or logs; keep dependencies patched (npm audit, Dependabot); run with least privilege.',
      ],
    },
  ],
}

export default nodejs
