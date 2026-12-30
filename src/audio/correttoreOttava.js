// Corregge gli errori di ottava, e delle altre armoniche, mentre una corda si spegne.
//
// Una corda non vibra a una sola frequenza: insieme alla nota ci sono le armoniche, al doppio,
// al triplo e così via. Quando il suono è debole il rilevatore può confondersi e leggere la nota
// un'ottava sopra (il doppio degli Hz) o sotto (la metà), oppure un'altra armonica: il triplo
// di un LA, per esempio, sembra un MI cantino.
//
// Una corda che si sta spegnendo però non può cambiare nota da sola: serve una nuova pennata,
// che si riconosce perché il volume risale.

import { cent } from '../musica/note.js'

// Per quanti millisecondi una nota deve durare prima di fidarsi della sua ottava
const DURATA_CONFERMA = 500

// Entro questi cent due letture sono la stessa nota
const STESSA_NOTA = 30

// Di quante volte deve risalire il volume perché sia una nuova pennata
const AUMENTO_PENNATA = 1.3

function eStessaNota(hz, altri) {
  return Math.abs(cent(hz, altri)) <= STESSA_NOTA
}

// Riporta vicino al riferimento una frequenza che ne è un multiplo (2, 3, 4 volte...) o una
// frazione (la metà, un terzo...). Math.round trova quante volte una sta nell'altra.
// Se la nota è davvero un'altra, il risultato resta lontano dal riferimento e chi chiama lo scarta.
function portaVicino(hz, riferimento) {
  if (hz >= riferimento) return hz / Math.round(hz / riferimento)
  return hz * Math.round(riferimento / hz)
}

/**
 * Crea un correttore, che ricorda la nota della corda in corso (una closure).
 *
 * La funzione restituita va chiamata a ogni lettura, anche quando non c'è una nota (hz null),
 * perché deve seguire il volume. Restituisce la frequenza corretta, oppure null.
 */
export function creaCorrettoreOttava() {
  let confermata = null // la nota di cui ci fidiamo, in Hz
  let candidata = null // { hz, inizio }: una nota nuova, che deve ancora durare abbastanza
  let volumeMinimo = Infinity // il più basso dall'ultima pennata

  return function correggiOttava(hz, volume, ora) {
    if (volume > volumeMinimo * AUMENTO_PENNATA) {
      // Nuova pennata: può essere un'altra corda, quindi si ricomincia da capo
      confermata = null
      candidata = null
      volumeMinimo = volume
    }
    volumeMinimo = Math.min(volumeMinimo, volume)

    if (hz === null) return null

    if (confermata !== null) {
      const corretta = portaVicino(hz, confermata)
      if (eStessaNota(corretta, confermata)) {
        confermata = corretta // così segue la nota mentre si gira la chiavetta
        candidata = null
        return corretta
      }
    }

    // Non è la nota di prima, nemmeno una sua armonica
    if (candidata !== null && eStessaNota(hz, candidata.hz)) candidata.hz = hz
    else candidata = { hz, inizio: ora }

    if (ora - candidata.inizio >= DURATA_CONFERMA) confermata = candidata.hz
    return hz
  }
}
