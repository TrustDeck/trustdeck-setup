---
summary: Get all pseudonyms of a domain
permissions: [domain pseudonym:read-batch]
responses:
  200: One page of pseudonyms.
  400: "`cursor` or `size` is invalid."
  422: Reading the pseudonyms failed.
---
Returns every pseudonym of the domain, page by page and ordered by pseudonym.
A page holds 1000 pseudonyms. `size` changes that, up to 50000. Both limits are
defaults of the backend configuration.

The response has the pseudonyms in `items` and a cursor in `nextCursor`. Pass
the cursor unchanged as `cursor` to get the next page. On the last page
`nextCursor` is `null`. The response is always JSON.
