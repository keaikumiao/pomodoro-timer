#!/bin/bash
# ──────────────────────────────────────
#  🍅 Pomodoro Timer Launcher
# ──────────────────────────────────────

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

# Try Chrome app mode first (best desktop experience)
if command -v google-chrome &> /dev/null; then
  google-chrome --app="file://${SCRIPT_DIR}/index.html" &
elif [ -d "/Applications/Google Chrome.app" ]; then
  open -a "Google Chrome" --args --app="file://${SCRIPT_DIR}/index.html"
elif command -v microsoft-edge &> /dev/null; then
  microsoft-edge --app="file://${SCRIPT_DIR}/index.html" &
elif [ -d "/Applications/Microsoft Edge.app" ]; then
  open -a "Microsoft Edge" --args --app="file://${SCRIPT_DIR}/index.html"
else
  # Fallback: open in default browser
  open "${SCRIPT_DIR}/index.html"
fi
