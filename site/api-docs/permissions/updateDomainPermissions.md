---
summary: Replace the domain permissions of a user
permissions: [domain domain:manage-permissions]
responses:
  200: "The permissions were replaced. The response lists the `added` and `removed` actions."
  403: "You may not grant one of the added actions. Nothing was changed. The response lists it in `rejected`."
---
Sets the actions of the user `userId` on the domain to exactly the actions in the list.
Each entry contains `subjectId` (the same as `userId`), `resourceType` `DOMAIN`, `domainName` and `action`.

Every entry must contain `domainName`. An entry without it is ignored,
so the user loses that action.

You can only add actions you hold yourself. You can remove any action, also
ones you do not hold.
