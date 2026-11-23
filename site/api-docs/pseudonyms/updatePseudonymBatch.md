---
summary: Update pseudonyms in a batch
permissions: [domain pseudonym:update-batch]
responses:
  200: The updated pseudonyms.
  422: The update failed.
---
Each entry selects a pseudonym with `oldPsn` or with `oldIdentifierItem` and
may change `newPsn` and the validity.

Entries without `oldPsn` or `oldIdentifierItem` are skipped, and so are entries
that cannot be updated. The response lists only the updated pseudonyms.
