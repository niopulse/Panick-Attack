#!/usr/bin/env bash
set -e

PORT="${1:-8000}"

echo "Server avviato su http://localhost:${PORT}"
python3 -m http.server "$PORT"
