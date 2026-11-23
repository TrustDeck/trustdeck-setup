---
summary: List the domains of a project
permissions: [project project:read]
---
Returns all domains of the project, including nested ones, as a flat list. Each
entry has `name`, `prefix`, `projectAbbreviation` and `superDomainName` (the
parent domain, if any).
