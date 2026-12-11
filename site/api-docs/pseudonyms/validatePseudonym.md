---
summary: Check the check digit of a pseudonym
permissions: [domain pseudonym:read]
responses:
  200: "`true` or `false`, as text."
  400: "`psn` contains characters the check digit does not allow."
  422: The domain does not use check digits.
---
Checks whether the check digit of `psn` fits the domain's settings. It does not
check whether the pseudonym exists in the domain.
