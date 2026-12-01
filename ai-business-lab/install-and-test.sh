#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
# Requires network, Node.js and a compatible agent. Review external skill source first.
npx --yes skills add https://github.com/coreyhaines31/marketingskills --skill customer-research competitor-profiling offers copywriting site-architecture cro seo-audit analytics --yes
npx --yes skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines --yes
npm install --no-save --package-lock=false playwright @axe-core/playwright lighthouse
npx playwright install chromium
node browser-test.mjs
# Optional Lighthouse against a verified public URL:
# npx lighthouse https://vichepaev22.github.io/continuum-motion-atlas/ai-business-lab/ --output html --output-path ./lighthouse-report.html
