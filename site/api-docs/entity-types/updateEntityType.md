---
summary: Update an entity type
permissions: [project type:update]
responses:
  200: The updated entity type.
  400: The request contains nothing to update.
  404: The entity type does not exist in the project.
  410: The project has ended.
  422: Entities of this type exist, the new type definition is invalid or not a valid extension of the base type, or the update failed.
---
Changes `name`, `version`, `typeDefinition` or `associatedDomainName`. Fields
you leave out keep their values.

This is only possible while no entity of this type exists. A new type definition
must still be a valid extension of the base type.
