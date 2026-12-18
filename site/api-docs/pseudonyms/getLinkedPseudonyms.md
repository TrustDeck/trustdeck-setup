---
summary: Find linked pseudonyms
permissions: [domain pseudonym:read, domain pseudonym:link]
responses:
  200: Pairs of a source record and a linked record in the target domain.
  404: No linked pseudonym was found.
---
Follows the pseudonym chain from `sourceDomain` to `targetDomain` in the same
domain tree, downwards or upwards. Two records are linked when the pseudonym on
one level is the identifier on the next level. The `idType` does not matter for
the link. See [Cross-domain pseudonym linking](/trustdeck-setup/concepts/#cross-domain-pseudonym-linking).

Start from one record with `sourceIdentifier` and `sourceIdType`, or with
`sourcePsn`. Without these parameters, all records of the source domain are used.

You need both permissions on the source domain and on the target domain.
