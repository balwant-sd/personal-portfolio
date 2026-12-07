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
  ],
}

export default databases
