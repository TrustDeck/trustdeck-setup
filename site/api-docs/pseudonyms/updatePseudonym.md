---
summary: Change the validity of a pseudonym
permissions: [domain pseudonym:update]
responses:
  200: The updated pseudonym.
  404: No pseudonym matches.
  422: The request contains no validity change, or more than one pseudonym matches.
---
Selects the pseudonym with `oldPsn` or with `oldIdentifierItem` and changes
`validFrom`, `validTo` or `validityTime`. Other fields of the request are
ignored.

To change the identifier, the pseudonym or the domain, use
[Update a pseudonym with all settings](/trustdeck-setup/rest-api/reference/operations/updatepseudonymcomplete/).
