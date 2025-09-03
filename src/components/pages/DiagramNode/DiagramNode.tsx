/**
 * Demo Component for Diagram builder and Diagram Node
 *
 * @returns {any} Functional Component with JSX for the Diagram Builder & Diagram Node Components.
 */
import type { FunctionalComponent, VNode } from 'preact';
import { useState } from 'preact/hooks';
import { KeySetImpl } from 'ojs/ojkeyset';
import { useMutableArrayDataProvider, usePage, usePageHeader } from '@gbu/rapid-providers';
import { GbuDiagramBuilder, GbuMessages } from '@gbu/rapid-components';

import 'oj-sp/diagram-node/loader';
import type { DiagramBuilderData } from 'oj-sp/diagram-builder/diagram-builder-types';

import { NODE_DATA, NODE_SET, NESTED_NODE_SET } from './DiagramNode.const';
import type { MessageToastItem } from '@oracle/oraclejet-preact/UNSAFE_MessageToast';
import 'ojs/ojswitcher';
import { GbuSpDiagramNode } from '@gbu/rapid-components';
import './DiagramNode.css';

window['faConfig'] = { ...window['faConfig'], ASK_ORACLE_ENABLED: true };

const DEFAULT_MSG_OPTIONS = {
  autoTimeout: 'on',
  severity: 'confirmation',
} as MessageToastItem;

/**
 * Description To Build a visualization using oj-sp-diagram-builder and oj-sp-diagram-node
 *
 * @returns Functional Component with JSX for the Diagram Builder Component.
 */
export const Builder: FunctionalComponent = () => {
  const [expanded] = useState<KeySetImpl<string>>(new KeySetImpl(['N0', 'N00']));

  /**
   * Description
   * Json Data to render Diagram
   *
   * @param diagramBuilderData - Diagram builder dataprovider
   */
  const diagramBuilderData = useMutableArrayDataProvider<DiagramBuilderData>(NODE_SET, {
    keyAttributes: 'id',
  });

  const diagramBuilderNestedData = useMutableArrayDataProvider<DiagramBuilderData>(NESTED_NODE_SET, {
    keyAttributes: 'id',
  });

  const [messages, setMessages] = useState<object[]>([]);

  usePage({
    id: 'diagram-node',
    layout: 'fullWidth',
  });

  usePageHeader({
    pageTitle: 'Diagram Node',
    showHeader: true,
    displayOptions: {
      goToParent: false,
    },
  });

  return (
    <>
      <div class="oj-sm-padding-2x oj-lg-padding-4x">
        <GbuSpDiagramNode
          data-oj-binding-provider="preact"
          leadingVisual={NODE_DATA.leadingVisual}
          nodeTitle={NODE_DATA.nodeTitle}
          nodeText={NODE_DATA.nodeText}
          nodeState={NODE_DATA.nodeState}
          statusIcon={NODE_DATA.statusIcon}
          displayOptions={NODE_DATA.displayOptions}
          endAddIcon={NODE_DATA.endAddIcon}
          startAddIcon={NODE_DATA.startAddIcon}
          topAddIcon={NODE_DATA.topAddIcon}
          bottomAddIcon={NODE_DATA.bottomAddIcon}
          secondaryActions={NODE_DATA.secondaryActions}
          onspAdd={({ detail }) => {
            setMessages([
              {
                ...DEFAULT_MSG_OPTIONS,
                summary: `Add action ${detail.edge}`,
                detail: `Add action ${detail.edge} is triggered`,
              },
            ]);
          }}
        >
          <div slot="statusIconTooltip">
            <div class="oj-flex oj-sm-flex-wrap-nowrap oj-sm-padding-1x-bottom">
              <div class="oj-flex-item oj-sm-padding-1x-top oj-sm-padding-1x-horizontal oj-sm-flex-initial">
                <span class="oj-icon-color-success oj-ux-ico-success-s" />
              </div>
              <span class="oj-flex-item oj-sm-padding-1x oj-typography-body-sm oj-line-clamp-1">Tooltip content goes here</span>
            </div>
          </div>
        </GbuSpDiagramNode>

        <h3>Diagrams</h3>
        <h5>Diagram - Workflow</h5>
        <GbuDiagramBuilder
          class="diagram-builder"
          data={diagramBuilderData}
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
                statusIcon={item.itemData.statusIcon}
                expanded={item.state.expanded}
                selected={item.state.selected}
                focused={item.state.focused}
                displayOptions={{ secondaryActionsEnabled: true, statusIconEnabled: true }}
                secondaryActions={NODE_DATA.secondaryActions}
                endAddIcon={'on'}
                startAddIcon={'on'}
                topAddIcon={'on'}
                bottomAddIcon={'on'}
              >
                <div slot="statusIconTooltip">
                  {item.itemData.statusIcon === 'sucess' && (
                    <div class="oj-flex oj-sm-flex-wrap-nowrap oj-sm-padding-1x-bottom">
                      <div class="oj-flex-item oj-sm-padding-1x-top oj-sm-padding-1x-horizontal oj-sm-flex-initial">
                        <span class="oj-icon-color-success oj-ux-ico-success-s" />
                      </div>
                      <span class="oj-flex-item oj-sm-padding-1x oj-typography-body-sm oj-line-clamp-1">This node is fine.</span>
                    </div>
                  )}
                  {item.itemData.statusIcon === 'alert' && (
                    <div class="oj-flex oj-sm-flex-wrap-nowrap oj-sm-padding-1x-bottom">
                      <div class="oj-flex-item oj-sm-padding-1x-top oj-sm-padding-1x-horizontal oj-sm-flex-initial">
                        <span class="oj-icon-color-danger oj-ux-ico-error-s" />
                      </div>
                      <span class="oj-flex-item oj-sm-padding-1x oj-typography-body-sm oj-line-clamp-1">This node has errors.</span>
                    </div>
                  )}
                  {item.itemData.statusIcon === 'info' && (
                    <div class="oj-flex oj-sm-flex-wrap-nowrap oj-sm-padding-1x-bottom">
                      <div class="oj-flex-item oj-sm-padding-1x-top oj-sm-padding-1x-horizontal oj-sm-flex-initial">
                        <span class="oj-icon-color-info oj-ux-ico-information-s" />
                      </div>
                      <span class="oj-flex-item oj-sm-padding-1x oj-typography-body-sm oj-line-clamp-1">This node has additional info.</span>
                    </div>
                  )}
                  {item.itemData.statusIcon === 'warning' && (
                    <div class="oj-flex oj-sm-flex-wrap-nowrap oj-sm-padding-1x-bottom">
                      <div class="oj-flex-item oj-sm-padding-1x-top oj-sm-padding-1x-horizontal oj-sm-flex-initial">
                        <span class="oj-icon-color-warning oj-ux-ico-warning-s" />
                      </div>
                      <span class="oj-flex-item oj-sm-padding-1x oj-typography-body-sm oj-line-clamp-1">This node has warnings.</span>
                    </div>
                  )}
                </div>
              </oj-sp-diagram-node>
            )}
          />
        </GbuDiagramBuilder>

        <h5>Nested Diagram - Workflow</h5>
        <GbuDiagramBuilder
          class="diagram-builder"
          data={diagramBuilderNestedData}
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
                statusIcon={item.itemData.statusIcon}
                expanded={item.state.expanded}
                selected={item.state.selected}
                focused={item.state.focused}
                displayOptions={{ secondaryActionsEnabled: true, statusIconEnabled: true }}
                secondaryActions={NODE_DATA.secondaryActions}
                endAddIcon={'on'}
                startAddIcon={'on'}
                topAddIcon={'on'}
                bottomAddIcon={'on'}
              >
                <div slot="statusIconTooltip">
                  {item.itemData.statusIcon === 'sucess' && (
                    <div class="oj-flex oj-sm-flex-wrap-nowrap oj-sm-padding-1x-bottom">
                      <div class="oj-flex-item oj-sm-padding-1x-top oj-sm-padding-1x-horizontal oj-sm-flex-initial">
                        <span class="oj-icon-color-success oj-ux-ico-success-s" />
                      </div>
                      <span class="oj-flex-item oj-sm-padding-1x oj-typography-body-sm oj-line-clamp-1">This node is fine.</span>
                    </div>
                  )}
                  {item.itemData.statusIcon === 'alert' && (
                    <div class="oj-flex oj-sm-flex-wrap-nowrap oj-sm-padding-1x-bottom">
                      <div class="oj-flex-item oj-sm-padding-1x-top oj-sm-padding-1x-horizontal oj-sm-flex-initial">
                        <span class="oj-icon-color-danger oj-ux-ico-error-s" />
                      </div>
                      <span class="oj-flex-item oj-sm-padding-1x oj-typography-body-sm oj-line-clamp-1">This node has errors.</span>
                    </div>
                  )}
                  {item.itemData.statusIcon === 'info' && (
                    <div class="oj-flex oj-sm-flex-wrap-nowrap oj-sm-padding-1x-bottom">
                      <div class="oj-flex-item oj-sm-padding-1x-top oj-sm-padding-1x-horizontal oj-sm-flex-initial">
                        <span class="oj-icon-color-info oj-ux-ico-information-s" />
                      </div>
                      <span class="oj-flex-item oj-sm-padding-1x oj-typography-body-sm oj-line-clamp-1">This node has additional info.</span>
                    </div>
                  )}
                  {item.itemData.statusIcon === 'warning' && (
                    <div class="oj-flex oj-sm-flex-wrap-nowrap oj-sm-padding-1x-bottom">
                      <div class="oj-flex-item oj-sm-padding-1x-top oj-sm-padding-1x-horizontal oj-sm-flex-initial">
                        <span class="oj-icon-color-warning oj-ux-ico-warning-s" />
                      </div>
                      <span class="oj-flex-item oj-sm-padding-1x oj-typography-body-sm oj-line-clamp-1">This node has warnings.</span>
                    </div>
                  )}
                </div>
              </oj-sp-diagram-node>
            )}
          />
        </GbuDiagramBuilder>
        <GbuMessages position={{}} messages={messages} display="notification" />
      </div>
    </>
  );
};
export default Builder;
