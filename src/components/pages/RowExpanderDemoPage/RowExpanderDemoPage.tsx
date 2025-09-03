import type { FunctionalComponent } from 'preact';
import { useEffect, useMemo, useState } from 'preact/hooks';
import './RowExpanderDemoPage.css';
import { usePage, usePageHeader, useMutableArrayDataProvider } from '@gbu/rapid-providers';
import { SELECTED_CONTEXT_ITEMS, data, data2 } from './RowExpanderDemoPage.const';
import 'oj-sp/smart-filters/loader';
import { GbuCollectionContainer, GbuRowExpander, GbuTable } from '@gbu/rapid-components';
import FlattenedTreeDataProviderView from 'ojs/ojflattenedtreedataproviderview';
import ArrayTreeDataProvider from 'ojs/ojarraytreedataprovider';
import { KeySetImpl } from 'ojs/ojkeyset';

/**
 * Represents a single task item in a hierarchical structure.
 *
 * @property {string} id - Unique identifier of the task.
 * @property {string} name - Name of the task.
 * @property {string} resource - Resource associated with the task.
 * @property {string} start - Start date/time of the task.
 * @property {string} end - End date/time of the task.
 * @property {TaskItem[]} [children] - Optional array of child tasks.
 */
type TaskItem = {
  id: string;
  name: string;
  resource: string;
  start: string;
  end: string;
  children?: TaskItem[];
};
/**
 *  Demo for GbuRowExpander. Demoes keeping expanded state even when we add child rows.
 *
 *  @returns Demo page.
 */
export const RowExpanderDemoPage: FunctionalComponent = () => {
  const selectContextProvider = useMutableArrayDataProvider(SELECTED_CONTEXT_ITEMS, {
    keyAttributes: 'value',
  });

  usePageHeader({
    showHeader: true,
    pageTitle: 'Row Expander Demo',
    avatar: { src: '', initials: 'TE' },
    timestamp: new Date().toISOString(),
    displayOptions: {
      goToParent: false,
      contextualInfoLabel: false,
      inFlowBack: false,
      mobileMenu: false,
      switcherSearch: true,
    },
    selectContext: {
      data: selectContextProvider,
      labelHint: 'Context',
      itemText: 'displayLabel',
      secondaryText: 'secondaryText',
      avatar: { initials: 'avatarInitials' },
    },
    selectContextValue: 'first',
    /**
     * Handles changes to the context value selection.
     *
     * Updates the selected context state with the newly chosen value.
     *
     * @param {CustomEvent} event - Event object containing the new context value.
     * @param {any} event.detail.value - New context value selected by the user.
     */
    onselectContextValueChanged: (event: CustomEvent) => {
      setSelectedContext(event.detail.value);
    },
  });

  usePage({
    mode: 'light',
    theme: 'lilac',
    overrideGlobalSplitBackgroundPosition: 150,
    id: 'row-expander-demo-page',
    layout: 'edgeToEdge',
  });

  const [selectedContext, setSelectedContext] = useState<string | null>(null);
  const [selectedRowKey, setSelectedRowKey] = useState<string | null>(null);
  const [treeData, setTreeData] = useState<TaskItem[]>(data);

  const [expandedState, setExpandedState] = useState<KeySetImpl<string>>(new KeySetImpl());

  useEffect(() => {
    setTreeData(!selectedContext || selectedContext === 'first' ? data : data2);
  }, [selectedContext]);

  const arrayTreeDataProvider = useMemo(
    () =>
      new ArrayTreeDataProvider([...treeData], {
        keyAttributes: 'id',
        childrenAttribute: 'children',
      }),
    [treeData]
  );

  // Even if the tree changes (for example, by adding a child), the expanded state remains intact because the provider continues to use the same expandedState.
  // By avoiding passing expandedState as a dependency to useMemo, we avoid recreating the provider unnecessarily, ensuring that the expanded state is preserved.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const dataProvider = useMemo(() => new FlattenedTreeDataProviderView(arrayTreeDataProvider, { expanded: expandedState }), [arrayTreeDataProvider]);

  useEffect(() => {
    // Subscribe to the expanded observable for the current dataProvider instance
    // The expanded state is handled by subscribing to the observable, so the update flows reactively without recreating the provider.
    const expandedObservable = dataProvider.getExpandedObservable();
    const subscription = expandedObservable.subscribe((val) => {
      const newExpanded = val.value as KeySetImpl<string>;
      setExpandedState(new KeySetImpl(newExpanded.values()));
    });

    return () => subscription.unsubscribe();
  }, [dataProvider]);

  /**
   * Generates a unique identifier by combining the current timestamp with a random number.
   *
   * @returns {string} A unique identifier as a string.
   */
  const generateUniqueId = (): string => `${Date.now()}${Math.floor(Math.random() * 1000)}`;

  /**
   * Adds a new parent task item to the tree data.
   *
   * The new task item is generated with a unique ID, default name, resource, start date, and end date.
   *
   * @returns {void}
   */
  const addParent = (): void => {
    const newId = generateUniqueId();
    const newItem: TaskItem = {
      id: newId,
      name: `New Task ${newId}`,
      resource: 'Luis',
      start: '01/01/2025',
      end: '12/01/2025',
    };
    setTreeData([...treeData, newItem]);
  };

  /**
   * Adds a new child task item row to the currently selected row in the GbuTable.
   *
   * If no task is selected, the function does nothing.
   *
   * The new child task item is generated with a unique ID, default name, resource, start date, and end date.
   *
   * @returns {void}
   */
  const addChildToSelected = (): void => {
    if (!selectedRowKey) return;

    const newId = generateUniqueId();

    /**
     * Recursively traverses the task items to find the selected task and adds a new child to it.
     *
     * @param {TaskItem[]} items - Array of task items to search through.
     * @returns {TaskItem[]} Updated array of task items with the new child added.
     */
    const recursiveAddChild = (items: TaskItem[]): TaskItem[] => {
      return items.map((item) => {
        if (item.id === selectedRowKey) {
          const newChild: TaskItem = {
            id: newId,
            name: `Child of ${item.name}`,
            resource: 'Luis',
            start: '02/01/2025',
            end: '03/01/2025',
          };
          return {
            ...item,
            children: [...(item.children || []), newChild],
          };
        } else if (item.children) {
          return {
            ...item,
            children: recursiveAddChild(item.children),
          };
        }
        return item;
      });
    };

    setTreeData(recursiveAddChild(treeData));
  };

  return (
    <GbuCollectionContainer
      class="gbu-table-collection-container"
      displayOptions={{ columns: 'on', add: 'on', selector: 'off' }}
      onspAdd={() => {
        if (!selectedRowKey) {
          addParent();
        } else {
          addChildToSelected();
        }
      }}
    >
      <GbuTable
        class="oj-sm-margin-10x-top oj-sm-margin-3x-start"
        data={dataProvider}
        selectionMode={{ row: 'single' }}
        scrollPolicy="loadMoreOnScroll"
        onselectedChanged={(event) => {
          const selectionKeys = (event.detail.value.row as KeySetImpl<string>).keys.keys;
          if (selectionKeys) {
            const selectedRows = Array.from(selectionKeys.values());
            setSelectedRowKey(selectedRows[0]); // since we configured selectionMode={{ row: 'single' }} we are always going have an array with 1 element
          }
        }}
        scrollPolicyOptions={{ fetchSize: 10, scroller: 'html' }}
        columns={[
          { headerText: 'Task Name', sortProperty: 'name', weight: 2, id: 'name' },
          { headerText: 'Resource', sortProperty: 'resource', id: 'resource' },
          { headerText: 'Start Date', sortProperty: 'start', id: 'start' },
          { headerText: 'End Date', sortProperty: 'end', id: 'end' },
        ]}
      >
        <template
          slot="rowTemplate"
          render={(row) => {
            return (
              <tr>
                <td>
                  <GbuRowExpander data-oj-clickthrough="disabled" context={row} />
                  <span>{row.item.data.name}</span>
                </td>
                <td>
                  <span>{row.item.data.resource}</span>
                </td>
                <td>
                  <span>{row.item.data.start}</span>
                </td>
                <td>
                  <span>{row.item.data.end}</span>
                </td>
              </tr>
            );
          }}
        />
      </GbuTable>
    </GbuCollectionContainer>
  );
};

export default RowExpanderDemoPage;
