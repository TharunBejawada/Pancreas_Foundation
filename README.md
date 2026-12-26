# Pancreas Foundation India

Monorepo for the public website and (from Phase 2) the admin area.

| Path | What it is |
| --- | --- |
| `apps/web` | Next.js app: public pages and API routes |
| `packages/shared` | Validation rules used by both forms and APIs |
| `infra/dynamodb.yml` | CloudFormation: DynamoDB table and the Amplify compute role |
| `amplify.yml` | Amplify Hosting build settings |

## Run locally

Needs Node 20.9+ and pnpm (`corepack enable`).

```bash
pnpm install
```

```bash
cp .env.example apps/web/.env.local
```

```bash
pnpm dev
```

The pages work without AWS. Saving the contact and newsletter forms needs a DynamoDB table
(your AWS credentials and the `dev` stack below, or DynamoDB Local).

## Checks

```bash
pnpm typecheck && pnpm test && pnpm build
```

## Deploy on AWS (Mumbai, ap-south-1)

1. Create the table and role (once):

```bash
aws cloudformation deploy --region ap-south-1 --stack-name pancreas-prod --template-file infra/dynamodb.yml --parameter-overrides Stage=prod --capabilities CAPABILITY_NAMED_IAM
```

2. In the Amplify console choose **Create new app**, connect this GitHub repository and branch,
   tick **My app is a monorepo** and enter `apps/web`.
3. Add environment variables:

| Name | Value |
| --- | --- |
| `AMPLIFY_MONOREPO_APP_ROOT` | `apps/web` |
| `SUBMISSIONS_TABLE` | `pancreas-submissions-prod` |
| `APP_AWS_REGION` | `ap-south-1` |
| `NEXT_PUBLIC_SITE_URL` | the site address, e.g. `https://main.xxxx.amplifyapp.com` |

4. Under **App settings → IAM roles → Compute role**, select `pancreas-amplify-compute-prod`.
5. Deploy.

Do not put secrets in Amplify environment variables: the build copies the server settings
into the deployment bundle.

## Before going live

- Replace placeholder names, phone number, address, stories and updates.
- Write the privacy, consent and medical disclaimer pages: the forms collect personal data.
- Optional, and paid: AWS WAF rate limiting. The built-in limit is per server instance only.
- Set an AWS Budgets alert so unexpected charges are noticed early.
