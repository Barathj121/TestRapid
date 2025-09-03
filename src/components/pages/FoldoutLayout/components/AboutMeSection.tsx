import { GbuListItemLayout } from '@gbu/rapid-components';
import { GbuListSection } from '@gbu/rapid-components';
import { useMutableArrayDataProvider } from '@gbu/rapid-providers';
import { memo } from 'preact/compat';
import type { AboutMeData, Section } from '../assets/definitions';
import type { FunctionalComponent } from 'preact';
import { useEffect } from 'preact/hooks';

/**
 * FoldoutAboutMeSection
 *
 * @param props properties
 * @param props.data data
 * @param props.title title
 * @returns JSX for the section.
 */
export const AboutMeSection: FunctionalComponent<Section<AboutMeData>> = memo(({ data, title }: Section<AboutMeData>) => {
  const dataProvider = useMutableArrayDataProvider<AboutMeData>(data, { keyAttributes: 'Index' });
  useEffect(() => {
    dataProvider.data = data;
  }, [data, dataProvider]);
  return (
    <GbuListSection sectionTitle={title} data={dataProvider}>
      <template
        slot="itemTemplate"
        render={(item) => (
          <GbuListItemLayout>
            <span className="oj-typography-body-md oj-typography-body-md oj-line-clamp-1">{item.data.shortDescription}</span>
            <span slot="secondary" className="oj-typography-body-sm oj-text-color-secondary oj-line-clamp-1">
              {item.data.longDescription}
            </span>
          </GbuListItemLayout>
        )}
      />
    </GbuListSection>
  );
});
