import type { Driver, Rect, Target } from '@demo/driver'

import {
  CENTER_COLUMN_ID,
  LEFT_COLUMN_ID,
  RIGHT_COLUMN_ID,
  WORKTREE_CHANGES_ID,
} from '@/layout/pages/InRepository'
import { BRANCHES_LIST_ID } from '@/layout/widgets/BranchesList'
import { NOT_STAGED_CHANGES_ID } from '@/layout/widgets/WorktreeChanges/NotStaged'
import { STAGED_CHANGES_ID } from '@/layout/widgets/WorktreeChanges/Staged'

export type { Scenario } from '@demo/scenario'

const byId = (id: string): Target => ({ css: `#${id}` })

export const leftColumn = byId(LEFT_COLUMN_ID)
export const centerColumn = byId(CENTER_COLUMN_ID)
export const rightColumn = byId(RIGHT_COLUMN_ID)
export const worktreeLists = byId(WORKTREE_CHANGES_ID)

export const section = async (
  demo: Driver,
  target: Target,
  part: { top?: number; bottom?: number; left?: number; right?: number },
): Promise<Rect> => {
  const r = await demo.rect(target)
  const { top = 0, bottom = 1, left = 0, right = 1 } = part
  return {
    x: r.x + r.width * left,
    y: r.y + r.height * top,
    width: r.width * (right - left),
    height: r.height * (bottom - top),
  }
}

export const branchItem = (name: string): Target => ({
  text: name,
  within: byId(BRANCHES_LIST_ID),
})

export const fileItem = (
  name: string,
  list: 'unstaged' | 'staged',
): Target => ({
  text: name,
  within: byId(list === 'unstaged' ? NOT_STAGED_CHANGES_ID : STAGED_CHANGES_ID),
})

export const dropArea = (label: string): Target => ({ text: label })

export const commitCard = (message: string): Target => ({ text: message })

export const dialog: Target = { css: '[role="dialog"]' }

export const dialogInput: Target = {
  css: '[role="dialog"] textarea, [role="dialog"] input',
}

export const dialogSubmit: Target = {
  css: '[role="dialog"] button[type="submit"]',
}
