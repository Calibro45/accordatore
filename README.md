# Accordatore

Accordatore cromatico per chitarra che gira nel browser, pensato per l'iPhone. L'audio del microfono viene analizzato sul dispositivo e non viene mai inviato altrove.

**Indirizzo:** https://calibro45.github.io/accordatore/

**Stato:** in sviluppo. L'app riconosce la nota suonata e mostra di quanto è calante o crescente. Le letture non sono ancora stabilizzate.

## Tecnologie

- **React** per l'interfaccia
- **Web Audio API** per leggere il suono del microfono
- **pitchy** per ricavare la frequenza dal suono
- **Vite** per lo sviluppo e la build
- **Vitest** per i test
- **oxlint** per il controllo del codice
- **GitHub Actions** e **GitHub Pages** per controlli e pubblicazione automatici

In arrivo: scelta dell'accordatura, installazione come PWA e uso offline.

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
| `src/audio/useMicrofono.js` | Apre e chiude il microfono |
| `src/audio/erroriMicrofono.js` | I messaggi di errore del microfono |
| `src/audio/usePitch.js` | Ricava la frequenza dai campioni audio |
| `src/audio/filtro.js` | Le soglie per scartare il rumore |
| `src/audio/useGeneratore.js` | Un suono di prova, solo per lo sviluppo |
| `src/musica/note.js` | Le formule: da frequenza a nota e cent |
| `src/componenti/` | I pezzi dell'interfaccia, come il disegno dell'onda |
| `src/**/*.test.js` | I test, accanto al file che controllano |
| `.github/workflows/deploy.yml` | Controlli e pubblicazione automatica |
