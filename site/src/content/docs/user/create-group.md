---
title: Create a pseudonym domain
description: Structure a project and configure how pseudonyms are generated.
---

Pseudonym domains are used to structure and organize entities and pseudonyms within a project. Each pseudonym domain defines rules for how pseudonyms are generated and managed.

When a new project is created, a pseudonym domain is automatically created as well. It is named after the project abbreviation.

## Creating a New Pseudonym Domain

To create a new pseudonym domain:

1. Open **Pseudonym domains** in the project menu
2. Click on **Add pseudonym domain**. The button is only shown if you are allowed to create pseudonym domains.
3. Fill out the form
4. Click on **Create pseudonym domain**

![The form for a new pseudonym domain with the pseudonym preview and the hierarchy](../../../assets/user/create-domain-en.png)

## Form Fields

The form is divided into sections.

**Basic settings**

- **Pseudonym domain name** (required) – Name of the pseudonym domain, at least 4 characters. Allowed are letters, digits, `-`, `.` and `_`. Spaces are not possible.
- **Parent pseudonym domain** – The pseudonym domain under which this one will be created
- **Prefix** (required) – Prefix used for generated pseudonyms
- **Description** – Optional description of the pseudonym domain

**Validity**

- **Start date** – Start of validity period
- **End date** – End of validity period
- **Validity period** – Used to calculate the end date when no end date is entered, for example `5 y`

**Pseudonym generation**

- **Algorithm** – Algorithm used for pseudonym generation
- **Alphabet** – Character set used for pseudonyms. Some algorithms require their own alphabet.
- **Custom alphabet characters** – Every character that may appear in pseudonyms. Only shown for a custom alphabet.
- **Consecutive numbering counter** – Starting counter. Only shown for the consecutive-number algorithm.

**Advanced options**

- **Max. number of pseudonyms** – Estimated maximum number of pseudonyms needed. Used to calculate the pseudonym length.
- **Desired success probability** – Target probability that a random pseudonym can be generated without collision
- **PSN length** – Length of the pseudonyms. Leave empty to use the shortest length that fits the two values above.
- **Salt length** and **Salt** – Salt used for pseudonym generation. Leave the salt empty to let TrustDeck handle it.
- **Padding character** – Character used for padding pseudonyms. Only shown for consecutive numbers and hash values.
- **Check digit** – Whether a check digit is included in generated pseudonyms
- **Length includes check digit** – Whether the check digit counts toward the pseudonym length
- **Enforce start-date validity** and **Enforce end-date validity** – Whether the validity of pseudonyms is kept within the validity of the pseudonym domain
- **Allow multiple pseudonyms for the same value?** – Whether multiple pseudonyms can be assigned to the same value

## Settings From the Parent

When you choose a parent pseudonym domain, the form takes over its settings. Some fields then show an icon that marks them as inherited. You can still change every field.

## Pseudonym Preview

At the top of the form, a live preview is displayed.
This preview shows how a pseudonym would look based on the currently selected configuration values.

It updates automatically as you change the form fields.

## After Creation

Once the pseudonym domain is created:

- It appears in the pseudonym domain hierarchy under the selected parent
- It can be used to generate and manage pseudonyms
- Its configuration determines how pseudonyms are created within it
