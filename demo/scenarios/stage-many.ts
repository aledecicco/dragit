import {
  centerColumn,
  dropArea,
  fileItem,
  type Scenario,
  worktreeLists,
} from '../common'

export const stageMany: Scenario = {
  window: { width: 1760, height: 760 },
  run: async (demo) => {
    await demo.placeNear(fileItem('dark.css', 'unstaged'))
    const lists = await demo.rect(worktreeLists)
    const graph = await demo.rect(centerColumn)
    await demo.record(
      {
        x: lists.x,
        y: lists.y + 12,
        width: graph.x + graph.width * 0.5 - lists.x,
        height: lists.height - 12,
      },
      { lossless: true },
    )

    await demo.click(fileItem('dark.css', 'unstaged'))
    await demo.modClick('ctrl', fileItem('layout.ts', 'unstaged'))
    await demo.modClick('ctrl', fileItem('theme-store.ts', 'unstaged'))
    await demo.drag(
      fileItem('layout.ts', 'unstaged'),
      dropArea('stage these changes'),
    )
    await demo.find(fileItem('layout.ts', 'staged'))
    await demo.wait(400)

    await demo.drag('Unstaged Changes', dropArea('stage all changes'))
    await demo.find(fileItem('README.md', 'staged'))
    await demo.wait(800)
    await demo.stop()
  },
}
