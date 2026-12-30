import { STRUMENTI } from '../musica/strumenti.js'

// Il menu dello strumento: chitarra o basso.
// Non conserva la scelta: la riceve da App.jsx e avvisa con onCambia quando cambia.
function SelettoreStrumento({ strumento, onCambia }) {
  return (
    <div className="selettore">
      <label>
        Strumento
        <select value={strumento} onChange={(evento) => onCambia(evento.target.value)}>
          {STRUMENTI.map(({ id, nome }) => (
            <option key={id} value={id}>
              {nome}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}

export default SelettoreStrumento