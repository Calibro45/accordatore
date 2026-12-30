import { useState } from 'react'
import { useBip } from './audio/useBip.js'
import { useGeneratore } from './audio/useGeneratore.js'
import { useMicrofono } from './audio/useMicrofono.js'
import { usePitch } from './audio/usePitch.js'
import CasellaSuono from './componenti/CasellaSuono.jsx'
import Corde from './componenti/Corde.jsx'
import Diagnosi from './componenti/Diagnosi.jsx'
import Lettura from './componenti/Lettura.jsx'
import Onda from './componenti/Onda.jsx'
import PannelloGeneratore from './componenti/PannelloGeneratore.jsx'
import SelettoreAccordatura from './componenti/SelettoreAccordatura.jsx'
import SelettoreStrumento from './componenti/SelettoreStrumento.jsx'
import { ACCORDATURE } from './musica/accordature.js'
import { notaAccordata, togliOttavaSopra, trasponi, trovaObiettivo } from './musica/corde.js'
import { cent, frequenza } from './musica/note.js'
import { STRUMENTI } from './musica/strumenti.js'
import { cambiaStrumento, leggiPreferenze, salvaPreferenze } from './preferenze.js'

const TESTO_PULSANTE = {
  fermo: 'Avvia',
  'in attesa': 'Annulla',
  attivo: 'Ferma',
}

// Componente principale: mette insieme i pezzi dell'interfaccia.
// La logica (audio, note, accordature) sta in file separati, non qui.
function App() {
  const { stato, messaggio, analyser: analyserMicrofono, diagnosi, avvia, ferma } = useMicrofono()
  const generatore = useGeneratore()

  // Ne è acceso al massimo uno. Da qui in poi non importa da dove arriva il suono.
  const analyser = analyserMicrofono ?? generatore.analyser

  // Passiamo la funzione senza chiamarla: React la esegue solo alla prima apertura
  const [preferenze, setPreferenze] = useState(leggiPreferenze)
  // Posizione della corda scelta a mano (0 è la più grave). null = automatico, e non si salva.
  const [cordaScelta, setCordaScelta] = useState(null)

  function cambiaPreferenze(nuove) {
    setPreferenze(nuove)
    salvaPreferenze(nuove)
  }

  function scegliStrumento(strumento) {
    cambiaPreferenze(cambiaStrumento(preferenze, strumento))
    // Si torna in automatico: la 6ª corda della chitarra, per esempio, sul basso non esiste
    setCordaScelta(null)
  }

  const strumento = STRUMENTI.find(({ id }) => id === preferenze.strumento)
  const { hz: hzLetti, ferma: notaFerma, ignoraPer } = usePitch(analyser, strumento)

  // Il resto si calcola da ciò che abbiamo già, quindi non serve altro stato
  const accordatura = ACCORDATURE.find(({ id }) => id === preferenze.accordatura)
  const note = trasponi(accordatura.note, preferenze.trasposizione)
  const cromatica = note.length === 0 // la cromatica è l'unica senza corde
  // "nota: obiettivo" prende il campo "nota" e qui lo chiama "obiettivo"
  const { corda: cordaAttuale, nota: obiettivo } = trovaObiettivo({
    hz: hzLetti,
    note,
    cordaScelta,
  })
  const hz = cordaScelta === null ? hzLetti : togliOttavaSopra(hzLetti, obiettivo)
  // Arrotondiamo una volta sola, così numero, indicazione e verde sono sempre d'accordo
  const scarto = hz === null ? null : Math.round(cent(hz, frequenza(obiettivo)))

  // La nota accordata in questo momento (numero MIDI), oppure null. È uno stato perché per
  // decidere se il verde resta acceso bisogna ricordare se lo era già.
  const [verde, setVerde] = useState(null)
  const nuovoVerde = notaAccordata(verde, { obiettivo, scarto, ferma: notaFerma })
  // React permette di aggiornare lo stato mentre disegna, purché dentro un "if": senza,
  // ridisegnerebbe all'infinito.
  if (nuovoVerde !== verde) setVerde(nuovoVerde)
  const accordata = nuovoVerde !== null

  useBip({ analyser, verde: nuovoVerde, acceso: preferenze.suono, ignoraPer })

  return (
    <main>
      <h1>TuneIQ</h1>
      <p>Accordatore cromatico per chitarra e basso</p>

      <SelettoreStrumento strumento={preferenze.strumento} onCambia={scegliStrumento} />
      <SelettoreAccordatura
        preferenze={preferenze}
        cromatica={cromatica}
        onCambia={cambiaPreferenze}
      />
      <CasellaSuono
        acceso={preferenze.suono}
        onCambia={(suono) => cambiaPreferenze({ ...preferenze, suono })}
      />
      {!cromatica && (
        <Corde
          note={note}
          scelta={cordaScelta}
          attuale={cordaAttuale}
          accordata={accordata}
          onScegli={setCordaScelta}
        />
      )}

      {/* "() => ferma()" e non "ferma": altrimenti riceverebbe l'evento del clic come messaggio */}
      <button
        type="button"
        onClick={stato === 'fermo' ? avvia : () => ferma()}
        disabled={generatore.analyser !== null}
      >
        {TESTO_PULSANTE[stato]}
      </button>

      {stato === 'in attesa' && <p>Consenti l’uso del microfono per continuare.</p>}
      {messaggio && <p role="alert">{messaggio}</p>}
      {analyser && <Lettura hz={hz} obiettivo={obiettivo} scarto={scarto} accordata={accordata} />}
      {analyser && <Onda analyser={analyser} />}
      {diagnosi && <Diagnosi dati={diagnosi} analyser={analyser} />}

      {/* import.meta.env.DEV è vero solo con "npm run dev": online il pannello non c'è */}
      {import.meta.env.DEV && (
        <PannelloGeneratore generatore={generatore} disabilitato={stato !== 'fermo'} />
      )}
    </main>
  )
}

export default App
