import { centerColumn, type Scenario, section } from '../common'

const selector = { text: 'feature/dark-theme', within: centerColumn }

export const shortcut: Scenario = {
  state: 'clean',
  run: async (demo) => {
    demo.hideCursor()
    await demo.record(await section(demo, centerColumn, { bottom: 0.6 }))
    await demo.zoom(selector, { padding: 150, duration: 0 })
    await demo.wait(500)

    await demo.hold('Ctrl + Shift', async () => {
      await demo.wait(1600)
      await demo.showKeys('Ctrl + Shift + X')
      await demo.press('X', { show: false, hold: 500 })
    })
    await demo.find({ css: '[role="listbox"], [role="option"]' })
    await demo.zoom([selector, { css: '[role="listbox"]' }], {
      padding: 60,
      duration: 700,
    })
    await demo.wait(700)
    await demo.type('search', 90)
    await demo.wait(600)
    await demo.press('Enter', { hold: 400 })

    await demo.zoom(undefined, { duration: 900 })
    await demo.find({ text: 'Rank results by title matches first' })
    await demo.wait(1600)
    await demo.stop()
  },
}
