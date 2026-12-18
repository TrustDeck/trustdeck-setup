---
summary: Grant entity type permissions
permissions: [entity-type entity-type:manage-permissions]
responses:
  201: The permissions were created. The response lists them in the order of the request.
  200: All permissions already existed.
  206: Some permissions could not be created.
  400: The request contains no valid entry.
  403: You may not grant any of the permissions.
---
The request is a list. Each entry contains `subjectId` (the same as `userId`),
`resourceType` `ENTITY_TYPE` and `action`. `validFrom` and `validTo` are
optional. Without them a permission is valid for 10 years.

You can only grant actions you hold yourself on the entity type. An entry you may not grant
is skipped and appears as `null` in the response. Entries for another user,
another resource type, an action of another level or a `decision` other than
`ALLOW` are skipped as well.
