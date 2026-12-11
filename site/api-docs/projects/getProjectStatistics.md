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

The numbers of entities and pseudonyms come from counters that the database
updates on every change. They are exact without scanning large tables. Deleted
entities and entities of entity types the project does not own, for example of
a base type, are not counted.
