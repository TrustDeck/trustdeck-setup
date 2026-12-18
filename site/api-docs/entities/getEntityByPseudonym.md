---
summary: Get the entity of a pseudonym
permissions: [entity-type entity:read, domain pseudonym:read]
responses:
  200: The entity.
  403: A permission on one of the involved domains is missing, or the domain does not exist.
  404: The pseudonym does not lead to an entity, or the entity was deleted.
  410: The project has ended.
  422: The entity type has no associated domain, or the pseudonym leads to more than one entity.
---
Returns the entity that the pseudonym `psn` in the domain `domain` belongs to.

- In the associated domain of the entity type, the identifier of the pseudonym
  is the TrustDeck ID of the entity.
- In another domain of the same domain tree, TrustDeck follows the linked
  pseudonyms to the associated domain. This also needs `pseudonym:link` on
  `domain`, and `pseudonym:read` and `pseudonym:link` on the associated domain.
