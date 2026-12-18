---
summary: Update a pseudonym with all settings
permissions: [domain pseudonym:update-complete]
responses:
  200: The updated pseudonym.
  403: You lack `pseudonym:create` on the new domain.
  404: No pseudonym matches, or the new domain does not exist.
  422: The request contains nothing to change, or more than one pseudonym matches.
---
Selects the pseudonym with `oldPsn` or with `oldIdentifierItem`. The request
may change the identifier (`newIdentifierItem`), the validity and the domain
(`newDomainName`). Moving to another domain needs `pseudonym:create` there.

When the identifier or the domain changes, a new pseudonym is generated. With
`regeneratePseudonym=false` the old pseudonym is kept.

`newPsn` is ignored. To set a pseudonym of your choice, use
[Update pseudonyms in a batch](/trustdeck-setup/rest-api/reference/operations/updatepseudonymbatch/).
