---
summary: Search the entity types of a project
permissions: [project type:search]
responses:
  200: The matching entity types, possibly an empty list.
  410: The project has ended.
---
Searches the entity types of the project by `query`. Deleted entity types are
not listed.
