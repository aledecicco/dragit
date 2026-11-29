import { centerColumn, dialog, type Scenario, section } from '../common'

const row = { label: 'Shortcut to open the branch switcher. Click to edit.' }
const branchList = { css: '[role="dialog"] [role="listbox"]' }
const recorder = {
  text: /^Press the desired key combination/,
  closest: '[role="dialog"]',
}

export const settings: Scenario = {
  state: 'clean',
  run: async (demo) => {
    await demo.click({ label: 'View settings' })
    await demo.find(dialog)
    await demo.wait(400)
    await demo.moveTo(dialog)
    for (let i = 0; i < 30; i++) {
      if (demo.exists(row)) {
        const button = await demo.rect(row)
        const box = await demo.rect(dialog)
        if (button.y < box.y + box.height * 0.35) break
      }
      await demo.wheel(2, 30)
      await demo.wait(80)
    }
    await demo.wait(600)
    await demo.placeNear(row, { x: -80, y: 70 })

    await demo.record()
    await demo.zoom(await section(demo, dialog, { bottom: 0.62 }), {
      padding: 16,
      duration: 0,
    })
    await demo.wait(400)

    demo.lossless(700)
    await demo.click(row)
    await demo.find(recorder)
    await demo.wait(400)
    await demo.press('Ctrl + Alt + B', { hold: 600 })
    await demo.wait(400)
    demo.lossless(700)
    await demo.press('Enter', { hold: 400 })
    await demo.wait(500)

    demo.lossless(800)
    await demo.click({ label: 'Close dialog' })
    await demo.zoom(
      await section(demo, centerColumn, { right: 0.62, bottom: 0.62 }),
      { padding: 0, duration: 800 },
    )
    await demo.wait(500)

    await demo.hold('Ctrl + Alt', async () => {
      await demo.wait(800)
      await demo.showKeys('Ctrl + Alt + B')
      await demo.press('B', { show: false, hold: 500 })
    })
    await demo.find(branchList)
    await demo.wait(150)
    await demo.click({
      text: 'feature/search',
      within: branchList,
    })
    await demo.find({ text: 'Rank results by title matches first' })
    await demo.wait(1400)
    await demo.stop()
  },
}
