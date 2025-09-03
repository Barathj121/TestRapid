import type { FunctionalComponent } from 'preact';
import { usePage, usePageHeader, useTranslations } from '@gbu/rapid-providers';
import { Form, renderers, editorRenderers, useExtensibility } from '@gbu/rapid-extensibility';
import { templates } from '../../templates';
import { sources } from '../../sources';
import { fieldSchema } from '../../schema/fieldSchema';
import { configurations } from '../../configurations';
import { DEFAULT_TRANSLATION } from '../../resources/default.const';
import type { TranslationConfig, V2Bundle } from '@gbu/rapid-models';
import { uiSchema } from '../../schema/uiSchema';
import { useEffect } from 'preact/hooks';
import { events } from '../../events';

const translationConfig: TranslationConfig<V2Bundle> = {
  /**
   * function containing dynamic import for supported locales file
   *
   * @returns supported locales
   */
  fetchSupportedLocales: () => import('../../resources/nls/supportedLocales'),
  /**
   * function containing dynamic import for preferred language translation file with localized strings
   *
   * @param lang preferred language to use
   * @returns preferred language translation file
   */
  fetchLanguageTranslations: (lang) => import(`../../resources/nls/${lang}/extensibility-i18n`),

  /**
   * function containing dynamic import for root translation file
   *
   * @returns root translations
   */
  fetchRootTranslations: () => import('../../resources/nls/extensibility-i18n'),
  preferredLanguage: 'en-US',
};

/**
 * Extensible page.
 *
 * Powered by JSON Forms -> https://jsonforms.io/
 *
 * Examples from JSON Forms -> https://jsonforms.io/examples/basic
 * GIU Documentation -> https://gbuconfluence.oraclecorp.com/display/CDSTS/RAPID+Extensibility+Pattern
 *
 * @returns VNode The jsx to render the dynamic page.
 */
export const Extensibility: FunctionalComponent = () => {
  const translationResult = useTranslations(translationConfig);

  usePageHeader({
    pageTitle: 'Extensibility',
    pageSubtitle: 'Translations demo',
  });

  usePage({
    id: 'extensibility',
    layout: 'fixedWidth',
    extensible: true,
  });

  const { setAvailableLocales } = useExtensibility({
    labels: DEFAULT_TRANSLATION,
    locale: 'en-US',
  });

  useEffect(() => {
    (async () => {
      const locales = await translationConfig.fetchSupportedLocales();
      setAvailableLocales(locales.default);
    })();
  }, [setAvailableLocales]);

  return (
    <Form
      uiSchema={uiSchema}
      fieldSchema={fieldSchema}
      uuid={'giu-extensibility-translations-demo'}
      renderers={renderers} // the renderers/component to use for rendering a control, layout, or widget in view mode - https://jsonforms.io/docs/tutorial/custom-renderers#1-create-a-renderer
      editorRenderers={editorRenderers} // the renderers/component to use for rendering a control, layout, or widget in view mode - https://jsonforms.io/docs/tutorial/custom-renderers#1-create-a-renderer
      sources={sources} // an object containing all sources of data that are available. is accessible to all renderers through the useExtensibility hook.
      configurations={configurations} // an object containing all configurations that are available. is accessible to all renderers through the useExtensibility hook.
      templates={templates} // an object containing all renderable templates that are available. is accessible to all renderers through the useExtensibility hook.
      events={events} // an object containing all events that are assignable to a renderer. is accessible to all renderers.
      translationResult={translationResult} // pass the results of the translations to this prop so they can be used by JSON forms.
      validationMode={'ValidateAndShow'} // https://jsonforms.io/docs/validation/#validationmode
      onDataChange={({ errors, data }) => {
        console.info('Data changed:', data);
        console.info('errors: ', errors);
      }}
    />
  );
};

/**
 * Wrapper for adding providers.
 *
 * @returns VNode The wrapped page in providers.
 */
export default Extensibility;
