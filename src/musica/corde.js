// Dalle note di un'accordatura alla corda da accordare.
// Solo funzioni pure, come in note.js.

import { cent, frequenza, notaVicina } from './note.js'

// Entro questo scarto, in cent, la corda si considera intonata
const TOLLERANZA = 3

const OTTAVA = 1200 // in cent

// Quanto si può essere lontani dall'ottava esatta perché sia un errore di lettura. Deve restare
// piccolo: due corde più in là, sul basso, la nota è solo 200 cent sotto l'ottava.
const MARGINE_OTTAVA = 100

// Sposta tutte le corde dello stesso numero di semitoni: -1 è mezzo tono sotto.
export function trasponi(note, semitoni) {
  return note.map((nota) => nota + semitoni)
}

// Restituisce la posizione della corda più vicina al suono: 0 è la più grave.
export function cordaPiuVicina(hz, note) {
  // Math.abs toglie il segno: qui conta quanto è lontana, non da che parte
  const distanze = note.map((nota) => Math.abs(cent(hz, frequenza(nota))))
  return distanze.indexOf(Math.min(...distanze))
}

// Decide quale nota bisogna raggiungere. Restituisce { corda, nota }:
//
// corda: la posizione (0 è la più grave), oppure null se non c'è una corda da indicare
// nota:  il numero MIDI da raggiungere, oppure null se non si sa ancora quale sia
export function trovaObiettivo({ hz, note, cordaScelta }) {
  // Cromatica. Va controllata per prima: una corda scelta a mano prima di passare
  // alla cromatica è ancora in memoria, ma qui non esiste.
  if (note.length === 0) {
    return { corda: null, nota: hz === null ? null : notaVicina(hz) }
  }

  // Il confronto con null è voluto: "if (cordaScelta)" salterebbe la più grave, la numero 0
  if (cordaScelta !== null) return { corda: cordaScelta, nota: note[cordaScelta] }

  // In automatico, senza suono, non si può sapere quale corda si vuole accordare
  if (hz === null) return { corda: null, nota: null }

  const corda = cordaPiuVicina(hz, note)
  return { corda, nota: note[corda] }
}

// Se il suono è un'ottava sopra la nota da raggiungere, lo riporta giù. Altrimenti non lo tocca.
//
// In certi punti di una stanza le note gravi quasi si cancellano, e al microfono arriva solo
// l'ottava sopra. Va usata solo con la corda scelta a mano: in automatico non sappiamo quale corda
// suona, e potrebbe essere davvero un'altra, un'ottava più in alto.
export function togliOttavaSopra(hz, nota) {
  if (hz === null) return null
  const distanzaDallOttava = Math.abs(cent(hz, frequenza(nota)) - OTTAVA)
  return distanzaDallOttava <= MARGINE_OTTAVA ? hz / 2 : hz
}

export function eIntonata(scarto) {
  return Math.abs(scarto) <= TOLLERANZA
}

// Decide se il segnale verde è acceso. Restituisce la nota accordata, oppure null se è spento.
//
// Per accendersi serve una nota intonata e ferma. Una volta acceso si spegne solo se la nota
// esce dalla zona giusta: un piccolo movimento lì dentro non conta. Per questo la funzione
// deve sapere qual era la risposta precedente.
export function notaAccordata(precedente, { obiettivo, scarto, ferma }) {
  if (scarto === null || !eIntonata(scarto)) return null
  // Confrontare la nota serve quando si passa a un'altra corda: il verde non va ereditato
  return ferma || precedente === obiettivo ? obiettivo : null
}

// Dice cosa fare con la corda. Tendere alza la nota, allentare la abbassa.
export function indicazione(scarto) {
  if (eIntonata(scarto)) return 'Intonata'
  return scarto < 0 ? 'Tendi' : 'Allenta'
}
