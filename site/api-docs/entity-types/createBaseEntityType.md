---
summary: Create a base type
permissions: [global base-type:create]
responses:
  201: Created.
  200: A base type with this name already exists. It is returned.
  400: The name contains other characters than `a-z A-Z 0-9 _ -`, the version other characters than `a-z A-Z 0-9 _ . -`, or the type definition is invalid.
  422: Creation failed.
---
A base type is a blueprint for entity types. Projects extend it with their own
entity types. The request contains `name`, `version` and `typeDefinition`.
Without `version`, `v1.0` is used.

The type definition lists the attributes:

```json
{
  "attributes": [
    { "name": "firstName", "type": "string", "required": true, "linkage": false, "minLength": 1, "maxLength": 50 },
    { "name": "lastName", "type": "string", "required": true, "linkage": false, "minLength": 1, "maxLength": 50 },
    { "name": "birthYear", "type": "integer", "required": false, "linkage": false, "minimum": 1900, "maximum": 2100 }
  ],
  "recordLinkage": { "enabled": false }
}
```

Each attribute needs `name`, `type`, `required` and `linkage`. `type` is one of
`string`, `integer`, `number`, `boolean`, `date`, `datetime` and `enum`.
Optional limits are `minimum`, `maximum`, `minLength`, `maxLength` and
`pattern`. An `enum` attribute lists its allowed `values`.
