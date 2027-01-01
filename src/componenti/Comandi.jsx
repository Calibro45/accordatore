// La riga con "Auto" e "Avviso".
// Non conserva le scelte: le riceve da App.jsx e avvisa quando cambiano.
//
// cromatica: true se non ci sono corde da scegliere. In quel caso "Auto" non serve.
// auto:      true se è l'app a trovare la corda
// suono:     true se si vuole l'accordo che avvisa quando la corda è intonata. Non riguarda la nota
//            che si sente toccando una chiavetta: per questo il pulsante si chiama "Avviso".
function Comandi({ cromatica, auto, onAuto, suono, onSuono }) {
  return (
    <div className="comandi">
      {/* aria-pressed dice anche a chi usa un lettore di schermo se il pulsante è attivo */}
      {!cromatica && (
        <button type="button" aria-pressed={auto} onClick={onAuto}>
          Auto
        </button>
      )}

      <button
        type="button"
        className="suono"
        aria-pressed={suono}
        aria-label="Avviso sonoro quando la corda è intonata"
        onClick={() => onSuono(!suono)}
      >
        {/* L'altoparlante. "currentColor" vuol dire: lo stesso colore del testo del pulsante */}
        <svg
          viewBox="0 0 22 22"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M3 8.5 H6.5 L11 4.5 V17.5 L6.5 13.5 H3 Z" />
          {/* Le onde se il suono è acceso, una X se è spento */}
          <path
            d={
              suono
                ? 'M14.5 8 C16 9.6 16 12.4 14.5 14 M17 5.5 C20 8.6 20 13.4 17 16.5'
                : 'M14.5 8.5 L19.5 13.5 M19.5 8.5 L14.5 13.5'
            }
          />
        </svg>
        Avviso
      </button>
    </div>
  )
}

export default Comandi
