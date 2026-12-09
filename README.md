# Kneipenquiz

Quizmaster-App für Kneipenquizabende mit bis zu 60 Leuten. Läuft im Browser, am besten auf einem Laptop am Beamer.

## Was die App kann

- Über 260 Fragen in 22 Kategorien für alle Generationen, dazu Rätsel- und Mitmachrunden, die sich jedes Mal neu erzeugen
- Bierglas als Countdown-Uhr, Comic-Kneipe als Hintergrund
- Moderation wahlweise selbst, mit Kalle als Vorleser oder mit Kalle als elektronischem Moderator, der allein durch den Abend führt
- Joker, Publikumsjoker, Wetteinsatz-Finale, Rangliste von hinten nach vorn
- Google-Bremse: Antworten erst bei laufender Uhr, höchstens 20 Sekunden
- Ankreuzbogen und Moderationskarten zum Ausdrucken
- Moderatorfenster mit allen Lösungen (zweites Fenster im selben Browser)
- Live-Modus: Teams antworten per Handy, die App schlägt die Punkte vor

## Dateien

- `index.html`: die App
- `fragen.js`: alle Fragen und Wortlisten, frei erweiterbar
- `firebase-config.js`: Zugangsdaten für den Live-Modus
- `database.rules.json`: Sicherheitsregeln für die Firebase-Datenbank

## Live-Modus einrichten (Firebase Spark, kostenlos)

1. In der [Firebase-Konsole](https://console.firebase.google.com) das Projekt öffnen.
2. **Authentication** > Anmeldemethode > **Anonym** aktivieren.
3. **Realtime Database** > Datenbank erstellen, Standort Europa (`europe-west1`), im gesperrten Modus starten.
4. In der Realtime Database unter **Regeln** den Inhalt von `database.rules.json` einfügen und veröffentlichen.
5. **Projekteinstellungen** > Allgemein > Meine Apps > Web-App hinzufügen. Die angezeigte `firebaseConfig` in `firebase-config.js` eintragen.
6. **Authentication** > Einstellungen > Autorisierte Domains: `events78.github.io` hinzufügen.

Die Regeln sorgen dafür, dass nur der Quizmaster die Antworten aller Teams sieht und dass Teams nur antworten können, solange die Uhr läuft.

## Veröffentlichen

Settings > Pages > Branch `main`, Ordner `/ (root)`. Die App läuft dann unter https://events78.github.io/Kneipenquiz/
