import { useMemo, useRef, useState } from 'preact/hooks';
import { NetworkFlowDiagramDemoData } from './NetworkFlowDiagramDemoData';
import ArrayTreeDataProvider from 'ojs/ojarraytreedataprovider';
import type {
  ContextMenuActionDetail,
  ContextMenuItems,
  ExtendedNetworkFlowDiagramNode,
  NetworkFlowDiagramData,
} from 'oj-sp/network-flow-diagram/network-flow-diagram-types';
import type { FunctionalComponent } from 'preact';
import { GbuMessagesToast, type GbuMessagesToastProps, GbuNetworkFlowDiagram } from '@gbu/rapid-components';
import './NetworkFlowDiagram.css';

/**
 *  Demo page for network flow diagram.
 *
 *  @returns JSX for the network flow diagram inside a visual space page.
 */
export const NetworkFlowDiagram: FunctionalComponent = () => {
  const demoData = useMemo(() => {
    return new NetworkFlowDiagramDemoData();
  }, []);

  const [levels] = useState('json');

  const diagramDataProvider = useMemo(() => {
    return new ArrayTreeDataProvider<string, NetworkFlowDiagramData>(demoData.getNetworkFlowDiagramData(levels), {
      keyAttributes: 'id',
      childrenAttribute: 'nodes',
    });
  }, [demoData, levels]);

  const toastMessageRef = useRef<HTMLElement & GbuMessagesToastProps>(null);

  /**
   * handler for network flow diagram context menu action
   *
   * @param event context menu action event from network flow digram
   */
  // eslint-disable-next-line complexity
  const onSpContextMenuAction = (event: CustomEvent<ContextMenuActionDetail<ContextMenuItems>>): void => {
    const menuItem = event.detail.menuItemKey;
    const menuContext = event.detail.contextMenuContext;
    const levelArray = demoData.getNetworkFlowDiagramData(levels);

    const id = menuContext['id'];
    const type = menuContext['type'];
    for (let i = 0; i < levelArray.length; i++) {
      const nodes = levelArray[i].nodes as ExtendedNetworkFlowDiagramNode[];
      if (type === 'node') {
        const index = nodes.findIndex((node) => node.id === id);
        if (index && index != -1) {
          const node = nodes[index];
          switch (menuItem) {
            case 'removeNode':
              nodes.splice(index, 1);
              break;
            case 'cloneNode':
              {
                const nodeClone = structuredClone(node);
                nodeClone.id = id + Date.now().toString(36);
                nodeClone.links?.forEach((link, index) => {
                  link.id = link.id + (Date.now() + index + 1).toString(36);
                  if (link.subtitle) {
                    link.subtitle = `${link.subtitle}*`;
                  }
                });
                nodeClone.title = `${nodeClone.title}*`;
                nodes.push(nodeClone);
              }
              break;
            case 'disableNode':
              node.disabled = true;
              break;
            case 'enableNode':
              node.disabled = false;
              break;
            case 'markAsError':
            case 'markAsWarning':
            case 'markAsNone':
              node.status = menuItem === 'markAsNone' ? 'none' : menuItem === 'markAsWarning' ? 'warning' : 'error';
              node.statusText = `${node.id} is ${node.status}`;
              if (node.badge) {
                node.badge.status = menuItem === 'markAsNone' ? 'neutral' : menuItem === 'markAsWarning' ? 'warning' : 'danger';
                node.badge.text = node.statusText;
              }
              break;
            default:
              break;
          }
        }
      }

      if (type === 'link') {
        const node = nodes.find((node) => node.links?.findIndex((link) => link.id === id) !== -1);
        if (node) {
          const linkIndex = node.links?.findIndex((link) => link.id === id);
          if (node.links && linkIndex != undefined && linkIndex != -1) {
            const link = node.links[linkIndex];
            switch (menuItem) {
              case 'disableLink':
                link.disabled = true;
                node.disabled = true;
                break;
              case 'enableLink':
                link.disabled = false;
                node.disabled = false;
                break;
              case 'removeLink':
                node.links.splice(linkIndex, 1);
                break;
              case 'removeOtherLinks':
                node.links = [link];
                break;
              default:
                break;
            }
          }
        }
      }
    }

    if (menuItem === 'highlightUpstream' || menuItem === 'highlightDownstream') {
      if (toastMessageRef.current) {
        toastMessageRef.current.primaryText = `${menuItem} (menu item) is triggered on the ${type} with the id of "${id}"`;
        toastMessageRef.current.open?.();
      }
    } else {
      diagramDataProvider.dispatchEvent(new CustomEvent('refresh'));
    }
  };

  return (
    <div class="oj-sp-public-primary-content-container oj-sm-padding-2x oj-bg-neutral-0 network-flow-diagram-section">
      <div class="oj-sm-margin-1x-horizontal oj-sm-padding-0 network-flow-diagram-container">
        <GbuNetworkFlowDiagram
          data={diagramDataProvider}
          displayOptions={{ overview: 'center', insideLabel: 'on' }}
          onspContextMenuAction={onSpContextMenuAction}
          contextMenuConfig={{ items: demoData.getContextMenuItems }}
        />
      </div>
      <GbuMessagesToast id="networkFlowDiagramPageMsgs" ref={toastMessageRef} primaryText={''} />
    </div>
  );
};

export default NetworkFlowDiagram;
