import { useState } from 'react'
import { useGeneratore } from './audio/useGeneratore.js'
import { useMicrofono } from './audio/useMicrofono.js'
import { useNotaCorda } from './audio/useNotaCorda.js'
import { usePitch } from './audio/usePitch.js'
import { useSegnale } from './audio/useSegnale.js'
import Comandi from './componenti/Comandi.jsx'
import Diagnosi from './componenti/Diagnosi.jsx'
import Lettura from './componenti/Lettura.jsx'
import Onda from './componenti/Onda.jsx'
import Paletta from './componenti/Paletta.jsx'
import PannelloGeneratore from './componenti/PannelloGeneratore.jsx'
import SelettoreAccordatura from './componenti/SelettoreAccordatura.jsx'
import SelettoreStrumento from './componenti/SelettoreStrumento.jsx'
import { ACCORDATURE } from './musica/accordature.js'
import { notaAccordata, togliOttavaSopra, trasponi, trovaObiettivo } from './musica/corde.js'
import { cent, frequenza } from './musica/note.js'
import { STRUMENTI } from './musica/strumenti.js'
import { cambiaStrumento, leggiPreferenze, salvaPreferenze } from './preferenze.js'
import { useSchermoAcceso } from './useSchermoAcceso.js'

const TESTO_PULSANTE = {
  fermo: 'Avvia',
  'in attesa': 'Annulla',
  attivo: 'Ferma',
}

// Cosa deve fare l'utente finché non si sente una nota
const INVITO = {
  fermo: 'Premi Avvia',
  'in attesa': 'Consenti il microfono',
  attivo: 'Suona la corda',
}

// I dati tecnici si vedono solo aprendo l'indirizzo con ?diagnosi in fondo. Sta fuori dal
// componente perché l'indirizzo non cambia mentre l'app è aperta: basta leggerlo una volta.
const MOSTRA_DIAGNOSI = new URLSearchParams(window.location.search).has('diagnosi')

// Componente principale: mette insieme i pezzi dell'interfaccia.
// La logica (audio, note, accordature) sta in file separati, non qui.
function App() {
  const { stato, messaggio, analyser: analyserMicrofono, diagnosi, avvia, ferma } = useMicrofono()
  const generatore = useGeneratore()

  // Ne è acceso al massimo uno. Da qui in poi non importa da dove arriva il suono.
  const analyser = analyserMicrofono ?? generatore.analyser
  // Vale anche mentre si aspetta il permesso del microfono: da quel momento serve il silenzio
  const inAscolto = stato !== 'fermo' || analyser !== null
  // Parte già dal tocco su "Avvia", senza aspettare il microfono: per prudenza, perché un browser
  // potrebbe accettare queste richieste solo subito dopo un tocco
  useSchermoAcceso(inAscolto)

  // Passiamo la funzione senza chiamarla: React la esegue solo alla prima apertura
  const [preferenze, setPreferenze] = useState(leggiPreferenze)
  // Posizione della corda scelta a mano (0 è la più grave). null = automatico, e non si salva.
  const [cordaScelta, setCordaScelta] = useState(null)
  // La nota da ascoltare per accordare a orecchio
  const notaCorda = useNotaCorda()

  function cambiaPreferenze(nuove) {
    setPreferenze(nuove)
    salvaPreferenze(nuove)
    notaCorda.smetti() // con un'altra accordatura la corda non ha più quella nota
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

  function avviaAccordatore() {
    notaCorda.smetti() // altrimenti il microfono la sentirebbe, e direbbe "Intonata"
    avvia()
  }

  // In ascolto la chiavetta sceglie la corda da accordare. Da fermo ne fa sentire la nota.
  function toccaCorda(posizione) {
    if (inAscolto) setCordaScelta(posizione)
    else notaCorda.suona(posizione, note[posizione])
  }

  useSegnale({ analyser, verde: nuovoVerde, acceso: preferenze.suono, ignoraPer })

  return (
    <>
      <main>
        <h1 className="nascosto">TuneIQ, accordatore per chitarra e basso</h1>

        <div className="menu-riga">
          <SelettoreStrumento strumento={preferenze.strumento} onCambia={scegliStrumento} />
          <SelettoreAccordatura
            preferenze={preferenze}
            cromatica={cromatica}
            onCambia={cambiaPreferenze}
          />
        </div>

        <Lettura
          hz={hz}
          // Mentre si ascolta una nota, in grande c'è quella
          obiettivo={notaCorda.corda === null ? obiettivo : note[notaCorda.corda]}
          scarto={scarto}
          accordata={accordata}
          invito={notaCorda.corda === null ? INVITO[stato] : 'Ascolta'}
        />

        {/* C'è sempre, anche da fermo: così premendo "Avvia" la pagina non salta */}
        <Onda analyser={analyser} scarto={scarto} accordata={accordata} />

        {/* Un riquadro solo, perché "Auto" e "Avviso" stanno ai lati del manico */}
        <div className="strumento">
          <Paletta
            strumento={preferenze.strumento}
            note={note}
            scelta={cordaScelta}
            // Senza suono nessuna corda va colorata, nemmeno quella scelta a mano
            attuale={hz === null ? null : cordaAttuale}
            accordata={accordata}
            suonata={notaCorda.corda}
            onTocca={toccaCorda}
          />
          <Comandi
            cromatica={cromatica}
            auto={cordaScelta === null}
            onAuto={() => setCordaScelta(null)}
            suono={preferenze.suono}
            onSuono={(suono) => cambiaPreferenze({ ...preferenze, suono })}
          />
        </div>

        {messaggio && (
          <p className="messaggio" role="alert">
            {messaggio}
          </p>
        )}

        {/* "() => ferma()" e non "ferma": altrimenti riceverebbe l'evento del clic come messaggio */}
        <button
          type="button"
          className={stato === 'fermo' ? 'avvia' : 'avvia acceso'}
          onClick={stato === 'fermo' ? avviaAccordatore : () => ferma()}
          disabled={generatore.analyser !== null}
        >
          {TESTO_PULSANTE[stato]}
        </button>
      </main>

      {/* Sotto la schermata vera, così non la spostano */}
      {MOSTRA_DIAGNOSI && diagnosi && <Diagnosi dati={diagnosi} analyser={analyser} />}
      {/* import.meta.env.DEV è vero solo con "npm run dev": online il pannello non c'è */}
      {import.meta.env.DEV && (
        <PannelloGeneratore generatore={generatore} disabilitato={stato !== 'fermo'} />
      )}
    </>
  )
}

export default App
