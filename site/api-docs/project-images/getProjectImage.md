---
summary: Get the image of a project
permissions: [project image:read]
responses:
  200: The image. The `Content-Type` header is its media type.
  204: The image entry contains no data.
  404: The project has no image.
  410: The project has ended.
---
Returns the image of the project as it was uploaded.
