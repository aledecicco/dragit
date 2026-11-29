import {
  branchItem,
  centerColumn,
  dropArea,
  rightColumn,
  type Scenario,
} from '../common'

export const deleteBranches: Scenario = {
  window: { width: 1760, height: 720 },
  settings: { confirmDangerousActions: false },
  run: async (demo) => {
    await demo.scroll(branchItem('main'), 5)
    await demo.placeNear(branchItem('wip/old-layout'), { x: 80, y: 50 })
    await demo.record([centerColumn, rightColumn], { lossless: true })

    await demo.click(branchItem('wip/old-layout'))
    await demo.modClick('ctrl', branchItem('experiment/wasm-parser'))
    await demo.modClick('ctrl', branchItem('test/ci-matrix'))
    await demo.drag(
      branchItem('test/ci-matrix'),
      dropArea('delete these branches'),
    )

    await demo.gone(branchItem('wip/old-layout'))
    await demo.wait(900)
    await demo.stop()
  },
}
