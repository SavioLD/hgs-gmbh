# HGS – Landingpage-Vorschlag (flache Variante)

Statische Site, **alle Dateien auf einer Ebene** (keine Unterordner) – ideal für
Drag-&-Drop-Upload auf GitHub oder Netlify.

```
index.html      ← Landingpage (Home · Über uns · Leistungen · Objekte · Karriere · Kontakt)
karriere.html   ← Karriereseite + Bewerbungs-Wizard (Vorqualifizierung)
style.css       ← Design-System
main.js         ← Nav, Counter, Reveal, Karriere-Popup, Wizard + Scoring + Versand
logo.svg        ← Cube-Logo
favicon.svg
README.md
```

## Deploy / Link
- **GitHub Pages**: alle Dateien ins Repo-Root, dann Settings → Pages → Branch `main` /(root).
  Link: `https://saviold.github.io/hgs-gmbh/`
- **Netlify Drop**: Dateien auf app.netlify.com/drop ziehen → sofort öffentliche URL.

## Vor Go-Live
- **Web3Forms**: Demo-Key in `main.js` (`WEB3FORMS_ACCESS_KEY`) durch HGS-eigenen Key
  ersetzen + `bewerbung@hgs-gmbh.de` als Empfänger hinterlegen.
- Hero-/Objektbilder sind Platzhalter; Logo (`logo.svg`) kann durch Original ersetzt werden.
