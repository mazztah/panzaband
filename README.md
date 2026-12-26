# mazztahrepo

Zusammenführung von `djs7` und `unimusi`.

| Seite | Inhalt | Quellcode |
|---|---|---|
| `/` | Startseite | `index.html` |
| `/studio/` | Musik Studio XXL (13 Instrumente) | `src/app`, `src/instruments` |
| `/dj/` | DJ Notfall-Studio | `src/dj` |
| `/party-chaos.html` | Party + Bass Chaos | `public/` |

## Start
```bash
pip install -r requirements.txt
npm install
npm run build
python app.py        # http://localhost:5000
```
Entwickeln: `python app.py` und parallel `npm run dev`.

Deployment: `Dockerfile` und `render.yaml` liegen bei.

## Auf GitHub laden
```bash
git init && git add . && git commit -m "mazztahrepo"
git branch -M main
git remote add origin https://github.com/mazztah/mazztahrepo.git
git push -u origin main
```

## Gegenüber den Ursprungsrepos
- Doppelter Studio-Code nur einmal, Stand `unimusi`.
- DJ-Studio aus `djs7/src/App.tsx` ist jetzt eine eigene Seite und speichert im Browser.
- Nicht übernommen: `legacy/`-Monolithen, `GEAENDERTE-DATEIEN.txt`, das GitHub-Panel.
