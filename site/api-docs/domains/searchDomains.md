---
summary: Search domains
permissions: [global domain:search]
responses:
  200: The matching domains, possibly an empty list.
---
Searches domains by `query`. The result contains the matching domains you may
read. With the global permission `domain:list-all` it contains all matches.

Domains without `complete-view` are returned in the reduced form described in
[Get a domain](/trustdeck-setup/rest-api/reference/operations/getdomain/). At most 20 domains are returned. An empty
`query` returns an empty list.
