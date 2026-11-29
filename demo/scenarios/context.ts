import {
  branchItem,
  centerColumn,
  rightColumn,
  type Scenario,
  section,
} from '../common'

export const context: Scenario = {
  state: 'clean',
  run: async (demo) => {
    await demo.placeNear(branchItem('feature/search'), { x: 60, y: 80 })
    await demo.record(
      [
        await section(demo, centerColumn, { bottom: 0.5 }),
        await section(demo, rightColumn, { bottom: 0.5 }),
      ],
      {
        lossless: true,
      },
    )

    await demo.rightClick(branchItem('feature/search'))
    const menu = await demo.find({ css: '[role="menu"]' })
    await demo.wait(500)

    for (const item of menu.querySelectorAll('[role="menuitem"]')) {
      await demo.moveTo(item, { duration: 220, arc: 0 })
      await demo.wait(380)
    }
    await demo.click({ text: 'Checkout', within: menu })
    await demo.find({ text: 'feature/search', within: centerColumn })
    await demo.wait(1200)
    await demo.stop()
  },
}
