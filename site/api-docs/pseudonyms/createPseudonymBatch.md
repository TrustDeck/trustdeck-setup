---
summary: Create pseudonyms in a batch
permissions: [domain pseudonym:create-batch]
responses:
  201: All pseudonyms were created. The response lists them.
  206: Only some pseudonyms were created, for example because other identifiers already have one. The response lists only the created ones.
  422: No pseudonym was created, for example because all identifiers already have one, the domain's validity period has ended, or the list has more than 50000 entries.
  500: Generating a pseudonym failed.
  507: The domain is full. Random generation only produced pseudonyms that already exist.
---
Creates a pseudonym for each entry of the list. Each entry looks like the
request of [Create a pseudonym](/trustdeck-setup/rest-api/reference/operations/createpseudonym/), and `psn` and
`omitPrefix` work the same way.

Unlike there, identifiers that already have a pseudonym are not returned.
