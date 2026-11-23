---
summary: Search entities
permissions: [entity-type entity:search]
responses:
  200: The matching entities, possibly an empty list.
  206: More than 20 entities match. The first 20 are returned.
  410: The project has ended.
---
Searches the entities of this type by `query`. The query may contain several
words.
