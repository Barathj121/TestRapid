import { Fragment } from 'preact';
import { memo } from 'preact/compat';
import type { Employee } from '../assets/reducer';
import type { FunctionalComponent } from 'preact';

/**
 * ProfileContextualInfo type def
 */
type ProfileContextualInfo = { data: Employee };

/**
 *
 * ProfileContextualInfo
 *
 * @param props properties
 * @param props.data data
 * @returns JSX for contextual info.
 */
export const ProfileContextualInfo: FunctionalComponent<ProfileContextualInfo> = memo(({ data }: ProfileContextualInfo) => {
  const renderFields = {
    DisplayName: data.DisplayName,
    WorkEmail: data.WorkEmail,
    Title: data.Title,
    KnownAs: data.KnownAs,
    PersonId: data.PersonId,
  };
  return (
    <div class="container" data-testid="contextual-info">
      <div class="oj-flex oj-sm-flex-wrap-nowrap">
        <div class="oj-flex-item oj-sm-padding-1x-end">
          <div class="oj-flex oj-sm-flex-wrap-nowrap">
            {Object.keys(renderFields).map((key) => {
              const label = key;
              const value = renderFields[key];
              return (
                <Fragment key={key}>
                  <div class="oj-flex-item oj-typography-body-sm oj-text-color-secondary oj-sm-padding-1x-end oj-sp-helper-truncate">
                    <span title={label}>{label}</span>
                  </div>
                  <div class="oj-flex-item oj-typography-body-sm oj-sm-padding-4x-end">
                    <span class="oj-sp-helper-truncate" title={value} aria-label={value}>
                      {value}
                    </span>
                  </div>
                </Fragment>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
});
