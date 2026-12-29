// Dice se la nota si è assestata, cioè se ha smesso di muoversi.
//
// Appena pizzicata, una corda è più tesa e suona un po' alta, poi scende. Scendendo può
// passare per la nota giusta senza fermarsi lì: prima di dire "intonata" bisogna aspettare.

import { cent } from '../musica/note.js'

// Per quanti millisecondi la nota deve restare ferma
const DURATA = 500

// Di quanti cent può spostarsi in quel tempo. Le soglie sono due: per diventare "ferma" serve
// poco movimento, per smettere di esserlo ne serve di più. Con una soglia sola, una nota
// proprio al limite farebbe lampeggiare il segnale. Questa tecnica si chiama isteresi.
const MOVIMENTO_PER_FERMARSI = 2
const MOVIMENTO_PER_RIPARTIRE = 4

// Una lettura mancata ogni tanto è normale. Oltre questi millisecondi il suono si è interrotto.
const PAUSA_MASSIMA = 100

/**
 * Crea un controllo che ricorda le letture dell'ultimo mezzo secondo (una closure,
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

    // Toglie le letture più vecchie di mezzo secondo, tenendone una che copra l'inizio
    while (recenti.length > 1 && ora - recenti[1].ora >= DURATA) recenti.shift()

    const frequenze = recenti.map((lettura) => lettura.hz)
    const movimento = cent(Math.max(...frequenze), Math.min(...frequenze))
    const limite = ferma ? MOVIMENTO_PER_RIPARTIRE : MOVIMENTO_PER_FERMARSI
    ferma = ora - recenti[0].ora >= DURATA && movimento <= limite
    return ferma
  }
}
