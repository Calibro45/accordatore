// Quando il microfono non si apre, il browser lancia un errore con un nome tecnico.
// Qui lo traduciamo in una frase che dice all'utente cosa fare.
// È una funzione pura (stesso ingresso, stessa uscita), quindi si testa senza microfono.

const MESSAGGI = {
  NotAllowedError:
    'Permesso negato. Consenti l’uso del microfono nelle impostazioni del browser e riprova.',
  NotFoundError: 'Nessun microfono trovato. Collegane uno e riprova.',
  NotReadableError:
    'Il microfono non risponde. Chiudi le altre app che lo stanno usando e riprova.',
  // Questo nome non esiste nel browser: lo usiamo noi in useMicrofono.js
  BrowserNonCompatibile:
    'Questo browser non permette di usare il microfono. Aggiornalo, o apri il sito in HTTPS.',
}

const MESSAGGIO_GENERICO = 'Non riesco ad aprire il microfono. Ricarica la pagina e riprova.'

export function messaggioErrore(errore) {
  // "?." evita un errore se "errore" è null; "??" dà il valore di riserva se il nome è sconosciuto
  return MESSAGGI[errore?.name] ?? MESSAGGIO_GENERICO
}
