---
summary: Delete a pseudonym
permissions: [domain pseudonym:delete]
responses:
  204: The pseudonym is deleted.
  400: Neither `id` with `idType` nor `psn` is given.
  404: No pseudonym matches.
  422: More than one pseudonym matches the identifier, or deleting failed.
---
Selects the pseudonym with `id` and `idType`, or with `psn`.
