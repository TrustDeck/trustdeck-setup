---
title: Create a project
description: Set up a new project workspace.
---

A project is the main workspace in which entities, pseudonyms, and pseudonym domains are managed. Each project is independent and has its own data scope and access permissions.

Creating a project is required before you can start working in the system.

## Prerequisites

Before you can create a project, you must:

- Have been assigned the global permissions **domain:create**, **domain:create-complete**, **domain:list-all**, **project:create**, **project:list-all**, and **base-type:create**
- Be able to access the **Projects** page

If you do not meet these requirements, see [Global permissions](/trustdeck-setup/user/global-permissions/).

## Creating a New Project

To create a new project:

1. Navigate to the **Projects** page
2. Click on the **New project** button. If you have no projects yet, the button is called **Create new project**.
3. Enter the **Project name** and the **Project abbreviation**. Both are required. **Active from**, **Active until** and **Description** are optional.
4. Confirm that a legal basis (e.g., a consent) exists for the project. A project can't be created without this confirmation.
5. Confirm by clicking **Create project**

![The form for a new project, filled in](../../../assets/user/create-project-en.png)

## After Creation

Once the project is created:

- A pseudonym domain for the project is created as well. It is named after the project abbreviation.
- You will be redirected to the project's **Pseudonym domains** page
- It will appear on the Projects page
- You can click on it to enter the project workspace
- You can start managing entities, pseudonyms, and pseudonym domains within the project

## Troubleshooting

If you cannot create a project:

- Check that you have assigned global permissions correctly
- Ensure all required fields are filled in and the legal basis is confirmed
- Verify that you have sufficient rights to create projects
