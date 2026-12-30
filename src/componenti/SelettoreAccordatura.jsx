import { TRASPOSIZIONI } from '../musica/accordature.js'
import { accordatureDi } from '../musica/strumenti.js'

// I due menu: quale accordatura e quanto abbassarla.
// Non conserva la scelta: la riceve da App.jsx e avvisa con onCambia quando cambia.
function SelettoreAccordatura({ preferenze, cromatica, onCambia }) {
  return (
    <div className="selettore">
      <label>
        Accordatura
        <select
          value={preferenze.accordatura}
          onChange={(evento) => onCambia({ ...preferenze, accordatura: evento.target.value })}
        >
          {/* Solo le accordature dello strumento scelto */}
          {accordatureDi(preferenze.strumento).map(({ id, nome }) => (
            <option key={id} value={id}>
              {nome}
            </option>
          ))}
        </select>
      </label>

      {!cromatica && (
        <label>
          Trasposizione
          <select
            value={preferenze.trasposizione}
            // Il valore di un <select> è sempre testo: Number lo riporta a numero
            onChange={(evento) =>
              onCambia({ ...preferenze, trasposizione: Number(evento.target.value) })
            }
          >
            {TRASPOSIZIONI.map(({ semitoni, nome }) => (
              <option key={semitoni} value={semitoni}>
                {nome}
              </option>
            ))}
          </select>
        </label>
      )}
    </div>
  )
}

export default SelettoreAccordatura
