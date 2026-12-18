// Builds api/openapi.documented.json: the backend's spec (api/openapi.json) plus the
// texts in api-docs/. Run by `npm run dev` and `npm run build`; the file format is
// described in README.md. With --strict it also fails while endpoints are undescribed.
// With --warn-only it reports problems but does not fail (used by `npm run dev`).
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { parse } from 'yaml';

const SCOPE_TEXT = { global: '', project: ' on the project', domain: ' on the domain', 'entity-type': ' on the entity type' };

const spec = readJson('api/openapi.json');
const actions = readJson('api/actions.json');
const api = readMarkdown('api-docs/_api.md');
const pages = readEndpointPages('api-docs');
const operations = operationsById(spec);

const problems = findProblems(operations, pages, actions, api);

addApiInfo(spec, api);
describeJsonNodeAsObject(spec);
for (const page of pages) {
  if (operations.has(page.operationId)) addPageToOperation(operations.get(page.operationId).operation, page);
}
writeFileSync('api/openapi.documented.json', JSON.stringify(spec, null, 2));

report(operations, pages, problems);

// ---------- Reading ----------

function readJson(file) {
  return JSON.parse(readFileSync(file, 'utf8'));
}

// A page starts with YAML front matter between two '---' lines, followed by Markdown.
function readMarkdown(file) {
  const text = readFileSync(file, 'utf8');
  const end = text.indexOf('\n---', 3);
  if (!text.startsWith('---') || end === -1) {
    throw new Error(`${file} must start with front matter between two '---' lines`);
  }
  return { meta: parse(text.slice(3, end)) ?? {}, body: text.slice(end + 4).trim() };
}

// Each file api-docs/<group folder>/<operationId>.md describes one endpoint.
function readEndpointPages(dir) {
  const pages = [];
  for (const folder of readdirSync(dir, { withFileTypes: true })) {
    if (!folder.isDirectory()) continue;
    for (const name of readdirSync(`${dir}/${folder.name}`)) {
      const file = `${dir}/${folder.name}/${name}`;
      const { meta, body } = readMarkdown(file);
      pages.push({ file, operationId: name.replace(/\.md$/, ''), group: groupName(folder.name), meta, body });
    }
  }
  return pages;
}

// The folder is the group name in lower case with dashes: entity-types -> "Entity types".
function groupName(folder) {
  const words = folder.replaceAll('-', ' ');
  return words[0].toUpperCase() + words.slice(1);
}

// springdoc's spec has only HTTP methods below each path.
function operationsById(spec) {
  const operations = new Map();
  for (const [path, methods] of Object.entries(spec.paths)) {
    for (const [method, operation] of Object.entries(methods)) {
      operations.set(operation.operationId, { method: method.toUpperCase(), path, operation });
    }
  }
  return operations;
}

// ---------- Checking (changes nothing) ----------

// Finds what an update of the backend can break: endpoints without a file,
// files whose endpoint is gone, and permissions that no longer exist. Also
// folders that are no group in _api.md.
function findProblems(operations, pages, actions, api) {
  const problems = [];
  const documented = new Set(pages.map((page) => page.operationId));
  const groups = new Set(api.meta.tags.map((tag) => tag.name));

  for (const [operationId, { method, path }] of operations) {
    if (!documented.has(operationId)) {
      problems.push(`No file for ${method} ${path}. Create api-docs/<group>/${operationId}.md`);
    }
  }
  for (const page of pages) {
    if (!operations.has(page.operationId)) {
      problems.push(`${page.file}: the spec has no operation '${page.operationId}' (renamed or removed?)`);
    }
    if (!groups.has(page.group)) {
      problems.push(`${page.file}: the folder is no group in api-docs/_api.md`);
    }
    for (const permission of page.meta.permissions ?? []) {
      const [scope, action] = permission.split(' ');
      if (!actions[scope]?.includes(action)) {
        problems.push(`${page.file}: '${permission}' is not a permission in api/actions.json`);
      }
    }
  }
  return problems;
}

// ---------- Writing into the spec ----------

// Title, intro and groups come from api-docs/_api.md. All endpoints need a bearer token.
function addApiInfo(spec, api) {
  spec.info.title = api.meta.title;
  spec.info.description = api.body;
  spec.tags = api.meta.tags;
  spec.security = [{ bearerAuth: [] }];
  spec.components.securitySchemes = {
    bearerAuth: {
      type: 'http',
      scheme: 'bearer',
      bearerFormat: 'JWT',
      description: 'Access token from the Keycloak realm of your TrustDeck instance.',
    },
  };
}

// Fields of type JsonNode (an entity's data, a type definition) hold any JSON.
// springdoc describes them with an empty schema, so the reference shows no type
// and string examples. Show a plain object. Remove once the backend describes
// these fields itself.
function describeJsonNodeAsObject(spec) {
  const schemas = spec.components?.schemas ?? {};
  if (schemas.JsonNode) schemas.JsonNode = { type: 'object' };
}

function addPageToOperation(operation, page) {
  const { summary, permissions = [], public: isPublic, responses, examples } = page.meta;

  operation.tags = [page.group]; // replaces springdoc's controller name
  operation.summary = summary;

  const description = [];
  if (isPublic) {
    operation.security = [];
    description.push('**No token needed.**');
  }
  if (permissions.length > 0) {
    const list = permissions.map((permission) => {
      const [scope, action] = permission.split(' ');
      return `\`${action}\`${SCOPE_TEXT[scope]}`;
    });
    description.push(`**${permissions.length === 1 ? 'Permission' : 'Permissions'}:** ${list.join(', ')}`);
  }
  if (page.body) description.push(page.body);
  operation.description = description.join('\n\n');

  // Replaces springdoc's generic "200 OK" with the documented status codes. A code
  // springdoc also describes keeps its response schema; only the text is replaced.
  if (responses) {
    const generated = operation.responses ?? {};
    operation.responses = {};
    for (const [code, text] of Object.entries(responses)) {
      operation.responses[code] = { ...generated[code], description: text };
    }
  }

  // Replaces the generated request examples, e.g. where they combine parameters wrongly.
  if (examples) {
    operation['x-codeSamples'] = examples.map((example) => ({ lang: 'bash', label: example.label, source: example.code }));
  }
}

// ---------- Report ----------

function report(operations, pages, problems) {
  const current = pages.filter((page) => operations.has(page.operationId));
  const undescribed = current.filter((page) => !page.body);
  console.log(`API docs: ${current.length - undescribed.length} of ${operations.size} endpoints described`);

  if (process.argv.includes('--strict')) {
    for (const page of undescribed) console.log(`  todo: ${page.file}`);
    if (undescribed.length > 0) problems.push(`${undescribed.length} endpoints are not described yet`);
  }
  for (const problem of problems) console.error(`ERROR: ${problem}`);
  process.exitCode = problems.length > 0 && !process.argv.includes('--warn-only') ? 1 : 0;
}
