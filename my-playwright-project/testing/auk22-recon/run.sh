#!/bin/bash
# usage: run.sh "<project>" <a|b>   (a = TC-01..07, b = TC-08..14)
P="$1"; G="$2"; SLUG=$(echo "$P" | tr 'A-Z ' 'a-z-' | tr -cd 'a-z0-9-')
if [ "$G" = a ]; then PAT="TC-0[1-7] "; else PAT="TC-0[89] |TC-1[0-4] "; fi
npx playwright test -c auk22.config.js --project="$P" -g "$PAT" 2>&1 | grep -E "✓|✘|-  |passed|failed|skipped" | sed 's/testing.auk22-buy-card-higher.spec.js:[0-9]*:1 › //' | cut -c1-150
cp qa-knowledge-base/auk/auk22-results/results.json "qa-knowledge-base/auk/auk22-results/$SLUG-$G.json"
