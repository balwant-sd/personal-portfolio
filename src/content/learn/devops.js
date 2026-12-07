// DevOps (CI/CD and Docker left out on purpose)
const devops = {
  name: 'DevOps',
  items: [
    {
      id: 'devops-deployment-strategies',
      kind: 'Concept',
      title: 'Deployment strategies',
      notes: [
        'Rolling: replace instances a few at a time. No extra infrastructure, but old and new versions run side by side for a while, so they must be compatible.',
        'Blue-green: run the new version (green) next to the old one (blue), test it, then switch all traffic at once. Rollback is just switching back; costs double the infrastructure during the release.',
        'Canary: send a small share of traffic (say 5%) to the new version, watch error rates and latency, and increase gradually. Catches problems with real traffic while limiting the blast radius.',
        'Feature flags separate deploying code from releasing a feature: ship it switched off, turn it on for some users, and turn it off instantly without a redeploy.',
        'Zero-downtime database changes use expand and contract: add the new column or table (expand), deploy code that writes to both and reads the new one, backfill, then remove the old one in a later release (contract). Never rename or drop something the running version still uses.',
      ],
    },
    {
      id: 'devops-cloud-basics',
      kind: 'Concept',
      title: 'Cloud basics: AWS core services and managed hosting',
      notes: [
        'Compute: EC2 (virtual machines you manage), ECS or EKS (containers), Lambda (serverless functions billed per request, with cold starts and execution limits).',
        'Storage and data: S3 (object storage for files and static sites; serve private files through presigned URLs), RDS or Aurora (managed relational databases with backups and replicas), DynamoDB (managed key-value), ElastiCache (Redis).',
        'Networking and delivery: VPC with public and private subnets, security groups as firewalls, load balancers (ALB), Route 53 for DNS, CloudFront as the CDN.',
        'Security: IAM users, roles and policies with least privilege; services use roles instead of hard-coded keys.',
        'Managed platforms (Vercel, Netlify) handle builds, CDN, previews and serverless functions for frontend and full-stack apps, trading control for speed; they suit Next.js and static sites well.',
        'Secrets and config: keep them in environment variables or a secrets manager (AWS Secrets Manager, Parameter Store), never in the repository; use separate values per environment.',
      ],
    },
    {
      id: 'devops-observability',
      kind: 'Concept',
      title: 'Observability: logs, metrics, traces, alerting, incidents',
      notes: [
        'Three signals: logs (what happened, as structured JSON with a request id), metrics (numbers over time: request rate, error rate, latency percentiles, CPU, queue depth) and traces (one request’s path across services, with timing for each step).',
        'Useful frameworks: RED for services (Rate, Errors, Duration) and USE for resources (Utilisation, Saturation, Errors). OpenTelemetry is the standard way to emit all three signals.',
        'Alert on symptoms users feel (error rate, p95/p99 latency, failed checkouts), not on every CPU spike; route alerts to someone who can act, and keep them rare enough that people don’t start ignoring them. SLOs give a target and an error budget.',
        'Incident handling: acknowledge, assess impact, mitigate first (roll back, disable a flag, scale up) before finding the root cause, and keep stakeholders updated.',
        'Afterwards, a blameless postmortem: timeline, impact, root cause, what went well, and concrete follow-up actions with owners.',
      ],
    },
  ],
}

export default devops
