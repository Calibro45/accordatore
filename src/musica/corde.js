// Dalle note di un'accordatura alla corda da accordare.
// Solo funzioni pure, come in note.js.

import { cent, frequenza } from './note.js'

// Entro questo scarto, in cent, la corda si considera intonata
const TOLLERANZA = 3

// Sposta tutte le corde dello stesso numero di semitoni: -1 è mezzo tono sotto.
export function trasponi(note, semitoni) {
  return note.map((nota) => nota + semitoni)
}

// Restituisce la posizione della corda più vicina al suono: 0 è la 6ª corda, 5 è la 1ª.
export function cordaPiuVicina(hz, note) {
  // Math.abs toglie il segno: qui conta quanto è lontana, non da che parte
  const distanze = note.map((nota) => Math.abs(cent(hz, frequenza(nota))))
  return distanze.indexOf(Math.min(...distanze))
}

export function eIntonata(scarto) {
  return Math.abs(scarto) <= TOLLERANZA
}

// Dice cosa fare con la corda. Tendere alza la nota, allentare la abbassa.
export function indicazione(scarto) {
  if (eIntonata(scarto)) return 'Intonata'
  return scarto < 0 ? 'Tendi' : 'Allenta'
}
