---
title: Define entity types
description: Define which attributes the entities of a project have.
---

An entity type defines which attributes the entities of a project have, for example a participant or a blood sample. Each entity type of a project is based on a base entity type. Base entity types are created in the **Global Settings**.

## Creating a base entity type

To create a base entity type:

1. Open **Global Settings**.
2. Click **Add base entity type** in the **Base entity types** section.
3. Enter the **Entity type name**.
4. Click **Add custom attribute** for each attribute and fill out its fields.
5. Click **Create base entity type**.

![The form for a new base entity type with a date attribute](../../../assets/user/base-type-en.png)

## Attribute fields

- **System attribute identifier** (required) – Name of the attribute in the data, for example `collectedAt`. Use camelCase, PascalCase or snake_case without spaces or special characters.
- **Attribute type** (required) – **Text**, **Number**, **Yes/No**, **Date**, **Date and time** or **Dropdown**
- **Attribute labels** – Label shown in the user interface, in English (required) and German
- **Required** – Forms must contain a value for this attribute
- **Repeatable** – Allows several values instead of a single value
- **Linkage** – Uses this attribute for record linkage and duplicate checks
- **Fast sorting for large datasets** – Creates a database index so this attribute can be sorted quickly. It uses extra storage.

The **Record Linkage** section configures whether record linkage is used for the entity type.

## Creating an entity type for a project

To create an entity type for a project:

1. Open **Entity types** in the project menu.
2. Click **Add entity type**.
3. Enter the **Entity type name** and select the **Base entity type**.
4. Optional: search and select the **Associated pseudonym domain**.
5. Add more attributes with **Add custom attribute** if needed.
6. Click **Create entity type**.

The attributes of the base entity type are already part of the form. They are marked as **Base entity type attribute**.

![The form for a new entity type with a base entity type, an associated pseudonym domain and an own attribute](../../../assets/user/entity-type-en.png)

Only pseudonym domains you are allowed to read are offered as **Associated pseudonym domain**. Create the pseudonym domain first under **Pseudonym domains**. It can also be assigned or changed later as long as no entities of this type exist.
