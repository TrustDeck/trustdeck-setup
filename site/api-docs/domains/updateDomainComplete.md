---
summary: Update a domain with all settings
permissions: [domain domain:update-complete]
responses:
  200: The updated domain.
  406: The new name cannot be used in a URL.
  422: The request is empty, tries to move the domain to another project, or the update failed.
---
Like [Update a domain](/trustdeck-setup/rest-api/reference/operations/updatedomain/), but the request may also change
`enforceStartDateValidity` and `enforceEndDateValidity`. All changes apply,
even when the domain already contains pseudonyms.

`recursive` is required. With `recursive=true`, the changes are passed on to
the sub-domains that inherit the changed setting.
