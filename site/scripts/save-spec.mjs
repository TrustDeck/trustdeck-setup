// Checks a spec downloaded from the backend and saves it as api/openapi.json.
// Called by export-api-spec.sh.
//
// Usage: node scripts/save-spec.mjs <downloaded spec>
import { readFileSync, writeFileSync } from 'node:fs';

const file = process.argv[2];

let spec;
try {
  spec = JSON.parse(readFileSync(file, 'utf8'));
} catch (error) {
  fail(`${file} is not valid JSON (download incomplete?): ${error.message}`);
}
if (!spec.paths || Object.keys(spec.paths).length === 0) {
  fail(`${file} has no endpoints in "paths".`);
}

// springdoc adds the address it was called at, e.g. http://localhost:18080.
// That belongs to the export, not to the API.
delete spec.servers;

// springdoc lists the properties of the JsonNode schema in a different order on
// every run. Sorting them keeps the file unchanged as long as the API is.
// Remove once the backend describes JsonNode fields as plain objects.
const jsonNode = spec.components?.schemas?.JsonNode;
if (jsonNode?.properties) {
  jsonNode.properties = Object.fromEntries(
    Object.entries(jsonNode.properties).sort(([a], [b]) => a.localeCompare(b)),
  );
}

writeFileSync('api/openapi.json', JSON.stringify(spec, null, 2) + '\n');

function fail(message) {
  console.error(`ERROR: ${message}`);
  process.exit(1);
}
