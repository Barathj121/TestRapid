import type { FunctionalComponent } from 'preact';
import { GbuFormLayout, GbuInputText, GbuButton } from '@gbu/rapid-components';

/**
 *  Example Tile Content for the Dynamic Dashboard.
 *
 * @deprecated
 *  @returns JSX for the sample tile.
 */
export const TileForm: FunctionalComponent = () => {
  return (
    <>
      <GbuFormLayout maxColumns={1} direction={'column'}>
        <GbuInputText placeholder={'First Name'} autocomplete="given-name" />
        <GbuInputText placeholder={'Last Name'} autocomplete="family-name" />
        <GbuButton chroming={'outlined'}>Submit</GbuButton>
      </GbuFormLayout>
    </>
  );
};
