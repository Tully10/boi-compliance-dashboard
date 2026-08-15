#!/bin/bash
# deploy.sh — Deploy boi-compliance-dashboard to Vercel production
# Called by GitHub Actions on push to main.
# Required env vars (set as GitHub repository secrets):
#   VERCEL_TOKEN       — Vercel auth token
#   VERCEL_ORG_ID      — Vercel org/team ID (auto-read by Vercel CLI)
#   VERCEL_PROJECT_ID  — Vercel project ID   (auto-read by Vercel CLI)
# Optional env vars (passed through to the build):
#   NEXT_PUBLIC_STRIPE_LINK_STARTER
#   NEXT_PUBLIC_STRIPE_LINK_PRO
#   NEXT_PUBLIC_STRIPE_LINK_TEAM
set -euo pipefail

echo "==> Installing Vercel CLI"
npm install --global vercel@latest --quiet

echo "==> Deploying to Vercel (production)"
vercel deploy --prod --yes --token "$VERCEL_TOKEN"

echo "==> Deploy complete"
