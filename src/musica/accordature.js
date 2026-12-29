// Solo dati: per aggiungere un'accordatura basta scrivere una riga in ACCORDATURE.
//
// id:   il nome salvato nelle preferenze. Una volta pubblicato è meglio non cambiarlo.
// nome: il testo mostrato nel menu.
// note: i numeri MIDI delle corde, dalla 6ª (grave) alla 1ª (acuta).
//       Vuoto per la cromatica: lì si accorda sulla nota più vicina, non su una corda.
export const ACCORDATURE = [
  { id: 'cromatica', nome: 'Cromatica', note: [] },
  { id: 'standard', nome: 'Standard', note: [40, 45, 50, 55, 59, 64] }, // E A D G B E
  { id: 'dropD', nome: 'Drop D', note: [38, 45, 50, 55, 59, 64] }, // D A D G B E
  { id: 'doubleDropD', nome: 'Double Drop D', note: [38, 45, 50, 55, 59, 62] }, // D A D G B D
  { id: 'dropC', nome: 'Drop C', note: [36, 43, 48, 53, 57, 62] }, // C G C F A D
  { id: 'openG', nome: 'Open G', note: [38, 43, 50, 55, 59, 62] }, // D G D G B D
  { id: 'openD', nome: 'Open D', note: [38, 45, 50, 54, 57, 62] }, // D A D F# A D
  { id: 'openE', nome: 'Open E', note: [40, 47, 52, 56, 59, 64] }, // E B E G# B E
  { id: 'openC', nome: 'Open C', note: [36, 43, 48, 55, 60, 64] }, // C G C G C E
  { id: 'openA', nome: 'Open A', note: [40, 45, 52, 57, 61, 64] }, // E A E A C# E
  { id: 'dadgad', nome: 'DADGAD', note: [38, 45, 50, 55, 57, 62] }, // D A D G A D
]

// Di quanto si può abbassare tutta la chitarra, in semitoni
export const TRASPOSIZIONI = [
  { semitoni: 0, nome: 'Nessuna' },
  { semitoni: -1, nome: 'Mezzo tono sotto' },
  { semitoni: -2, nome: 'Un tono sotto' },
]
