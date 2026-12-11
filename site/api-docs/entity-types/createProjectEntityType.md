---
summary: Create an entity type in a project
permissions: [global type:create]
responses:
  201: Created.
  200: An entity type with this name already exists in the project. It is returned.
  400: "`name`, `baseTypeName` or `typeDefinition` is missing, the name or version contains characters that are not allowed, or the type definition is invalid."
  404: The project or the base type does not exist.
  410: The project has ended.
  422: The type definition is not a valid extension of the base type, or creation failed.
---
An entity type extends a base type, given in `baseTypeName`. Its type
definition has the same form as for a [base type](/trustdeck-setup/rest-api/reference/operations/createbaseentitytype/).

The type definition must contain all attributes of the base type with the same
`type` and the same linkage settings. Attributes that are required in the base
type stay required, limits may only get stricter, and a `pattern` must stay the
same. Additional attributes are allowed.

With `associatedDomainName`, TrustDeck creates a pseudonym in that domain for
each new entity of this type. The identifier is the entity's TrustDeck ID, and
the idType is `TrustDeckID`.

This endpoint checks the global permission `type:create`, not a permission on
the project. You get all permissions on the new entity type.
