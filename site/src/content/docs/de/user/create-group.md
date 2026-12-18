---
title: Pseudonym-Domäne erstellen
description: Ein Projekt strukturieren und festlegen, wie Pseudonyme erzeugt werden.
---

Pseudonym-Domänen strukturieren und ordnen Entitäten und Pseudonyme innerhalb eines Projekts. Jede Pseudonym-Domäne legt fest, wie Pseudonyme erzeugt und verwaltet werden.

Wenn ein neues Projekt erstellt wird, wird automatisch auch eine Pseudonym-Domäne erstellt. Sie trägt den Namen des Projektkürzels.

## Eine neue Pseudonym-Domäne erstellen

So erstellen Sie eine neue Pseudonym-Domäne:

1. Öffnen Sie **Pseudonym-Domänen** im Menü des Projekts
2. Klicken Sie auf **Pseudonym-Domäne hinzufügen**. Der Button wird nur angezeigt, wenn Sie Pseudonym-Domänen erstellen dürfen.
3. Füllen Sie das Formular aus
4. Klicken Sie auf **Pseudonym-Domäne erstellen**

![Das Formular für eine neue Pseudonym-Domäne mit Pseudonym-Vorschau und Hierarchie](../../../../assets/user/create-domain-de.png)

## Felder des Formulars

Das Formular ist in Abschnitte gegliedert.

**Grundeinstellungen**

- **Pseudonym-Domänenname** (Pflicht) – Name der Pseudonym-Domäne, mindestens 4 Zeichen. Erlaubt sind Buchstaben, Ziffern, `-`, `.` und `_`. Leerzeichen sind nicht möglich.
- **Übergeordnete Pseudonym-Domäne** – Die Pseudonym-Domäne, unter der diese angelegt wird
- **Präfix** (Pflicht) – Präfix der erzeugten Pseudonyme
- **Beschreibung** – Optionale Beschreibung der Pseudonym-Domäne

**Gültigkeit**

- **Startdatum** – Beginn des Gültigkeitszeitraums
- **Enddatum** – Ende des Gültigkeitszeitraums
- **Gültigkeitsdauer** – Berechnet das Enddatum, wenn kein Enddatum eingetragen ist, zum Beispiel `5 y`

**Pseudonymgenerierung**

- **Algorithmus** – Algorithmus, mit dem Pseudonyme erzeugt werden
- **Alphabet** – Zeichenvorrat der Pseudonyme. Manche Algorithmen erfordern ihr eigenes Alphabet.
- **Benutzerdefinierte Alphabetzeichen** – Jedes Zeichen, das in Pseudonymen vorkommen darf. Nur sichtbar bei einem benutzerdefinierten Alphabet.
- **Zähler für fortlaufende Nummerierung** – Startwert des Zählers. Nur sichtbar beim Algorithmus für fortlaufende Nummern.

**Erweiterte Optionen**

- **Max. Anzahl an Pseudonymen** – Geschätzte maximal benötigte Anzahl an Pseudonymen. Daraus wird die Pseudonym-Länge berechnet.
- **Gewünschte Erfolgswahrscheinlichkeit** – Zielwahrscheinlichkeit, mit der ein zufälliges Pseudonym ohne Kollision erzeugt werden kann
- **Pseudonym-Länge** – Länge der Pseudonyme. Leer lassen, um die kürzeste Länge zu verwenden, die zu den beiden Werten oben passt.
- **Salt-Länge** und **Salt** – Salt für die Pseudonymgenerierung. Lassen Sie den Salt leer, dann übernimmt TrustDeck das.
- **Auffüllzeichen** – Zeichen, mit dem Pseudonyme aufgefüllt werden. Nur sichtbar bei fortlaufenden Nummern und Hashwerten.
- **Prüfziffer** – Ob erzeugte Pseudonyme eine Prüfziffer enthalten
- **Länge enthält Prüfziffer** – Ob die Prüfziffer zur Pseudonym-Länge zählt
- **Gültigkeit ab Startdatum erzwingen** und **Gültigkeit bis Enddatum erzwingen** – Ob die Gültigkeit der Pseudonyme innerhalb der Gültigkeit der Pseudonym-Domäne bleiben muss
- **Mehrere Pseudonyme für denselben Wert zulassen?** – Ob demselben Wert mehrere Pseudonyme zugeordnet werden dürfen

## Einstellungen der übergeordneten Domäne

Wenn Sie eine übergeordnete Pseudonym-Domäne auswählen, übernimmt das Formular deren Einstellungen. Einige Felder zeigen dann ein Symbol, das sie als übernommen kennzeichnet. Sie können jedes Feld trotzdem ändern.

## Pseudonym-Vorschau

Oben im Formular wird eine Live-Vorschau angezeigt.
Sie zeigt, wie ein Pseudonym mit den aktuell gewählten Einstellungen aussehen würde.

Die Vorschau aktualisiert sich automatisch, wenn Sie die Felder ändern.

## Nach dem Erstellen

Sobald die Pseudonym-Domäne erstellt ist:

- Sie erscheint in der Pseudonym-Domänen-Hierarchie unter der gewählten übergeordneten Domäne
- Sie kann zum Erzeugen und Verwalten von Pseudonymen verwendet werden
- Ihre Konfiguration bestimmt, wie Pseudonyme in ihr erzeugt werden
