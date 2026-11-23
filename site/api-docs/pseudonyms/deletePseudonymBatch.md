---
summary: Delete all pseudonyms of a domain
permissions: [domain pseudonym:delete-batch]
responses:
  204: All pseudonyms are deleted, or the domain had none.
  206: Only some pseudonyms were deleted. The response contains one result per pseudonym.
  422: Deleting failed.
---
Deletes every pseudonym of the domain. The domain itself stays.
