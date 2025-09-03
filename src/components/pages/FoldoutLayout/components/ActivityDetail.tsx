import { GbuCButton, GbuListView } from '@gbu/rapid-components';
import type { VNode } from 'preact';
import 'oj-sp/list-item-template/loader';
import 'ojs/ojtoolbar';
import type { FunctionalComponent } from 'preact';
import type { GlobalProps } from 'ojs/ojvcomponent';
import type { Activity, ActivityData } from '../assets/definitions';
import { useMutableArrayDataProvider, useStyleProperties } from '@gbu/rapid-providers';
import { useEffect } from 'preact/hooks';

/**
 * ActivityDetail
 */
type ActivityDetail = GlobalProps & { visible: boolean; closeAction?: () => void; data?: Activity['activityInfo'] };

/**
 * ActivityDetail component to be displayed in drilldown slot
 *
 * @param props props
 * @param props.visible visible
 * @param props.closeAction closing action
 * @param props.data closing action
 * @returns VNode
 */
export const ActivityDetail: FunctionalComponent<ActivityDetail> = ({ visible, closeAction, data }): VNode => {
  const { pendingActivities, pinnedActivities } = data ?? { pendingActivities: [], pinnedActivities: [] };
  const pendingDP = useMutableArrayDataProvider<ActivityData>(pendingActivities, { keyAttributes: 'id' });
  const pinnedDP = useMutableArrayDataProvider<ActivityData>(pinnedActivities, { keyAttributes: 'id' });
  useEffect(() => {
    pendingDP.data = pendingActivities;
    pinnedDP.data = pinnedActivities;
  }, [data, pendingActivities, pendingDP, pinnedActivities, pinnedDP]);
  const { ref } = useStyleProperties<HTMLDivElement>({ display: visible ? 'block' : 'none' });

  return (
    <div ref={ref} class="spectra-redwood-container">
      <h4>Detail Information</h4>
      <div class="oj-typography-body-md oj-typography-bold oj-text-color-primary">
        <div class="oj-flex">
          <div class="oj-flex-bar-end">
            <oj-toolbar>
              <GbuCButton chroming="solid" label="Back" onojAction={closeAction} />
            </oj-toolbar>
          </div>
        </div>
      </div>
      <div class="oj-typography-body-md oj-typography-bold oj-text-color-primary">{'Pendings'}</div>
      <GbuListView aria-label="list of items" data={pendingDP} selectionMode="none" selectionRequired={false} id={'foldout-activity'}>
        <template
          slot="itemTemplate"
          render={({ data }) => {
            return (
              <oj-sp-list-item-template
                selector={{ rowKey: data.id, ariaLabel: data.Description }}
                columns={[{ primaryText: data.Description, tertiaryText: data.Justification }]}
              />
            );
          }}
        />
      </GbuListView>
      <div class="oj-typography-body-md oj-typography-bold oj-text-color-primary">{'Pinned'}</div>
      <GbuListView aria-label="list of items" data={pinnedDP} selectionMode="none" selectionRequired={false} id={'foldout-activity'}>
        <template
          slot="itemTemplate"
          render={({ data }) => {
            return (
              <oj-sp-list-item-template
                selector={{ rowKey: data.id, ariaLabel: data.Description }}
                columns={[{ primaryText: data.Description, tertiaryText: data.Justification }]}
              />
            );
          }}
        />
      </GbuListView>
    </div>
  );
};
