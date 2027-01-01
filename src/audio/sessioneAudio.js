// Dice all'iPhone che uso facciamo dell'audio. Da questo dipendono due cose che la pagina non può
// decidere da sola: se il suono rispetta la modalità silenziosa, e se esce dall'altoparlante
// o dalla capsula in alto, quella che si appoggia all'orecchio durante una chiamata.
//
// 'playback': si vuole ascoltare, come in un'app di musica. Si sente anche in modalità silenziosa.
//             Attenzione: con questo tipo il browser chiude il microfono.
// 'auto':     decide il browser. È il valore di partenza, e va bene per il microfono.
export function impostaSessione(tipo, browser = navigator) {
  // Per ora esiste solo in Safari. Negli altri browser non serve: lì questi problemi non ci sono.
  if (browser.audioSession) browser.audioSession.type = tipo
}
