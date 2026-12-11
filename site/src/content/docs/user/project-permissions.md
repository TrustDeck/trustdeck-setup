---
title: Project permissions
description: Decide who may do what in a project.
---

On the **Permissions** page of a project, users can manage access to the project by assigning permissions to other users.

You can manage the permissions of a project, a pseudonym domain, or an entity type when you hold its permission to manage permissions, for example because you created it. Global permissions are not needed for this. The **Permissions** page is only shown in the menu if you hold such a permission in the project.

This allows fine-grained control over who can view, create, edit, or delete data within the project.

## Managing Project Access

To grant access to a project:

1. Open **Permissions** in the project menu
2. Choose what you want to manage: the project, an entity type, or a pseudonym domain
3. Search for a user by name
4. Select the user from the search results
5. Click **Edit permissions** and assign the appropriate permissions
6. Click **Save permissions**

![Editing the project permissions of a user](../../../assets/user/project-permissions-en.png)

## Permission Levels

Each permission is a card with a switch. Select a card to switch it between granted and not granted. Changes only take effect after **Save permissions**.

You can only grant permissions you hold yourself. The others are shown but can't be selected. Permissions the user already has can always be kept or removed, even if you don't hold them yourself.

## Pseudonym Domain Permissions

Permissions are not only assigned at the project level, but can also be configured per pseudonym domain.

For each pseudonym domain within a project, you can define:

- Which users have access
- What actions they are allowed to perform

This enables fine-grained control over data access and ensures that users only interact with the parts of the project relevant to their role.

## Example

A user may:
- Have **read-only access** to most pseudonym domains
- Be allowed to **create and update entities** of a specific entity type
- Have **no access** to sensitive pseudonym domains
