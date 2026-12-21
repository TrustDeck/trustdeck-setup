---
summary: Delete an entity
permissions: [entity-type entity:delete]
responses:
  204: The entity is deleted.
  400: The TrustDeck ID is not a valid UUID.
  404: No entity has this TrustDeck ID, or it was already deleted.
  410: The project has ended.
  422: Deleting failed.
---
Afterwards the entity is no longer found. It cannot be restored through the API.
