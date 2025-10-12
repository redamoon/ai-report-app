#!/usr/bin/env bash
set -e
ROOT_DIR=$(cd $(dirname $0)/.. && pwd)
OUTPUT="$ROOT_DIR/ai-report-app.zip"

if [ -f "$OUTPUT" ]; then
  rm "$OUTPUT"
fi

zip -r "$OUTPUT" \
  "$ROOT_DIR/apps" \
  "$ROOT_DIR/services" \
  "$ROOT_DIR/scripts" \
  "$ROOT_DIR/docker-compose.yml" \
  "$ROOT_DIR/package.json" \
  "$ROOT_DIR/pnpm-workspace.yaml" \
  "$ROOT_DIR/README.md"

echo "✅ Created archive: $OUTPUT"

