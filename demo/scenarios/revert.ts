import { centerColumn, commitCard, rightColumn, type Scenario } from '../common'

const message = 'Add a theme toggle to the default layout'

export const revert: Scenario = {
  window: { width: 1760, height: 720 },
  state: 'clean',
  run: async (demo) => {
    await demo.placeNear(commitCard(message), { x: -60, y: 60 })
    await demo.record([centerColumn, rightColumn])

    await demo.rightClick(commitCard(message))
    await demo.find('Revert this commit')
    await demo.zoom({ css: '[role="menu"]' }, { padding: 60, duration: 600 })
    await demo.wait(500)
    await demo.click('Revert this commit')
    await demo.zoom(undefined, { duration: 700 })

    await demo.find({ text: /^Revert "Add a theme toggle/ })
    await demo.wait(1800)
    await demo.stop()
  },
}
