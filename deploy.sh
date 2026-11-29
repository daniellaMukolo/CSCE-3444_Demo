#!/usr/bin/env bash
# AI ASSISTANCE: Drafted with Claude (Anthropic) and reviewed by Bobby Hughes.
# Builds and runs the PUBLISHED app on Replit (the Publish button; see .replit [deployment]).
# The Run button still uses start.sh for development.
#   bash deploy.sh build   installs packages and builds the React pages (once per publish)
#   bash deploy.sh run     creates fresh demo data and starts ONE server for the pages and the API
set -e
cd "$(dirname "$0")"
ROOT="$(pwd)"
DIST="$ROOT/wellness_frontend/artifacts/student-wellness-planner/dist/public"

install_python() {
  # Replit blocks the plain install ("externally-managed-environment"), so its error is hidden
  # and the second form installs into the workspace instead.
  python3 -c "import flask, waitress" 2>/dev/null \
    || python3 -m pip install -q -r wellness_planner/requirements.txt 2>/dev/null \
    || python3 -m pip install -q --user --break-system-packages -r wellness_planner/requirements.txt
}

case "$1" in
  build)
    install_python
    cd "$ROOT/wellness_frontend"
    # Only the planner and what it uses; the unused Replit api-server needs a package Replit blocks.
    npx --yes pnpm@10.18.3 install --frozen-lockfile --filter "@workspace/student-wellness-planner..."
    cd artifacts/student-wellness-planner
    # vite.config.ts requires PORT and BASE_PATH even for a build.
    PORT=5173 BASE_PATH=/ NODE_ENV=production npx --yes pnpm@10.18.3 run build
    ;;
  run)
    install_python
    if [ ! -f "$DIST/index.html" ]; then
      echo "The front end isn't built yet. Run: bash deploy.sh build" >&2
      exit 1
    fi
    cd "$ROOT/wellness_planner"
    # A published server can restart at any time and doesn't keep its files, so every start
    # creates a fresh database with the demo student's 14 days ending yesterday.
    python3 -m flask --app wellness init-db
    python3 -m flask --app wellness seed-demo
    # One random secret for this server's login cookies (Replit Secrets can set SECRET_KEY instead).
    export SECRET_KEY="${SECRET_KEY:-$(python3 -c 'import secrets; print(secrets.token_hex(32))')}"
    export FRONTEND_DIST="$DIST"
    echo "== Serving the app on port ${PORT:-5173}"
    # waitress: one process with several threads, so every request shares the same secret and database.
    exec python3 -m waitress --listen="0.0.0.0:${PORT:-5173}" --threads=8 --call wellness:create_app
    ;;
  *)
    echo "Usage: bash deploy.sh build | run" >&2
    exit 1
    ;;
esac
