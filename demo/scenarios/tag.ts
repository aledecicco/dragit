import {
  centerColumn,
  commitCard,
  dialog,
  dialogInput,
  dialogSubmit,
  dropArea,
  rightColumn,
  type Scenario,
} from '../common'

export const tag: Scenario = {
  state: 'clean',
  window: { width: 1760, height: 720 },
  run: async (demo) => {
    await demo.placeNear('Tags', { x: -60, y: 60 })
    await demo.record([centerColumn, rightColumn])

    demo.lossless(900)
    await demo.click('Tags')
    await demo.wait(300)
    await demo.drag(
      commitCard('Respect prefers-color-scheme'),
      dropArea('tag this commit'),
    )
    demo.lossless(600)
    await demo.find(dialogInput)
    await demo.zoom(dialog, { padding: 40, duration: 900 })
    await demo.wait(800)
    await demo.type('v0.4.0', 60)
    await demo.wait(500)
    await demo.zoom(undefined, { duration: 900 })
    await demo.wait(1000)
    demo.lossless(800)
    await demo.click(dialogSubmit)
    await demo.gone(dialogInput)

    await demo.find({ text: 'v0.4.0', within: rightColumn })
    await demo.wait(1600)
    await demo.stop()
  },
}
