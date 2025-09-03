import { GbuListItemLayout } from '@gbu/rapid-components';
import { GbuListSection } from '@gbu/rapid-components';
import { useMutableArrayDataProvider } from '@gbu/rapid-providers';
import { memo } from 'preact/compat';
import type { ActivityData, Section } from '../assets/definitions';
import type { FunctionalComponent } from 'preact';
import { useEffect } from 'preact/hooks';

/**
 * ActivitySection
 *
 * @param props properties
 * @param props.data data
 * @param props.title title
 * @returns JSX for the section.
 */
export const ActivitySection: FunctionalComponent<Section<ActivityData>> = memo(
  ({ data, title, maxItems = 3 }: Section<ActivityData> & { maxItems: number }) => {
    const dataProvider = useMutableArrayDataProvider<ActivityData>(data, { keyAttributes: 'id' });
    useEffect(() => {
      dataProvider.data = data;
    }, [data, dataProvider]);
    return (
      <GbuListSection sectionTitle={title} data={dataProvider} maxItems={maxItems}>
        <template
          slot="itemTemplate"
          render={(item) => (
            <GbuListItemLayout>
              <span className="oj-typography-body-md oj-typography-body-md">{item.data.Description}</span>
              <span slot="secondary" className="oj-typography-body-sm oj-text-color-secondary">
                {item.data.Justification}
              </span>
            </GbuListItemLayout>
          )}
        />
      </GbuListSection>
    );
  }
);
