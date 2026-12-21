---
summary: Update a domain
permissions: [domain domain:update]
responses:
  200: The updated domain.
  406: The new name cannot be used in a URL.
  422: The request is empty, tries to move the domain to another project, or the update failed.
---
`name` in the query selects the domain. The request may change `name`,
`prefix`, `validFrom`, `validTo`, `validityTime`, `algorithm`,
`multiplePsnAllowed` and `description`.

Once the domain contains pseudonyms, changes to `prefix`, `algorithm` and
`multiplePsnAllowed` are ignored without an error. To change them anyway, use
[Update a domain with all settings](/trustdeck-setup/rest-api/reference/operations/updatedomaincomplete/).
