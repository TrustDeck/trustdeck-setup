---
summary: Get the domain permissions of a user
permissions: [domain domain:manage-permissions]
responses:
  200: The permissions of the user on the domain.
  404: The user has no domain permissions on the domain.
---
Returns the permissions of the user `userId` on the domain, with their validity.
