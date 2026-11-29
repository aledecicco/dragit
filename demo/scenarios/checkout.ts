import {
  branchItem,
  centerColumn,
  dropArea,
  rightColumn,
  type Scenario,
  section,
} from '../common'

export const checkout: Scenario = {
  state: 'clean',
  run: async (demo) => {
    await demo.placeNear(branchItem('feature/search'))
    await demo.record([
      await section(demo, centerColumn, { bottom: 0.5 }),
      await section(demo, rightColumn, { bottom: 0.5 }),
    ])

    await demo.drag(
      branchItem('feature/search'),
      dropArea('checkout this branch'),
    )
    await demo.find({ text: 'Rank results by title matches first' })
    await demo.wait(900)

    demo.lossless(900)
    await demo.click('Tags')
    await demo.drag(branchItem('v0.2.0'), dropArea('use this tag as base'))
    await demo.find({ text: 'Release v0.2.0' })
    await demo.wait(1200)
    await demo.stop()
  },
}
