---
summary: Search base types
permissions: [global base-type:search]
responses:
  200: The matching base types, possibly an empty list.
---
Searches base types by `query`. The search covers the name and the type
definition, so an attribute name finds the base types that contain it.
