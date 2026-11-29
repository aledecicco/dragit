import {
  centerColumn,
  fileItem,
  leftColumn,
  type Scenario,
  section,
} from '../common'

const file = fileItem('dark.css', 'unstaged')

export const diff: Scenario = {
  window: { width: 1760, height: 720 },
  run: async (demo) => {
    await demo.placeNear(file)
    await demo.record([leftColumn, centerColumn])

    await demo.doubleClick(file)
    await demo.find({ text: /^:root/ }, 15000)
    await demo.wait(700)

    await demo.zoom(await section(demo, centerColumn, { bottom: 0.5 }), {
      padding: 0,
      duration: 900,
    })
    await demo.wait(2200)
    await demo.zoom(undefined, { duration: 800 })
    await demo.wait(600)

    for (const view of ['Before changes', 'After changes', 'Inline changes']) {
      await demo.click({ label: view })
      await demo.wait(1200)
    }
    await demo.stop()
  },
}
