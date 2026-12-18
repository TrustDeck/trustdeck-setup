---
summary: Read or search pseudonyms
permissions: [domain pseudonym:read, domain pseudonym:search]
responses:
  200: Found. A search without hits returns an empty `items` list.
  400: "Search only: `page`, `size`, `match`, `sort` or `direction` is invalid, or a word is too short for `match=contains`."
  404: Nothing matches the identifier or pseudonym.
  410: "Search only: the domain is outside its validity period."
examples:
  - label: By identifier
    code: |
      curl "https://trustdeck.example.org/api/domains/study-a-patients/pseudonyms?id=4711&idType=patient-number" \
        --header "Authorization: Bearer $TOKEN"
  - label: By pseudonym
    code: |
      curl "https://trustdeck.example.org/api/domains/study-a-patients/pseudonyms?psn=SA-J02IPWLG72J" \
        --header "Authorization: Bearer $TOKEN"
  - label: Search
    code: |
      curl "https://trustdeck.example.org/api/domains/study-a-patients/pseudonyms?query=4711&page=0" \
        --header "Authorization: Bearer $TOKEN"
---
One path, three modes. Use exactly one of these parameter combinations:

- `id` and `idType`: the pseudonym of an identifier. Needs `pseudonym:read`.
- `psn`: the record of a pseudonym. Needs `pseudonym:read`.
- `query` and `page`: search, one page at a time. Needs `pseudonym:search`.

A search finds the currently valid pseudonyms where every word of `query`
matches the identifier, the ID type or the pseudonym, ignoring case. By default
a word matches the beginning of a value. `match=contains` matches anywhere and
needs at least three characters per word. `query=*` finds all pseudonyms.

Pages start at `page=0` and hold 20 pseudonyms. `size` changes that, up to 100.
`sort` orders by `pseudonym` (default), `identifier` or `idType`, and
`direction` is `asc` (default) or `desc`. The response has the pseudonyms in
`items` and the number of matches in `total`. Counting stops at 10000. Then
`numberOfMatchesExceedsSearchLimit` is `true`. Both limits are defaults of the
backend configuration.
