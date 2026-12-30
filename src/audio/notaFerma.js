// Dice se la nota si è assestata, cioè se ha smesso di muoversi.
//
// Appena pizzicata, una corda è più tesa e suona un po' alta, poi scende. Scendendo può
// passare per la nota giusta senza fermarsi lì: prima di dire "intonata" bisogna aspettare.

import { cent } from '../musica/note.js'

// Per quanti millisecondi la nota deve restare ferma.
// Provato su iPhone: la 6ª corda può fermarsi per mezzo secondo e poi scendere ancora.
const DURATA = 900

// Di quanti cent può spostarsi in quel tempo ed essere ancora considerata ferma.
// Provato con registrazioni vere: con 1 un LA accordato a volte restava senza verde, con 3 la
// 6ª corda risultava ferma mentre scendeva ancora, piano.
const MOVIMENTO_MASSIMO = 1.25

// Una lettura mancata ogni tanto è normale. Oltre questi millisecondi il suono si è interrotto.
const PAUSA_MASSIMA = 100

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

    // Toglie le letture più vecchie di DURATA, tenendone una che copra l'inizio
    while (recenti.length > 1 && ora - recenti[1].ora >= DURATA) recenti.shift()

    const frequenze = recenti.map((lettura) => lettura.hz)
    const movimento = cent(Math.max(...frequenze), Math.min(...frequenze))
    ferma = ora - recenti[0].ora >= DURATA && movimento <= MOVIMENTO_MASSIMO
    return ferma
  }
}
