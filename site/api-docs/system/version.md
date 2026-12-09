---
summary: Get the backend version
responses:
  200: "The version, for example `{\"version\": \"v2.12.1\"}`."
---
Every signed-in user can call this endpoint. It returns the version of the
backend. Without the build information from Maven the version is `unknown`.
