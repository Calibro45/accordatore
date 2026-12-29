// Il segnale acustico che avvisa quando una corda è intonata.
// Il suono lo crea il browser: non c'è nessun file audio da scaricare.

// Più acuto di qualsiasi nota che cerchiamo (vedi HZ_MASSIMI in filtro.js): se il microfono
// lo sente lo stesso, è più facile che venga scartato.
const HZ_BIP = 1760

// Da 0 (muto) a 1 (il massimo)
const VOLUME_BIP = 0.3

// In secondi, perché la Web Audio API misura il tempo così
const DURATA_BIP = 0.15
const DURATA_SALITA = 0.01

// Per quanti millisecondi non fidarsi del microfono dopo l'inizio del bip. È più lungo del suono:
// ci sono anche il ritardo dell'altoparlante, l'eco della stanza e i campioni che l'analyser
// tiene in memoria (circa 85 millisecondi).
export const DURATA_SORDITA = 400

// Suona una volta sola per corda: "ultima" è la nota (numero MIDI) dell'ultimo bip, oppure null
export function deveSuonare(verde, ultima) {
  return verde !== null && verde !== ultima
}

// Usa il contesto audio già aperto: su iOS uno nuovo potrebbe partire solo con un altro tocco.
export function suonaBip(contesto) {
  const inizio = contesto.currentTime // l'orologio del contesto, in secondi
  const fine = inizio + DURATA_BIP

  const oscillatore = contesto.createOscillator() // senza altre indicazioni fa un'onda sinusoidale
  oscillatore.frequency.value = HZ_BIP

  // Il volume sale e scende gradualmente: un suono tagliato di netto fa "clic"
  const volume = contesto.createGain()
  volume.gain.setValueAtTime(0, inizio)
  volume.gain.linearRampToValueAtTime(VOLUME_BIP, inizio + DURATA_SALITA)
  volume.gain.linearRampToValueAtTime(0, fine)

  // "destination" è l'altoparlante. Qui passa solo il bip, mai il suono del microfono.
  oscillatore.connect(volume)
  volume.connect(contesto.destination)

  // Dopo "stop" il browser elimina da solo i due nodi, che non servono più
  oscillatore.start(inizio)
  oscillatore.stop(fine)
}
