---
summary: Get one attribute of a domain
permissions: [domain domain:read]
responses:
  200: The value of the attribute, as text.
  403: The attribute needs the permission `complete-view` on the domain.
  404: The attribute does not exist.
---
Returns a single setting of the domain. The attribute name is not case-sensitive.

Without `complete-view` on the domain you can read `name`, `prefix`,
`validFrom`, `validTo`, `multiplePsnAllowed` and `description`. Other
attributes, for example `salt` or `pseudonymLength`, need `complete-view`.

All attributes: `id`, `name`, `prefix`, `description`, `superDomainId`,
`validFrom`, `validFromInherited`, `validTo`, `validToInherited`,
`enforceStartDateValidity`, `enforceStartDateValidityInherited`,
`enforceEndDateValidity`, `enforceEndDateValidityInherited`,
`multiplePsnAllowed`, `multiplePsnAllowedInherited`, `algorithm`,
`algorithmInherited`, `alphabet`, `pseudonymLength`, `paddingCharacter`,
`addCheckDigit`, `lengthIncludesCheckDigit`, `consecutiveValueCounter`,
`randomAlgorithmDesiredSize`, `randomAlgorithmDesiredSuccessProbability`,
`salt`, `saltLength`.
