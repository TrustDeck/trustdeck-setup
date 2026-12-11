---
summary: Replace the global permissions of a user
permissions: [global global:manage-permissions]
responses:
  200: "The permissions were replaced. The response lists the `added` and `removed` actions."
  403: "You may not grant one of the added actions. Nothing was changed. The response lists it in `rejected`."
---
Sets the actions of the user `userId` to exactly the actions in the list.
Each entry contains `subjectId` (the same as `userId`), `resourceType` `GLOBAL` and `action`.

You can only add actions you hold yourself. You can remove any action, also
ones you do not hold.
