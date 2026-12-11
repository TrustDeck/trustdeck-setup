---
title: Entitätstypen festlegen
description: Festlegen, welche Attribute die Entitäten eines Projekts haben.
---

Ein Entitätstyp legt fest, welche Attribute die Entitäten eines Projekts haben, zum Beispiel ein Teilnehmer oder eine Blutprobe. Jeder Entitätstyp eines Projekts basiert auf einem Basisentitätstyp. Basisentitätstypen werden in den **Globalen Einstellungen** erstellt.

## Einen Basisentitätstyp erstellen

So erstellen Sie einen Basisentitätstyp:

1. Öffnen Sie **Globale Einstellungen**.
2. Klicken Sie im Abschnitt **Basisentitätstypen** auf **Basisentitätstyp hinzufügen**.
3. Geben Sie den **Entitätstypname** ein.
4. Klicken Sie für jedes Attribut auf **Benutzerdefiniertes Attribut hinzufügen** und füllen Sie seine Felder aus.
5. Klicken Sie auf **Basisentitätstyp erstellen**.

![Das Formular für einen neuen Basisentitätstyp mit einem Datumsattribut](../../../../assets/user/base-type-de.png)

## Felder eines Attributs

- **System-Attributkennung** (Pflicht) – Name des Attributs in den Daten, zum Beispiel `collectedAt`. Verwenden Sie camelCase, PascalCase oder snake_case ohne Leerzeichen oder Sonderzeichen.
- **Attributtyp** (Pflicht) – **Text**, **Zahl**, **Ja/Nein**, **Datum**, **Datum und Uhrzeit** oder **Dropdown**
- **Attributbezeichnungen** – Bezeichnung in der Oberfläche, auf Englisch (Pflicht) und Deutsch
- **Pflichtattribut** – Formulare müssen für dieses Attribut einen Wert enthalten
- **Wiederholbar** – Erlaubt mehrere Werte statt eines einzelnen Werts
- **Record Linkage** – Verwendet dieses Attribut für Record-Linkage- und Dublettenprüfungen
- **Schnelles Sortieren bei großen Datenmengen** – Legt einen Datenbankindex an, damit nach diesem Attribut schnell sortiert werden kann. Das benötigt zusätzlichen Speicher.

Der Abschnitt **Record Linkage** legt fest, ob Record Linkage für den Entitätstyp verwendet wird.

## Einen Entitätstyp für ein Projekt erstellen

So erstellen Sie einen Entitätstyp für ein Projekt:

1. Öffnen Sie **Entitätstypen** im Menü des Projekts.
2. Klicken Sie auf **Entitätstyp hinzufügen**.
3. Geben Sie den **Entitätstypname** ein und wählen Sie den **Basisentitätstyp** aus.
4. Optional: Suchen und wählen Sie die **Zugeordnete Pseudonym-Domäne** aus.
5. Fügen Sie bei Bedarf mit **Benutzerdefiniertes Attribut hinzufügen** weitere Attribute hinzu.
6. Klicken Sie auf **Entitätstyp erstellen**.

Die Attribute des Basisentitätstyps sind bereits Teil des Formulars. Sie sind als **Attribut des Basisentitätstyps** gekennzeichnet.

![Das Formular für einen neuen Entitätstyp mit Basisentitätstyp, zugeordneter Pseudonym-Domäne und einem eigenen Attribut](../../../../assets/user/entity-type-de.png)

Als **Zugeordnete Pseudonym-Domäne** werden nur Pseudonym-Domänen angeboten, die Sie lesen dürfen. Erstellen Sie die Pseudonym-Domäne zuerst unter **Pseudonym-Domänen**. Sie kann auch später zugewiesen oder geändert werden, solange keine Entitäten dieses Typs existieren.
