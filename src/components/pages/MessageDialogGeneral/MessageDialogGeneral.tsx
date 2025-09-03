import { GbuCButton, GbuCInputText, GbuCRadioset, GbuMessageDialogDestructive, GbuMessageDialogGeneral } from '@gbu/rapid-components';
import { usePage, usePageHeader } from '@gbu/rapid-providers';
import type { FunctionalComponent } from 'preact';
import { useState } from 'preact/hooks';

/**
 *  Example Message Dialog General page for RAPID applications.
 *
 *  @returns JSX for the MessageDialogGeneral page.
 */
export const MessageDialogGeneralPage: FunctionalComponent = () => {
  const [primaryText, setPrimaryText] = useState('Submit form?');
  const [primaryActionLabel, setPrimaryActionLabel] = useState('Submit');
  const [secondaryText, setSecondaryText] = useState('The approval process will begin and your manager will be notified');
  const [secondaryActionLabel, setSecondaryActionLabel] = useState('Secondary');
  const [primaryActionType, setPrimaryActionType] = useState<'callToAction' | 'danger'>('callToAction');
  const [actionText, setActionText] = useState('');
  const [display, setDisplay] = useState<'primary' | 'primaryCancel' | 'all'>('primary');
  const [open, setOpen] = useState(false);

  usePageHeader({
    pageTitle: '',
    showHeader: false,
  });

  usePage({
    id: 'message-dialog-general',
    layout: 'fullWidth',
  });

  const MessageDialogComponent = primaryActionType === 'danger' ? GbuMessageDialogDestructive : GbuMessageDialogGeneral;
  const dialogEventProps =
    primaryActionType === 'danger'
      ? {
          /**
           * Primary action for GbuMessageDialogDestructive
           */
          onojSpDeleteConfirm: () => {
            setOpen(false);
            setActionText('Primary Action');
          },
        }
      : {
          /**
           * Primary action for GbuMessageDialogGeneral
           */
          onojSpPrimaryAction: () => {
            setOpen(false);
            setActionText('Primary Action');
          },
          /**
           * Secondary action for GbuMessageDialogGeneral
           */
          onojSpSecondaryAction: () => {
            setOpen(false);
            setActionText('Secondary Action');
          },
        };
  return (
    <div class="oj-sm-padding-2x">
      <h4>Message Dialog General Demo</h4>
      <MessageDialogComponent
        primaryText={primaryText}
        secondaryText={secondaryText}
        primaryActionLabel={primaryActionLabel}
        secondaryActionLabel={secondaryActionLabel}
        display={display}
        openDialog={open}
        onojSpCancel={() => {
          setOpen(false);
          setActionText('Cancel');
        }}
        {...dialogEventProps}
      />
      <div>
        <GbuCButton
          label="Click to create Message Dialog with Positive button"
          class="oj-sm-only-width-full oj-button oj-button-text-only oj-sm-margin-2x-end"
          chroming="outlined"
          onojAction={() => {
            setDisplay('primary');
            setOpen(true);
          }}
        />
        <GbuCButton
          label="Click to create Message Dialog with Positive Neutral buttons"
          class="oj-sm-only-width-full oj-button oj-button-text-only oj-sm-margin-2x-end"
          chroming="outlined"
          onojAction={() => {
            setDisplay('primaryCancel');
            setOpen(true);
          }}
        />
        <GbuCButton
          label="Click to create Message Dialog with all buttons"
          onojAction={() => {
            setDisplay('all');
            setOpen(true);
          }}
        />
      </div>
      <div class="oj-flex oj-md-padding-8x-top">
        <div class="oj-flex-item oj-sm-margin-4x-end">
          <GbuCInputText
            labelHint="Primary Text property"
            value={primaryText}
            onvalueChanged={(ev) => {
              setPrimaryText(ev.detail.value);
            }}
          />
        </div>
        <div class="oj-flex-item oj-sm-margin-4x-end">
          <GbuCInputText
            labelHint="Secondary Text property"
            value={secondaryText}
            onvalueChanged={(ev) => {
              setSecondaryText(ev.detail.value);
            }}
          />
        </div>
      </div>
      <div class="oj-flex oj-md-padding-8x-top">
        <div class="oj-flex-item oj-sm-margin-4x-end">
          <GbuCInputText
            labelHint="Primary Action Label"
            value={primaryActionLabel}
            onvalueChanged={(ev) => {
              setPrimaryActionLabel(ev.detail.value);
            }}
          />
        </div>
        <div class="oj-flex-item oj-sm-margin-4x-end">
          <GbuCInputText
            labelHint="Secondary Action Label"
            value={secondaryActionLabel}
            onvalueChanged={(ev) => {
              setSecondaryActionLabel(ev.detail.value);
            }}
          />
        </div>
      </div>
      <div class="oj-flex-item oj-md-padding-6x-top">
        <GbuCRadioset
          labelHint={'Primary Action Type'}
          value={primaryActionType}
          options={[
            { value: 'callToAction', label: 'callToAction' },
            { value: 'danger', label: 'danger' },
          ]}
          onvalueChanged={(ev) => {
            setPrimaryActionType(ev.detail.value);
          }}
        />
      </div>
      <div id="actionText" data-testid="actionText">
        {actionText}
      </div>
    </div>
  );
};
export default MessageDialogGeneralPage;
