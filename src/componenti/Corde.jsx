import { nomeNota } from '../musica/note.js'

// "Auto" e un pulsante per ogni corda.
//
// scelta:  posizione della corda scelta a mano, oppure null se siamo in automatico
// attuale: posizione della corda che si sta accordando, oppure null se non c'è suono
function Corde({ note, scelta, attuale, onScegli }) {
  return (
    <div className="corde" role="group" aria-label="Corda da accordare">
      {/* aria-pressed dice anche a chi usa un lettore di schermo quale pulsante è attivo */}
      <button
        type="button"
        className="auto"
        aria-pressed={scelta === null}
        onClick={() => onScegli(null)}
      >
        Auto
      </button>

      {note.map((nota, posizione) => (
        <button
          // La posizione va bene come key perché le corde non cambiano mai ordine
          key={posizione}
          type="button"
          className={posizione === attuale ? 'attuale' : undefined}
          aria-pressed={posizione === scelta}
          onClick={() => onScegli(posizione)}
        >
          {/* La prima nota della lista è la corda più grave, cioè la 6ª */}
          <small>{note.length - posizione}ª</small>
          {nomeNota(nota)}
        </button>
      ))}
    </div>
  )
}

export default Corde
