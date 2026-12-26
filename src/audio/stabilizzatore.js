// Trasforma le letture "nervose" del microfono in una frequenza ferma da leggere.

import { mediana } from './mediana.js'

// Su quante letture si calcola la mediana. Di più: più fermo, ma più lento a reagire.
const LETTURE = 7

// Sotto questo numero non mostriamo nulla: un rumore isolato non deve sembrare una nota
const LETTURE_MINIME = 3

// Per quanti millisecondi la nota resta visibile dopo che il suono si è spento
const DURATA_MANTENIMENTO = 1000

/**
 * Crea uno stabilizzatore, cioè una funzione che ricorda le ultime letture.
 * Le variabili qui sotto restano "chiuse" dentro la funzione restituita (è una closure):
 * nessun altro può modificarle.
 *
 * La funzione restituita riceve la frequenza letta (null se non c'è una nota) e l'ora in
 * millisecondi. L'ora arriva da fuori, così i test non devono aspettare un secondo vero.
 */
export function creaStabilizzatore() {
  let ultime = []
  let oraUltima = 0

  return function stabilizza(hz, ora) {
    if (hz !== null) {
      ultime.push(hz)
      if (ultime.length > LETTURE) ultime.shift() // toglie la più vecchia
      oraUltima = ora
    } else if (ora - oraUltima > DURATA_MANTENIMENTO) {
      // Silenzio troppo lungo: la prossima nota non va mescolata con quella di prima
      ultime = []
    }

    return ultime.length < LETTURE_MINIME ? null : mediana(ultime)
  }
}
