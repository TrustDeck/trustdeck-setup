---
summary: Search users
responses:
  200: The matching users, possibly an empty list.
  206: More than 20 users match. The first 20 are returned.
  403: You do not manage permissions on any resource.
---
Searches the users in Keycloak by `query`, including service accounts. You need
a `manage-permissions` action on at least one resource, for example
`project:manage-permissions` on a project.

For each user, the response shows their permissions on the resources you manage.
