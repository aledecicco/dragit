import { IconGitMerge } from '@tabler/icons-react'
import { mutationOptions } from '@tanstack/react-query'
import { invoke } from '@tauri-apps/api/core'

import type { Action } from '@/state/actions'

import type { BranchName, CommitId, RefName, TagName } from '../models'
import { pathMutationKey, useRepositoryMutation } from '../utils'

interface MergeArgs {
  reference: RefName
  isSquash: boolean
}

const mergeKey = (repoPath: string) =>
  ({
    ...pathMutationKey(repoPath),
    key: 'merge',
  }) as const

const mergeMutation = (repoPath: string) =>
  mutationOptions({
    mutationKey: [mergeKey(repoPath)],
    mutationFn: (args: MergeArgs) => {
      return invoke('merge', { repoPath, ...args })
    },
    networkMode: 'always',
  })

const useMakeMergeBranch = (): ((branch: BranchName) => Action) => {
  const merge = useRepositoryMutation(mergeMutation)

  return (branch: BranchName): Action => ({
    id: {
      key: 'branch_operation',
      operation: 'merge',
      type: 'current',
      branch,
    },
    blockedBy: [
      { key: 'branch_operation', type: 'current' },
      { key: 'file_operation' },
    ],
    run: async () => {
      await merge.mutateAsync({ reference: branch, isSquash: false })
    },
    Glyph: IconGitMerge,
    label: {
      idle: 'Merge this branch',
      running: 'Merging',
      success: 'Merged',
      error: 'Merge failed',
    },
  })
}

const useMakeSquashBranch = (): ((branch: BranchName) => Action) => {
  const merge = useRepositoryMutation(mergeMutation)

  return (branch: BranchName): Action => ({
    id: {
      key: 'branch_operation',
      operation: 'squash',
      type: 'current',
      branch,
    },
    blockedBy: [
      { key: 'branch_operation', type: 'current' },
      { key: 'file_operation' },
    ],
    run: async () => {
      await merge.mutateAsync({ reference: branch, isSquash: true })
    },
    Glyph: IconGitMerge,
    label: {
      idle: 'Squash this branch',
      running: 'Squashing',
      success: 'Squashed',
      error: 'Squash failed',
    },
  })
}

const useMakeMergeTag = (): ((tag: TagName) => Action) => {
  const merge = useRepositoryMutation(mergeMutation)

  return (tag: TagName): Action => ({
    id: {
      key: 'branch_operation',
      operation: 'merge',
      type: 'current',
      tag,
    },
    blockedBy: [{ key: 'branch_operation', type: 'current' }],
    run: async () => {
      await merge.mutateAsync({ reference: tag, isSquash: false })
    },
    Glyph: IconGitMerge,
    label: {
      idle: 'Merge this tag',
      running: 'Merging',
      success: 'Merged',
      error: 'Merge failed',
    },
  })
}

const useMakeMergeCommit = (): ((commit: CommitId) => Action) => {
  const merge = useRepositoryMutation(mergeMutation)

  return (commit: CommitId): Action => ({
    id: {
      key: 'branch_operation',
      operation: 'merge',
      type: 'current',
      commit,
    },
    blockedBy: [{ key: 'branch_operation', type: 'current' }],
    run: async () => {
      await merge.mutateAsync({ reference: commit, isSquash: false })
    },
    Glyph: IconGitMerge,
    label: {
      idle: 'Merge this commit',
      running: 'Merging',
      success: 'Merged',
      error: 'Merge failed',
    },
  })
}

export {
  useMakeMergeBranch,
  useMakeSquashBranch,
  useMakeMergeTag,
  useMakeMergeCommit,
  mergeKey,
  mergeMutation,
  type MergeArgs,
}
