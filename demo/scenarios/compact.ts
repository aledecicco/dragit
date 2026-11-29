import {
  commitCard,
  dialogInput,
  dropArea,
  fileItem,
  type Scenario,
} from '../common'

const leftRail = { label: 'Show changes and stashes' }
const rightRail = { label: 'Show branches' }

export const compact: Scenario = {
  settings: { compactLayout: true },
  window: { width: 1100, height: 760 },
  run: async (demo) => {
    await demo.click(rightRail)
    await demo.find(leftRail)
    await demo.wait(800)
    await demo.placeNear(leftRail, { x: 140, y: -60 })
    await demo.record(undefined, { lossless: true })

    await demo.click(leftRail)
    await demo.find(fileItem('dark.css', 'unstaged'))
    await demo.wait(700)
    await demo.click(fileItem('dark.css', 'unstaged'))
    await demo.modClick('ctrl', fileItem('layout.ts', 'unstaged'))
    await demo.drag(
      fileItem('layout.ts', 'unstaged'),
      dropArea('stage these changes'),
    )
    await demo.find(fileItem('layout.ts', 'staged'))
    await demo.wait(700)

    const rail = await demo.rect(rightRail)
    await demo.drag(
      commitCard('Respect prefers-color-scheme'),
      dropArea('track this commit'),
      {
        via: [{ x: rail.x - 70, y: rail.y + rail.height / 2 }],
        pause: 300,
        duration: 550,
        hover: 300,
      },
    )
    await demo.find(dialogInput)
    await demo.type('theme-auto-detection', 35)
    await demo.press('Enter', { show: false })

    await demo.find({ text: 'theme-auto-detection' })
    await demo.wait(1000)
    await demo.stop()
  },
}
