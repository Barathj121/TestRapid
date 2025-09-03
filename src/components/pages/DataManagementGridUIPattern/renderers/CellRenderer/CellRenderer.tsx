import type { VNode } from 'preact';
import type { DataGridDataProvider } from '@gbu/rapid-providers';
import { useState } from 'preact/hooks';
import './cellRenderer.css';
import type { DataManagementGridColumn } from '../../assets/gridColumns';
import { getValueByDotSyntaxString, useStyleProperties } from '@gbu/rapid-providers';

/**
 * Props used to render this cell
 */
export interface CellRendererProps<T extends object, C extends DataManagementGridColumn<T>> {
  /**
   * The data provider driving the data grid
   */
  dataProvider: DataGridDataProvider<T, C>;

  /**
   * The data object from the data provider
   */
  data: T;

  /**
   * The column being rendered
   */
  column: C;

  /**
   * The index of the column relative to
   * the array of columns provided to the
   * DataManagementDataProvider
   */
  columnIndex: number;
}

/**
 * Renderer for the data grid cells.
 *
 * @param props The props used to render the cell
 * @returns VNode
 */
export function CellRenderer<T extends object, C extends DataManagementGridColumn<T>>(props): VNode<CellRendererProps<T, C>> {
  const { data, column, dataProvider, columnIndex } = props;
  const hasChildren = dataProvider.willHaveChildrenFunction?.(data);
  const nestLevel = dataProvider.getDepth(data);
  const colorClass = `level-${nestLevel % 9}`;
  if (columnIndex === 0) {
    return <Level dataProvider={dataProvider} data={data} />;
  }
  let text = getValueByDotSyntaxString(column.fieldName, data) ?? '0';
  if (column.formatter) {
    text = column.formatter(`${text}`);
  }
  return (
    <div className={`cell-renderer cell-renderer-border ${hasChildren ? colorClass : ''}`}>
      <span className={'cell-renderer-content'}>
        {text}
        {props.children}
      </span>
    </div>
  );
}

/**
 * Interface defining the props used for the Level component.
 */
interface LevelProps<T extends object, C extends DataManagementGridColumn<T>> {
  dataProvider: CellRendererProps<T, C>['dataProvider'];
  data: CellRendererProps<T, C>['data'];
}

/**
 * The level component presents a visual
 * indication of a node's hierarchical level
 * within the tree.
 *
 * @param props The props
 * @returns VNode<LevelProps>
 */
function Level<T extends object, C extends DataManagementGridColumn<T>>(props: LevelProps<T, C>): VNode<LevelProps<T, C>> {
  const { dataProvider, data } = props;
  const [path] = dataProvider.getDepthPath(data);
  let label = path?.depth ? `${path.depth}.` : '';
  label += (path?.relativeIndex || 0) + 1;

  const [isOpen, setIsOpen] = useState(dataProvider.openNodes.has(data));
  const nestLevel = dataProvider.getDepth(data);
  const hasChildren = dataProvider.willHaveChildrenFunction?.(data);
  const colorClass = hasChildren ? `level-${nestLevel % 9}` : '';
  const offset = nestLevel * 10;
  const rightToLeft = document.documentElement.dir === 'rtl';

  const { ref: levelBandsRef } = useStyleProperties({ width: `${offset}px` });
  const { ref: cellRendererContentRef } = useStyleProperties<HTMLAnchorElement>({ 'margin-inline-start': `${offset - 6}px` });
  const { ref: cellRendererRef } = useStyleProperties<HTMLAnchorElement>(rightToLeft ? { right: `${offset}px;` } : { left: `${offset}px;` });

  return (
    <div className={`cell-renderer banded-renderer ${colorClass}`}>
      <span className={'level-bands'} ref={levelBandsRef} />
      {hasChildren ? (
        <a
          ref={cellRendererContentRef}
          className="oj-flex cell-renderer-content"
          onClick={async () => {
            isOpen ? dataProvider.closeNode(data) : await dataProvider.openNode(data);
            setIsOpen(dataProvider.openNodes.has(data));
          }}
        >
          <span
            aria-label="Open or close this node"
            role="img"
            className={`${isOpen ? 'oj-ux-ico-caret-down' : 'oj-ux-ico-caret-right'} oj-component-icon`}
          />
          {label}
        </a>
      ) : (
        <span className="cell-renderer-content">{label}</span>
      )}
      <span ref={cellRendererRef} className={'cell-renderer-border cell-renderer-border-clipped cell-renderer'} />
    </div>
  );
}
