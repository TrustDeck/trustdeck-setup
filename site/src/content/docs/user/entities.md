---
title: Create and edit entities
description: Create, find, change and delete entities in a project.
---

The **Entities** page follows a standard CRUD interaction pattern for project-scoped entities:

- **Create** a new entity by selecting an entity type and opening the **Add entity** tab.
- **Read** existing entities by searching and viewing a result.
- **Update** an entity by clicking **Edit**, changing the fields, and clicking **Save**.
- **Delete** an entity with the delete icon and confirming the deletion.

Entities represent structured data objects within a project, for example a person, biosample, visit, or other project-specific object.

## Selecting an entity type

Open **Entities** in the project menu and select the entity type from the list. The available types are loaded from the selected project. The selected type determines which fields are shown in the create/edit form.

## Creating a new entity

To create a new entity:

1. Open the **Entities** page.
2. Select the entity type.
3. Open the **Add entity** tab. It can only be opened if you are allowed to create entities.
4. Fill out the fields generated from the type definition.
5. Click **Create**.

The form uses the entity type definition, so attribute names, labels, enum values, dates, numbers, and nested groups are rendered consistently with the same structure that is used for viewing and editing.

## Reading/searching entities

To read an existing entity:

1. Select the entity type.
2. Enter a search term.
3. Click **Search**.
4. Use the icons next to a result to view, edit, or delete it, or to generate a pseudonym for it. The details open within the result list.

![Search results on the Entities page](../../../assets/user/entities-en.png)

You can also search for entities on the **Search** page of the project.

## Updating an entity

To update an entity:

1. View the entity, or use the edit icon next to the result.
2. Click **Edit**.
3. Change the fields.
4. Click **Save**.

Only the data fields from the active type definition are submitted back to the backend.

## Deleting an entity

To delete an entity:

1. Click the delete icon next to the result.
2. Confirm the deletion in the confirmation dialog.
