import { nomeNota } from '../musica/note.js'

// Un pulsante per ogni corda. "Auto" sta in Comandi.jsx.
//
// scelta:    posizione della corda scelta a mano, oppure null se siamo in automatico
// attuale:   posizione della corda che si sta accordando, oppure null se non c'è suono
// accordata: true quando quella corda è a posto e la nota è ferma
function Corde({ note, scelta, attuale, accordata, onScegli }) {
  return (
    <div
      className="corde"
      role="group"
      aria-label="Corda da accordare"
      // Una variabile CSS: dice a index.css quante colonne servono (6 o 4)
      style={{ '--numero-corde': note.length }}
    >
      {note.map((nota, posizione) => {
        // "accordata" vale per tutta l'app: va colorata solo la corda che si sta accordando
        let classe = posizione === attuale ? 'attuale' : undefined
        if (accordata && posizione === attuale) {
          classe = 'accordata'
        }

        return (
          <button
            // La posizione va bene come key perché le corde non cambiano mai ordine
            key={posizione}
            type="button"
            className={classe}
            aria-pressed={posizione === scelta}
            onClick={() => onScegli(posizione)}
          >
            {/* La prima nota della lista è la corda più grave: la 6ª sulla chitarra, la 4ª sul basso */}
            <small>{note.length - posizione}ª</small>
            {nomeNota(nota)}
          </button>
        )
      })}
    </div>
  )
}

export default Corde
