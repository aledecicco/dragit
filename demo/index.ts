import type { Scenario } from './common'
import { ai } from './scenarios/ai'
import { amend } from './scenarios/amend'
import { checkout } from './scenarios/checkout'
import { cherryPick } from './scenarios/cherry-pick'
import { commit } from './scenarios/commit'
import { compact } from './scenarios/compact'
import { compare } from './scenarios/compare'
import { conflict } from './scenarios/conflict'
import { context } from './scenarios/context'
import { contextMany } from './scenarios/context-many'
import { deleteBranches } from './scenarios/delete'
import { details } from './scenarios/details'
import { diff } from './scenarios/diff'
import { merge } from './scenarios/merge'
import { palette } from './scenarios/palette'
import { revert } from './scenarios/revert'
import { settings } from './scenarios/settings'
import { shortcut } from './scenarios/shortcut'
import { stageMany } from './scenarios/stage-many'
import { stash } from './scenarios/stash'
import { tag } from './scenarios/tag'

export const scenarios: Record<string, Scenario> = {
  merge,
  'stage-many': stageMany,
  commit,
  amend,
  delete: deleteBranches,
  context,
  'context-many': contextMany,
  shortcut,
  palette,
  diff,
  compare,
  compact,
  conflict,
  stash,
  checkout,
  'cherry-pick': cherryPick,
  tag,
  details,
  revert,
  settings,
  ai,
}
