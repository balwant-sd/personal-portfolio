// System design
const systemDesign = {
  name: 'System design',
  items: [
    {
      id: 'sd-scaling-basics',
      kind: 'Concept',
      title: 'Scaling basics: vertical, horizontal, load balancers',
      notes: [
        'Vertical scaling: give one server more CPU and RAM. Simple and needs no code changes, but it has a ceiling, gets expensive, and the server stays a single point of failure.',
        'Horizontal scaling: run more servers behind a load balancer. Near-unlimited and resilient, but the app must be stateless: sessions, uploads and caches move to shared stores (Redis, S3, the database), otherwise requests land on servers that don’t have the user’s data.',
        'Load balancers spread traffic (round robin, least connections, IP hash), run health checks to drop unhealthy servers, and often terminate TLS. Layer 4 balances TCP connections; layer 7 understands HTTP and can route by path or header.',
        'Sticky sessions (pinning a user to one server) are a workaround for stateful apps; they make scaling and failover worse, so prefer stateless servers.',
        'In interviews: estimate load first (requests per second, data size, read/write ratio), find the bottleneck, then scale that part. Usually the database becomes the limit before app servers do.',
      ],
    },
    {
      id: 'sd-caching',
      kind: 'Concept',
      title: 'Caching: layers, invalidation, stampede',
      notes: [
        'Layers from the user inward: browser cache (Cache-Control headers), CDN for static files and cacheable pages, application cache (Redis, Memcached), database query and buffer caches.',
        'Patterns: cache-aside (app checks the cache, on a miss reads the DB and fills the cache; the most common), write-through (write to cache and DB together), write-behind (write to cache, persist later; fast but can lose data).',
        'Invalidation is the hard part: set TTLs, delete or update the key when the data changes, or version keys (user:42:v7). Decide how stale each kind of data is allowed to be.',
        'Cache stampede: a popular key expires and thousands of requests hit the database at once. Fixes: a lock so only one request rebuilds the value, refreshing early before expiry, and adding random jitter to TTLs so keys don’t expire together.',
        'Watch-outs: caching personal data under a shared key leaks it to other users; very large values and unbounded keys exhaust memory (set an eviction policy such as LRU).',
      ],
    },
    {
      id: 'sd-async-queues',
      kind: 'Concept',
      title: 'Async processing: queues, jobs, retries, dead-letter queues',
      notes: [
        'Move slow or failure-prone work out of the request: emails, image processing, reports, third-party calls. The API stores the request, puts a message on a queue, and responds immediately; workers process it.',
        'Queue vs stream: a queue (RabbitMQ, SQS, BullMQ on Redis) hands each message to one consumer and deletes it when acknowledged. A log or stream (Kafka) keeps messages for a retention period so many consumer groups can read and replay them, with ordering per partition.',
        'Delivery is usually at-least-once, so consumers must be idempotent (processing a message twice causes no harm). Exactly-once is rare and expensive.',
        'Retries with exponential backoff and jitter for temporary failures; after a maximum number of attempts, move the message to a dead-letter queue to inspect and replay instead of retrying forever.',
        'Benefits to mention: smooths traffic spikes, isolates failures (the API stays up when a provider is down), and lets workers scale separately from the API.',
      ],
    },
    {
      id: 'sd-reliability',
      kind: 'Concept',
      title: 'Reliability: rate limits, circuit breakers, timeouts, graceful degradation',
      notes: [
        'Timeouts: every network call needs one. Without them a slow dependency ties up connections and threads until your own service stalls. Set them shorter than the caller’s own timeout.',
        'Retries: only for safe, idempotent operations, with backoff and jitter and a small limit; uncontrolled retries multiply load on a struggling service (a retry storm).',
        'Circuit breaker: after repeated failures to a dependency, stop calling it for a while and fail fast (open), then let a few test calls through (half-open) before resuming (closed). Protects both sides.',
        'Rate limiting protects the system from abuse and overload: token bucket or sliding window algorithms, counters kept in Redis so all instances share them, answering 429 Too Many Requests with Retry-After.',
        'Graceful degradation: when something non-essential fails, keep the core working, e.g. show the product page without recommendations, serve slightly stale cached data, queue writes for later. Bulkheads (separate pools per dependency) keep one failure from draining everything.',
      ],
    },
    {
      id: 'sd-worked-design',
      kind: 'Question',
      title: 'Worked design: a URL shortener',
      notes: [
        'Clarify requirements: create a short link, redirect fast, optional custom alias and expiry, click analytics. Non-functional: very read-heavy (say 100 reads per write), low latency redirects, high availability, links must never collide.',
        'Estimate: e.g. 100 million new links a year, about 3 writes per second on average, a few hundred reads per second, peaks 10× higher. Storage is small: roughly 500 bytes per link.',
        'API: POST /links { url, alias?, expiresAt? } returns the short code; GET /{code} returns a 301 or 302 redirect. Use 302 if you need every click to reach your servers for analytics.',
        'Short codes: base62 of a unique counter (needs a distributed ID generator or ranges handed out per server), or a random 7-character code (62^7 ≈ 3.5 trillion) with a uniqueness check on insert. Avoid hashing the URL alone: identical URLs collide and the length has to be truncated.',
        'Store code → URL in a key-value friendly database with the code as primary key; cache hot codes in Redis; serve redirects close to users via a CDN or edge. Record clicks asynchronously through a queue so analytics never slows the redirect.',
        'Then discuss: abuse and spam (rate limits, malicious URL checks), expiry cleanup, and what happens when the cache or a region fails.',
      ],
    },
  ],
}

export default systemDesign
