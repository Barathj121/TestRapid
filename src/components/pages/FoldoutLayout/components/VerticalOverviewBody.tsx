import { memo } from 'preact/compat';
import { Fragment } from 'preact/compat';
import { useCallback } from 'preact/hooks';
import type { Employee } from '../assets/reducer';
import type { FunctionalComponent } from 'preact';
import { GbuCInputText, GbuFormLayout } from '@gbu/rapid-components';
import './FoldoutComponents.css';

/**
 * ProfileContextualInfo type def
 */
type VerticalOverviewBody = { data: Employee };

/**
 *
 * VerticalOverviewBody
 *
 * @param props properties
 * @param props.data employee data
 * @returns VNode
 */
export const VerticalOverviewBody: FunctionalComponent<VerticalOverviewBody> = memo(({ data }: VerticalOverviewBody) => {
  /**
   *
   * formatFields
   *
   * @param fields fields tp render
   * @returns Element[]
   */
  const formatFields = useCallback((fields: Record<string, string | undefined>) => {
    return Object.keys(fields).map((key) => {
      const label = key;
      const value = fields[key];
      return (
        <Fragment key={key}>
          <GbuCInputText
            label-hint={label}
            value={value}
            readonly={true}
            class="oj-inputtext oj-form-control oj-component oj-text-field oj-text-field-label-inside oj-read-only oj-flex-item"
          />
        </Fragment>
      );
    });
  }, []);
  const renderFields = {
    Job: 'Cloud Sr. Marketing Specialist',
    Location: 'Beaverton, OR, Head Quarter',
    ListName: data.ListName,
    PersonId: data.PersonId,
    KnownAs: data.KnownAs,
    WorkEmail: data.WorkEmail,
  };

  const renderExtraFields = {
    Department: 'Marketing and Development',
    'Cost Center': 'Oregon PK9 Cloud Marketing',
    'Business Unit': 'Cloud Marketing',
  };

  return (
    <GbuFormLayout readonly={true} class="oj-form-layout oj-complete oj-formlayout-max-cols-1">
      {formatFields(renderFields)}
      <p class="overview-form-layout" />
      {formatFields(renderExtraFields)}
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ipsum dolor sit
        amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Wcididunt ut labore et dolore magna
        aliqua. ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
      </p>
    </GbuFormLayout>
  );
});
