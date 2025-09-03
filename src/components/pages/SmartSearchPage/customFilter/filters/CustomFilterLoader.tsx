import type { FilterTypeConfig } from 'oj-sp/smart-search-internal/common/interfaces';
import { CustomFilter } from './CustomFilter';
import type { DataFilter } from 'ojs/ojdataprovider';

const filterValueToLabelMap = {
  phrase: 'Is',
  contains: 'Contains',
  startsWith: 'Starts with',
  endsWith: 'Ends with',
  empty: 'Is blank',
  'not-empty': 'Is not blank',
};

/**
 * The shape of the data for the custom filter.
 */
type CustomFilterContextType = {
  text: string;
  matchBy: string;
};

/**
 * Loader for the filter of type custom.
 */
export const CustomFilterLoader = async (): Promise<FilterTypeConfig<CustomFilterContextType, unknown, unknown>> => {
  return {
    defaultData: {
      text: '',
      matchBy: '',
    },

    /**
     * ID defines if the instance of the filter is a singleton or not (can be duplicated).
     * Use a single UUID if singleton, or vary the ID by the value of the filter to allow for duplicate filters (like keywords).
     *
     * @param context The current filter and it's values.
     * @returns string The ID to use for the current instance of the filter.
     */
    idConverter: (context) => {
      const { name } = context;
      return name;
    },
    /**
     * The value to display when rendering the filter chip.
     *
     * @param context The current values set in the context for the component.
     * @returns string The text to display in the filter chip.
     */
    displayValueConverter: (context) => {
      const matchBy = context.data.matchBy;

      if (matchBy === 'empty' || matchBy === 'not-empty') {
        return filterValueToLabelMap[context.data.matchBy];
      }

      return `${filterValueToLabelMap[context.data.matchBy] ?? ''} ${context.data.text}`;
    },
    description: 'Custom filter',
    /**
     * Callback for rendering the component with the full context.
     *
     * @param context The data set for the component and the search context data.
     * @returns VNode The rendered component.
     */
    filterUITemplate: (context) => {
      return <CustomFilter {...context} />;
    },
    /**
     * Adds the filter criterion for the filter.
     *
     * @param context The data set for the component and the search context data.
     * @returns object The filter criterion.
     */
    filterCriterionConverter: (context) => {
      const { data, name } = context;
      const { text, matchBy } = data;
      return { text, $tag: name, matchBy } as DataFilter.FilterDef<unknown>;
    },
    /**
     * Determines whether the filter is valid and can be added to the applied filters.
     *
     * @param _name The name of the filter
     * @param data The data currently set in the filter.
     * @returns boolean Whether the filter is valid.
     */
    validate: async (_name, data) => {
      const matchBy = data.matchBy;

      if (matchBy === 'empty' || matchBy === 'not-empty') {
        return true;
      }

      return !!data.text;
    },
  };
};
