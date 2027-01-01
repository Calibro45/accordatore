// Il segnale acustico che avvisa quando una corda è intonata: un accordo breve, con due effetti
// presi dal mondo della chitarra, chorus e riverbero.
// Il suono lo crea il browser: non c'è nessun file audio da scaricare.

import { creaRiverbero } from './riverbero.js'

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

const DURATA_RIVERBERO = 1.3
const VOLUME_RIVERBERO = 0.8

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
  const uscita = creaRiverbero(contesto, {
    arrivo: contesto.destination,
    durata: DURATA_RIVERBERO,
    volume: VOLUME_RIVERBERO,
  })
  const adesso = contesto.currentTime // l'orologio del contesto

  NOTE_ACCORDO.forEach((hz, posizione) => {
    const inizio = adesso + posizione * RITARDO_NOTA
    COPIE.forEach((scordata) => suonaNota(contesto, uscita, { hz, scordata, inizio }))
  })
}
