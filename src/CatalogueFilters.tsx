import { useState } from 'react'
import { catalogueCopy } from './content/catalogue'
import type { Language } from './content/types'

export const filterKeys = ['grupo', 'maceta', 'foto'] as const
export type FilterKey = (typeof filterKeys)[number]
export type FilterOption = { value: string; label: string; count: number }
export type FilterGroup = { key: FilterKey; label: string; options: FilterOption[]; selected: string[] }

export function FilterIcon() {
  return <span className="filter-icon" aria-hidden="true"><i /><i /><i /></span>
}

export function CatalogueFilters({ groups, language, onToggle }: {
  groups: FilterGroup[]
  language: Language
  onToggle: (key: FilterKey, value: string) => void
}) {
  const [allSizes, setAllSizes] = useState(false)
  const text = catalogueCopy[language]

  return (
    <div className="catalogue-filter-groups">
      {groups.map(group => {
        const isSize = group.key === 'maceta'
        const options = isSize && !allSizes
          ? group.options.filter((option, index) => index < 9 || group.selected.includes(option.value))
          : group.options
        return (
          <details className="filter-group" key={group.key} open>
            <summary>
              <span>{group.label}</span>
              {group.selected.length > 0 && <span className="filter-selection-count">{group.selected.length}</span>}
            </summary>
            <div className={isSize ? 'filter-options filter-sizes' : 'filter-options'} role="group" aria-label={group.label}>
              {options.map(option => (
                <label key={option.value} className="filter-option">
                  <input
                    type="checkbox"
                    checked={group.selected.includes(option.value)}
                    onChange={() => onToggle(group.key, option.value)}
                  />
                  {!isSize && <span className="filter-check" aria-hidden="true" />}
                  <span>{option.label}</span>
                  {!isSize && <span className="filter-option-count" aria-hidden="true">{option.count}</span>}
                </label>
              ))}
            </div>
            {isSize && group.options.length > 9 && (
              <button className="filter-text-button filter-more" type="button" aria-expanded={allSizes} onClick={() => setAllSizes(!allSizes)}>
                {allSizes ? text.fewerSizes : text.allSizes(group.options.length)}
              </button>
            )}
          </details>
        )
      })}
    </div>
  )
}
