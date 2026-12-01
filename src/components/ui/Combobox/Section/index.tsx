import { type ReactNode, useDeferredValue, useEffect } from 'react'
import * as Ariakit from '@ariakit/react'
import { defaultRangeExtractor } from '@tanstack/react-virtual'
import { matchSorter } from 'match-sorter'
import { match } from 'ts-pattern'

import { VirtualizedDiv } from '@/lib/VirtualizedDiv'
import { TabPanel } from '@/ui/Tabs/Panel'
import { cn, propsWithCn } from '@/utils/styles'
import type { Size } from '@/utils/types'

import { useComboboxGroupHandler, useComboboxState } from '../context'
import { ComboboxItem } from '../Item'

interface ComboboxSectionProps
  extends Omit<Ariakit.ComboboxListProps, 'onSelect'> {
  /**
   * The name of the section.
   */
  name: string

  /**
   * All available options.
   */
  options: string[]

  /**
   * The size of the options in the list.
   */
  size?: Size

  /**
   * Callback that triggers when an option is selected.
   *
   * @param option - The selected option.
   */
  onSelect: (option: string) => void

  /**
   * Callback that renders each option.
   *
   * @param option - The option to render.
   */
  renderOption?: (option: string) => ReactNode

  /**
   * Callback that renders when there are no matching options.
   *
   * @param search - The current search string.
   */
  noMatches?: (search: string) => ReactNode

  /**
   * Whether options for this section are currently being loaded.
   */
  loading?: boolean
}

const ComboboxSection = (props: ComboboxSectionProps) => {
  const {
    name,
    options,
    size = 'md',
    renderOption,
    onSelect,
    noMatches,
    loading = false,
    ...listProps
  } = props

  const { registerGroup } = useComboboxGroupHandler()

  useEffect(() => {
    registerGroup({ name, onSelect })
  }, [name, onSelect, registerGroup])

  const { search, group } = useComboboxState()
  const deferredSearch = useDeferredValue(search)

  const selectStore = Ariakit.useSelectContext()
  const selectedValue = Ariakit.useStoreState(selectStore, 'value')

  if (group?.name !== name) {
    return undefined
  }

  const matchingOptions = matchSorter(options, deferredSearch.trim())
  const selectedIndex =
    typeof selectedValue === 'string'
      ? matchingOptions.indexOf(selectedValue)
      : -1

  const itemSize = match(size)
    .with('xs', () => 24)
    .with('sm', () => 26)
    .with('md', () => 32)
    .with('lg', () => 38)
    .exhaustive()

  return (
    <TabPanel tabId={name}>
      <Ariakit.ComboboxList
        {...propsWithCn(listProps, 'max-h-80 flex flex-col')}
      >
        {options.length === 0 && !deferredSearch ? (
          loading ? (
            <div
              className={cn('text-center p-2', 'text-sm italic text-light-950')}
            >
              Loading...
            </div>
          ) : (
            (noMatches?.(deferredSearch) ?? (
              <div
                className={cn(
                  'text-center p-2',
                  'text-sm italic text-light-950',
                )}
              >
                No {name} found
              </div>
            ))
          )
        ) : matchingOptions.length === 0 ? (
          loading ? (
            <div
              className={cn('text-center p-2', 'text-sm italic text-light-950')}
            >
              Loading...
            </div>
          ) : (
            (noMatches?.(deferredSearch) ?? (
              <div
                className={cn(
                  'text-center p-2',
                  'text-sm italic text-light-950',
                )}
              >
                No matching {name} found
              </div>
            ))
          )
        ) : (
          <>
            <VirtualizedDiv
              items={matchingOptions}
              itemSize={itemSize}
              animated={false}
              itemProps={{
                className: cn(
                  '[&:not(:first-child)>*]:rounded-t-none',
                  '[&:not(:last-child)>*]:rounded-b-none',
                ),
              }}
              className={cn('px-0 min-h-0 shrink')}
              style={{ height: matchingOptions.length * itemSize }}
              options={{
                paddingStart: 0,
                paddingEnd: 0,
                gap: 0,
                getItemKey: (index) => matchingOptions[index],
                rangeExtractor: (range) => {
                  const indexes = new Set(defaultRangeExtractor(range))

                  if (range.count > 0) {
                    indexes.add(0)
                  }

                  if (selectedIndex >= 0) {
                    indexes.add(selectedIndex)
                  }

                  return [...indexes.values()].sort((a, b) => a - b)
                },
              }}
              renderItem={(option) => (
                <ComboboxItem
                  value={option}
                  size={size}
                  className={cn('h-full flex items-center')}
                >
                  {renderOption
                    ? renderOption(option)
                    : option
                      ? undefined
                      : 'Empty'}
                </ComboboxItem>
              )}
            />
            {noMatches &&
              deferredSearch &&
              !matchingOptions.includes(deferredSearch) &&
              noMatches(deferredSearch)}
          </>
        )}
      </Ariakit.ComboboxList>
    </TabPanel>
  )
}

export { ComboboxSection, type ComboboxSectionProps }
