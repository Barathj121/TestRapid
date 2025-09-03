import type { Events } from '@gbu/rapid-extensibility';
import { listViewEvents } from './listView/listView';

export const events: Events = {
  ...listViewEvents,
};
