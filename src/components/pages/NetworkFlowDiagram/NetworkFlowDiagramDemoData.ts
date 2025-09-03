import type {
  ContextMenuItems,
  ExtendedNetworkFlowDiagramLink,
  ExtendedNetworkFlowDiagramNode,
  NetworkFlowDiagramData as NetworkFlowDiagramHeader,
} from 'oj-sp/network-flow-diagram/network-flow-diagram-types';

import jsonData from './resources/networkFlowDiagramData.json';
import tooltipJsonData from './resources/networkFlowDiagramTooltipData.json';

/**
 * Process network flow diagram data from json file
 */
export class NetworkFlowDiagramDemoData {
  private data;
  private tooltipData;
  private diagramDataMap;

  /**
   * constructor
   */
  constructor() {
    this.data = jsonData;
    this.tooltipData = tooltipJsonData;
    this.diagramDataMap = new Map();
  }

  /**
   * Provide context menu data
   *
   * @param detail context menu action event detail
   * @returns []
   */
  public getContextMenuItems(detail): ContextMenuItems {
    if (detail && detail.type === 'node') {
      const nodeStatus = detail.target.status;

      return [
        {
          key: 'cloneNode',
          type: 'item',
          label: 'Clone Node',
          disabled: false,
        },
        {
          key: 'removeNode',
          type: 'item',
          label: 'Remove Node',
          disabled: false,
        },
        {
          type: 'separator',
        },
        {
          key: 'disableNode',
          type: 'item',
          label: 'Disable Node',
          disabled: false,
        },
        {
          key: 'enableNode',
          type: 'item',
          label: 'Enable Node',
          disabled: false,
        },
        {
          type: 'submenu',
          label: 'Set Node Status',
          disabled: false,
          items: [
            {
              key: 'markAsError',
              type: 'item',
              label: 'Mark as Error',
              disabled: nodeStatus === 'error',
              startIcon: { class: 'oj-ux-ico-throw-event', type: 'class' },
            },
            {
              key: 'markAsWarning',
              type: 'item',
              label: 'Mark as Warning',
              disabled: nodeStatus === 'warning',
              startIcon: { class: 'oj-ux-ico-action-alt', type: 'class' },
            },
            {
              key: 'markAsNone',
              type: 'item',
              label: 'Mark as Normal',
              disabled: nodeStatus !== 'warning' && nodeStatus !== 'error',
              startIcon: { class: 'oj-ux-ico-rest-adapter', type: 'class' },
            },
          ],
        },
      ];
    }
    return [
      {
        key: 'disableLink',
        type: 'item',
        label: 'Disable the Link and Start Node',
        disabled: false,
        startIcon: { class: 'oj-ux-ico-throw-event', type: 'class' },
      },
      {
        key: 'enableLink',
        type: 'item',
        label: 'Enable the Link and Start Node',
        disabled: false,
        startIcon: { class: 'oj-ux-ico-action-alt', type: 'class' },
      },
      {
        type: 'separator',
      },
      {
        key: 'removeLink',
        type: 'item',
        label: 'Remove Link',
        disabled: false,
        startIcon: { class: 'oj-ux-ico-rest-adapter', type: 'class' },
      },
      {
        key: 'removeOtherLinks',
        type: 'item',
        label: 'Remove Other Links',
        disabled: false,
        startIcon: { class: 'oj-ux-ico-throw-event', type: 'class' },
      },
      {
        type: 'submenu',
        label: 'Highlight Links',
        disabled: false,
        startIcon: 'oj-ux-ico-throw-event',
        items: [
          {
            key: 'highlightUpstream',
            type: 'item',
            label: 'Hightlight Upstream',
            disabled: false,
            startIcon: { class: 'oj-ux-ico-arrow-left' },
          },
          {
            key: 'highlightDownstream',
            type: 'item',
            label: 'Hightlight Downstream',
            disabled: false,
            startIcon: { class: 'oj-ux-ico-arrow-right' },
          },
        ],
      },
    ];
  }

  /**
   * Populate header, node, link data needed for network flow diagram
   *
   * @param levels network flow diagram data level
   * @returns object[]
   */
  public getNetworkFlowDiagramData(levels): NetworkFlowDiagramHeader[] {
    const savedLevelArray = this.diagramDataMap.get(levels);
    if (savedLevelArray) {
      return savedLevelArray;
    }

    const headers = this.getNetworkFlowDiagramLevelHeaders(levels);
    const nodes = this.getNetworkFlowDiagramNodes(levels);
    const links = this.getNetworkFlowDiagramLinks(levels);

    const levelArray: NetworkFlowDiagramHeader[] = [];
    // initialize levels
    for (let i = 0; i < headers.length; i++) {
      levelArray.push({
        id: headers[i].id,
        title: headers[i].title,
        subtitle: headers[i].subtitle,
        nodes: [],
      });
    }

    // add links to nodes
    for (let i = 0; i < nodes.length; i++) {
      nodes[i].links = links.filter((link) => nodes[i].id === link.startNode);
    }

    // add nodes to levels
    for (let i = 0; i < nodes.length; i++) {
      const level = nodes[i].level;
      if (level != undefined && level >= 0 && level < headers.length) {
        levelArray[level].nodes?.push(nodes[i]);
      }
    }
    this.diagramDataMap.set(levels, levelArray);

    return levelArray;
  }

  /**
   * generate random node status
   *
   * @param k random input number
   * @returns status string
   */
  private getStatus(k): string | undefined {
    switch (k % 6) {
      case 0:
      case 1:
      case 4:
        return 'none';
      case 2:
      case 3:
        return 'warning';
      case 5:
        return 'error';
    }
  }

  /**
   * set random disabled status for node
   *
   * @param k random input number
   * @returns boolean
   */
  private isDisabled(k): boolean {
    return k % 7 === 0;
  }

  /**
   * set random contextual info
   *
   * @param k random input number
   * @param tooltipFor the artifact associated with the tool tip
   * @returns object[]
   */
  private getContextualInformation(k, tooltipFor): object[] {
    const allPairs = this.tooltipData.contextualInformation;
    const contextualInformation: object[] = [];
    const row = allPairs[k % allPairs.length];
    if (tooltipFor === 'node') {
      contextualInformation.push({ label: 'DepartmentName', value: row.DepartmentName });
      contextualInformation.push({ label: 'LocationId', value: row.LocationId });
      contextualInformation.push({ label: 'ManagerId', value: row.ManagerId });
      contextualInformation.push({ label: 'StartDate', value: row.StartDate });
      contextualInformation.push({ label: 'EmployeeCount', value: row.EmployeeCount });
      if (k === 4) {
        contextualInformation.push({ label: 'Extra Label 1', value: 'Extra Value 1' });
        contextualInformation.push({ label: 'Extra Label 2', value: 'Extra Value 2' });
        contextualInformation.push({ label: 'Extra Label 3', value: 'Extra Value 3' });
        contextualInformation.push({ label: 'Extra Label 4', value: 'Extra Value 4' });
        contextualInformation.push({ label: 'Extra Label 5', value: 'Extra Value 5' });
      }
    } else {
      contextualInformation.push({ label: 'TargetComplete', value: row.TargetComplete });
      contextualInformation.push({ label: 'Currency', value: row.Currency });
      contextualInformation.push({ label: 'Type', value: row.Type });
      contextualInformation.push({ label: 'Rating', value: row.Rating });
      if (k === 2) {
        contextualInformation.push({ label: 'Extra Label 1', value: 'Extra Value 1' });
        contextualInformation.push({ label: 'Extra Label 2', value: 'Extra Value 2' });
        contextualInformation.push({ label: 'Extra Label 3', value: 'Extra Value 3' });
        contextualInformation.push({ label: 'Extra Label 4', value: 'Extra Value 4' });
        contextualInformation.push({ label: 'Extra Label 5', value: 'Extra Value 5' });
      }
    }

    return contextualInformation;
  }

  /**
   * retrieve node data
   *
   * @param levels network flow diagram level
   * @returns ExtendedNetworkFlowDiagramNode[]
   */
  private getNetworkFlowDiagramNodes(levels): ExtendedNetworkFlowDiagramNode[] {
    if (levels === 'json' || !levels) {
      for (let i = 0; i < this.data.nodes.length; i++) {
        this.data.nodes[i].contextualInformation = this.getContextualInformation(i, 'node');
        this.data.nodes[i].subtitle = `subtitle - ${this.data.nodes[i].title}`;
        this.data.nodes[i].statusText =
          `${this.data.nodes[i].id} is ${this.data.nodes[i].status && this.data.nodes[i].status !== 'none' ? this.data.nodes[i].status : 'normal'}`;
      }
      return this.data.nodes;
    }

    const levelArray = levels.split('-');
    const nodes: object[] = [];
    for (let i = 0; i < levelArray.length; i++) {
      const nodeCount = Number(levelArray[i]);
      for (let j = 0; j < nodeCount; j++) {
        nodes.push({
          id: `lvl${i}node${j}`,
          title: `Title - Level ${i} Node ${j}`,
          subtitle: `Subtitle - Level ${i} Node ${j}`,
          level: i,
          status: this.getStatus(i + j),
          disabled: this.isDisabled(i + j),
          contextualInformation: this.getContextualInformation(i + j, 'node'),
          statusText: `lvl${i}node${j} is ${this.getStatus(i + j) && this.getStatus(i + j) !== 'none' ? this.getStatus(i + j) : 'normal'}`,
        });
      }
    }

    return nodes as ExtendedNetworkFlowDiagramNode[];
  }

  /**
   * retrieve link data
   *
   * @param levels network flow diagram level
   * @returns ExtendedNetworkFlowDiagramLink[]
   */
  private getNetworkFlowDiagramLinks(levels): ExtendedNetworkFlowDiagramLink[] {
    if (levels === 'json' || !levels) {
      this.data.links.forEach((link, index) => {
        link.contextualInformation = this.getContextualInformation(index, 'link');
        link.subtitle = link.endNode;
        link.statusText = `${link.id} is normal`;
      });
      return this.data.links;
    }

    const levelArray = levels.split('-');
    const links: object[] = [];
    for (let i = 0; i < levelArray.length - 1; i++) {
      const startNodeCount = Number(levelArray[i]);
      const endNodeCount = Number(levelArray[i + 1]);
      for (let j = 0; j < startNodeCount; j++) {
        for (let k = 0; k < endNodeCount; k++) {
          // The condition below is only aim to reduce the number of links. There is no specific logic from the uptakers.
          if ((j !== 0 && k !== 0 && (j * k) % (startNodeCount + endNodeCount) === 0) || j === k) {
            const startNodeId = `lvl${i}node${j}`;
            const endNodeId = `lvl${i + 1}node${k}`;
            const id = `link${startNodeId}-${endNodeId}`;
            links.push({
              id,
              startNode: startNodeId,
              endNode: endNodeId,
              title: `Title - link${j}to${k}`,
              subtitle: `Subtitle - link${j}to${k}`,
              disabled: this.isDisabled(i + j),
              contextualInformation: this.getContextualInformation(i + j, 'link'),
              statusText: `${id} is normal`,
            });
          }
        }
      }
    }

    return links as ExtendedNetworkFlowDiagramLink[];
  }

  /**
   * retrieve header data
   *
   * @param levels network flow diagram level
   * @returns NetworkFlowDiagramHeader[]
   */
  private getNetworkFlowDiagramLevelHeaders(levels): NetworkFlowDiagramHeader[] {
    if (levels === 'json' || !levels) {
      return this.data.headers;
    }

    const levelArray = levels.split('-');
    const headers: object[] = [];
    for (let i = 0; i < levelArray.length; i++) {
      headers.push({
        title: `Level ${i} Title`,
        subtitle: `Level ${i} Subtitle`,
      });
    }

    return headers as NetworkFlowDiagramHeader[];
  }
}
