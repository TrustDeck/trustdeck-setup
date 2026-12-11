---
summary: Find matching entities
permissions: [entity-type entity:record-linkage]
responses:
  200: The candidate entities.
  204: No matching entity was found.
  400: "`data` is missing or does not match the type definition."
  410: The project has ended.
  422: The search failed.
---
Checks whether entities similar to `data` exist, without creating anything.
Differences in upper and lower case and surrounding spaces are ignored.

Each candidate contains `entity`, `score`, `normalizedScore`, `matchedOn` and
`candidateStatus`. Which attributes are compared is set in the type definition
of the entity type (`linkage` per attribute and `recordLinkage`).
