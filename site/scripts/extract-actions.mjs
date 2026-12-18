// Copies the permission actions from the backend's application.yml to api/actions.json,
// so that build-api-spec.mjs can check the permissions in api-docs/ without the backend.
//
// Usage: node scripts/extract-actions.mjs <path to application.yml>
import { readFileSync, writeFileSync } from 'node:fs';
import { parse } from 'yaml';

const applicationYml = process.argv[2];
const config = parse(readFileSync(applicationYml, 'utf8'));
const actions = config?.app?.permissions;

// Each scope (project, domain, ...) needs a list of actions. Otherwise stop
// without writing api/actions.json, e.g. when the backend renamed the setting.
const lists = Object.values(actions ?? {});
if (lists.length === 0 || !lists.every((list) => Array.isArray(list))) {
  console.error(`ERROR: ${applicationYml} has no lists of actions under app.permissions`);
  process.exit(1);
}

writeFileSync('api/actions.json', JSON.stringify(actions, null, 2) + '\n');
