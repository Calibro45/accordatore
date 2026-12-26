import { indicazione } from '../musica/corde.js'
import { cent, frequenza, nomeNota, notaVicina } from '../musica/note.js'

function conSegno(scarto) {
  return scarto > 0 ? `+${scarto}` : `${scarto}` // il meno c'è già nei numeri negativi
}

// Mostra la nota da raggiungere e come arrivarci.
//
// hz:        la frequenza che si sente, oppure null se non c'è una nota chiara
// obiettivo: il numero MIDI della corda da accordare, oppure null se non si sa ancora quale sia
function Lettura({ hz, obiettivo }) {
  // In automatico, senza suono, non c'è nessuna corda da mostrare
  const nome = obiettivo === null ? '–' : nomeNota(obiettivo)

  if (hz === null) {
    return (
      <div className="lettura">
        <p className="nota">{nome}</p>
        <p>Suona la corda</p>
        {/* Spazio vuoto al posto della nota sentita, così la pagina non salta */}
        <p className="sentita">&nbsp;</p>
      </div>
    )
  }

  // Arrotondiamo una volta sola, così il numero e l'indicazione sono sempre d'accordo
  const scarto = Math.round(cent(hz, frequenza(obiettivo)))

  return (
    <div className="lettura">
      <p className="nota">{nome}</p>
      <p>
        {indicazione(scarto)} · {conSegno(scarto)} cent
      </p>
      <p className="sentita">
        senti {nomeNota(notaVicina(hz))} · {hz.toFixed(1)} Hz
      </p>
    </div>
  )
}

export default Lettura
