---
summary: Get the backend version
responses:
  # For agents: last seen answer {"version": "v2.12.2"}.
  200: "The version as `{\"version\": \"vX.Y.Z\"}`."
---
Every signed-in user can call this endpoint. It returns the version of the
backend. Without the build information from Maven the version is `unknown`.
