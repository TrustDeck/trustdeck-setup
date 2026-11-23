---
summary: Remove entity type permissions of a user
permissions: [entity-type entity-type:manage-permissions]
responses:
  204: The permissions were removed.
  200: The request contains no valid entry. Nothing was removed.
  206: Some permissions could not be removed, for example because the user does not have them.
  403: You may not remove any of the permissions.
---
The request is a list. Each entry contains `subjectId` (the same as `userId`), `resourceType` `ENTITY_TYPE`, `entityTypeName` and `action`.

You can only remove actions you hold yourself on the entity type.
