import { GbuCButton, GbuListView } from '@gbu/rapid-components';
import type { VNode } from 'preact';
import 'oj-sp/list-item-template/loader';
import 'ojs/ojtoolbar';
import type { FunctionalComponent } from 'preact';
import type { GlobalProps } from 'ojs/ojvcomponent';
import { GbuListItemLayout, GbuAvatar } from '@gbu/rapid-components';
import { useMutableArrayDataProvider, useStyleProperties } from '@gbu/rapid-providers';
import type { OrganizationData } from '../assets/definitions';
import { useEffect } from 'preact/hooks';

/**
 * OrganizationDetail
 */
type OrganizationDetail = GlobalProps & { visible: boolean; closeAction?: () => void; data: OrganizationData[] };

/**
 * OrganizationDetail component to be displayed in drilldown slot
 *
 * @param props props
 * @param props.visible visible
 * @param props.closeAction closing action
 * @param props.data data
 * @returns VNode
 */
export const OrganizationDetail: FunctionalComponent<OrganizationDetail> = ({ visible, closeAction, data }): VNode => {
  const dataProvider = useMutableArrayDataProvider<OrganizationData>(data, { keyAttributes: 'id' });
  useEffect(() => {
    dataProvider.data = data;
  }, [data, dataProvider]);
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
      <div class="oj-typography-body-md oj-typography-bold oj-text-color-primary">{'Approved Purchase Request'}</div>
      <GbuListView aria-label="list of items" data={dataProvider} selectionMode="none" selectionRequired={false} id={'foldout-activity'}>
        <template
          slot="itemTemplate"
          render={({ data }) => {
            return (
              <GbuListItemLayout>
                <span className="oj-typography-body-md oj-typography-body-md">{data.Description}</span>
                <GbuAvatar slot={'leading'} size="xs" initials={data.initials} />
                <span slot="secondary" className="oj-typography-body-sm oj-text-color-secondary">
                  {`Submitted on: ${new Date(data.SubmissionDate).toLocaleDateString('en-US')}`}
                </span>
              </GbuListItemLayout>
            );
          }}
        />
      </GbuListView>
      <div class="oj-typography-body-md oj-typography-bold oj-text-color-primary">{'Approved Secondary Purchase Request'}</div>
      <GbuListView aria-label="list of items" data={dataProvider} selectionMode="none" selectionRequired={false} id={'foldout-activity'}>
        <template
          slot="itemTemplate"
          render={({ data }) => {
            return (
              <GbuListItemLayout>
                <span className="oj-typography-body-md oj-typography-body-md">{data.Description}</span>
                <GbuAvatar slot={'leading'} size="xs" initials={data.initials} />
                <span slot="secondary" className="oj-typography-body-sm oj-text-color-secondary">
                  {`Submitted on: ${new Date(data.SubmissionDate).toLocaleDateString('en-US')}`}
                </span>
              </GbuListItemLayout>
            );
          }}
        />
      </GbuListView>
    </div>
  );
};
