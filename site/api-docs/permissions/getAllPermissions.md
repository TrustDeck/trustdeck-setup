---
summary: List all available permissions
responses:
  200: All actions with their `resourceType`.
  400: The scope is unknown.
---
Every signed-in user can call this endpoint. It lists every action that can be
granted. `scope` limits the list to `GLOBAL`, `PROJECT`, `DOMAIN` or
`ENTITY_TYPE`.
