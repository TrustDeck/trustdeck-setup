---
summary: Delete an entity type
permissions: [project type:delete]
responses:
  204: The entity type is deleted.
  404: The entity type does not exist in the project.
  410: The project has ended.
  422: Entities of this type exist, or deleting failed.
---
This is only possible while no entity of this type exists. Afterwards the entity
type is no longer found or listed, and all permissions on it are removed.
