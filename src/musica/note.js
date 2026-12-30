// Le formule che collegano frequenze e note.
// Solo funzioni pure: nessun suono e nessuna grafica, così si testano facilmente.
//
// Ogni nota ha un numero, chiamato MIDI: 69 è il LA a 440 Hz e ogni +1 è un semitono
// (un tasto della chitarra). Il MI basso, per esempio, è 40.

const MIDI_LA = 69
const HZ_LA = 440
const SEMITONI_PER_OTTAVA = 12
const CENT_PER_OTTAVA = 1200 // 100 cent = 1 semitono

const NOMI = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']

// Da numero MIDI a frequenza. Salire di un'ottava raddoppia gli Hz: per questo c'è 2 elevato a.
export function frequenza(midi) {
  return HZ_LA * 2 ** ((midi - MIDI_LA) / SEMITONI_PER_OTTAVA)
}

// Da frequenza alla nota più vicina. È la formula sopra al contrario:
// il logaritmo in base 2 annulla "2 elevato a", poi si arrotonda al semitono.
export function notaVicina(hz) {
  return Math.round(MIDI_LA + SEMITONI_PER_OTTAVA * Math.log2(hz / HZ_LA))
}

// Distanza tra due frequenze: negativa = calante, positiva = crescente.
// Usiamo i cent e non gli Hz perché l'orecchio sente i rapporti: 5 Hz di differenza
// sono circa un semitono sul MI basso, ma molto meno sulle note acute.
export function cent(hz, hzObiettivo) {
  return CENT_PER_OTTAVA * Math.log2(hz / hzObiettivo)
}

// Divide il nome di una nota nelle sue parti, per poterle mostrare con grandezze diverse:
// 37 diventa { lettera: 'C', diesis: '#', ottava: 2 }. Senza diesis, "diesis" è un testo vuoto.
export function scomponiNota(midi) {
  const nome = NOMI[midi % SEMITONI_PER_OTTAVA]
  return {
    lettera: nome[0],
    diesis: nome.slice(1), // tutto ciò che viene dopo la prima lettera
    ottava: Math.floor(midi / SEMITONI_PER_OTTAVA) - 1,
  }
}

// Da numero MIDI a nome con ottava: 40 diventa "E2".
export function nomeNota(midi) {
  const { lettera, diesis, ottava } = scomponiNota(midi)
  return lettera + diesis + ottava
}
