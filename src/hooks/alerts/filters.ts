import { useShallow } from 'zustand/react/shallow'

import {
  FilterKeys,
  useAlertsOverviewFiltersStore,
} from '../../state/alerts/filters'

import { useAlertsOverviewPaginationInit } from './overview'

export function useAlertsOverviewFiltersData() {
  const {
    inputSearch,
    missionTypes,
    rarities,
    rewards,
    zones,
    group,
    changeInputSearch,
  } = useAlertsOverviewFiltersStore(
    useShallow((state) => ({
      inputSearch: state.inputSearch,
      zones: state.zones,
      missionTypes: state.missionTypes,
      rarities: state.rarities,
      rewards: state.rewards,
      group: state.group,

      changeInputSearch: state.changeInputSearch,
    }))
  )

  return {
    inputSearch,
    missionTypes,
    rarities,
    rewards,
    zones,
    group,

    changeInputSearch,
  }
}

export function useAlertsOverviewFiltersActions() {
  const { initPagination } = useAlertsOverviewPaginationInit()
  const resetFilters = () => {
  initPagination([])
  useAlertsOverviewFiltersStore.getState().resetFilters()
  }

  const toggleFilterKeys = (keys: FilterKeys) => (ids: string[]) => {
  initPagination([])
  useAlertsOverviewFiltersStore.getState().toggleFilterKeys(keys)(ids)
  }
  const toggleGroup = useAlertsOverviewFiltersStore(
  state => state.toggleGroup
  )

  return {
    resetFilters,
    toggleFilterKeys,
    toggleGroup,
  }
}
