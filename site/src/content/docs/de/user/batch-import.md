---
title: Pseudonyme stapelweise importieren
description: Pseudonyme für viele Kennungen aus einer CSV- oder XLSX-Datei erstellen.
---

Der Stapelimport erstellt Pseudonyme für alle Zeilen einer CSV- oder XLSX-Datei. Die Datei wird in Ihrem Browser gelesen und nicht hochgeladen. An TrustDeck werden nur die zugeordneten Spalten der importierten Zeilen gesendet: Kennung, Kennungstyp und, falls zugeordnet, Pseudonym und Gültigkeit. Eine Datei darf bis zu 25 MB groß sein und bis zu 50.000 Zeilen haben.

Alle Pseudonyme eines Imports werden in der Pseudonym-Domäne erstellt, die auf der Seite **Pseudonyme** unter **Suchkontext für Pseudonym-Domänen** ausgewählt ist.

## Eine Datei importieren

So importieren Sie eine Datei:

1. Öffnen Sie **Pseudonyme** im Menü des Projekts und wählen Sie die Pseudonym-Domäne aus.
2. Klicken Sie auf **Pseudonym hinzufügen** und wählen Sie **Pseudonyme stapelweise importieren**.
3. Wählen Sie die Datei aus und klicken Sie auf **Weiter**. Bei CSV-Dateien wird das Trennzeichen automatisch erkannt oder kann ausgewählt werden.
4. Ordnen Sie die Spalten zu und klicken Sie auf **Weiter**.
5. Prüfen Sie die Zeilen und klicken Sie auf **Bestätigung prüfen**.
6. Prüfen Sie die Zusammenfassung und klicken Sie auf **Import starten**.

## Spalten zuordnen

TrustDeck schlägt eine Zuordnung vor. Prüfen Sie jede Zuordnung, bevor Sie fortfahren.

- **Kopfzeile** – Die Zeile mit den Spaltennamen
- **Kennung** (Pflicht) – Die Spalte mit den Kennungen
- **Kennungstyp** (Pflicht) – Eine Spalte mit den ID-Typen oder ein fester ID-Typ für alle Zeilen
- **Pseudonym**, **Gültig ab**, **Gültig bis** und **Gültigkeitsdauer** – Optionale Spalten
- **Datumsformat der Quelle** – Das Datumsformat der Datumsspalten

![Die Spaltenzuordnung mit einer Spalte für Labornummern und einem festen ID-Typ](../../../../assets/user/batch-mapping-de.png)

## Zeilen prüfen

Die Vorschau zeigt jede Zeile mit ihrem Status und ihren Prüfmeldungen. Zeilen können mit dem Kontrollkästchen in der Spalte **Ausschließen** ausgeschlossen werden. **Alle ungültigen Zeilen ausschließen** schließt alle Zeilen mit Fehlern aus.

Die Bestätigung zeigt die Datei, das Projekt, die Pseudonym-Domäne und die Anzahl der zu sendenden Zeilen.

## Ergebnisse

Nach dem Import zeigen die Ergebnisse das erstellte Pseudonym für jede Zeile. Die Ergebnisse können mit **Ergebnis-CSV herunterladen** heruntergeladen werden.

![Die Ergebnisse eines Stapelimports mit den erstellten Pseudonymen](../../../../assets/user/batch-result-de.png)
