---
summary: Update a project
permissions: [project project:update]
responses:
  200: The updated project. If the new end date is in the past, the project has ended and the body only contains the status.
  409: The abbreviation should change, but domains, entity types or entities belong to the project.
  410: The project has ended.
  422: The update failed.
---
Changes the fields given in the request. Fields you leave out keep their values.
An end date before the start date is ignored, and the old end date stays.

The abbreviation can only change while no domains, entity types or entities
belong to the project.
