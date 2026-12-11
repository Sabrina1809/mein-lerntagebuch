# tagebuch-website

Next.js-Website für das **7-Tage-Entwicklertagebuch** (Start: 10.12.2026).

**Live:** https://sabrina1809.github.io/mein-lerntagebuch/

Bei jedem Push auf `main` baut der Workflow [`.github/workflows/deploy-pages.yml`](../.github/workflows/deploy-pages.yml) die Seite und veröffentlicht sie auf GitHub Pages.

## Neuen Tagebucheintrag anlegen

Lege eine Markdown-Datei im Ordner [`tagebuch/`](./tagebuch) an. Der Dateiname ist das Datum im Format `JJJJMMTT.md`, z. B.:

```
tagebuch/20261212.md
```

Die Datei erscheint danach automatisch als klickbarer Link im Verzeichnis auf der Startseite und ist unter `/tag/20261212` erreichbar. Die Buttons zum Blättern (vorheriger/nächster Tag) werden ebenfalls automatisch gesetzt.

Die erste Überschrift der Datei (z. B. `# 2026-12-12`) wird auf der Seite ausgeblendet, weil das Datum bereits im Seitenkopf steht.

## Lokal starten

```bash
npm install
npm run dev
```

Dann [http://localhost:3000](http://localhost:3000) öffnen.

## Bauen

```bash
npm run build
npm start
```
