import { commitCard, dialog, type Scenario } from '../common'

const message = 'Respect prefers-color-scheme'
const inDialog = (text: string) => ({ text, within: dialog })

export const details: Scenario = {
  state: 'clean',
  run: async (demo) => {
    await demo.placeNear(commitCard(message), { x: -60, y: 60 })
    await demo.record(undefined, { lossless: true })
    await demo.zoom(commitCard(message), { padding: 200, duration: 0 })
    await demo.wait(300)

    await demo.rightClick(commitCard(message))
    await demo.find('View commit details')
    await demo.wait(500)
    await demo.click('View commit details')
    await demo.find(dialog, 2000).catch(() => demo.click('View commit details'))

    await demo.find(dialog)
    await demo.zoom(dialog, { padding: 30, duration: 800, max: 3.2 })
    await demo.wait(1000)

    await demo.moveTo(inDialog('layout.ts'))
    await demo.zoom(
      {
        x: innerWidth * 0.05,
        y: innerHeight * 0.075,
        width: innerWidth * 0.9,
        height: innerHeight * 0.85,
      },
      { padding: 16, duration: 700 },
    )
    await demo.wait(750)
    await demo.doubleClick(inDialog('layout.ts'))
    await demo.wait(2400)
    await demo.stop()
  },
}
