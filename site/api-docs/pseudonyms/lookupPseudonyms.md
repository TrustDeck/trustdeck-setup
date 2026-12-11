---
summary: Look up several pseudonyms
permissions: [domain pseudonym:read]
responses:
  200: The pseudonyms found in the domain, ordered by pseudonym. Possibly an empty list.
  400: The body has no list of pseudonyms.
  422: The list has more than 50000 entries, or reading failed.
---
Returns the records of several pseudonyms at once, for example to map a list of
pseudonyms back to their identifiers. The body is a JSON list of pseudonyms.
TrustDeck trims them and ignores blank entries and duplicates. Pseudonyms that
are not in the domain are left out of the response. The response is always JSON.

The limit of 50000 is a default of the backend configuration.
