---
title: Import pseudonyms in batch
description: Create pseudonyms for many identifiers from a CSV or XLSX file.
---

The batch import creates pseudonyms for all rows of one CSV or XLSX file. The file is read in your browser and is not uploaded. Only the mapped columns of the rows you import are sent to TrustDeck: identifier, ID type and, if mapped, pseudonym and validity. A file can have up to 25 MB and 50,000 rows.

All pseudonyms of an import are created in the pseudonym domain that is selected under **Pseudonym domain search context** on the **Pseudonyms** page.

## Importing a file

To import a file:

1. Open **Pseudonyms** in the project menu and select the pseudonym domain.
2. Click **Add pseudonym** and select **Import pseudonyms in batch**.
3. Choose the file and click **Next**. For CSV files the delimiter is detected automatically or can be selected.
4. Map the columns and click **Next**.
5. Check the rows and click **Review confirmation**.
6. Check the summary and click **Start import**.

## Mapping the columns

TrustDeck suggests a mapping. Check every mapping before you continue.

- **Header row** – The row that contains the column names
- **Identifier** (required) – The column with the identifiers
- **ID Type** (required) – A column with the ID types, or one fixed ID type for all rows
- **Pseudonym**, **Valid from**, **Valid to** and **Validity period** – Optional columns
- **Source date format** – The date format of the date columns

![The column mapping with a lab number column and a fixed ID type](../../../assets/user/batch-mapping-en.png)

## Checking the rows

The preview shows each row with its status and validation messages. Rows can be excluded with the checkbox in the **Exclude** column. **Exclude all invalid rows** excludes all rows with errors.

The confirmation shows the file, the project, the pseudonym domain and the number of rows to submit.

## Results

After the import, the results show the created pseudonym for each row. The results can be downloaded with **Download results CSV**.

![The results of a batch import with the created pseudonyms](../../../assets/user/batch-result-en.png)
