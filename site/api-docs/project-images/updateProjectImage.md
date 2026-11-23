---
summary: Replace the image of a project
permissions: [project image:update]
responses:
  200: The image is replaced.
  400: The request contains no image.
  410: The project has ended.
  413: The image is larger than 1 MB.
  415: The image is not a JPEG, PNG, WebP or SVG image.
  422: The project has no image yet, or storing failed.
---
Send the new image like for [Add an image to a project](/trustdeck-setup/rest-api/reference/operations/createprojectimage/).
This only works when the project already has an image.
