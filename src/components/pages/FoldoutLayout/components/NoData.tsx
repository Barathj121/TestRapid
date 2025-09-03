import { GbuEmptyState } from '@gbu/rapid-components';
import { memo } from 'preact/compat';
import type { FunctionalComponent } from 'preact';

/**
 * NoData type def
 */
type NoData = { label?: string };
/**
 * No Data component
 *
 * @param props properties
 * @param props.label label of description
 * @returns JSX for the empty state.
 */
export const NoData: FunctionalComponent<NoData> = memo(({ label = 'No data available' }: NoData) => {
  return <GbuEmptyState primaryText={label} />;
});
