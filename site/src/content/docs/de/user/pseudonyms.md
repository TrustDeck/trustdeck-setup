---
title: Pseudonyme verwalten
description: Pseudonyme in einer Pseudonym-Domäne finden, erstellen, ändern und löschen.
---

Die Seite **Pseudonyme** zeigt die Pseudonyme einer Pseudonym-Domäne. Ein Pseudonym gehört zu einer Kennung und einem ID-Typ, zum Beispiel zur Labornummer `LAB-2026-0042` mit dem ID-Typ `labNumber`.

## Pseudonyme finden

So finden Sie Pseudonyme:

1. Öffnen Sie **Pseudonyme** im Menü des Projekts.
2. Wählen Sie die Pseudonym-Domäne unter **Suchkontext für Pseudonym-Domänen** aus. Untergeordnete Domänen werden mit ihren übergeordneten Domänen als Pfad angezeigt.
3. Geben Sie den Anfang eines Pseudonyms, einer Kennung oder eines ID-Typs ein, oder `*` für alle Pseudonyme.
4. Klicken Sie auf **Suchen**.
5. Verwenden Sie die Symbole neben einem Ergebnis, um das Pseudonym anzuzeigen, zu bearbeiten oder zu löschen, oder um ein Sekundärpseudonym zu erstellen. Die Details öffnen sich in der Ergebnisliste.

![Suchergebnisse auf der Seite Pseudonyme mit den Details eines Pseudonyms](../../../../assets/user/pseudonyms-de.png)

## Ein Pseudonym erstellen

Klicken Sie auf **Pseudonym hinzufügen** und wählen Sie aus, wie das Pseudonym erstellt wird:

- **Für eine vorhandene Entität** – Die TrustDeck-ID der Entität wird zur Kennung, mit `TrustDeckID` als ID-Typ.
- **Pseudonyme stapelweise importieren** – Erstellt Pseudonyme aus einer CSV- oder XLSX-Datei. Siehe [Pseudonyme stapelweise importieren](/trustdeck-setup/de/user/batch-import/).
- **Sekundärpseudonym erstellen** – Ein vorhandenes Pseudonym wird zur Kennung eines neuen Pseudonyms, mit `<Quelldomäne>_PSN` als ID-Typ.
- **Ohne vorhandene Entität** – Sie geben die Kennung und den ID-Typ selbst ein.

### Ohne vorhandene Entität

1. Klicken Sie auf **Pseudonym hinzufügen** und wählen Sie **Ohne vorhandene Entität**.
2. Wählen Sie die **Pseudonym-Domäne** aus.
3. Geben Sie die **Kennung** und den **ID-Typ** ein.
4. Optional: Klicken Sie auf **Erweiterte Optionen anzeigen**, um **Pseudonym**, **Gültigkeitsdauer**, **Gültig ab** oder **Gültig bis** auszufüllen oder **Präfix der Pseudonym-Domäne weglassen** auszuwählen.
5. Klicken Sie auf **Erstellen**.

![Das Formular für ein neues Pseudonym mit Pseudonym-Domäne, Kennung und ID-Typ](../../../../assets/user/add-pseudonym-de.png)

### Für eine vorhandene Entität

1. Klicken Sie auf **Pseudonym hinzufügen** und wählen Sie **Für eine vorhandene Entität**.
2. Wählen Sie den **Entitätstyp** aus, geben Sie eine **Suchanfrage** ein und klicken Sie auf **Suchen**.
3. Klicken Sie neben der Entität auf **Auswählen**.
4. Wählen Sie die Pseudonym-Domäne aus.
5. Klicken Sie auf **Erstellen**.

### Sekundärpseudonym

1. Klicken Sie neben einem Suchergebnis auf das Symbol für **Sekundärpseudonym erstellen**. Das Pseudonym dieser Zeile wird zum Quellpseudonym.
2. Wählen Sie die **Domäne des neuen Pseudonyms** aus.
3. Klicken Sie auf **Erstellen**.

## Ein Pseudonym bearbeiten

So bearbeiten Sie ein Pseudonym:

1. Klicken Sie neben dem Ergebnis auf das Bearbeitungssymbol.
2. Ändern Sie **Pseudonym**, **Kennung**, **ID-Typ**, **Gültig ab** oder **Gültig bis**.
3. Klicken Sie auf **Speichern**.

Gültigkeitsdaten, die von der Pseudonym-Domäne stammen, sind als geerbt gekennzeichnet.

## Ein Pseudonym löschen

So löschen Sie ein Pseudonym:

1. Klicken Sie neben dem Ergebnis auf das Löschsymbol.
2. Bestätigen Sie mit **Löschen**. Das Löschen kann nicht rückgängig gemacht werden.
