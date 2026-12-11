---
summary: Get an entity type
permissions: [project type:read]
responses:
  200: The entity type.
  404: The entity type does not exist in the project, or it was deleted.
  410: The project has ended.
---
Returns the entity type with its type definition.
