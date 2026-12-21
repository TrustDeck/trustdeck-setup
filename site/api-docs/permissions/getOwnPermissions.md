---
summary: List your own permissions
responses:
  200: Your permissions, possibly an empty list.
---
Every signed-in user can call this endpoint. It returns the permissions that are
currently valid for you. Expired permissions are not listed.

Each entry has `resourceType`, `action` and, except for global permissions,
`resourceName`. For entity types, `projectAbbreviation` names the project.
