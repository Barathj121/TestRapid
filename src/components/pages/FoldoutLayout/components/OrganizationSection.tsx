import { GbuListItemLayout, GbuAvatar } from '@gbu/rapid-components';
import { GbuListSection } from '@gbu/rapid-components';
import { useMutableArrayDataProvider } from '@gbu/rapid-providers';
import { memo } from 'preact/compat';
import type { OrganizationData, Section } from '../assets/definitions';
import type { FunctionalComponent } from 'preact';
import { useEffect } from 'preact/hooks';

/**
 * OrganizationSection
 *
 * @param props properties
 * @param props.data data
 * @param props.title title
 * @returns JSX for the section.
 */
export const OrganizationSection: FunctionalComponent<Section<OrganizationData>> = memo(
  ({ data, title, maxItems = 3 }: Section<OrganizationData> & { maxItems: number }) => {
    const dataProvider = useMutableArrayDataProvider<OrganizationData>(data, { keyAttributes: 'id' });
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
              <GbuAvatar slot={'leading'} size="xs" initials={item.data.initials} />
              <span slot="secondary" className="oj-typography-body-sm oj-text-color-secondary">
                {`Submitted on: ${new Date(item.data.SubmissionDate).toLocaleDateString('en-US')}`}
              </span>
            </GbuListItemLayout>
          )}
        />
      </GbuListSection>
    );
  }
);
