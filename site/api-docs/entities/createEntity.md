---
summary: Create an entity
permissions: [entity-type entity:create]
responses:
  201: Created. The response contains the entity with its `trustdeckID`.
  200: An entity with exactly the same data already exists, or record linkage found a match and the entity type returns existing entities. The existing entity is returned.
  400: "`data` is missing or does not match the type definition, for example because a required attribute is missing or an attribute is unknown."
  409: Record linkage found matching entities. The response lists them as candidates.
  410: The project has ended.
  422: Creation failed.
---
The request contains the attributes of the entity in `data`:

```json
{ "data": { "firstName": "Ada", "lastName": "Lovelace" } }
```

If the entity type has an associated domain, TrustDeck also creates a pseudonym
for the new entity there. See [Create an entity type in a project](/trustdeck-setup/rest-api/reference/operations/createprojectentitytype/).

If the entity type enables record linkage with `autoLinkOnCreate`, TrustDeck
first looks for matching entities. Depending on the type's `onMatch` setting,
it answers `409` with the candidates (`reject`) or `200` with the matching
entity (`returnExisting`). With `recordLinkageResolution=CREATE_ORIGINAL` the
entity is created anyway. This also needs the permission `entity:resolve-linkage`.
