---
summary: List projects
responses:
  200: The projects you may read, or all projects with `all=true`.
  403: "`all=true` without the global permission `project:list-all`."
---
Every signed-in user can call this endpoint. It returns the projects they hold
`project:read` on. With `all=true` it returns all projects, which needs the
global permission `project:list-all`.
