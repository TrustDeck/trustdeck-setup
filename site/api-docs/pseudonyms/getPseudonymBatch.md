---
summary: Get all pseudonyms of a domain
permissions: [domain pseudonym:read-batch]
responses:
  200: All pseudonyms of the domain, possibly an empty list.
  422: The domain has more than 50000 pseudonyms.
---
Returns every pseudonym of the domain.
