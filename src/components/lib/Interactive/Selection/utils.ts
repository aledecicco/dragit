import type * as Ariakit from '@ariakit/react'

export type ItemEventClassification =
  | { kind: 'multiSelection' }
  | { kind: 'singleItem'; itemIndex: number }
  | { kind: 'outside' }

type CompositeStore = Ariakit.CompositeStore<
  Ariakit.CompositeStoreState['items'][number]
>

export const classifyItemEvent = (
  target: EventTarget,
  composite: CompositeStore | undefined,
  selectedItems: Set<number>,
): ItemEventClassification => {
  if (!(target instanceof HTMLElement)) {
    return { kind: 'outside' }
  }

  const item = composite
    ?.getState()
    .renderedItems.find((item) => item.element?.contains(target))

  if (!item) {
    return { kind: 'outside' }
  }

  const itemIndex = Number(item.id)

  if (selectedItems.size > 1 && selectedItems.has(itemIndex)) {
    return { kind: 'multiSelection' }
  }

  return { kind: 'singleItem', itemIndex }
}
