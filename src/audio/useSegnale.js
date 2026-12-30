import { useEffect, useRef } from 'react'
import { deveSuonare, DURATA_SORDITA, suonaSegnale } from './segnale.js'

/**
 * Suona il segnale quando una corda diventa intonata.
 *
 * analyser:  quello in uso, oppure null se l'accordatore è fermo
 * verde:     la nota accordata in questo momento (numero MIDI), oppure null
 * acceso:    la scelta dell'utente
 * ignoraPer: la funzione di usePitch che sospende le letture, così il segnale non viene ascoltato
 */
export function useSegnale({ analyser, verde, acceso, ignoraPer }) {
  // La nota dell'ultimo segnale. È un ref perché cambiarla non deve ridisegnare nulla.
  const ultima = useRef(null)

  // A ogni "Avvia" o "Ferma" si ricomincia: la stessa corda può suonare di nuovo
  useEffect(() => {
    ultima.current = null
  }, [analyser])

  // Il suono parte da qui e non mentre React disegna: React può ridisegnare più volte
  // per lo stesso cambiamento, e il segnale si ripeterebbe.
  useEffect(() => {
    if (!analyser || !acceso || !deveSuonare(verde, ultima.current)) return

    ultima.current = verde
    ignoraPer(DURATA_SORDITA)
    suonaSegnale(analyser.context)
  }, [analyser, verde, acceso, ignoraPer])
}
