#!/bin/bash
# Weekly Grant Hunter scan
# Runs via launchd plist or cron: 0 9 * * 1 (every Monday at 9am)
#
# Usage: ./scripts/weekly-scan.sh
# Requires: claude CLI, pinchtab running

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"
LOG_FILE="$PROJECT_DIR/scan.log"

echo "$(date): Starting weekly grant scan..." >> "$LOG_FILE"

# Run the grant-hunter skill via claude CLI
claude -p "/grant-hunter full scan — update the data file at $PROJECT_DIR/src/data/opportunities.ts with fresh results. Remove any expired opportunities and add new ones found. Keep the same TypeScript interface. Only include tech grants and hackathons (no crypto — those go in crypto-grants project)." 2>> "$LOG_FILE"

echo "$(date): Scan complete." >> "$LOG_FILE"
