// Solo dati: per aggiungere un'accordatura basta scrivere una riga in ACCORDATURE.
//
// id:        il nome salvato nelle preferenze. Una volta pubblicato è meglio non cambiarlo.
//            Non si può ripetere, nemmeno tra strumenti diversi.
// strumento: l'id di uno strumento di strumenti.js, oppure 'tutti'.
// nome:      il testo mostrato nel menu.
// note:      i numeri MIDI delle corde, dalla più grave alla più acuta.
//            Vuoto per la cromatica: lì si accorda sulla nota più vicina, non su una corda.
//
// Il commento qui sotto dice a Prettier di lasciare ogni accordatura su una riga sola.
// prettier-ignore
export const ACCORDATURE = [
  { id: 'cromatica', strumento: 'tutti', nome: 'Cromatica', note: [] },
  { id: 'standard', strumento: 'chitarra', nome: 'Standard', note: [40, 45, 50, 55, 59, 64] }, // E A D G B E
  { id: 'dropD', strumento: 'chitarra', nome: 'Drop D', note: [38, 45, 50, 55, 59, 64] }, // D A D G B E
  { id: 'doubleDropD', strumento: 'chitarra', nome: 'Double Drop D', note: [38, 45, 50, 55, 59, 62] }, // D A D G B D
  { id: 'dropC', strumento: 'chitarra', nome: 'Drop C', note: [36, 43, 48, 53, 57, 62] }, // C G C F A D
  { id: 'openG', strumento: 'chitarra', nome: 'Open G', note: [38, 43, 50, 55, 59, 62] }, // D G D G B D
  { id: 'openD', strumento: 'chitarra', nome: 'Open D', note: [38, 45, 50, 54, 57, 62] }, // D A D F# A D
  { id: 'openE', strumento: 'chitarra', nome: 'Open E', note: [40, 47, 52, 56, 59, 64] }, // E B E G# B E
  { id: 'openC', strumento: 'chitarra', nome: 'Open C', note: [36, 43, 48, 55, 60, 64] }, // C G C G C E
  { id: 'openA', strumento: 'chitarra', nome: 'Open A', note: [40, 45, 52, 57, 61, 64] }, // E A E A C# E
  { id: 'dadgad', strumento: 'chitarra', nome: 'DADGAD', note: [38, 45, 50, 55, 57, 62] }, // D A D G A D
  { id: 'bassoStandard', strumento: 'basso', nome: 'Standard', note: [28, 33, 38, 43] }, // E A D G
  { id: 'bassoDropD', strumento: 'basso', nome: 'Drop D', note: [26, 33, 38, 43] }, // D A D G
]

// Di quanto si può abbassare tutto lo strumento, in semitoni.
// I nomi sono corti perché tre menu devono stare in una riga sola sul telefono.
export const TRASPOSIZIONI = [
  { semitoni: 0, nome: 'Normale' },
  { semitoni: -1, nome: '−½ tono' },
  { semitoni: -2, nome: '−1 tono' },
]
