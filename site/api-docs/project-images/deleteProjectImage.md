---
summary: Delete the image of a project
permissions: [project image:delete]
responses:
  204: The image is deleted.
  410: The project has ended.
  422: The project has no image, or deleting failed.
---
Removes the image of the project.
