import { useEffect, useRef, useState } from 'react'
import { frequenza } from '../musica/note.js'
import { DURATA, suonaCorda } from './notaCorda.js'
import { impostaSessione } from './sessioneAudio.js'

/**
 * Fa sentire la nota di una corda, una alla volta.
 *
 * corda:  la posizione della corda che sta suonando (0 è la più grave), oppure null
 * suona:  da chiamare nel gestore del tocco, con la posizione e la nota (numero MIDI)
 * smetti: interrompe la nota. Non fa nulla se c'è già silenzio.
 */
export function useNotaCorda() {
  const [corda, setCorda] = useState(null)
  // { interrompi, timer } mentre una nota suona, altrimenti null
  const suono = useRef(null)

  function smetti() {
    suono.current?.interrompi()
    clearTimeout(suono.current?.timer)
    suono.current = null
    setCorda(null)
  }

  function suona(posizione, nota) {
    smetti() // se ne stava suonando un'altra

    // Prima di creare il contesto: così nasce già con le regole giuste
    impostaSessione('playback')
    // Un contesto nuovo per ogni nota: su iOS parte solo se nasce dal tocco dell'utente
    const interrompi = suonaCorda(new AudioContext(), frequenza(nota))
    // A fine nota chiudiamo tutto: un contesto aperto consuma batteria anche in silenzio
    const timer = setTimeout(smetti, DURATA * 1000)
    suono.current = { interrompi, timer }
    setCorda(posizione)
  }

  // Ferma la nota anche se il componente sparisce mentre suona
  useEffect(() => {
    return () => {
      suono.current?.interrompi()
      clearTimeout(suono.current?.timer)
      suono.current = null
    }
  }, [])

  return { corda, suona, smetti }
}
