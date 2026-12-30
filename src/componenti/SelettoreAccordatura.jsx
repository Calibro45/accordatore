import { TRASPOSIZIONI } from '../musica/accordature.js'
import { accordatureDi } from '../musica/strumenti.js'

// I due menu: quale accordatura e quanto abbassarla.
// Non conserva la scelta: la riceve da App.jsx e avvisa con onCambia quando cambia.
function SelettoreAccordatura({ preferenze, cromatica, onCambia }) {
  // <>...</> raggruppa i due menu senza aggiungere un div: così stanno nella stessa riga
  // di quello dello strumento, che App.jsx mette accanto a questi
  return (
    <>
      <label className="menu">
        <span className="nascosto">Accordatura</span>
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
        <label className="menu">
          <span className="nascosto">Trasposizione</span>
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
    </>
  )
}

export default SelettoreAccordatura
