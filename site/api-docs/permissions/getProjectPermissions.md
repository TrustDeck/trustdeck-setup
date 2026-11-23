---
summary: Get the project permissions of a user
permissions: [project project:manage-permissions]
responses:
  200: The permissions of the user on the project.
  404: The user has no project permissions on the project.
---
Returns the permissions of the user `userId` on the project, with their validity.
