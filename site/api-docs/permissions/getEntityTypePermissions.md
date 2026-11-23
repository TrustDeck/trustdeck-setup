---
summary: Get the entity type permissions of a user
permissions: [entity-type entity-type:manage-permissions]
responses:
  200: The permissions of the user on the entity type.
  404: The user has no entity type permissions on the entity type.
---
Returns the permissions of the user `userId` on the entity type, with their validity.
