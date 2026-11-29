import { centerColumn, commitCard, rightColumn, type Scenario } from '../common'

const message = 'Add a --port flag to the dev server'

export const cherryPick: Scenario = {
  window: { width: 1760, height: 720 },
  state: 'clean',
  run: async (demo) => {
    await demo.placeNear(commitCard(message), { x: -60, y: 60 })
    await demo.record([centerColumn, rightColumn])

    await demo.rightClick(commitCard(message))
    await demo.find('Cherry-pick this commit')
    await demo.zoom({ css: '[role="menu"]' }, { padding: 60, duration: 600 })
    await demo.wait(500)
    await demo.click('Cherry-pick this commit')
    await demo.zoom(undefined, { duration: 700 })

    await demo.find({ text: message, nth: 1 })
    await demo.wait(1800)
    await demo.stop()
  },
}
