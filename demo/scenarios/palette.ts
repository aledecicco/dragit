import {
  centerColumn,
  dialog,
  dialogInput,
  leftColumn,
  type Scenario,
} from '../common'

export const palette: Scenario = {
  window: { width: 1760, height: 720 },
  run: async (demo) => {
    await demo.placeNear('Uncommitted changes', { x: 120, y: 240 })
    await demo.record([leftColumn, centerColumn])

    demo.lossless(900)
    await demo.press('Ctrl + P', { hold: 400 })
    await demo.find('Quick Commit')
    await demo.zoom(dialog, { padding: 140 })
    await demo.wait(1000)
    demo.lossless(900)
    await demo.click('Quick Commit')

    await demo.find(dialogInput)
    await demo.zoom(dialog, { padding: 140 })
    await demo.wait(400)
    await demo.type('Polish the dark theme', 35)
    await demo.wait(400)

    await demo.zoom()
    await demo.wait(800)
    demo.lossless(900)
    await demo.press('Ctrl + Enter', { hold: 400 })

    await demo.find({ text: 'Polish the dark theme' })
    await demo.wait(1500)
    await demo.stop()
  },
}
