#!/usr/bin/env bash
# Lighthouse (mobile) on every page. Usage: tests/lighthouse.sh http://localhost:4322
BASE=${1:-http://localhost:4322}
CH=$(find ~/.cache/ms-playwright -name chrome -path "*chromium-*" -type f | head -1)
OUT=${TMPDIR:-/tmp}/lh-rd; mkdir -p "$OUT"
for u in "" marine/ build/ our-work/ about/ contact/ privacy/; do
  CHROME_PATH=$CH npx -y lighthouse "$BASE/$u" --only-categories=performance,accessibility,best-practices,seo --chrome-flags="--headless=new --no-sandbox" --output=json --output-path="$OUT/page.json" --quiet >/dev/null 2>&1
  node -e 'const r=require(process.argv[1]);const c=Object.entries(r.categories).map(([k,v])=>k.slice(0,4)+":"+Math.round(v.score*100)).join(" ");console.log(process.argv[2].padEnd(12),c,"LCP",r.audits["largest-contentful-paint"].displayValue,"CLS",r.audits["cumulative-layout-shift"].displayValue,"TBT",r.audits["total-blocking-time"].displayValue)' "$OUT/page.json" "/${u}"
done
