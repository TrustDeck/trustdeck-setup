---
summary: List all domains as trees
permissions: [global domain:list-all]
responses:
  200: One tree per top-level domain.
  404: There are no domains.
---
Returns every domain, as one tree per top-level domain. Each entry has `domain`
and `children`, like [Get a domain and its sub-domains](/trustdeck-setup/rest-api/reference/operations/getdomainsubtree/).
