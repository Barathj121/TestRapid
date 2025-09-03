import type { FunctionalComponent } from 'preact';
import { GbuDateTimePicker } from '@gbu/rapid-components';

/**
 *  Example Tile Content for the Dynamic Dashboard.
 *
 * @deprecated
 *  @returns JSX for the sample tile.
 */
export const TileCalendar: FunctionalComponent = () => {
  return (
    <>
      <GbuDateTimePicker />
    </>
  );
};
