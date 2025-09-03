import { GbuButton, GbuDialog } from '@gbu/rapid-components';
import type { VNode, RefObject } from 'preact';
import type { ojDialog } from 'ojs/ojdialog';
/**
 * Props
 */
export type Props = {
  dialogTitle?: string;
  bodyContent?: string;
  closeLabel?: string;
  dialogRef: RefObject<ojDialog>;
};

/**
 * AdvancedCreateEditDialog
 *
 * @param props props
 * @param props.dialogTitle dialogTitle
 * @param props.bodyContent bodyContent
 * @param props.closeLabel closeLabel
 * @param props.dialogRef dialogRef
 * @returns Vnode
 */
export const AdvancedCreateEditDialog = ({ dialogTitle, bodyContent, closeLabel, dialogRef }: Props): VNode => {
  return (
    <GbuDialog ref={dialogRef as RefObject<never>} id={'ace-extensibility'} dialogTitle={dialogTitle}>
      <div slot="body">
        <p>{bodyContent}</p>
      </div>
      <div slot="footer">
        <GbuButton onojAction={() => dialogRef.current?.close()}>{closeLabel}</GbuButton>
      </div>
    </GbuDialog>
  );
};

AdvancedCreateEditDialog.defaultProps = {
  dialogTitle: 'There are no more results, right now.',
  bodyContent: 'Please try again later. If the issue persists, contact your help desk.',
  closeLabel: 'Close',
};
