---
title: Projekt erstellen
description: Einen neuen Projekt-Arbeitsbereich anlegen.
---

Ein Projekt ist der zentrale Arbeitsbereich, in dem Entitäten, Pseudonyme und Pseudonym-Domänen verwaltet werden. Jedes Projekt ist unabhängig und hat seinen eigenen Datenbereich und eigene Zugriffsrechte.

Sie müssen ein Projekt erstellen, bevor Sie im System arbeiten können.

## Voraussetzungen

Bevor Sie ein Projekt erstellen können, müssen Sie:

- Die globalen Berechtigungen **domain:create**, **domain:create-complete**, **domain:list-all**, **project:create**, **project:list-all** und **base-type:create** erhalten haben
- Die Seite **Projekte** öffnen können

Wenn diese Voraussetzungen nicht erfüllt sind, lesen Sie [Globale Berechtigungen](/trustdeck-setup/de/user/global-permissions/).

## Ein neues Projekt erstellen

So erstellen Sie ein neues Projekt:

1. Öffnen Sie die Seite **Projekte**
2. Klicken Sie auf **Neues Projekt**. Wenn Sie noch keine Projekte haben, heißt der Button **Neues Projekt erstellen**.
3. Geben Sie **Projektname** und **Projektkürzel** ein. Beide Felder sind Pflicht. **Aktiv ab**, **Aktiv bis** und **Beschreibung** sind optional.
4. Bestätigen Sie, dass für das Projekt eine Rechtsgrundlage (z. B. eine Einwilligung) vorliegt. Ohne diese Bestätigung kann kein Projekt erstellt werden.
5. Klicken Sie auf **Projekt erstellen**

![Das ausgefüllte Formular für ein neues Projekt](../../../../assets/user/create-project-de.png)

## Nach dem Erstellen

Sobald das Projekt erstellt ist:

- Für das Projekt wird auch eine Pseudonym-Domäne erstellt. Sie trägt den Namen des Projektkürzels.
- Sie werden auf die Seite **Pseudonym-Domänen** des Projekts weitergeleitet
- Das Projekt erscheint auf der Seite Projekte
- Sie können es anklicken, um den Arbeitsbereich des Projekts zu öffnen
- Sie können im Projekt Entitäten, Pseudonyme und Pseudonym-Domänen verwalten

## Fehlerbehebung

Wenn Sie kein Projekt erstellen können:

- Prüfen Sie, ob Ihnen die globalen Berechtigungen richtig zugewiesen wurden
- Stellen Sie sicher, dass alle Pflichtfelder ausgefüllt sind und die Rechtsgrundlage bestätigt ist
- Prüfen Sie, ob Sie ausreichende Rechte zum Erstellen von Projekten haben
