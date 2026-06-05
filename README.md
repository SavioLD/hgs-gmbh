# HGS Baubetreuungs- und Verwaltungsgesellschaft mbH — Landingpage-Vorschlag

Vorschlag (Pitch) für **HGS** mit dem gleichen Aufbau wie die bestehende Seite
`hgs-gmbh.de`, ergänzt um eine **Karriere-Funktion** mit vorqualifizierendem
Bewerbungsformular und Karriere-Popup. Statische Site, kein Build nötig.

## Struktur

```
.
├── index.html        ← Landingpage (Home · Über uns · Leistungen · Objekte · Karriere · Kontakt)
├── karriere.html     ← Karriereseite + 4-stufiger Bewerbungs-Wizard (Vorqualifizierung)
├── css/style.css     ← Design-System
├── js/main.js        ← Nav, Counter, Reveal, Karriere-Popup, Wizard + Scoring + Versand
└── assets/
    ├── logo.svg      ← Cube-Logo (nachgebaut, schlicht/teal)
    └── favicon.svg
```

> Eigenständiges Repo: Dateien liegen im Root – einfach ins neue Repo legen und
> bei Vercel/Netlify ohne Build-Command/Output-Dir deployen (oder GitHub Pages).

## Design

Clean / minimal — angelehnt an das Original (heller Hintergrund, anthrazitfarbene
Headlines, **Teal-Akzent**, Cube-Logo). Fonts: **Oswald** (Headlines/Zahlen) +
**Mulish** (Fließtext). Vollständig **mobil optimiert** (Burger-Nav, gestapelte
Karten, scrollbares Popup, einspaltiger Wizard).

## Karriere-Funktionen

- **Karriere-Popup**: öffnet einmal pro Session automatisch und zeigt direkt alle
  gesuchten Tätigkeitsfelder. Re-Open über die Floating-Pill „Wir stellen ein",
  den Header-Button und die Karriere-Teaser-Sektion.
- **Bewerbungs-Wizard** (`karriere.html`, 4 Schritte): Bereich → Qualifikation →
  Rahmen → Kontakt. Mit Fortschrittsbalken, Inline-Validierung und Prefill der
  Stelle über die „Auf diesen Bereich bewerben"-Buttons (`data-apply`).

### Vorqualifizierung / Scoring

Das Formular bewertet das Profil clientseitig (`computeScore` in `main.js`,
0–100 %). Gewichtet werden Qualifikation, Berufs-/Branchenerfahrung, relevante
Kenntnisse, Verfügbarkeit und Arbeitsort. **K.-o.-Kriterien**: „nur Remote" sowie
„keine Qualifikation **und** keine Erfahrung".

- **≥ 55 % und kein K.-o.** → qualifiziert: Bewerbung wird **direkt an HGS
  weitergeleitet** (Web3Forms) + grüner Erfolgs-Screen.
- **darunter** → höflicher Hinweis + optionale Aufnahme in den **Talentpool**
  (separat markiert, **nicht** als heiße Bewerbung weitergeleitet).

Schwellwert/Gewichte sind oben in `main.js` (`POINTS`, `THRESHOLD`) leicht
anpassbar.

## Go-Live-Hinweise

- **Web3Forms**: aktuell ist der Demo-Access-Key von Ländle Digital hinterlegt,
  damit das Formular im Pitch sofort funktioniert. Vor Go-Live eigenen
  HGS-Key eintragen (`WEB3FORMS_ACCESS_KEY` in `js/main.js`) und im Dashboard
  `bewerbung@hgs-gmbh.de` als Empfänger hinterlegen.
- **Objekte/Bilder**: Hero und Objekt-Kacheln nutzen Platzhalter-Grafiken — echte
  Objektfotos & Eckdaten vor Go-Live einpflegen.
- **Rechtstexte**: Impressum/Datenschutz als eigene Seiten ergänzen (Platzhalter-
  Links sind gesetzt).

## Lokal anschauen

```bash
python3 -m http.server 8000   # → http://localhost:8000/
```
