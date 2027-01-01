// Il riverbero: l'eco di una stanza che non c'è. Rende meno "finti" i suoni creati dal browser.

const HZ_TAGLIO = 3200 // sopra si taglia: nelle stanze vere gli acuti si spengono per primi

// L'impronta di una stanza: tanti echi vicinissimi e disordinati, cioè rumore, che si spengono
// piano. Due canali diversi, così in cuffia il suono sembra largo.
function creaImpronta(contesto, durata) {
  const campioni = Math.round(contesto.sampleRate * durata)
  const impronta = contesto.createBuffer(2, campioni, contesto.sampleRate)

  for (let canale = 0; canale < 2; canale++) {
    const dati = impronta.getChannelData(canale)
    for (let i = 0; i < campioni; i++) {
      const rumore = Math.random() * 2 - 1 // tra -1 e +1, come ogni campione audio
      dati[i] = rumore * (1 - i / campioni) ** 3.2 // l'esponente decide quanto in fretta si spegne
    }
  }
  return impronta
}

// Restituisce il nodo in cui far entrare il suono: ne esce sia pulito sia con il riverbero.
//
// arrivo: il nodo a cui mandare il risultato, per esempio contesto.destination
// durata: quanto è lunga la coda, in secondi
// volume: quanto si sente l'eco. 0 è niente, e più è alto più il suono sembra lontano.
export function creaRiverbero(contesto, { arrivo, durata, volume }) {
  const ingresso = contesto.createGain()
  ingresso.connect(arrivo) // il suono pulito

  // Il ConvolverNode ripete il suono per ogni eco dell'impronta
  const stanza = contesto.createConvolver()
  stanza.buffer = creaImpronta(contesto, durata)

  const taglio = contesto.createBiquadFilter()
  taglio.type = 'lowpass' // lascia passare solo ciò che è più grave di "frequency"
  taglio.frequency.value = HZ_TAGLIO

  const livello = contesto.createGain()
  livello.gain.value = volume

  // connect restituisce il nodo di arrivo, quindi i collegamenti si possono mettere in fila
  ingresso.connect(stanza).connect(taglio).connect(livello).connect(arrivo)
  return ingresso
}
