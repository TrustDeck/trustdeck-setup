---
summary: Get a domain
permissions: [domain domain:read]
responses:
  200: The domain.
---
Returns the domain with its settings.

Without the permission `complete-view` on the domain, the response only contains
`name`, `prefix`, `projectAbbreviation`, `validFrom`, `validTo`, `description`,
`superDomainName` and the algorithm settings without the salt.
