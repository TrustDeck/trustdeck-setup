# TrustDeck documentation site

Source of https://trustdeck.github.io/trustdeck-setup/, built with
[Astro Starlight](https://starlight.astro.build/) and
[starlight-openapi](https://github.com/HiDeoo/starlight-openapi).

## Run locally

Needs Node 22.23.4 or newer.

```bash
npm ci
npm run dev        # http://localhost:4321/trustdeck-setup/
npm run build      # static site in dist/
```

`dev` and `build` first run `npm run api-spec`, which builds the API reference
input (see below). Restart `npm run dev` after changing `api/` or `api-docs/`.
`dev` starts the site even if the check finds problems. `build` stops at them.

## Where things are

| Path | Content |
|---|---|
| `src/content/docs/` | Pages, one Markdown file each. The URL follows the file path. |
| `sidebar.mjs` | Sidebars of the Developer Docs and the User Docs |
| `api/openapi.json` | REST API spec exported from the backend, not edited by hand |
| `api/actions.json` | Permission actions from the backend's `application.yml` |
| `api-docs/` | Descriptions of the REST endpoints |
| `src/components/`, `src/styles/` | Changes to Starlight's layout and look |

## Describing an endpoint

The backend's spec has no descriptions, so they live in `api-docs/`: one file
per endpoint, named after its `operationId` (also the last part of its URL in
the API reference). The folder is the sidebar group: `entity-types/` becomes
"Entity types". `api-docs/_api.md` sets the order and descriptions of the groups.

```markdown
---
summary: Create a pseudonym
permissions: [domain pseudonym:create]
responses:
  201: Created.
  507: The domain is full. Random generation only produced pseudonyms that already exist.
---
What the endpoint does, in a few sentences of Markdown.
```

- `permissions`: `<scope> <action>`, with the scope `global`, `project`,
  `domain` or `entity-type`. Endpoints without a token get `public: true` instead.
- `responses`: only status codes that mean something specific for this
  endpoint. Codes all endpoints share are explained on
  `src/content/docs/rest-api/errors.md`.
- `examples` (optional): curl examples that replace the generated ones, as a
  list of `label` and `code`. See `api-docs/pseudonyms/searchPseudonymsPage.md`.

`npm run api-spec` fails when an endpoint has no file, a file has no endpoint
(renamed or removed), a file has no front matter, a folder is not a group in
`api-docs/_api.md`, or a permission is not in `api/actions.json`.
`npm run api-spec -- --strict` also lists the endpoints that are not described yet.

## Updating the API spec

After a backend release, run the workflow **Update API spec** (Actions tab) with
the tag of the new version, e.g. `vX.Y.Z`. The backend can also start it with a
`repository_dispatch` event of type `backend-release` and the tag in
`client_payload.ref`. The workflow exports the spec of that version and opens a
pull request if `api/` changed. Its docs build only starts after **Approve
workflows to run** in the pull request. If the build fails, fix `api-docs/` there.

Locally, with Java 21, Maven, curl and Node:

```bash
bash scripts/export-api-spec.sh <path to a trustdeck-backend checkout>
```

The script builds and starts the backend on port 18080, so that port must be
free. If the backend does not start, the script shows the end of its log.
`api/openapi.json` is only replaced by a complete download.

Then commit the changes in `api/` and add or rename files in `api-docs/` where
`npm run api-spec` fails.
