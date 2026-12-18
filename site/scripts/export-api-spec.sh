#!/usr/bin/env bash
# Exports the REST API spec and the permission actions of a trustdeck-backend
# checkout into api/. Run it from the site folder. Needs Java 21, Maven, curl and Node.
#
# Usage: bash scripts/export-api-spec.sh <path to trustdeck-backend>

# Stop at the first command that fails.
set -euo pipefail

site=$PWD
backend=$(realpath "$1")
log="$backend/target/export-api-spec.log"
download="$backend/target/openapi.json"

# A port other than the backend's usual 8080, so that a TrustDeck backend that
# is already running cannot answer instead of the one started here.
port=18080
if curl --silent --output /dev/null "http://localhost:$port"; then
  echo "Port $port is in use. Stop the program that uses it and try again." >&2
  exit 1
fi

cd "$backend"

# Build the backend. The generated database code (jOOQ) is committed,
# so the build needs no database.
mvn --batch-mode --quiet package -DskipTests -Djooq.skip=true

# Load the example settings as environment variables for the backend.
# "set -a" exports every variable that is set until "set +a".
set -a
source trustdeck.env.example
set +a

# Database and Keycloak are not needed: point them to an address where nothing
# answers. The backend still starts far enough to serve its spec.
export KEYCLOAK_SERVER_URI=http://127.0.0.1:9
export KEYCLOAK_HOSTNAME=http://127.0.0.1:9
export DATABASE_TRUSTDECK_HOST=127.0.0.1
export HTTP_PROXY= HTTPS_PROXY= NO_PROXY=

# Start the backend in the background, with a spec of the /api endpoints only.
java -jar target/trustdeck-*.jar \
  --server.port=$port \
  --springdoc.paths-to-match='/api/**' \
  > "$log" 2>&1 &
backend_pid=$!

# When this script ends, also if a step fails: stop the backend, and after a
# failure show the end of its log. The backend may have stopped already, so a
# failing kill is ignored.
finish() {
  status=$?
  kill "$backend_pid" 2>/dev/null || true
  if [ "$status" -ne 0 ]; then
    echo "Export failed. Last lines of the backend log ($log):" >&2
    tail -n 50 "$log" >&2
  fi
}
trap finish EXIT

# Wait up to a minute for the backend, then download the spec.
curl --silent --fail --retry 30 --retry-connrefused --retry-delay 2 \
  --output "$download" \
  "http://localhost:$port/v3/api-docs"

# Check the download and only then replace api/openapi.json, so a failed run
# keeps the old spec.
cd "$site"
node scripts/save-spec.mjs "$download"
node scripts/extract-actions.mjs "$backend/src/main/resources/application.yml"

echo "Updated api/openapi.json and api/actions.json. Run 'npm run api-spec' to check api-docs/."
