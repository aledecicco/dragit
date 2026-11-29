import { centerColumn, fileItem, type Scenario, worktreeLists } from '../common'

const files = ['dark.css', 'layout.ts', 'theme-store.ts'].map((name) =>
  fileItem(name, 'unstaged'),
)

export const contextMany: Scenario = {
  window: { width: 1760, height: 760 },
  run: async (demo) => {
    await demo.placeNear(files[0])
    const lists = await demo.rect(worktreeLists)
    const graph = await demo.rect(centerColumn)
    await demo.record(
      {
        x: lists.x,
        y: lists.y + 12,
        width: graph.x + graph.width * 0.5 - lists.x,
        height: lists.height * 0.85,
      },
      { lossless: true },
    )

    await demo.click(files[0])
    await demo.modClick('ctrl', files[1])
    await demo.modClick('ctrl', files[2])
    await demo.wait(300)

    await demo.rightClick(files[2])
    const menu = await demo.find({ css: '[role="menu"]' })
    await demo.wait(500)

    for (const item of menu.querySelectorAll('[role="menuitem"]')) {
      await demo.moveTo(item, { duration: 220, arc: 0 })
      await demo.wait(380)
    }
    await demo.click({ text: /^Stage files/, within: menu })
    await demo.find(fileItem('dark.css', 'staged'))
    await demo.wait(1200)
    await demo.stop()
  },
}
