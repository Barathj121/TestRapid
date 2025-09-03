import { GbuButton, GbuSelectSingle } from '@gbu/rapid-components';
import { useMutableArrayDataProvider } from '@gbu/rapid-providers';
import { memo } from 'preact/compat';
import { useState, useEffect } from 'preact/hooks';
import type { Employee } from '../assets/reducer';
import type { ItemContext } from 'ojs/ojcommontypes';
import type { SelectSingleIntrinsicProps } from 'ojs/ojselectsingle';
import type { FunctionalComponent } from 'preact';
import './FoldoutComponents.css';

/**
 * Search type
 */
type Search = {
  data: Employee[];
  onOpenAction?: (detail?: CustomEvent) => void;
  onCloseAction?: (detail?: CustomEvent) => void;
  onvalueChanged?: SelectSingleIntrinsicProps['onvalueChanged'];
  onojValueAction?: SelectSingleIntrinsicProps['onojValueAction'];
};
/**
 * SearchComboList
 *
 * @param props properties
 * @param props.data data
 * @param props.onOpenAction open button action
 * @param props.onCloseAction close button action
 * @param props.onvalueChanged onvalueChanged
 * @param props.onojValueAction onojValueAction
 * @returns VNode
 */
export const Search: FunctionalComponent<Search> = memo(({ data, onOpenAction, onCloseAction, onvalueChanged, onojValueAction }: Search) => {
  const [showComboList, setShowComboList] = useState(false);
  const dataProvider = useMutableArrayDataProvider<Employee>(data, {
    keyAttributes: ['PersonId', 'Index'],
    textFilterAttributes: ['DisplayName'],
  });
  useEffect(() => {
    dataProvider.data = data;
  }, [dataProvider, data]);
  return showComboList ? (
    <div class="oj-flex-bar oj-sm-align-items-center">
      <GbuSelectSingle
        class={'oj-component oj-enabled oj-form-control oj-text-field oj-text-field-label-inside search-style'}
        labelHint="Public Worker"
        labelEdge="inside"
        data={dataProvider}
        itemText={(itemContext: ItemContext<string, Record<string, string>>) => {
          return `${itemContext.data.DisplayName}`;
        }}
        onvalueChanged={onvalueChanged}
        onojValueAction={onojValueAction}
      />
      <GbuButton
        chroming="borderless"
        display="icons"
        class={'oj-button-sm oj-button oj-button-icon-only'}
        aria-label={'Close'}
        onojAction={() => {
          setShowComboList(false);
          onCloseAction?.();
        }}
      >
        <span className={'oj-ux-ico-close oj-button-icon'} slot="startIcon" />
      </GbuButton>
    </div>
  ) : (
    <GbuButton
      chroming="borderless"
      display="icons"
      class={'oj-button-sm oj-button oj-button-icon-only'}
      aria-label={'Search'}
      onojAction={() => {
        setShowComboList(true);
        onOpenAction?.();
      }}
    >
      <span className={'oj-ux-ico-search oj-button-icon'} slot="startIcon" />
    </GbuButton>
  );
});
