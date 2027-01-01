/**
 * @jest-environment jsdom
 */
import * as timers from 'node:timers'
import * as timersPromises from 'node:timers/promises'

describe('without a global `setImmediate`', () => {
  it('does not patch the timers that Node.js shares between environments', async () => {
    expect(globalThis.setImmediate).toBeUndefined()
    const { setImmediate, clearImmediate } = timers
    const setImmediatePromise = timersPromises.setImmediate
    const nextTick = process.nextTick

    require('./fast-set-immediate.external') as typeof import('./fast-set-immediate.external')

    expect(globalThis.setImmediate).toBeUndefined()
    expect(globalThis.clearImmediate).toBeUndefined()
    expect(timers.setImmediate).toBe(setImmediate)
    expect(timers.clearImmediate).toBe(clearImmediate)
    expect(timersPromises.setImmediate).toBe(setImmediatePromise)
    expect(process.nextTick).toBe(nextTick)
    await expect(timersPromises.setImmediate('value')).resolves.toBe('value')
  })
})
