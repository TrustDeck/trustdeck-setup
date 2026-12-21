---
summary: Add an image to a project
permissions: [project image:create]
responses:
  201: The image is stored.
  400: The request contains no image.
  410: The project has ended.
  413: The image is larger than 1 MB.
  415: The image is not a JPEG, PNG, WebP or SVG image.
  422: The project already has an image, or storing failed.
---
Send the image as `multipart/form-data` in the part `image`. The media type of
the part must be `image/jpeg`, `image/png`, `image/webp` or `image/svg+xml`.

A project has one image. To change it, use
[Replace the image of a project](/trustdeck-setup/rest-api/reference/operations/updateprojectimage/).
