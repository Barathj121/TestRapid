import { useConfiguration, usePage, usePageHeader, updateDocument, useTranslations } from '@gbu/rapid-providers';
import { configurationDefaults } from '../../../constants/configuration';
import { Form, renderers, editorRenderers, useExtensibility } from '@gbu/rapid-extensibility';
import { DEFAULT_TRANSLATION } from './resources/default.const';
import { useEffect, useRef, useCallback, useState } from 'preact/hooks';
import { GbuAdvancedCreateEditPage } from '@gbu/rapid-pages';
import { BADGE, displayOptions, secondaryActions } from './assets/AdvancedCreateEdit.const';
import { AdvancedCreateEditDetail } from './AdvancedCreateEditDetail';
import { fieldSchema } from './schema/fieldSchema';
import { useACEFetchData } from './hooks/useACEFetchData';
import { useACEUISchema } from './hooks/useACEUISchema';
import { AdvancedCreateEditDialog } from './AdvancedCreateEditDialog';
import type { TranslationConfig, V2Bundle } from '@gbu/rapid-models';
import type { FunctionalComponent } from 'preact';
import { canParse } from './utils/validate';
import type { ojDialog } from 'ojs/ojdialog';
import './AdvancedCreateEdit.css';

export const translationConfig: TranslationConfig<V2Bundle> = {
  /**
   * function containing dynamic import for supported locales file
   *
   * @returns supported locales
   */
  fetchSupportedLocales: () => import('./resources/nls/supportedLocales'),
  /**
   * function containing dynamic import for preferred language translation file with localized strings
   *
   * @param lang preferred language to use
   * @returns preferred language translation file
   */
  fetchLanguageTranslations: (lang) => import(`./resources/nls/${lang}/extensibility-i18n`),

  /**
   * function containing dynamic import for root translation file
   *
   * @returns root translations
   */
  fetchRootTranslations: () => import('./resources/nls/extensibility-i18n'),
  preferredLanguage: 'en-US',
};

/**
 *  Example advanced create edit using extensibility pattern for RAPID applications.
 *
 *  @returns JSX for the advanced create edit / extensibility.
 */
const AdvancedCreateEdit: FunctionalComponent = () => {
  const configuration = useConfiguration(configurationDefaults);
  const documentIds = useRef(configuration.ADVANCED_CREATE_EDIT_DEMOS.split(','));
  const documentIndex = useRef(0);
  const dialogRef = useRef<ojDialog>(null);
  const translationResult = useTranslations(translationConfig);
  const { formData, tableData, loadData, contextInfo, setContextInfo, generateContextInfo } = useACEFetchData(configuration);
  const [data, setData] = useState(formData);

  usePage({
    id: 'advanced-create-edit',
    layout: 'edgeToEdge',
    extensible: true,
  });

  usePageHeader({
    pageTitle: 'Advanced Create Edit',
    pageSubtitle: 'Next navigation demo',
    showHeader: false,
  });

  /**
   * Initialize Extensibility config
   */
  useExtensibility({
    actions: {
      /**
       * Example for demo.
       *
       * @param root0 -
       * @param root0.formId The active form ID.
       * @param root0.uiSchema The layout schema for the form.
       */
      onPublish: ({ formId, uiSchema }) => {
        if (canParse(configuration.METADATA_ENDPOINT, configuration.host) === false) {
          return;
        }
        try {
          const endpoint = new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`);
          updateDocument({
            endpoint,
            documentId: formId,
            partnerId: configuration.USER_PARTNER_ID,
            userId: configuration.USER_ID,
            tenantId: configuration.USER_TENANT_ID,
            userRoles: configuration.USER_ROLES,
            requestData: uiSchema,
          });
        } catch (error) {
          console.info(error);
        }
      },
    },
    labels: DEFAULT_TRANSLATION,
  });

  /**
   * Custom hook encapsulates schema extensibility implementation
   */
  useACEUISchema(configuration);

  /**
   * Handler for the onspPrimaryAction event triggered by the GbuAdvancedCreateEditPage component
   * shows validation messages below the form fields if the form is invalid
   */
  const onFormSubmit = (): void => {
    const newContext = generateContextInfo(data);
    setContextInfo(newContext);
  };

  /**
   * Handler for the onspCancel event triggered by the GbuAdvancedCreateEditPage component
   * clears the form state data and fields
   */
  const onFormCancelled = async (): Promise<void> => {
    const documentId = documentIds.current[documentIndex.current - 1];
    if (documentId) {
      await loadData(documentId);
      documentIndex.current--;
    } else {
      dialogRef.current?.open();
    }
  };

  const onSecondaryAction = useCallback((event): void => {
    console.info(event.detail);
  }, []);

  /**
   * Triggering when the save button is clicked in the page header
   */
  const onSave = (): void => {
    console.info('Save button clicked');
  };

  /**
   * Triggering when the save button is clicked in the page header
   */
  const onNext = useCallback(async (): Promise<void> => {
    const documentId = documentIds.current[documentIndex.current + 1];
    if (documentId) {
      await loadData(documentId);
      documentIndex.current++;
    } else {
      dialogRef.current?.open();
    }
  }, [loadData]);

  /**
   * Triggering when the go to parent button is clicked in the page header
   */
  const onGoToParent = (): void => {
    console.info('Go to parent button clicked');
  };

  useEffect(() => {
    (async () => {
      const documentId = documentIds.current[documentIndex.current];
      await loadData(documentId);
    })();
  }, [loadData]);

  return (
    <>
      <GbuAdvancedCreateEditPage
        avatar={{ initials: 'LA', src: '' }}
        displayOptions={displayOptions}
        secondaryActions={secondaryActions}
        badge={BADGE}
        onspPrimaryAction={onFormSubmit}
        onspSecondaryAction={onSecondaryAction}
        onspCancel={onFormCancelled}
        onspSave={onSave}
        onspNext={onNext}
        onspGoToParent={onGoToParent}
        contextualInfo={contextInfo}
      >
        <section slot="main">
          <span>
            <Form
              fieldSchema={fieldSchema}
              uuid={configuration.ADVANCED_CREATE_EDIT_UUID}
              renderers={renderers}
              editorRenderers={editorRenderers}
              data={formData}
              translationResult={translationResult}
              onDataChange={({ data, errors }) => {
                console.info('data: ', data);
                console.info('errors: ', errors);
                setData(data);
              }}
              responsivePadding={false}
            />
          </span>
        </section>
        <section slot="detail">
          <AdvancedCreateEditDetail tableData={tableData} />
        </section>
      </GbuAdvancedCreateEditPage>
      <AdvancedCreateEditDialog dialogRef={dialogRef} />
    </>
  );
};
export default AdvancedCreateEdit;
