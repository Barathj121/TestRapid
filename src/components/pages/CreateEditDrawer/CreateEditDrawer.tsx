import type { FunctionalComponent } from 'preact';
import {
  useArrayDataProvider,
  usePage,
  usePageHeader,
  useDrawer,
  useConfiguration,
  useGbuMetadataService,
  useEmptyState,
} from '@gbu/rapid-providers';
import { GbuGeneralOverviewPage } from '@gbu/rapid-pages';
import { GbuCButton, GbuCreateEditDrawer, GbuFormLayout, GbuLabel, GbuSection, GbuSelectSingle } from '@gbu/rapid-components';
import { useState, useEffect, useCallback } from 'preact/hooks';
import DynamicFormLayout from './DynamicFormLayout';
import SingleFormLayout from './SingleFormLayout';
import { configurationDefaults } from '../../../constants/configuration';

/**
 * Type for a Dynamic form
 */
export interface DyanmicFormLayoutData {
  formID: string;
  formPosition: number;
  formTitle: string;
  requisitioningBU: string;
  prepareId: string;
  currency: string;
  description: string;
  status: string;
  enteredByEmail: string;
  creationDate: string;
  lastUpdateDate: string;
}

/**
 * Type for Array of Dynamic Forms, CreateEditDrawer description, and Figma URL
 */
export interface DynamicFormsData {
  createEditDrawerDescription: string;
  createEditDrawerFigmaURL: string;
  forms: DyanmicFormLayoutData[];
}

/**
 *  Example Create Edit Drawer page for RAPID applications.
 *
 *  @returns JSX for the Create Edit Drawer page.
 */
export const CreateEditDrawer: FunctionalComponent = () => {
  const dataKey = { keyAttributes: 'value' };
  const { endOpened, setEndOpened } = useDrawer();
  const [formLayoutType, setFormLayoutType] = useState('single');
  const configuration = useConfiguration(configurationDefaults);
  const { getMetadata } = useGbuMetadataService();
  const { showEmptyState } = useEmptyState();
  const [formNumber, setFormNumber] = useState<number>(0);
  const [dynamicFormData, setDyanmicFormData] = useState<DyanmicFormLayoutData>();
  const [createEditDrawerFigmaURL, setCreateEditDrawerFigmaURL] = useState<string>();
  const [createEditDrawerDescription, setCreateEditDrawerDescription] = useState<string>();
  const [unsavedChangesBannerVisible, setUnsavedChangesBannerVisible] = useState<boolean>(false);
  usePageHeader({
    pageTitle: 'GbuCreateEditDrawer',
    pageSubtitle: 'oj-sp-create-edit-drawer',
    showHeader: false,
  });

  usePage({
    id: 'create-edit-drawer',
    layout: 'fixedWidth',
  });

  const fetchFormDataByFormNumber = useCallback(
    async (formNo: number) => {
      try {
        const data: DynamicFormsData = await getMetadata<DynamicFormsData>({
          endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
          documentId: `${configuration.CREATE_EDIT_DRAWER_DYNAMIC_FORMS_DOCUMENT_ID}`,
          partnerId: configuration.USER_PARTNER_ID,
          userId: configuration.USER_ID,
          tenantId: configuration.USER_TENANT_ID,
          userRoles: configuration.USER_ROLES,
        });
        setDyanmicFormData(data.forms[formNo]);
        setCreateEditDrawerDescription(data.createEditDrawerDescription);
        setCreateEditDrawerFigmaURL(data.createEditDrawerFigmaURL);
      } catch (error) {
        showEmptyState();
        return;
      }
    },
    [configuration, getMetadata, showEmptyState]
  );

  // Fetching first dynamic form
  useEffect(() => {
    fetchFormDataByFormNumber(formNumber);
  }, [fetchFormDataByFormNumber, formNumber]);

  const formLayoutData = [
    { value: 'single', label: 'Simple Form Layout' },
    { value: 'multiple', label: 'Navigation (Dynamic Form)' },
  ];
  const formLayoutDP = useArrayDataProvider(formLayoutData, dataKey);

  /**
   * Handle CreateEditDrawer Events for SimpleFormLayout Drawer
   *
   * @param event onGbuCreateEditDrawerAction
   */
  const handleSimpleCreateEditDrawerEvents = (event): void => {
    switch (event.detail.type) {
      case 'CancelAction':
      case 'PrimaryAction':
        setEndOpened(false);
        break;
    }
  };

  /**
   * Handle CreateEditDrawer Events for DynamicFormLayout Drawer
   *
   * @param event onGbuCreateEditDrawerAction
   */
  const handleDynamicCreateEditDrawerEvents = (event): void => {
    switch (event.detail.type) {
      case 'CancelAction':
        setUnsavedChangesBannerVisible(true);
        break;
      case 'PrimaryAction':
        setUnsavedChangesBannerVisible(false);
        setEndOpened(false);
        break;
      case 'NextAction':
        setUnsavedChangesBannerVisible(false);
        setFormNumber(formNumber + 1);
        fetchFormDataByFormNumber(formNumber);
        break;
      case 'PreviousAction':
        setUnsavedChangesBannerVisible(false);
        setFormNumber(formNumber - 1);
        fetchFormDataByFormNumber(formNumber);
        break;
      case 'PrimaryAndNextAction':
        setUnsavedChangesBannerVisible(false);
        setFormNumber(formNumber + 1);
        fetchFormDataByFormNumber(formNumber);
        break;
      case 'PrimaryAndCloseAction':
        setUnsavedChangesBannerVisible(false);
        setEndOpened(false);
        break;
      case 'UnsavedChangesDiscardAction':
        setUnsavedChangesBannerVisible(false);
        setEndOpened(false);
        break;
      case 'UnsavedChangesCancelAction':
        setUnsavedChangesBannerVisible(false);
        break;
    }
  };

  return (
    <GbuGeneralOverviewPage
      badge={{
        text: 'RAPID UI',
        status: 'info',
      }}
      avatar={{
        initials: 'CE',
      }}
      info={
        <GbuFormLayout class="oj-sm-margin-6x-top">
          <GbuLabel>Select Form Layout Type: </GbuLabel>
          <GbuSelectSingle
            class="oj-sm-margin-2x-top"
            value={formLayoutType}
            data={formLayoutDP}
            onvalueChanged={(event) => setFormLayoutType(event.detail.value)}
          />
          <GbuCButton
            class="oj-sm-margin-1x-top"
            label="Open Drawer"
            display="all"
            startIcon={'oj-ux-ico-menu'}
            chroming="callToAction"
            onojAction={() => {
              setEndOpened(true);
            }}
          />
        </GbuFormLayout>
      }
    >
      {formLayoutType === 'multiple' ? (
        <GbuCreateEditDrawer
          id="createEditDrawerDynamicFormLayout"
          drawerPopupProps={{
            opened: endOpened,
            modality: 'modal',
            edge: 'end',
            autoDismiss: 'none',
            closeGesture: 'none',
          }}
          createEditDrawerTemplateProps={{
            drawerTitle: dynamicFormData?.formTitle as string,
            drawerSubtitle: `${dynamicFormData?.formPosition} of 10 items`,
            drawerSize: 'md',
            primaryAction: {
              label: 'Update',
              display: 'on',
            },
            secondaryAction: { label: 'Secondary Display', display: 'off' },
            nextItem: {
              id: 'nextItem',
              label: 'Next Form',
              display: formNumber === 9 ? 'disabled' : 'on',
            },
            previousItem: {
              id: 'previousItem',
              label: 'Previous Item',
              display: formNumber === 0 ? 'disabled' : 'on',
            },
            unsavedChanges: unsavedChangesBannerVisible,
          }}
          onGbuCreateEditDrawerAction={(event) => {
            handleDynamicCreateEditDrawerEvents(event);
          }}
        >
          <DynamicFormLayout formData={dynamicFormData as DyanmicFormLayoutData} />
        </GbuCreateEditDrawer>
      ) : (
        <GbuCreateEditDrawer
          id="createEditDrawerSimpleFormLayout"
          drawerPopupProps={{
            opened: endOpened,
            modality: 'modal',
            edge: 'end',
            autoDismiss: 'none',
            closeGesture: 'none',
          }}
          createEditDrawerTemplateProps={{
            drawerTitle: 'Create Edit Drawer',
            drawerSubtitle: 'Drawer subtitle Lerm ipsum dolor sit amet, consectetur dolore magna aliqua.',
            drawerSize: 'md',
            primaryAction: {
              label: 'Update',
              display: 'on',
            },
            secondaryAction: { label: 'Secondary Display', display: 'off' },
            nextItem: {
              id: 'nextItem',
              label: 'Next Form',
              display: 'off',
            },
            previousItem: {
              id: 'previousItem',
              label: 'Previous Item',
              display: 'off',
            },
            unsavedChanges: unsavedChangesBannerVisible,
          }}
          onGbuCreateEditDrawerAction={(event) => {
            handleSimpleCreateEditDrawerEvents(event);
          }}
        >
          <SingleFormLayout />
        </GbuCreateEditDrawer>
      )}
      <GbuSection sectionTitle="Description">
        <div class="oj-sm-margin-4x-bottom">{createEditDrawerDescription}</div>
        <div>
          UX Design:{' '}
          <a target="_blank" rel="noreferrer" href={createEditDrawerFigmaURL}>
            Create Edit Drawer Template
          </a>
        </div>
      </GbuSection>
    </GbuGeneralOverviewPage>
  );
};

export default CreateEditDrawer;
