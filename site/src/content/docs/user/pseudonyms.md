---
title: Manage pseudonyms
description: Find, create, change and delete pseudonyms in a pseudonym domain.
---

The **Pseudonyms** page shows the pseudonyms of one pseudonym domain. A pseudonym belongs to an identifier and an ID type, for example the lab number `LAB-2026-0042` with the ID type `labNumber`.

## Finding pseudonyms

To find pseudonyms:

1. Open **Pseudonyms** in the project menu.
2. Select the pseudonym domain under **Pseudonym domain search context**. Child domains are shown with their parent domains as a path.
3. Enter the beginning of a pseudonym, identifier or ID type, or `*` for all pseudonyms.
4. Click **Search**.
5. Use the icons next to a result to view, edit or delete the pseudonym, or to create a secondary pseudonym. The details open within the result list.

![Search results on the Pseudonyms page with the details of a pseudonym](../../../assets/user/pseudonyms-en.png)

## Creating a pseudonym

Click **Add pseudonym** and choose how the pseudonym is created:

- **For an existing entity** – The TrustDeck ID of the entity becomes the identifier, with `TrustDeckID` as ID type.
- **Import pseudonyms in batch** – Creates pseudonyms from a CSV or XLSX file. See [Import pseudonyms in batch](/trustdeck-setup/user/batch-import/).
- **Create secondary pseudonym** – An existing pseudonym becomes the identifier of a new pseudonym, with `<source domain>_PSN` as ID type.
- **Without an existing entity** – You enter the identifier and the ID type yourself.

### Without an existing entity

1. Click **Add pseudonym** and select **Without an existing entity**.
2. Select the **Pseudonym domain**.
3. Enter the **Identifier** and the **ID Type**.
4. Optional: click **Show advanced options** to fill in **Pseudonym**, **Validity period**, **Valid from** or **Valid to**, or to select **Omit pseudonym-domain prefix**.
5. Click **Create**.

![The form for a new pseudonym with pseudonym domain, identifier and ID type](../../../assets/user/add-pseudonym-en.png)

### For an existing entity

1. Click **Add pseudonym** and select **For an existing entity**.
2. Select the **Entity type**, enter a **Search query** and click **Search**.
3. Click **Select** next to the entity.
4. Choose the pseudonym domain.
5. Click **Create**.

### Secondary pseudonym

1. Click the icon for **Create secondary pseudonym** next to a search result. The pseudonym of this row becomes the source pseudonym.
2. Select the **Domain of the new pseudonym**.
3. Click **Create**.

## Editing a pseudonym

To edit a pseudonym:

1. Click the edit icon next to the result.
2. Change **Pseudonym**, **Identifier**, **ID Type**, **Valid from** or **Valid to**.
3. Click **Save**.

Validity dates that come from the pseudonym domain are marked as inherited.

## Deleting a pseudonym

To delete a pseudonym:

1. Click the delete icon next to the result.
2. Confirm with **Delete**. The deletion cannot be undone.
