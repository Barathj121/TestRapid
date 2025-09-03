import type { FilterUITemplateContext } from 'oj-sp/smart-search-internal/common/interfaces';
import { GbuRadioset, GbuOption, GbuInputText, GbuFormLayout } from '@gbu/rapid-components';
import type { FunctionalComponent } from 'preact';
import { useState } from 'preact/hooks';

/**
 * Component for rendering a custom filter.
 *
 * @param props The context being passed from the loader to the filter component.
 * @returns VNode The component to render.
 */
export const CustomFilter: FunctionalComponent<FilterUITemplateContext<{ matchBy: string; text: string }, unknown, unknown>> = (props) => {
  const { onDataChanged, activeFilter } = props;
  const { data } = activeFilter;
  const [textOptionsValue, setTextOptionsValue] = useState<string | null>(data.matchBy);
  const [textInputValue, setTextInputValue] = useState(data.text);

  return (
    <GbuFormLayout columns={1}>
      <GbuRadioset
        value={textOptionsValue}
        onvalueChanged={(event) => {
          if (event.detail.value) {
            setTextOptionsValue(event.detail.value);
            onDataChanged({
              activeFilter,
              previousData: data,
              data: {
                text: textInputValue,
                matchBy: event.detail.value,
              },
            });
          }
        }}
      >
        <GbuOption value="phrase">Is</GbuOption>
        <GbuOption value="contains">Contains</GbuOption>
        <GbuOption value="startsWith">Starts with</GbuOption>
        <GbuOption value="endsWith">Ends with</GbuOption>
      </GbuRadioset>
      <GbuInputText
        value={textInputValue}
        onrawValueChanged={(event) => {
          setTextInputValue(event.detail.value);
          onDataChanged({
            activeFilter,
            previousData: data,
            data: {
              matchBy: textOptionsValue ?? '',
              text: event.detail.value,
            },
          });
        }}
      />
    </GbuFormLayout>
  );
};
