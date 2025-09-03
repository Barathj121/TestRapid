import type { Events } from '@gbu/rapid-extensibility';

export const listViewEvents: Events = {
  listViewItemEvent: {
    allowedFields: ['GbuListView'],
    /**
     * Example callback for the item click event in the list view.
     *
     * @param event The event object from the list view.
     */
    callback: async (event: CustomEvent) => {
      console.log(event);
    },
  },
};
