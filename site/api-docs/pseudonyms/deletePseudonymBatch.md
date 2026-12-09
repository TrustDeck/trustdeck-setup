---
summary: Delete all pseudonyms of a domain
permissions: [domain pseudonym:delete-batch]
responses:
  204: All pseudonyms are deleted, or the domain had none.
  422: Deleting failed. No pseudonym was deleted.
---
Deletes every pseudonym of the domain in one step. The domain itself stays.
