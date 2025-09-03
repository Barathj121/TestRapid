import type { Sources } from '@gbu/rapid-extensibility';

export const searchSources: Sources = {
  search: {
    allowedFields: ['GbuSearch'],
    /**
     * Example async function for search.
     */
    callback: async () => {
      return [
        { value: 'IE', label: 'Internet Explorer' },
        { value: 'FF', label: 'Firefox' },
        { value: 'CH', label: 'Chrome' },
        { value: 'OP', label: 'Opera' },
        { value: 'SA', label: 'Safari' },
      ];
    },
  },
};
