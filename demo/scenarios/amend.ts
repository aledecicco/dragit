import {
  centerColumn,
  dropArea,
  fileItem,
  leftColumn,
  type Scenario,
  section,
} from '../common'

export const amend: Scenario = {
  state: 'staged',
  window: { width: 1760, height: 720 },
  run: async (demo) => {
    await demo.placeNear('Staged Changes')
    const column = await demo.rect(leftColumn)
    const last = await demo.rect(fileItem('dark.css', 'staged'))
    const bottom = last.y + last.height + 16
    const graph = await section(demo, centerColumn, { right: 0.5 })
    await demo.record([
      { ...column, height: bottom - column.y },
      { ...graph, height: bottom - graph.y },
    ])

    await demo.drag('Staged Changes', dropArea('amend this commit'))
    await demo.gone(fileItem('dark.css', 'staged'))
    await demo.wait(1000)
    await demo.stop()
  },
}
