import { branchItem, dialog, type Scenario } from '../common'

const inDialog = (text: string) => ({ text, within: dialog })

export const compare: Scenario = {
  state: 'clean',
  run: async (demo) => {
    await demo.placeNear(branchItem('feature/dark-theme'), { x: 70, y: 60 })
    await demo.record(undefined, { lossless: true })
    await demo.zoom(branchItem('feature/dark-theme'), {
      padding: 160,
      duration: 0,
    })
    await demo.wait(300)

    await demo.rightClick(branchItem('feature/dark-theme'))
    await demo.find('Compare against...')
    await demo.zoom(
      [
        branchItem('feature/dark-theme'),
        { text: 'Compare against...', closest: '[role="menu"]' },
      ],
      { padding: 100, duration: 450 },
    )
    await demo.wait(400)
    await demo.click('Compare against...')

    await demo.find(dialog)
    await demo.zoom(dialog, { padding: 80 })
    await demo.wait(500)
    await demo.click(inDialog('...'))
    await demo.click('tags')
    await demo.click({ css: '[role="option"]', text: 'v0.2.0' })

    await demo.zoom(dialog, { padding: 24, duration: 700 })
    await demo.wait(900)
    await demo.moveTo(inDialog('config.ts'))
    await demo.zoom(
      {
        x: innerWidth * 0.05,
        y: innerHeight * 0.075,
        width: innerWidth * 0.9,
        height: innerHeight * 0.85,
      },
      { padding: 16, duration: 600 },
    )
    await demo.wait(650)
    await demo.doubleClick(inDialog('config.ts'))
    await demo.find({ text: /^export type Theme/ }, 15000)
    await demo.wait(2200)
    await demo.stop()
  },
}
