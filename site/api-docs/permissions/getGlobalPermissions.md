---
summary: Get the global permissions of a user
permissions: [global global:manage-permissions]
responses:
  200: The permissions of the user.
  404: The user has no global permissions.
---
Returns the permissions of the user `userId`, with their validity.
