---
summary: Get an entity
permissions: [entity-type entity:read]
responses:
  200: The entity.
  404: No entity has this TrustDeck ID, or it was deleted.
  410: The project has ended.
---
Returns the entity with the given TrustDeck ID and its `data`.
