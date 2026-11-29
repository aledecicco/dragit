import {
  centerColumn,
  dropArea,
  leftColumn,
  type Scenario,
  worktreeLists,
} from '../common'

export const stash: Scenario = {
  settings: { askForStashMessage: false, stashesOpenByDefault: true },
  window: { width: 1760, height: 820 },
  run: async (demo) => {
    await demo.placeNear('Unstaged Changes', { x: 60, y: 60 })
    const column = await demo.rect(leftColumn)
    const staged = await demo.rect('Staged Changes')
    const lists = await demo.rect(worktreeLists)
    const bottom = Math.max(staged.y - 16, lists.y + lists.height / 2 + 40)
    const graph = await demo.rect(centerColumn)
    await demo.record(
      {
        ...column,
        width: graph.x + graph.width * 0.5 - column.x,
        height: bottom - column.y,
      },
      { lossless: true },
    )

    await demo.drag('Unstaged Changes', dropArea('stash all changes'))
    await demo.find('No files with unstaged changes found.')
    await demo.wait(500)

    await demo.drag({ text: /^#0/ }, dropArea('apply stash changes'))
    await demo.gone('No files with unstaged changes found.')
    await demo.wait(900)
    await demo.stop()
  },
}
