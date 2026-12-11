---
summary: Get a domain and its sub-domains
permissions: [domain domain:read-subtree]
responses:
  200: The domain as a tree.
---
Returns the domain as a tree. `domain` holds the domain, and `children` holds
its sub-domains in the same form.
