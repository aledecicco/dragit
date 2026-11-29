import {
  centerColumn,
  dialogInput,
  dialogSubmit,
  dropArea,
  leftColumn,
  type Scenario,
} from '../common'

export const commit: Scenario = {
  state: 'staged',
  window: { width: 1760, height: 720 },
  run: async (demo) => {
    await demo.placeNear('Staged Changes')
    await demo.record([leftColumn, centerColumn])

    await demo.drag('Staged Changes', dropArea('commit changes'))
    await demo.find(dialogInput)
    await demo.zoom({ css: '[role="dialog"]' }, { padding: 140 })
    await demo.type('Persist the selected theme across pages', 35)
    await demo.click(dialogSubmit)
    await demo.gone(dialogInput)
    await demo.zoom()

    await demo.find({ text: 'Persist the selected theme across pages' })
    await demo.wait(1200)
    await demo.stop()
  },
}
