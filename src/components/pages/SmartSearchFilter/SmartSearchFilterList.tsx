import type { JetElementCustomEventStrict } from 'ojs/index';
import { GbuAvatar, GbuListItemLayout, GbuListView, GbuCollectionContainer, GbuButton } from '@gbu/rapid-components';
import { useSmartSearchContext } from '@gbu/rapid-providers';
import type { GbuSmartFilterSearchMainRenderProps } from '@gbu/rapid-models';
import { RESULT_FETCH_SIZE } from './assets/SmartSearchFilter.config';
import { backgroundColor } from './assets/SmartSearchFilter.const';
import type { FunctionalComponent } from 'preact';
import type { CompanyEmployee } from './assets/SmartSearchFilter.typeDef';
import { useMemo } from 'preact/hooks';
import { useSearchParams } from 'react-router-dom';

/**
 * Specifies layout context or sort options.
 *
 * @param value Context or sort option value.
 * @param label Context or sort option display label.
 */
export type GbuCollectionContainerLayoutOptions = {
  value: string;
  label: string;
};

export const LAYOUT_SORT_OPTIONS: Array<GbuCollectionContainerLayoutOptions> = [
  {
    value: 'age',
    label: 'Age',
  },
  {
    value: 'salary',
    label: 'Salary',
  },
];

/**
 * List view component
 *
 * @param props props passed back from GbuSmartFilter Component
 * @param props.dataProvider dataProvider passed back from GbuSmartFilter.
 *  This may be created internally so it's best to use this wether a function or a dataProvider is passed to the GbuSmartfilter component
 * @returns Functional Component
 */
const ListViewBase: FunctionalComponent<GbuSmartFilterSearchMainRenderProps<CompanyEmployee>> = ({ dataProvider }) => {
  return useMemo(
    () => (
      <GbuListView
        aria-label={'Employees list'}
        scrollPolicy={'loadMoreOnScroll'}
        scrollToKey={'never'}
        scrollPolicyOptions={{
          scroller: 'html',
          fetchSize: RESULT_FETCH_SIZE,
        }}
        data={dataProvider}
      >
        <template
          slot="itemTemplate"
          render={({ data }) => (
            <GbuListItemLayout>
              <GbuAvatar
                background={backgroundColor()}
                slot={'leading'}
                role={'img'}
                size={'sm'}
                initials={`${data.firstName?.[0]} ${data.lastName?.[0]}`}
              />
              <div class="oj-typography-body-md oj-typography-bold">
                {data.firstName} {data.lastName} ({data.age})
              </div>
              <div slot="secondary" class="oj-typography-body-sm">
                {data.designation}
              </div>
              <div slot="tertiary" class="oj-typography-body-xs oj-text-color-secondary">
                {data.email}
              </div>
              <div slot="quaternary" className={`oj-badge oj-badge-subtle ${data.status === 'terminated' ? 'oj-badge-danger' : 'oj-badge-info'}`}>
                {data.status}
              </div>
              <div slot="action">
                <GbuButton>Action</GbuButton>
              </div>
            </GbuListItemLayout>
          )}
        />
      </GbuListView>
    ),
    [dataProvider]
  );
};

/**
 * Example code for a main slot collection component that will be passed to the GbuSmartFilter component.
 * The component has to accept the dataprovider since it will be loaded inside the searchfilter page in order to update
 * it's content according to the passed dataprovider.
 *
 * The current example has lazyloading included, it's important that the RESULT_FETCH_SIZE is in sync with the value
 * that we pass to the resultDataOptions property
 *
 * @param props props passed back from GbuSmartFilter Component
 * @param props.dataProvider dataProvider passed back from GbuSmartFilter.
 *  This may be created internally so it's best to use this wether a function or a dataProvider is passed to the GbuSmartfilter component
 * @returns Functional Component
 */
export const ListView: FunctionalComponent<GbuSmartFilterSearchMainRenderProps<CompanyEmployee>> = ({ dataProvider }) => {
  const [queryParams] = useSearchParams();

  /**
   * This hook is used to externally set or get the sort configuration for the request.
   * The initial sort configuration has to be configured inside the servers metadata configuration
   */
  const { setAppliedSort } = useSmartSearchContext({
    queryParams,
  });

  return (
    <GbuCollectionContainer
      selectedSortValue={''}
      onselectedSortValueChanged={(e: JetElementCustomEventStrict<string>) => setAppliedSort?.([e.detail.value])}
      layoutSortOptions={LAYOUT_SORT_OPTIONS}
      displayOptions={{ columns: 'off', add: 'off', delete: 'off', selector: 'off', export: 'off' }}
    >
      <ListViewBase dataProvider={dataProvider} className="gbu-sf-listview-container" />
    </GbuCollectionContainer>
  );
};
