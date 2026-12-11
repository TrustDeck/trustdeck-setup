---
summary: Create a domain with all settings
permissions: [global domain:create-complete]
responses:
  201: Created. The `Location` header points to the new domain.
  200: The domain already exists. It is returned.
  404: The project or the parent domain (`superDomainName`) does not exist.
  406: The domain name cannot be used in a URL.
  410: The project has already ended.
  422: "`name`, `prefix` or `projectAbbreviation` is missing, the parent domain belongs to another project, or creation failed."
  500: The `algorithm` object contains only a `name`.
---
Like [Create a domain](/trustdeck-setup/rest-api/reference/operations/createdomain/), but the request may also set
`enforceStartDateValidity`, `enforceEndDateValidity`, `multiplePsnAllowed`
and the `algorithm`.

If you set `algorithm`, give all of its fields, as returned by
[Get a domain](/trustdeck-setup/rest-api/reference/operations/getdomain/). An algorithm with only a `name` fails with `500`.
