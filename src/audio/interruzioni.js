/**
 * Tiene d'occhio tutto ciò che può zittire il microfono senza che l'utente prema "Ferma".
 *
 * Servono più segnali perché iOS non è costante: durante una telefonata a volte cambia lo
 * stato del contesto audio, a volte viene solo silenziata la traccia del microfono.
 *
 * pagina:       il document
 * contesto:     l'AudioContext, già attivo
 * traccia:      la traccia audio del microfono
 * seInterrotto: funzione chiamata a ogni interruzione
 *
 * Restituisce la funzione che smette di controllare.
 */
export function osservaInterruzioni({ pagina, contesto, traccia }, seInterrotto) {
  // Scatta sia quando la pagina si nasconde sia quando torna visibile: ci interessa solo la prima
  function controllaPagina() {
    if (pagina.hidden) seInterrotto()
  }

  // Safari usa anche lo stato "interrupted", che altri browser non hanno. Per questo
  // controlliamo che sia "running", invece di elencare gli stati in cui è fermo.
  function controllaContesto() {
    if (contesto.state !== 'running') seInterrotto()
  }

  pagina.addEventListener('visibilitychange', controllaPagina)
  contesto.addEventListener('statechange', controllaContesto)
  // "mute" scatta quando è il sistema a togliere il suono, per esempio per una telefonata
  traccia.addEventListener('mute', seInterrotto)

  return () => {
    pagina.removeEventListener('visibilitychange', controllaPagina)
    contesto.removeEventListener('statechange', controllaContesto)
    traccia.removeEventListener('mute', seInterrotto)
  }
}
