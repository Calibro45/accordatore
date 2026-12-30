// Il segnale acustico che avvisa quando una corda è intonata: un accordo breve, con due effetti
// presi dal mondo della chitarra, chorus e riverbero.
// Il suono lo crea il browser: non c'è nessun file audio da scaricare.

// DO, MI e SOL acuti, in Hz: insieme fanno un accordo maggiore. Sono più acute di qualsiasi nota
// che cerchiamo (vedi HZ_MASSIMI in filtro.js) e l'altoparlante di un telefono le rende bene.
export const NOTE_ACCORDO = [1046.5, 1318.5, 1568]

// Tutti i tempi sono in secondi, perché la Web Audio API li misura così
const RITARDO_NOTA = 0.06 // ogni nota parte un attimo dopo la precedente, come in un arpeggio
const DURATA_NOTA = 0.9
const DURATA_SALITA = 0.012

// Il chorus: ogni nota suona tre volte insieme, e due copie sono scordate di pochi cent.
// Le copie si inseguono, e il suono ondeggia invece di restare fermo.
const COPIE = [-6, 0, 6]

// Il riverbero: l'eco di una stanza che non c'è
const DURATA_RIVERBERO = 1.3
const VOLUME_RIVERBERO = 0.8
const HZ_RIVERBERO = 3200 // sopra si taglia: nelle stanze vere gli acuti si spengono per primi

// Da 0 (muto) a 1 (il massimo)
const VOLUME_NOTA = 0.16
// Una discesa esponenziale non può arrivare a 0: ci si ferma dove non si sente più niente
const QUASI_ZERO = 0.0003

// Per quanti millisecondi non fidarsi del microfono dopo l'inizio del segnale. Le tre note
// insieme si ripetono 262 volte al secondo, e il rilevatore le scambierebbe per un DO4: bisogna
// aspettare che si spenga anche la coda del riverbero.
export const DURATA_SORDITA = 1500

// Suona una volta sola per corda: "ultima" è la nota (numero MIDI) dell'ultimo segnale, o null
export function deveSuonare(verde, ultima) {
  return verde !== null && verde !== ultima
}

// L'impronta di una stanza: tanti echi vicinissimi e disordinati, cioè rumore, che si spengono
// piano. Due canali diversi, così in cuffia il suono sembra largo.
function creaImpronta(contesto) {
  const campioni = Math.round(contesto.sampleRate * DURATA_RIVERBERO)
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
function creaRiverbero(contesto) {
  const ingresso = contesto.createGain()
  ingresso.connect(contesto.destination) // il suono pulito va diretto all'altoparlante

  // Il ConvolverNode ripete il suono per ogni eco dell'impronta
  const stanza = contesto.createConvolver()
  stanza.buffer = creaImpronta(contesto)

  const taglio = contesto.createBiquadFilter()
  taglio.type = 'lowpass' // lascia passare solo ciò che è più grave di "frequency"
  taglio.frequency.value = HZ_RIVERBERO

  const volume = contesto.createGain()
  volume.gain.value = VOLUME_RIVERBERO

  // connect restituisce il nodo di arrivo, quindi i collegamenti si possono mettere in fila
  ingresso.connect(stanza).connect(taglio).connect(volume).connect(contesto.destination)
  return ingresso
}

function suonaNota(contesto, uscita, { hz, scordata, inizio }) {
  const fine = inizio + DURATA_NOTA

  const oscillatore = contesto.createOscillator() // senza altre indicazioni fa un'onda sinusoidale
  oscillatore.frequency.value = hz
  oscillatore.detune.value = scordata // in cent

  // Il volume sale e scende gradualmente: un suono tagliato di netto fa "clic"
  const volume = contesto.createGain()
  volume.gain.setValueAtTime(0, inizio)
  // Diviso per la radice delle copie: tre suoni quasi uguali insieme sono più forti di uno
  volume.gain.linearRampToValueAtTime(
    VOLUME_NOTA / Math.sqrt(COPIE.length),
    inizio + DURATA_SALITA,
  )
  volume.gain.exponentialRampToValueAtTime(QUASI_ZERO, fine) // si spegne come una corda

  oscillatore.connect(volume).connect(uscita)

  // Dopo "stop" il browser elimina da solo i nodi che non servono più
  oscillatore.start(inizio)
  oscillatore.stop(fine)
}

// Usa il contesto audio già aperto: su iOS uno nuovo potrebbe partire solo con un altro tocco.
export function suonaSegnale(contesto) {
  // Nel riverbero passa solo il segnale, mai il suono del microfono
  const uscita = creaRiverbero(contesto)
  const adesso = contesto.currentTime // l'orologio del contesto

  NOTE_ACCORDO.forEach((hz, posizione) => {
    const inizio = adesso + posizione * RITARDO_NOTA
    COPIE.forEach((scordata) => suonaNota(contesto, uscita, { hz, scordata, inizio }))
  })
}
