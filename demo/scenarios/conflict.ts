import {
  branchItem,
  centerColumn,
  dropArea,
  fileItem,
  leftColumn,
  type Scenario,
  section,
} from '../common'

export const conflict: Scenario = {
  window: { width: 1760, height: 720 },
  state: 'clean',
  settings: { confirmDangerousActions: false, showToasts: false },
  run: async (demo) => {
    await demo.placeNear(branchItem('refactor/plugins'))
    await demo.record([leftColumn, centerColumn])
    await demo.zoom(await section(demo, centerColumn, { bottom: 0.6 }), {
      padding: 0,
      duration: 0,
    })
    await demo.wait(300)

    await demo.drag(
      branchItem('refactor/plugins'),
      dropArea('merge this branch'),
      { hover: 450, offset: { y: -150 } },
    )

    await demo.find(fileItem('config.ts', 'unstaged'))
    await demo.wait(600)
    await demo.zoom(fileItem('config.ts', 'unstaged'), {
      padding: 120,
      duration: 1000,
    })
    await demo.wait(900)
    await demo.moveTo(fileItem('config.ts', 'unstaged'))
    await demo.wait(900)

    await demo.zoom(undefined, { duration: 800 })
    await demo.wait(700)
    await demo.doubleClick(fileItem('config.ts', 'unstaged'))
    await demo.find({ text: /^export type Theme/, within: centerColumn }, 15000)
    await demo.wait(2500)
    await demo.stop()
  },
}
