// Dice se la nota si è assestata, cioè se ha smesso di muoversi.
//
// Appena pizzicata, una corda è più tesa e suona un po' alta, poi scende. Scendendo può
// passare per la nota giusta senza fermarsi lì: prima di dire "intonata" bisogna aspettare.

import { cent } from '../musica/note.js'

// La nota è ferma se rispetta almeno una di queste regole.
//
// durata:    per quanti millisecondi deve restare ferma
// movimento: di quanti cent può spostarsi in quel tempo
//
// I valori vengono da prove su iPhone e con registrazioni vere. Accorciare le durate fa accendere
// il verde su corde ancora in discesa: la 6ª, per esempio, può fermarsi mezzo secondo e poi calare.
const REGOLE = [
  // Quasi immobile: basta poco tempo
  { durata: 900, movimento: 1.25 },
  // Quando il suono si affievolisce la lettura oscilla di più: serve più tempo per fidarsi
  { durata: 1500, movimento: 3 },
]

// Le letture più vecchie di così non servono a nessuna regola
const DURATA_MASSIMA = Math.max(...REGOLE.map((regola) => regola.durata))

// Una lettura mancata ogni tanto è normale. Oltre questi millisecondi il suono si è interrotto.
const PAUSA_MASSIMA = 100

function rispetta({ durata, movimento }, letture, ora) {
  // La lettura più recente tra quelle abbastanza vecchie: da lì in poi copriamo tutta la durata
  const inizio = letture.findLastIndex((lettura) => ora - lettura.ora >= durata)
  if (inizio === -1) return false // la nota suona da troppo poco tempo

  const frequenze = letture.slice(inizio).map((lettura) => lettura.hz)
  return cent(Math.max(...frequenze), Math.min(...frequenze)) <= movimento
}

/**
 * Crea un controllo che ricorda le letture più recenti (una closure,
 * come lo stabilizzatore).
 *
 * La funzione restituita riceve la frequenza stabilizzata, oppure null se in questo momento
 * non si sente nulla, e l'ora in millisecondi. Restituisce true se la nota è ferma.
 */
export function creaControlloFerma() {
  let recenti = [] // { hz, ora }, dalla più vecchia alla più nuova
  let ferma = false

  return function controllaFerma(hz, ora) {
    // Senza suono non sappiamo nulla di nuovo: vale l'ultima risposta. Così una nota
    // trattenuta sullo schermo resta com'era, ma non può diventare "ferma" da sola.
    if (hz === null) return ferma

    const ultima = recenti.at(-1) // at(-1) è l'ultimo elemento, undefined se l'array è vuoto
    if (ultima && ora - ultima.ora > PAUSA_MASSIMA) recenti = []
    recenti.push({ hz, ora })

    // Toglie le letture troppo vecchie, tenendone una che copra l'inizio
    while (recenti.length > 1 && ora - recenti[1].ora >= DURATA_MASSIMA) recenti.shift()

    // some: basta che una regola sia rispettata
    ferma = REGOLE.some((regola) => rispetta(regola, recenti, ora))
    return ferma
  }
}
