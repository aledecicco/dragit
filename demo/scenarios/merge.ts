import type { Driver } from '@demo/driver'

import {
  branchItem,
  dialog,
  dialogInput,
  dialogSubmit,
  dropArea,
  type Scenario,
} from '../common'

const window = { width: 1760, height: 920 }

const mergeMain = async (demo: Driver) => {
  await demo.drag(branchItem('main'), dropArea('merge this branch'), {
    hover: 450,
    offset: { y: -300 },
  })
  await demo.find({ text: /^Merge branch 'main'/ })
}

export const merge: Scenario = {
  state: 'dirty',
  settings: { showToasts: false },
  window,
  run: async (demo) => {
    await demo.placeNear('Unstaged Changes', { x: 60, y: 60 })
    await demo.record(undefined, { lossless: true })
    await demo.wait(400)

    await demo.drag('Unstaged Changes', dropArea('stage all changes'))
    await demo.find('No files with unstaged changes found.')
    await demo.wait(500)

    await demo.drag('Staged Changes', dropArea('commit changes'))
    await demo.find(dialogInput)
    await demo.zoom(dialog, { padding: 160, duration: 700 })
    await demo.wait(400)
    await demo.type('Polish the dark theme', 35)
    await demo.wait(300)
    await demo.zoom(undefined, { duration: 700 })
    await demo.wait(500)
    demo.lossless(800)
    await demo.click(dialogSubmit)
    await demo.find({ text: 'Polish the dark theme' })
    await demo.wait(700)

    await mergeMain(demo)
    await demo.wait(1800)
    await demo.stop()
  },
}
