---
summary: Delete a domain
permissions: [domain domain:delete]
responses:
  204: The domain is deleted.
  500: Deleting failed, for example because the domain has sub-domains and `recursive=false`.
---
Deletes the domain given in `name`, together with its pseudonyms. With
`recursive=true`, the default, its sub-domains are deleted too. All permissions
on the domain are removed.
