import type { FunctionalComponent } from 'preact';
import { createContext } from 'preact';
import type { Dispatch, StateUpdater } from 'preact/hooks';
import type { ojDataGrid } from 'ojs/ojdatagrid';

/**
 * Typed used to identify valid values for selected rows.
 */
export type SelectedRows = ojDataGrid.Selection<unknown>[] | undefined;
export const RowSelectionContext = createContext<[SelectedRows | null, Dispatch<StateUpdater<SelectedRows>>]>([
  undefined,
  () => {
    throw new Error('StateUpdater not defined');
  },
]);

/**
 * Interface for the RowSelectionProvider props
 */
export interface RowSelectionProviderProps {
  value: [SelectedRows | null, Dispatch<StateUpdater<SelectedRows>>];
}
/**
 * Provider used to get/set the selected row of a data grid
 *
 * @param props Props used for this provider
 * @returns VNode
 */
export const RowSelectionProvider: FunctionalComponent<RowSelectionProviderProps> = (props) => {
  return <RowSelectionContext.Provider value={props.value}>{props.children}</RowSelectionContext.Provider>;
};
