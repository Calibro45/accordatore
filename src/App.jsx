import { useMicrofono } from './audio/useMicrofono.js'
import Diagnosi from './componenti/Diagnosi.jsx'
import Onda from './componenti/Onda.jsx'

const TESTO_PULSANTE = {
  fermo: 'Avvia',
  'in attesa': 'Annulla',
  attivo: 'Ferma',
}

// Componente principale: mette insieme i pezzi dell'interfaccia.
// La logica (audio, note, accordature) sta in file separati, non qui.
function App() {
  const { stato, errore, analyser, diagnosi, avvia, ferma } = useMicrofono()

  return (
    <main>
      <h1>Accordatore</h1>
      <p>TUNEIQ accordatore personalizzato.</p>

      {/* "() => ferma()" e non "ferma": altrimenti riceverebbe l'evento del clic come messaggio */}
      <button type="button" onClick={stato === 'fermo' ? avvia : () => ferma()}>
        {TESTO_PULSANTE[stato]}
      </button>

      {stato === 'in attesa' && <p>Consenti l’uso del microfono per continuare.</p>}
      {errore && <p role="alert">{errore}</p>}
      {analyser && <Onda analyser={analyser} />}
      {diagnosi && <Diagnosi dati={diagnosi} />}
    </main>
  )
}

export default App
