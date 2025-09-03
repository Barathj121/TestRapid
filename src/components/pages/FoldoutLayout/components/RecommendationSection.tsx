import { GbuListItemLayout } from '@gbu/rapid-components';
import { GbuListSection, GbuAvatar } from '@gbu/rapid-components';
import { useMutableArrayDataProvider } from '@gbu/rapid-providers';
import { memo } from 'preact/compat';
import type { RecommendationData, Section } from '../assets/definitions';
import type { FunctionalComponent } from 'preact';
import { useEffect } from 'preact/hooks';
import './FoldoutComponents.css';

/**
 * RecommendationSection
 *
 * @param props properties
 * @param props.data data
 * @param props.title title
 * @returns JSX for the section.
 */
export const RecommendationSection: FunctionalComponent<Section<RecommendationData>> = memo(({ data, title }: Section<RecommendationData>) => {
  const dataProvider = useMutableArrayDataProvider<RecommendationData>(data, { keyAttributes: 'id' });
  useEffect(() => {
    dataProvider.data = data;
  }, [data, dataProvider]);
  return (
    <GbuListSection sectionTitle={title} data={dataProvider}>
      <template
        slot="itemTemplate"
        render={(item) => (
          <GbuListItemLayout class={'oj-listitemlayout-padding-off oj-sm-padding-9x-bottom'}>
            <div className="oj-typography-body-md oj-typography-semi-bold oj-text-color-primary oj-sm-padding-2x-top oj-sm-padding-2x-bottom">
              {item.data.Justification}
              <br />
              <br />
            </div>
            <span slot="secondary" className="oj-typography-body-sm oj-text-color-primary oj-line-clamp-1">
              <GbuAvatar slot={'leading'} size="xxs" initials={item.data.initials} />
              <span class="oj-typography-body-md avatar-style">{item.data.Description}</span>
            </span>
          </GbuListItemLayout>
        )}
      />
    </GbuListSection>
  );
});
