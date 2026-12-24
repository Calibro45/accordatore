import { useGeneratore } from './audio/useGeneratore.js'
import { useMicrofono } from './audio/useMicrofono.js'
import { usePitch } from './audio/usePitch.js'
import Diagnosi from './componenti/Diagnosi.jsx'
import Lettura from './componenti/Lettura.jsx'
import Onda from './componenti/Onda.jsx'
import PannelloGeneratore from './componenti/PannelloGeneratore.jsx'

const TESTO_PULSANTE = {
  fermo: 'Avvia',
  'in attesa': 'Annulla',
  attivo: 'Ferma',
}

// Componente principale: mette insieme i pezzi dell'interfaccia.
// La logica (audio, note, accordature) sta in file separati, non qui.
function App() {
  const { stato, errore, analyser: analyserMicrofono, diagnosi, avvia, ferma } = useMicrofono()
  const generatore = useGeneratore()

  // Ne è acceso al massimo uno. Da qui in poi non importa da dove arriva il suono.
  const analyser = analyserMicrofono ?? generatore.analyser
  const hz = usePitch(analyser)

  return (
    <main>
      <h1>Accordatore</h1>
      <p>TUNEIQ accordatore personalizzato.</p>

      {/* "() => ferma()" e non "ferma": altrimenti riceverebbe l'evento del clic come messaggio */}
      <button
        type="button"
        onClick={stato === 'fermo' ? avvia : () => ferma()}
        disabled={generatore.analyser !== null}
      >
        {TESTO_PULSANTE[stato]}
      </button>

      {stato === 'in attesa' && <p>Consenti l’uso del microfono per continuare.</p>}
      {errore && <p role="alert">{errore}</p>}
      {analyser && <Lettura hz={hz} />}
      {analyser && <Onda analyser={analyser} />}
      {diagnosi && <Diagnosi dati={diagnosi} />}

      {/* import.meta.env.DEV è vero solo con "npm run dev": online il pannello non c'è */}
      {import.meta.env.DEV && (
        <PannelloGeneratore generatore={generatore} disabilitato={stato !== 'fermo'} />
      )}
    </main>
  )
}

export default App
