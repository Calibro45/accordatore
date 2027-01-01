import { describe, expect, it, vi } from 'vitest'
import { tieniSchermoAcceso } from './schermoAcceso.js'

describe('tieniSchermoAcceso', () => {
  // Un browser finto che accetta la richiesta. vi.fn() crea una funzione che ricorda
  // se e come è stata chiamata, così il test può controllarlo.
  function creaBrowser() {
    const release = vi.fn()
    const request = vi.fn(async () => ({ release }))
    return { browser: { wakeLock: { request } }, request, release }
  }

  // Lascia il tempo di arrivare alle risposte già pronte
  const attendi = () => new Promise((fatto) => setTimeout(fatto))

  it('chiede lo schermo acceso e lo lascia quando non serve più', async () => {
    const { browser, request, release } = creaBrowser()
    const annulla = tieniSchermoAcceso(browser)
    await attendi()
    expect(request).toHaveBeenCalledWith('screen')
    expect(release).not.toHaveBeenCalled()

    annulla()
    expect(release).toHaveBeenCalledTimes(1)
  })

  it('lo lascia anche se si annulla prima della risposta', async () => {
    const { browser, release } = creaBrowser()
    tieniSchermoAcceso(browser)() // annullata subito
    await attendi()
    expect(release).toHaveBeenCalledTimes(1)
  })

  it('non dà errore se il telefono rifiuta', async () => {
    const request = async () => {
      throw new Error('batteria scarica')
    }
    const annulla = tieniSchermoAcceso({ wakeLock: { request } })
    await attendi() // un errore non gestito farebbe fallire il test qui
    expect(annulla).not.toThrow()
  })

  it('non dà errore se il browser non ha questa funzione', () => {
    const annulla = tieniSchermoAcceso({})
    expect(annulla).not.toThrow()
  })
})
