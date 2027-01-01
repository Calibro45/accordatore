// La Content Security Policy: dice al browser da dove la pagina può prendere file e con chi può
// parlare. È una seconda protezione: l'app non manda già nulla a nessuno, ma se un giorno ci
// finisse del codice sbagliato, per esempio da una libreria, il browser fermerebbe le sue richieste.
const REGOLE = [
  "default-src 'self'", // script, stili, immagini e connessioni: solo dal nostro indirizzo
  "object-src 'none'", // niente plugin
  "base-uri 'none'", // nessuno può cambiare l'indirizzo da cui partono i percorsi della pagina
  "form-action 'none'", // nessun modulo può spedire dati
]

// Un piccolo plugin di Vite che scrive le regole in index.html.
export function regoleDiSicurezza() {
  return {
    name: 'regole-di-sicurezza',
    // Solo nella build: in sviluppo Vite mette nella pagina uno script che verrebbe bloccato
    apply: 'build',
    transformIndexHtml() {
      return [
        {
          tag: 'meta',
          attrs: { 'http-equiv': 'Content-Security-Policy', content: REGOLE.join('; ') },
          // All'inizio: le regole valgono solo per ciò che viene dopo
          injectTo: 'head-prepend',
        },
      ]
    },
  }
}
