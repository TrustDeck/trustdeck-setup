---
summary: Search entities
permissions: [entity-type entity:search]
responses:
  200: Without `page` the matching entities, possibly an empty list. With `page` one page of them.
  206: "Without `page` only: more than 20 entities match. The first 20 are returned."
  400: "With `page` only: a paging, matching or sorting parameter is invalid."
  410: The project has ended.
  422: "With `page` only: sorting by an attribute without a sort index while more than 10000 entities match."
examples:
  - label: Search
    code: |
      curl "https://trustdeck.example.org/api/projects/study-a/entities/patient?query=Berlin" \
        --header "Authorization: Bearer $TOKEN"
  - label: One page, sorted by an attribute
    code: |
      curl "https://trustdeck.example.org/api/projects/study-a/entities/patient?query=Berlin&page=0&sort=attribute:address.city" \
        --header "Authorization: Bearer $TOKEN"
---
Searches the entities of this type by `query`. The query may contain several
words.

With `page`, the search returns one page at a time:

- By default a word matches the beginning of a word in the text values of the
  entity's data.
  `match=contains` matches anywhere and needs at least three characters per
  word. A word that is a UUID also matches the TrustDeck ID. `query=*` finds all
  entities.
- Pages start at `page=0` and hold 20 entities. `size` changes that, up to 100.
- `sort` is `relevance`, `trustDeckId`, `createdAt`, `updatedAt` or
  `attribute:<path>` with an attribute of the type definition, for example
  `attribute:address.city`. Without `sort`, `query=*` is sorted by `updatedAt`
  with the newest first, and other queries by relevance. `direction` is `asc`
  or `desc`. It defaults to `asc`, except for `query=*` without `sort`.
  Relevance ignores it.
- The response has the entities in `items` and the number of matches in
  `total`. Counting stops at 10000. Then `numberOfMatchesExceedsSearchLimit` is
  `true`, and sorting by an attribute needs `"sortIndex": true` on that
  attribute in the type definition.

The limits 100 and 10000 are defaults of the backend configuration.
