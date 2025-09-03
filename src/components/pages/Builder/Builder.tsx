/**
 * Description
 * Demo Component for Diagram builder and canvas page
 *
 * @returns {any} Functional Component with JSX for the Diagram Builder Component.
 */

import type { FunctionalComponent, VNode } from 'preact';
import { useState } from 'preact/hooks';
import { KeySetImpl } from 'ojs/ojkeyset';
import { useMutableArrayDataProvider, usePage, usePageHeader } from '@gbu/rapid-providers';
import { GbuAvatar, GbuCanvasPage, GbuDiagramBuilder, GbuListItemLayout, GbuListView, GbuMessages, GbuTreeView } from '@gbu/rapid-components';

import 'oj-sp/diagram-node/loader';
import type { DiagramBuilderData } from 'oj-sp/diagram-builder/diagram-builder-types';

import { DIAGRAM_NODE, FUNCTION_ACTIONS, LAYOUT_VIEW_OPTION, NODE_SET, PANEL_DATA, TREE_DATA, ZOOM_LEVEL_OPTION } from './Builder.const';
import type { MessageToastItem } from '@oracle/oraclejet-preact/UNSAFE_MessageToast';
import ArrayDataProvider from 'ojs/ojarraydataprovider';
import ArrayTreeDataProvider from 'ojs/ojarraytreedataprovider';
import 'ojs/ojswitcher';
import type { JetElementCustomEventStrict } from 'ojs/index';
import './Builder.css';

const DEFAULT_MSG_OPTIONS = {
  autoTimeout: 'off',
  severity: 'confirmation',
} as MessageToastItem;

/**
 * Description To Build a visualization canvas using oj-sp-diagram-builder and oj-sp-canvas-page
 *
 * @returns Functional Component with JSX for the Diagram Builder Component.
 */
export const Builder: FunctionalComponent = () => {
  const [expanded] = useState<KeySetImpl<string>>(new KeySetImpl());
  const [zoomLevelValue] = useState('100');

  /**
   * Description
   * Json Data to render Diagram
   *
   * @param diagramBuilderCanvasData - Diagram builder dataprovider
   */
  const diagramBuilderCanvasData = useMutableArrayDataProvider<DiagramBuilderData>(NODE_SET, {
    keyAttributes: 'id',
  });

  const [messages, setMessages] = useState<object[]>([]);

  usePage({
    id: 'canvas-diagram-builder',
    layout: 'edgeToEdge',
  });

  const [panelSelection, setPanelSelection] = useState('');

  const diagramNodeData = new ArrayDataProvider(DIAGRAM_NODE, {
    keyAttributes: 'id',
  });
  const treeData = new ArrayTreeDataProvider(TREE_DATA, {
    keyAttributes: 'id',
  });

  /**
   * global panel tab selection change handler
   *
   * @param event selection change event
   */
  const onselectionChange = (event: JetElementCustomEventStrict<string | undefined>): void => {
    setPanelSelection(event.detail.value ?? '');
  };

  /**
   * We use the build-in canvas page template header
   */
  usePageHeader({
    showHeader: false,
  });

  return (
    <>
      <GbuCanvasPage
        class="canvas-page-style"
        id={'canvas-page'}
        pageTitle={'Canvas Page'}
        pageSubtitle={'Process Flow'}
        primaryAction={{ disabled: false, label: 'Submit' }}
        badge={{ status: 'success', text: 'Success' }}
        displayOptions={{ expand: 'on', save: 'on', density: 'standard' }}
        functionalActions={FUNCTION_ACTIONS}
        zoomLevelOptions={ZOOM_LEVEL_OPTION}
        layoutViewOptions={LAYOUT_VIEW_OPTION}
        selectedZoomLevelValue={zoomLevelValue}
        selectedLayoutViewValue={'FunctionalAction8'}
        globalPanelData={
          new ArrayDataProvider(PANEL_DATA, {
            keyAttributes: 'id',
          })
        }
        globalPanelSelection={panelSelection}
        onglobalPanelSelectionChanged={onselectionChange}
        onselectedZoomLevelValueChanged={({ detail }) => {
          setMessages([
            {
              ...DEFAULT_MSG_OPTIONS,
              summary: `Zoom changed ${detail.value}`,
              detail: `Zoom changed is changed to ${detail.value}`,
            },
          ]);
        }}
        onspFunctionalAction={({ detail }) => {
          setMessages([
            {
              ...DEFAULT_MSG_OPTIONS,
              summary: `Functional action ${detail.actionId}`,
              detail: `Functional action ${detail.actionId} is triggered`,
            },
          ]);
        }}
        onspPrimaryAction={() => {
          setMessages([
            {
              ...DEFAULT_MSG_OPTIONS,
              summary: 'Primary action',
              detail: `Primary action is triggered`,
            },
          ]);
        }}
        onspSave={() => {
          setMessages([
            {
              ...DEFAULT_MSG_OPTIONS,
              summary: 'Save action',
              detail: `Save action is triggered`,
            },
          ]);
        }}
        onspCancel={() => {
          setMessages([
            {
              ...DEFAULT_MSG_OPTIONS,
              summary: 'Cancel action',
              detail: `Cancel action is triggered`,
            },
          ]);
        }}
      >
        <oj-switcher value={panelSelection} slot="globalPanelContent">
          <div slot="flows">
            <GbuTreeView data={treeData} aria-label="Tree view of flows">
              <template
                slot="itemTemplate"
                render={(row) => (
                  <>
                    <span class="oj-treeview-item-icon" />
                    <span class="oj-treeview-item-text">{row.data.title}</span>
                  </>
                )}
              />
            </GbuTreeView>
          </div>
          <div slot="diagramNodes">
            <GbuListView
              aria-label="List view of diagramNodes"
              data={diagramNodeData}
              class="demo-list-view oj-sm-padding-2x-vertical oj-listview-item-padding-off"
              gridlines={{ item: 'visible' }}
            >
              <template
                slot="itemTemplate"
                render={(item) => (
                  <li>
                    <GbuListItemLayout aria-label={`Details for ${item.item.data.nodeName}`}>
                      <div slot="leading">
                        <GbuAvatar
                          role="img"
                          icon-class={item.item.data.icon}
                          aria-label={`${item.item.data.nodeName} icon`}
                          title={item.item.data.nodeName}
                          shape="circle"
                          background={item.item.data.background}
                          size="xs"
                        />
                      </div>
                      <div class="oj-typography-body-md">{item.item.data.nodeName}</div>
                      <div
                        slot="action"
                        aria-label={`Drag ${item.item.data.nodeName} node to canvas`}
                        tabIndex={0}
                        role="button"
                        class="oj-sm-align-self-center oj-sm-margin-4x-horizontal oj-listview-drag-handle"
                      />
                    </GbuListItemLayout>
                  </li>
                )}
              />
            </GbuListView>
          </div>
        </oj-switcher>
        <GbuDiagramBuilder
          class="diagram-builder-style"
          data={diagramBuilderCanvasData}
          onspAddNode={({ detail }) => {
            setMessages([
              {
                ...DEFAULT_MSG_OPTIONS,
                summary: `Add action ${detail.fromId}`,
                detail: `Add action ${detail.fromId} is triggered`,
              },
            ]);
          }}
          selectionMode="single"
          alignment="center"
          id="unique-builder-id"
          expanded={expanded}
        >
          <template
            slot="nodeTemplate"
            render={(item): VNode => (
              <oj-sp-diagram-node
                binding-provider="preact"
                leadingVisual={item.itemData.leadingVisual}
                nodeTitle={item.itemData.nodeTitle}
                nodeText={item.itemData.nodeText}
                nodeState={item.itemData.nodeState}
                statusIconEnabled={item.itemData.statusIconEnabled}
                statusIcon={item.itemData.statusIcon}
                expanded={item.state.expanded}
                selected={item.state.selected}
                focused={item.state.focused}
                displayOptions={{ secondaryActionsEnabled: true, statusIconEnabled: true }}
                endAddIcon={'on'}
                startAddIcon={'on'}
                topAddIcon={'on'}
                bottomAddIcon={'on'}
              >
                <div slot="statusIconTooltip" />
              </oj-sp-diagram-node>
            )}
          />
        </GbuDiagramBuilder>
      </GbuCanvasPage>
      <GbuMessages position={{}} messages={messages} display="notification" />
    </>
  );
};
export default Builder;
