---
summary: Delete a project
permissions: [project project:delete]
responses:
  204: The project is deleted.
  410: The project has already ended.
  422: Deleting failed.
---
The project is not removed. Its end date is set to now, or to `deleteDate`,
and from then on requests to the project are answered with `410`. The
permissions on the project are kept.

`deleteDate` is an ISO date or date-time, e.g. `2026-12-31` or
`2026-12-31T18:00:00+01:00`. Without an offset the server's time zone applies.
If it cannot be read, now is used.
