import { type Key, type ReactNode, useEffect, useRef } from 'react'
import type { VirtualizerOptions } from '@tanstack/react-virtual'

import {
  ScrollShadowDiv,
  type ScrollShadowDivProps,
} from '@/lib/ScrollShadowDiv'
import { useVirtualizer } from '@/utils/performance'
import { cn, propsWithCn } from '@/utils/styles'

import { VirtualizedDivItem, type VirtualizedDivItemProps } from './Item'

interface VirtualizedDivProps<T> extends Partial<ScrollShadowDivProps> {
  /**
   * The list of all items available.
   */
  items: T[] | undefined

  /**
   * Render function for each item.
   */
  renderItem: (item: T, position: number) => ReactNode

  /**
   * Additional props for all item containers.
   */
  itemProps?: Partial<VirtualizedDivItemProps>

  /**
   * The fixed height of each item.
   */
  itemSize: number

  /**
   * Additional option overrides for the virtualizer.
   */
  options?: Partial<VirtualizerOptions<HTMLDivElement, Element>>

  /**
   * Fallback to display while no items are available.
   */
  fallback?: ReactNode

  /**
   * Whether items are animated in when they mount.
   * Defaults to true.
   */
  animated?: boolean
}

/**
 * A div that automatically initializes a virtualized list.
 *
 * Displays shadows to signal scrollable content.
 */
const VirtualizedDiv = <T,>(props: VirtualizedDivProps<T>) => {
  const {
    items,
    renderItem,
    itemProps,
    itemSize,
    options,
    fallback,
    animated = true,
    ...divProps
  } = props

  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const virtualizer = useVirtualizer({
    estimateSize: () => itemSize,
    getScrollElement: () => scrollContainerRef.current,
    paddingStart: 8,
    paddingEnd: 8,
    gap: 8,
    count: items?.length ?? 0,
    overscan: 8,
    ...options,
  })

  const seenKeys = useRef(new Set<Key>())

  useEffect(() => {
    for (const virtualRow of virtualizer.virtualItems) {
      seenKeys.current.add(virtualRow.key)
    }
  }, [virtualizer.virtualItems])

  useEffect(() => {
    const currentKeys = new Set(
      items?.map((_, index) => virtualizer.getItemKey(index)),
    )

    for (const key of seenKeys.current) {
      if (!currentKeys.has(key)) {
        seenKeys.current.delete(key)
      }
    }
  }, [items, virtualizer.getItemKey])

  return (
    <ScrollShadowDiv
      isScrolled={
        virtualizer.scrollOffset !== null && virtualizer.scrollOffset > 0
      }
      hasScrollLeft={
        virtualizer.scrollOffset !== null &&
        virtualizer.scrollElement !== null &&
        virtualizer.scrollOffset <
          virtualizer.totalSize - virtualizer.scrollElement.clientHeight
      }
      {...propsWithCn(divProps, 'px-2')}
    >
      <div
        ref={scrollContainerRef}
        className={cn('overflow-y-auto w-full h-full max-h-full scroll-smooth')}
      >
        {items?.length ? (
          <div
            className={cn('w-full relative')}
            style={{ height: virtualizer.totalSize }}
          >
            {virtualizer.virtualItems.map((virtualRow) => (
              <VirtualizedDivItem
                key={virtualRow.key}
                itemSize={itemSize}
                position={virtualRow.start}
                isNew={!seenKeys.current.has(virtualRow.key)}
                animated={animated}
                {...itemProps}
              >
                {renderItem(items[virtualRow.index], virtualRow.index)}
              </VirtualizedDivItem>
            ))}
          </div>
        ) : (
          fallback
        )}
      </div>
    </ScrollShadowDiv>
  )
}

export { VirtualizedDiv, type VirtualizedDivProps }
