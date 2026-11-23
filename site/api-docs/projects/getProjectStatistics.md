---
summary: Get project statistics
permissions: [project project:statistics]
responses:
  200: The statistics of the project.
  500: Collecting the statistics failed.
---
Returns the project's dates and remaining validity, the number of its domains
and entity types, and the number of entities and pseudonyms, also per entity
type and per domain.

Entities and pseudonyms are only counted with `exact=true`, because that scans
large tables. Otherwise their counts are `null`.
