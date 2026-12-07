// Databases
const databases = {
  name: 'Databases',
  items: [
    {
      id: 'db-relational-vs-nonrelational',
      kind: 'Question',
      title: 'Relational vs non-relational',
      notes: [
        'Relational (MySQL, PostgreSQL): tables with a fixed schema, relationships through foreign keys, joins, and ACID transactions. Best when data is related and consistency matters: orders, payments, inventory, accounts.',
        'Non-relational (NoSQL) is a family: document (MongoDB), key-value (Redis), wide-column (Cassandra), graph (Neo4j). Flexible schemas, and many are built to scale horizontally.',
        'Document databases store related data together in one document, so reads that need the whole thing are fast; data shared across many documents gets duplicated or referenced, and keeping duplicates in sync is your job.',
        'CAP in short: during a network partition a distributed database has to choose between consistency and availability. Many NoSQL systems favour availability with eventual consistency, though most offer tunable consistency.',
        'Answer shape: model the data and its access patterns first, then pick. Many systems use both: PostgreSQL as the source of truth, Redis for cache and sessions, a search engine for search.',
      ],
    },
    {
      id: 'db-mongo-mysql-postgres',
      kind: 'Question',
      title: 'MongoDB vs MySQL vs PostgreSQL',
      notes: [
        'MongoDB: document database storing JSON-like BSON. Flexible schema, rich queries and the aggregation pipeline, horizontal scaling through sharding, and multi-document transactions (since 4.0). Embed data that is read together; reference data that is shared or grows without limit.',
        'MySQL: widely used relational database, fast for read-heavy web workloads, simple to run, huge hosting support. InnoDB gives transactions and row-level locking.',
        'PostgreSQL: relational with more advanced features: richer data types (JSONB with indexing, arrays, ranges), CTEs and window functions, partial and expression indexes, extensions (PostGIS, pgvector), and strict standards compliance. Often the default choice for new projects.',
        'Shared fundamentals they ask about: indexes (and the cost they add to writes), EXPLAIN plans, N+1 queries, connection pooling, normalisation vs denormalisation.',
      ],
    },
    {
      id: 'db-architecture',
      kind: 'Concept',
      title: 'Database architecture',
      notes: [
        'Schema design: normalise to remove duplication (each fact stored once); denormalise deliberately where reads dominate and joins hurt. Choose primary keys and foreign keys, and add constraints (unique, not null, check) so the database enforces rules.',
        'Indexes: speed up reads at the cost of writes and storage. Index the columns used in WHERE, JOIN and ORDER BY; composite index order matters (leftmost columns first).',
        'Scaling reads: read replicas (watch for replication lag: a user may not see their own write) and caching (Redis), with an invalidation strategy.',
        'Scaling writes: vertical scaling first, then partitioning (splitting tables within one database) and sharding (splitting data across servers by a shard key; a poor key creates hotspots).',
        'Transactions and isolation levels (read committed, repeatable read, serializable) decide which anomalies can happen, e.g. dirty reads, non-repeatable reads, phantoms. Also cover backups, point-in-time recovery and migrations that don’t lock big tables.',
      ],
    },
    {
      id: 'db-indexing',
      kind: 'Concept',
      title: 'Indexing in depth',
      notes: [
        'Most indexes are B-trees: sorted structures that turn a full table scan (O(n)) into a lookup (O(log n)) and also serve range queries and ORDER BY. Hash indexes only help equality.',
        'Composite indexes follow the leftmost-prefix rule: an index on (user_id, created_at) helps WHERE user_id = ? and WHERE user_id = ? ORDER BY created_at, but not a query on created_at alone. Put equality columns first, then range or sort columns.',
        'A covering index contains every column the query needs, so the database never reads the table. Partial (filtered) indexes cover only some rows, e.g. WHERE deleted_at IS NULL.',
        'Use EXPLAIN (EXPLAIN ANALYZE in PostgreSQL) to see whether a query uses an index or scans the table, and how many rows it reads. Functions on a column (WHERE LOWER(email) = ?) or a leading wildcard (LIKE \'%abc\') prevent normal index use.',
        'Every index slows inserts and updates and uses storage, so index for real query patterns and drop unused ones.',
      ],
    },
    {
      id: 'db-transactions-isolation',
      kind: 'Concept',
      title: 'Transactions and isolation levels',
      notes: [
        'ACID: Atomicity (all or nothing), Consistency (constraints hold), Isolation (concurrent transactions don’t see each other’s partial work), Durability (committed data survives crashes).',
        'Anomalies isolation prevents: dirty read (seeing uncommitted data), non-repeatable read (the same row reads differently twice), phantom read (a repeated query returns new rows), and lost update or write skew.',
        'Levels from weakest to strongest: Read Uncommitted, Read Committed (PostgreSQL’s default), Repeatable Read (MySQL InnoDB’s default), Serializable. Stronger levels prevent more anomalies but cause more blocking or retries.',
        'Practical patterns: keep transactions short, never wait on a network call inside one, lock rows you are about to change (SELECT … FOR UPDATE), and at Serializable be ready to retry on serialisation failures.',
        'Deadlocks happen when transactions lock rows in different orders; lock in a consistent order and retry when the database reports a deadlock.',
      ],
    },
    {
      id: 'db-n-plus-one',
      kind: 'Bottleneck',
      title: 'The N+1 query problem and ORM pitfalls',
      notes: [
        'N+1: one query loads a list (N posts), then one more query per item loads related data (each post’s author), so N+1 queries instead of 1 or 2. Fine with 10 rows, painful with 1,000.',
        'Fixes: eager loading (Laravel with(), Sequelize include, Prisma include, Django select_related or prefetch_related), a join, or batching ids into one WHERE id IN (…) query. In GraphQL, DataLoader batches per request.',
        'Spot it with query logs and counts per request, APM traces, or tools like Laravel Debugbar and the Django Debug Toolbar.',
        'Other ORM pitfalls: selecting every column when you need two, loading whole tables into memory instead of paginating, hidden queries inside loops or getters, and missing indexes on foreign keys.',
      ],
    },
    {
      id: 'db-redis-use-cases',
      kind: 'Concept',
      title: 'Redis use cases',
      notes: [
        'Redis is an in-memory data store with rich types (strings, hashes, lists, sets, sorted sets, streams) and very fast operations.',
        'Common uses: caching database results and pages, session storage shared across servers, rate limiting with atomic counters and expiry, job queues (BullMQ), pub/sub messaging, leaderboards with sorted sets, distributed locks, and real-time counters.',
        'Every key can have a TTL; when memory is full an eviction policy (e.g. allkeys-lru) decides what to drop.',
        'Durability is optional: RDB snapshots or AOF logs. Treat it as a cache or fast secondary store unless persistence is configured for your use case.',
        'Watch-outs: big keys and blocking commands (KEYS * on production; use SCAN), memory growth from keys without TTLs, and needing replication or a managed service for high availability.',
      ],
    },
    {
      id: 'db-zero-downtime-migrations',
      kind: 'Concern',
      title: 'Migrations without downtime',
      notes: [
        'During a deploy the old and new code run at the same time, so every schema change must work with both versions.',
        'Expand and contract: add new columns or tables first (nullable or with a default), deploy code that writes to both old and new, backfill existing rows in small batches, switch reads to the new structure, then drop the old one in a later release.',
        'Renaming a column is done as add new, copy, switch, drop old, never a direct rename while the old code still reads it.',
        'Big tables: some changes lock the table (rewriting columns, adding non-concurrent indexes). Use online options (CREATE INDEX CONCURRENTLY in PostgreSQL, online DDL or tools like gh-ost in MySQL) and test timings on production-sized data.',
        'Keep migrations versioned in the repo, reversible where possible, and take a backup before risky changes.',
      ],
    },
  ],
}

export default databases
