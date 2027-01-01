import { useEffect, useRef, useState } from 'react'
import { creaAnalyser } from './creaAnalyser.js'
import { messaggioErrore } from './erroriMicrofono.js'
import { osservaInterruzioni } from './interruzioni.js'
import { impostaSessione } from './sessioneAudio.js'

// Il browser "migliora" la voce per le chiamate, ma così deforma il suono della chitarra.
// Sono richieste, non ordini: il dispositivo può ignorarle.
const OPZIONI_AUDIO = {
  echoCancellation: false,
  noiseSuppression: false,
  autoGainControl: false,
}

const IN_PAUSA = 'Accordatore in pausa. Premi "Avvia" per riprendere.'

// Rilascia tutto quello che una sessione ha aperto.
function chiudiSessione(sessione) {
  sessione?.smettiDiOsservare?.() // "?.()" la chiama solo se esiste già
  // Fermare le tracce è ciò che spegne davvero il microfono (e il pallino arancione su iOS)
  sessione?.flusso?.getTracks().forEach((traccia) => traccia.stop())
  sessione?.contesto.close()
}

/**
 * Apre e chiude il microfono.
 *
 * stato:     'fermo' | 'in attesa' (permesso richiesto) | 'attivo'
 * messaggio: cosa dire all'utente se il microfono si è fermato da solo o non parte, oppure null
 * analyser:  l'AnalyserNode da cui leggere i campioni, oppure null
 */
export function useMicrofono() {
  // useState: valori che, quando cambiano, devono ridisegnare l'interfaccia
  const [stato, setStato] = useState('fermo')
  const [messaggio, setMessaggio] = useState(null)
  const [analyser, setAnalyser] = useState(null)
  const [diagnosi, setDiagnosi] = useState(null)

  // useRef: un valore da ricordare che NON deve ridisegnare nulla.
  // Contiene le risorse aperte ora, oppure null se il microfono è fermo.
  const sessioneCorrente = useRef(null)

  function ferma(motivo = null) {
    chiudiSessione(sessioneCorrente.current)
    sessioneCorrente.current = null
    setStato('fermo')
    setMessaggio(motivo)
    setAnalyser(null)
    setDiagnosi(null)
  }

  async function avvia() {
    if (sessioneCorrente.current) return // già avviato, per esempio con un doppio tocco

    // Senza HTTPS (o localhost) navigator.mediaDevices non esiste proprio
    if (!navigator.mediaDevices?.getUserMedia || !window.AudioContext) {
      setMessaggio(messaggioErrore({ name: 'BrowserNonCompatibile' }))
      return
    }

    setMessaggio(null)
    setStato('in attesa')

    // Se prima si è ascoltata una nota, il tipo è 'playback', che non permette il microfono
    impostaSessione('auto')

    // L'AudioContext va creato qui, prima di ogni "await": iOS lo fa partire
    // solo se nasce direttamente dal tocco dell'utente.
    const sessione = { contesto: new AudioContext(), flusso: null, sorgente: null }
    sessioneCorrente.current = sessione

    // Durante ogni "await" l'utente può premere "Annulla". In quel caso la sessione
    // corrente non è più questa, e ciò che arriva in ritardo non va usato.
    const annullata = () => sessioneCorrente.current !== sessione

    try {
      const flusso = await navigator.mediaDevices.getUserMedia({ audio: OPZIONI_AUDIO })
      if (annullata()) {
        // Il permesso è arrivato tardi: senza questa riga il microfono resterebbe acceso
        flusso.getTracks().forEach((traccia) => traccia.stop())
        return
      }
      sessione.flusso = flusso

      // L'utente può aver cambiato app mentre il permesso era ancora in attesa
      if (document.hidden) {
        ferma(IN_PAUSA)
        return
      }

      await sessione.contesto.resume() // non fa nulla se il contesto è già attivo
      if (annullata()) return

      // Il segnale va dal microfono all'analyser e si ferma lì. Non lo colleghiamo
      // alle casse (contesto.destination), altrimenti fischierebbe.
      const nodo = creaAnalyser(sessione.contesto)
      // Teniamo un riferimento alla sorgente, così il browser non la elimina dalla memoria
      sessione.sorgente = sessione.contesto.createMediaStreamSource(flusso)
      sessione.sorgente.connect(nodo)

      const [traccia] = flusso.getAudioTracks()
      // "ended" scatta se il microfono sparisce da solo (cuffie scollegate, permesso
      // revocato), non quando lo fermiamo noi.
      traccia.addEventListener('ended', () => {
        if (!annullata()) ferma('Il microfono si è scollegato. Premi "Avvia" per riprovare.')
      })

      // Telefonata, app in secondo piano... Chiudiamo tutto invece di aspettare che l'audio
      // torni: su iOS un contesto interrotto a volte non riparte. Una sessione nuova è più sicura.
      sessione.smettiDiOsservare = osservaInterruzioni(
        { pagina: document, contesto: sessione.contesto, traccia },
        () => ferma(IN_PAUSA),
      )

      setAnalyser(nodo)
      setDiagnosi({
        microfono: traccia.label,
        frequenza: sessione.contesto.sampleRate, // spesso 48000, ma non è garantito
        opzioni: traccia.getSettings(), // quello che il dispositivo ha applicato davvero
      })
      setStato('attivo')
    } catch (problema) {
      if (!annullata()) ferma(messaggioErrore(problema))
    }
  }

  // La funzione restituita da useEffect viene eseguita quando il componente sparisce:
  // è la rete di sicurezza che chiude il microfono anche senza premere "Ferma".
  useEffect(() => {
    return () => {
      chiudiSessione(sessioneCorrente.current)
      sessioneCorrente.current = null
    }
  }, [])

  return { stato, messaggio, analyser, diagnosi, avvia, ferma }
}
