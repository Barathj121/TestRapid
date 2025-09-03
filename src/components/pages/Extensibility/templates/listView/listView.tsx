import type { Templates } from '@gbu/rapid-extensibility';
import { GbuAvatar, GbuListItemLayout } from '@gbu/rapid-components';

export const listViewTemplates: Templates = {
  listView: {
    allowedFields: ['GbuListView'],
    allowedSlots: ['itemTemplate'],
    /**
     * Render callback for the list view itemTemplate slot.
     *
     * @param item The item the list view is currently iterating over.
     * @param item.data The data node for the currently rendered item.
     * @param item.data.name The name of the current person in data.
     * @param item.data.initials The initials of the peson
     * @param item.data.title The title for the person.
     * @returns VNode The content to render.
     */
    render: (item: { data: { name: string; initials: string; title: string } }) => {
      return (
        <GbuListItemLayout>
          <span class="oj-typography-body-md oj-text-color-primary">{item.data.name}</span>
          <GbuAvatar slot="leading" size="xs" initials={item.data.initials} />
          <span slot="secondary" class="oj-typography-body-sm oj-text-color-secondary">
            {item.data.title}
          </span>
        </GbuListItemLayout>
      );
    },
  },
};
