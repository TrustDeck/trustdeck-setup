---
summary: Change the salt of a domain
permissions: [domain domain:update-salt]
responses:
  200: The updated domain.
  400: The salt is shorter than 8 characters, or empty without `allowEmpty=true`.
  422: The update failed.
---
Sets the salt of the domain. Pass it as the query parameter `salt`, with at
least 8 characters. An empty salt is only accepted with `allowEmpty=true`.
