# Accordatore

Accordatore cromatico per chitarra che gira nel browser, pensato per l'iPhone. L'audio del microfono viene analizzato sul dispositivo e non viene mai inviato altrove.

**Indirizzo:** https://calibro45.github.io/accordatore/

**Stato:** in sviluppo. Per ora c'è la base del progetto; il rilevamento delle note non è ancora presente.

## Tecnologie

- **React** per l'interfaccia
- **Vite** per lo sviluppo e la build
- **Vitest** per i test
- **oxlint** per il controllo del codice
- **GitHub Actions** e **GitHub Pages** per controlli e pubblicazione automatici

In arrivo: Web Audio API e `pitchy` per riconoscere le note, installazione come PWA e uso offline.

## Avvio

Serve Node.js 22.12 o successivo; il progetto è sviluppato con la versione 26.

```bash
npm install     # solo la prima volta
npm run dev     # apre il server di sviluppo su http://localhost:5173/accordatore/
```

| Comando | A cosa serve |
|---|---|
| `npm test` | Esegue i test |
| `npm run lint` | Cerca errori e cattive pratiche |
| `npm run build` | Crea la versione di produzione in `dist/` |
| `npm run preview` | Prova in locale la versione di produzione |

## Dove si trovano le cose

| File | Contenuto |
|---|---|
| `index.html` | La pagina che ospita l'app |
| `src/main.jsx` | Il punto di partenza di React |
| `src/App.jsx` | Il componente principale |
| `src/index.css` | Lo stile |
| `src/*.test.js` | I test |
| `.github/workflows/deploy.yml` | Controlli e pubblicazione automatica |
