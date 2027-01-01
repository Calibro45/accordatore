// La nota di una corda, da ascoltare per accordare a orecchio.
//
// Una corda vera non fa una nota sola: insieme alla fondamentale, che dà il nome alla nota, suonano
// le armoniche, cioè 2, 3, 4... volte la sua frequenza. Qui servono anche a un'altra cosa:
// l'altoparlante di un telefono rende poco le note gravi, ma se sente le armoniche l'orecchio
// ricostruisce da solo la fondamentale che manca.

import { creaRiverbero } from './riverbero.js'

// Tutti i tempi sono in secondi, perché la Web Audio API li misura così
export const DURATA = 5
const DURATA_SALITA = 0.008 // quasi subito, come una corda pizzicata
const DURATA_CHIUSURA = 0.05 // quando si interrompe la nota prima che finisca

// Oltre questa frequenza le armoniche darebbero solo un suono metallico.
// Le corde gravi ne hanno molte di più sotto questo limite, ed è ciò che le fa sentire.
const HZ_ARMONICHE = 1500

// Più corto di quello dell'accordo: dà un po' di profondità, ma la nota deve restare
// pulita. Il chorus invece qui non va usato: le sue copie scordate renderebbero incerta la nota.
const DURATA_RIVERBERO = 0.9
const VOLUME_RIVERBERO = 0.8

// Il più alto possibile senza che la nota più grave superi 1, il massimo: oltre, il suono gracchia
const VOLUME = 0.27
// Una discesa esponenziale non può arrivare a 0: ci si ferma dove non si sente più niente
const QUASI_ZERO = 0.001

// Le armoniche di una corda, dalla fondamentale in su. Restituisce una lista di
// { hz, forza, durata }: le più acute sono più deboli e si spengono prima, come su una corda vera.
export function creaArmoniche(hz) {
  const armoniche = []
  for (let numero = 1; numero * hz <= HZ_ARMONICHE; numero++) {
    armoniche.push({
      hz: numero * hz,
      // Le due radici fanno calare i valori piano: la 4ª armonica ha metà della forza, non un quarto
      forza: 1 / Math.sqrt(numero),
      durata: DURATA / Math.sqrt(Math.sqrt(numero)),
    })
  }
  return armoniche
}

// Fa suonare la nota. Restituisce la funzione che la interrompe e chiude il contesto.
export function suonaCorda(contesto, hz) {
  const adesso = contesto.currentTime // l'orologio del contesto
  const armoniche = creaArmoniche(hz)

  // Da qui passa tutto il suono. Più armoniche ci sono, più il totale è forte: la divisione
  // riporta tutte le corde allo stesso volume. I suoni diversi non si sommano uno a uno,
  // perché in parte si annullano: per questo si usa la radice della somma dei quadrati.
  const forzaTotale = Math.sqrt(armoniche.reduce((somma, { forza }) => somma + forza ** 2, 0))
  const uscita = contesto.createGain()
  uscita.gain.value = VOLUME / forzaTotale
  uscita.connect(contesto.destination)

  const ingresso = creaRiverbero(contesto, {
    arrivo: uscita, // e non l'altoparlante: così interrompendo la nota si zittisce anche l'eco
    durata: DURATA_RIVERBERO,
    volume: VOLUME_RIVERBERO,
  })

  armoniche.forEach((armonica) => {
    const fine = adesso + armonica.durata

    const oscillatore = contesto.createOscillator() // fa un'onda sinusoidale, cioè un suono puro
    oscillatore.frequency.value = armonica.hz

    // Il volume sale e scende gradualmente: un suono tagliato di netto fa "clic"
    const volume = contesto.createGain()
    volume.gain.setValueAtTime(0, adesso)
    volume.gain.linearRampToValueAtTime(armonica.forza, adesso + DURATA_SALITA)
    volume.gain.exponentialRampToValueAtTime(QUASI_ZERO, fine)

    oscillatore.connect(volume).connect(ingresso)
    oscillatore.start(adesso)
    oscillatore.stop(fine)
  })

  return () => {
    // L'ultimo numero dice quanto in fretta si scende: dopo 5 volte quel tempo è quasi silenzio
    uscita.gain.setTargetAtTime(0, contesto.currentTime, DURATA_CHIUSURA / 5)
    setTimeout(() => contesto.close(), DURATA_CHIUSURA * 1000) // setTimeout vuole i millisecondi
  }
}
