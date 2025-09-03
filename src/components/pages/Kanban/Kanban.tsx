import { usePageHeader } from '@gbu/rapid-providers';
import { GbuKanban } from '@gbu/rapid-pages';
import 'oj-sp/smart-filters/loader';
import type { FunctionalComponent } from 'preact';
import { GbuSmartSearchPage } from '@gbu/rapid-pages';
import ArrayTreeDataProvider from 'ojs/ojarraytreedataprovider';
import type { DataProvider } from 'ojs/ojdataprovider';
import { GbuCard } from '@gbu/rapid-components';
import type { GbuHeaderPrimaryAction } from '@gbu/rapid-models';

const HEADER_PRIMARY_ACTION: GbuHeaderPrimaryAction = {
  label: 'Primary Action',
  disabled: false,
  display: 'on',
};
/**
 *  Kanban demo page.
 *
 *  @returns JSX for the home page.
 */
export const Kanban: FunctionalComponent = () => {
  usePageHeader({
    showHeader: false,
    pageTitle: 'Kanban Demo',
    pageSubtitle: 'Demo page for GbuKanban component',
    primaryAction: HEADER_PRIMARY_ACTION,
  });

  const needsAttentionData = [
    {
      id: 'l1',
      text: 'To Do',
      primaryText: 'GoodYear tire',
      secondaryText: 'Tire',
      status: 'warning',
      style: 'strong',
    },
    {
      id: 'l2',
      text: 'To Do',
      primaryText: 'Flags in 4x3 box',
      secondaryText: 'Flags',
      status: 'warning',
      style: 'strong',
    },
    {
      id: 'l3',
      text: 'To Do',
      primaryText: 'Flags in 16x9 box',
      secondaryText: 'Flags',
      status: 'warning',
      style: 'strong',
    },
  ];

  const inProgressData = [
    {
      id: 'l1',
      text: 'In progress',
      primaryText: 'AI-F-Washer1',
      secondaryText: 'Vision operations',
      status: 'info',
      style: 'strong',
    },
    {
      id: 'l2',
      text: 'In progress',
      primaryText: 'AI-F-Bolt1',
      secondaryText: 'Vision operations',
      status: 'info',
      style: 'strong',
    },
    {
      id: 'l3',
      text: 'In progress',
      primaryText: 'Magic cube 3x3x3 stickerless, bright colors, magnetized.',
      secondaryText: 'Vision operations',
      status: 'info',
      style: 'strong',
    },
    {
      id: 'l4',
      text: 'In progress',
      primaryText: 'Printer upgrade',
      secondaryText: 'Printer',
      status: 'info',
      style: 'strong',
    },
    {
      id: 'l5',
      text: 'In progress',
      primaryText: 'Display adapter - Apple USBC digital AV multiport adapter',
      secondaryText: 'Vision operations',
      status: 'info',
      style: 'strong',
    },
    {
      id: 'l5',
      text: 'In progress',
      primaryText: 'Sheraton hotel',
      secondaryText: 'Hotel',
      status: 'info',
      style: 'strong',
    },
    {
      id: 'l5',
      text: 'In progress',
      primaryText: 'MICHELIN tire',
      secondaryText: 'Tire',
      status: 'info',
      style: 'strong',
    },
  ];

  const resolvedData = [
    {
      id: 'l1',
      text: 'Done',
      primaryText: 'Flags in 16x9 box',
      secondaryText: 'Flags',
      status: 'success',
      style: 'strong',
    },
    {
      id: 'l2',
      text: 'Done',
      primaryText: 'Printer upgrade',
      secondaryText: 'Printer',
      status: 'success',
      style: 'strong',
    },
    {
      id: 'l3',
      text: 'Done',
      primaryText: 'Sheraton hotel',
      secondaryText: 'Hotel',
      status: 'success',
      style: 'strong',
    },
  ];

  const newData = [
    {
      id: 'l1',
      text: 'New',
      primaryText: 'MICHELIN tire',
      secondaryText: 'Tire',
      status: 'success',
      style: 'strong',
    },
    {
      id: 'l2',
      text: 'New',
      primaryText: 'GoodYear tire',
      secondaryText: 'Tire',
      status: 'success',
      style: 'strong',
    },
    {
      id: 'l3',
      text: 'New',
      primaryText: 'Flags in 4x3 box',
      secondaryText: 'Flags',
      status: 'success',
      style: 'strong',
    },
    {
      id: 'l4',
      text: 'New',
      primaryText: 'Flags in 16x9 box',
      secondaryText: 'Flags',
      status: 'success',
      style: 'strong',
    },
    {
      id: 'l5',
      text: 'New',
      primaryText: 'Printer Upgrade',
      secondaryText: 'Printer',
      status: 'success',
      style: 'strong',
    },
  ];

  const commitedData = [
    {
      id: 'l1',
      text: 'Commited',
      primaryText: 'Sheraton Hotel',
      secondaryText: 'Hotel',
      status: 'success',
      style: 'strong',
    },
    {
      id: 'l2',
      text: 'Commited',
      primaryText: 'MICHELIN tire',
      secondaryText: 'Tire',
      status: 'success',
      style: 'strong',
    },
    {
      id: 'l3',
      text: 'Commited',
      primaryText: 'GoodYear tire',
      secondaryText: 'Tire',
      status: 'success',
      style: 'strong',
    },
  ];

  const inQAData = [
    {
      id: 'l1',
      text: 'To Do',
      primaryText: 'GoodYear tire',
      secondaryText: 'Tire',
      status: 'warning',
      style: 'strong',
    },
    {
      id: 'l2',
      text: 'To Do',
      primaryText: 'Flags in 4x3 box',
      secondaryText: 'Flags',
      status: 'warning',
      style: 'strong',
    },
    {
      id: 'l3',
      text: 'To Do',
      primaryText: 'Flags in 16x9 box',
      secondaryText: 'Flags',
      status: 'warning',
      style: 'strong',
    },
  ];

  const rejectedData = [
    {
      id: 'l1',
      text: 'To Do',
      primaryText: 'GoodYear tire',
      secondaryText: 'Tire',
      status: 'warning',
      style: 'strong',
    },
    {
      id: 'l2',
      text: 'To Do',
      primaryText: 'Flags in 4x3 box',
      secondaryText: 'Flags',
      status: 'warning',
      style: 'strong',
    },
    {
      id: 'l3',
      text: 'To Do',
      primaryText: 'Flags in 16x9 box',
      secondaryText: 'Flags',
      status: 'warning',
      style: 'strong',
    },
  ];

  const data = [
    {
      id: 'Needs attention',
      children: needsAttentionData,
    },
    {
      id: 'In progress',
      children: inProgressData,
    },
    {
      id: 'Resolved',
      children: resolvedData,
    },
    {
      id: 'New',
      children: newData,
    },
    {
      id: 'Commited',
      children: commitedData,
    },
    {
      id: 'In QA',
      children: inQAData,
    },
    {
      id: 'Deleted',
    },
    {
      id: 'Rejected',
      children: rejectedData,
    },
  ];

  const treeData = new ArrayTreeDataProvider(data, { keyAttributes: 'id' }) as DataProvider<string, string>;

  const listHeadersArray = [
    {
      id: 'Needs attention',
      headerText: 'Needs attention',
    },
    {
      id: 'In progress',
      headerText: 'In progress',
    },
    {
      id: 'Resolved',
      headerText: 'Resolved',
    },
    {
      id: 'New',
      headerText: 'New',
    },
    {
      id: 'Commited',
      headerText: 'Commited',
    },
    {
      id: 'In QA',
      headerText: 'In QA',
    },
    {
      id: 'Deleted',
      headerText: 'Deleted',
    },
    {
      id: 'Rejected',
      headerText: 'Rejected',
    },
  ];

  return (
    <div>
      <GbuSmartSearchPage pageTitle={'Kanban Demo Page'}>
        <GbuKanban
          listHeaders={listHeadersArray}
          data={treeData}
          itemTemplate={(item) => (
            <GbuCard
              primaryText={item.data.primaryText}
              secondaryText={item.data.secondaryText}
              badge={{
                text: item.data.text,
                status: item.data.status,
                style: item.data.style,
              }}
            />
          )}
        />
      </GbuSmartSearchPage>
    </div>
  );
};

export default Kanban;
