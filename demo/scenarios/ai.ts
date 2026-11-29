import { fakeAi } from '@demo/files'

import {
  centerColumn,
  dialog,
  dialogInput,
  dialogSubmit,
  dropArea,
  leftColumn,
  type Scenario,
} from '../common'

export const ai: Scenario = {
  state: 'staged',
  window: { width: 1760, height: 720 },
  settings: {
    aiBaseUrl: fakeAi,
    aiModel: '',
  },
  run: async (demo) => {
    await demo.placeNear('Staged Changes')
    await demo.record([leftColumn, centerColumn])

    await demo.drag('Staged Changes', dropArea('commit changes'))
    await demo.find(dialogInput)
    await demo.zoom(dialog, { padding: 140, duration: 800 })
    await demo.wait(700)

    await demo.click({ label: 'Generate message' })
    await demo
      .find({ css: '[role="dialog"] textarea', text: /^Persist/ }, 8000)
      .catch(() => demo.wait(1600))
    await demo.wait(700)

    await demo.zoom(undefined, { duration: 800 })
    await demo.wait(900)
    await demo.click(dialogSubmit)
    await demo.gone(dialogInput)
    await demo.find({ text: /^Persist the selected theme across pages/ })
    await demo.wait(1500)
    await demo.stop()
  },
}
