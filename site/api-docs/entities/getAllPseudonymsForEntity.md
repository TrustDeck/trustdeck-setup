---
summary: List the pseudonyms of an entity
permissions: [entity-type entity:list-pseudonyms]
responses:
  200: The pseudonyms of the entity.
  206: More than 20 pseudonyms were found. The first 20 are returned.
  403: A permission on one of the involved domains is missing.
  404: No entity has this TrustDeck ID.
  410: The project has ended.
  422: The entity type has no associated domain.
---
Returns the pseudonym of the entity in the associated domain of its entity type,
where the identifier is the TrustDeck ID and the idType is `TrustDeckID`. It
also returns the pseudonyms linked to it in the sub-domains of that domain.

This needs `pseudonym:read` on the associated domain. If that domain has
sub-domains, you also need `pseudonym:link` on it, and `pseudonym:read` and
`pseudonym:link` on each sub-domain.
