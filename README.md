# TuneIQ

Accordatore cromatico per chitarra e basso che gira nel browser, pensato per l'iPhone. L'audio del microfono viene analizzato sul dispositivo e non viene mai inviato altrove: una regola di sicurezza (Content Security Policy) vieta alla pagina di contattare altri siti.

**Indirizzo:** https://calibro45.github.io/tuneiq/

**Stato:** in sviluppo. Si scelgono lo strumento e l'accordatura, oppure la modalità cromatica per accordare su qualsiasi nota, e l'app dice se tendere o allentare la corda, e di quanto. Quando la corda è a posto e la nota è ferma, la lettura diventa verde e si sente un breve accordo. Per accordare a orecchio, si può anche ascoltare la nota di ogni corda. Il basso a 4 corde è stato provato con suoni creati al computer e con una registrazione, non ancora dal vivo.

## Tecnologie

- **React** per l'interfaccia
- **Web Audio API** per leggere il suono del microfono
- **pitchy** per ricavare la frequenza dal suono
- **Vite** per lo sviluppo e la build
- **vite-plugin-pwa** per installare l'app e usarla senza rete
- **Vitest** per i test
- **oxlint** per il controllo del codice
- **GitHub Actions** e **GitHub Pages** per controlli e pubblicazione automatici

## Come si usa

1. Scegli lo strumento, l'accordatura e, se serve, la trasposizione ("−½ tono" è mezzo tono sotto, "−1 tono" un tono sotto). L'app li ricorda.
2. Premi "Avvia" e suona una corda: in "Auto" l'app trova da sola quella più vicina.
3. Gira la chiavetta seguendo "Tendi" o "Allenta". Quando compare la spunta verde e senti l'accordo, la corda è accordata. L'accordo parte una volta sola per corda e si spegne con il pulsante "Avviso".
4. Per accordare a orecchio, tocca una chiavetta quando l'accordatore è fermo: si sente la nota della corda. In ascolto, invece, la chiavetta sceglie la corda da accordare.
5. Suona una corda alla volta, fermando le altre con la mano: se ne vibrano più insieme, l'app non riconosce la nota.
6. Se una corda è molto scordata, "Auto" può scambiarla per quella accanto: in quel caso tocca la chiavetta della corda che vuoi accordare. Per tornare indietro tocca "Auto".
7. Con il basso tieni il telefono vicino all'amplificatore, a 20-30 cm: più lontano, in certi punti della stanza le note gravi quasi spariscono e "Auto" può indicare la corda sbagliata. Se succede, avvicinati oppure tocca la chiavetta della corda.
8. Per accordare liberamente scegli "Cromatica": l'app segue la nota più vicina a quella che suoni, senza corde né trasposizione. Guarda anche il nome della nota: una corda molto scordata viene guidata verso una nota diversa da quella che vuoi. Con lo strumento "Basso" si può accordare così anche il SI grave di un basso a 5 corde.
9. Mentre l'accordatore ascolta lo schermo resta acceso. Con "Ferma" torna a spegnersi come sempre.
10. Se cambi app o arriva una telefonata, l'accordatore va in pausa e il microfono si spegne. Per riprendere premi "Avvia".

## Installare l'app sul telefono

Non passa da nessuno store: si aggiunge alla schermata Home dal browser. Poi si apre a tutto schermo e funziona anche senza rete.

**iPhone**, con Safari:

1. Apri https://calibro45.github.io/tuneiq/
2. Tocca Condividi, poi "Aggiungi alla schermata Home" e "Aggiungi".
3. Apri TuneIQ dalla nuova icona, la prima volta con la rete attiva. Premendo "Avvia" consenti il microfono.

**Android**, con Chrome: apri lo stesso indirizzo, poi dal menu con i tre puntini scegli "Aggiungi a schermata Home" o "Installa app". Su Android l'app non è ancora stata provata.

Le versioni nuove si scaricano da sole e si vedono dopo aver chiuso e riaperto l'app. Per rimuoverla basta eliminare l'icona.

## Aggiungere un'accordatura

Basta una riga in `src/musica/accordature.js`, con lo strumento (`chitarra` o `basso`) e le note in numeri MIDI, dalla corda più grave alla più acuta. Poi si aggiunge una riga con i nomi delle note in `src/musica/accordature.test.js`.

## Avvio

Serve Node.js 22.12 o successivo; il progetto è sviluppato con la versione 26.

```bash
npm install     # solo la prima volta
npm run dev     # apre il server di sviluppo su http://localhost:5173/tuneiq/
```

| Comando | A cosa serve |
|---|---|
| `npm test` | Esegue i test |
| `npm run lint` | Cerca errori e cattive pratiche |
| `npm run build` | Crea la versione di produzione in `dist/` |
| `npm run preview` | Prova in locale la versione di produzione |

Per vedere i dati tecnici del microfono (frequenza, filtri applicati e volume) basta aprire l'indirizzo con `?diagnosi` in fondo e premere "Avvia".

## Dove si trovano le cose

| File | Contenuto |
|---|---|
| `index.html` | La pagina che ospita l'app |
| `manifest.js` | Nome, icona e colori dell'app installata |
| `sicurezza.js` | Le regole che vietano alla pagina di contattare altri siti |
| `vite.config.js` | La configurazione della build e dell'uso senza rete |
| `public/` | Le icone |
| `src/main.jsx` | Il punto di partenza di React |
| `src/App.jsx` | Il componente principale |
| `src/index.css` | Lo stile |
| `src/audio/useMicrofono.js` | Apre e chiude il microfono |
| `src/audio/erroriMicrofono.js` | I messaggi di errore del microfono |
| `src/audio/interruzioni.js` | Si accorge se una telefonata o un'altra app ferma il microfono |
| `src/audio/usePitch.js` | Ricava la frequenza dai campioni audio |
| `src/audio/creaRilevatore.js` | Prepara la libreria che riconosce la frequenza |
| `src/audio/filtro.js` | Le soglie per scartare il rumore e i cambiamenti invisibili |
| `src/audio/mediana.js` | Il valore centrale di un gruppo di letture |
| `src/audio/stabilizzatore.js` | Rende ferma la lettura e la mantiene per un secondo |
| `src/audio/correttoreOttava.js` | Corregge i salti di ottava e di armonica mentre una corda si spegne |
| `src/audio/volume.js` | Misura quanto è forte il suono |
| `src/audio/notaFerma.js` | Dice se la nota si è assestata o si sta ancora muovendo |
| `src/audio/segnale.js` | Il suono di "corda intonata", creato dal browser |
| `src/audio/useSegnale.js` | Decide quando farlo sentire |
| `src/audio/notaCorda.js` | La nota di una corda, da ascoltare per accordare a orecchio |
| `src/audio/useNotaCorda.js` | La fa partire e la interrompe |
| `src/audio/riverbero.js` | L'effetto di una stanza, usato dai due suoni |
| `src/audio/sessioneAudio.js` | Dice all'iPhone se stiamo ascoltando o suonando |
| `src/audio/useGeneratore.js` | Un suono di prova, solo per lo sviluppo |
| `src/musica/note.js` | Le formule: da frequenza a nota e cent |
| `src/musica/accordature.js` | L'elenco delle accordature |
| `src/musica/strumenti.js` | L'elenco degli strumenti, con le accordature e i limiti di lettura di ognuno |
| `src/musica/corde.js` | Trasposizione, nota da raggiungere, "tendi" o "allenta" |
| `src/schermoAcceso.js` | Chiede al telefono di non spegnere lo schermo |
| `src/useSchermoAcceso.js` | Lo fa solo mentre l'accordatore ascolta |
| `src/preferenze.js` | Salva e rilegge le scelte dell'utente |
| `src/componenti/formaOnda.js` | I calcoli dell'onda: altezza e movimento |
| `src/componenti/disegniPaletta.js` | Le misure della paletta di ogni strumento |
| `src/componenti/` | I pezzi dell'interfaccia, come il disegno dell'onda |
| `src/**/*.test.js` | I test, accanto al file che controllano |
| `.github/workflows/deploy.yml` | Controlli e pubblicazione automatica |
