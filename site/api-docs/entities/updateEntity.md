---
summary: Update an entity
permissions: [entity-type entity:update]
responses:
  200: The updated entity.
  400: The request contains nothing to update, or `data` does not match the type definition.
  404: No entity has this TrustDeck ID, or it was deleted.
  410: The project has ended.
  422: The update failed.
---
`data` replaces the data of the entity completely and must match the type
definition. A deleted entity cannot be updated.
