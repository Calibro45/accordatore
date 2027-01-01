import { useEffect } from 'react'
import { tieniSchermoAcceso } from './schermoAcceso.js'

/**
 * Tiene acceso lo schermo finché "attivo" è true.
 *
 * Se l'app va in secondo piano il browser annulla la richiesta da solo. Non serve rifarla al
 * ritorno, perché in quel caso l'accordatore si ferma: la rifarà il prossimo "Avvia".
 */
export function useSchermoAcceso(attivo) {
  useEffect(() => {
    if (!attivo) return
    // React chiama la funzione restituita quando "attivo" cambia o il componente sparisce
    return tieniSchermoAcceso()
  }, [attivo])
}
