import type { FunctionalComponent } from 'preact';
import { useCallback, useEffect, useRef, useState } from 'preact/hooks';
import { useDrawer, useGuidedProcess, usePage, usePageHeader, useTranslations } from '@gbu/rapid-providers';
import {
  GbuDrawerPopup,
  GbuGuidedProcessDrawerTemplate,
  GbuMessagesToast,
  type GbuMessagesToastProps,
  GbuValidationGroup,
} from '@gbu/rapid-components';
import 'oj-sp/guided-process-drawer-template/loader';
import 'ojs/ojdrawerpopup';
import { type Step, StepDisplay, StepStatus } from 'oj-sp/guided-process-drawer-template/guided-process-drawer-template-types';
import DrawerStep1 from './steps/DrawerStep1';
import DrawerStep2 from './steps/DrawerStep2';
import DrawerStep3 from './steps/DrawerStep3';
import DrawerStep4 from './steps/DrawerStep4';
import DrawerStep5 from './steps/DrawerStep5';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import type { ojValidationGroup } from 'ojs/ojvalidationgroup';
import type { BundleType as GuidedProcessDrawerTranslations } from './resources/nls/guided-process-drawer-i18n';
import type { TranslationConfig } from '@gbu/rapid-models';
import { initialState } from './constants';

const translationConfig: TranslationConfig<GuidedProcessDrawerTranslations> = {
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
  fetchLanguageTranslations: (lang: 'en-us' | 'es-MX' | 'fr') => import(`./resources/nls/${lang}/add-tiles-view-i18n`),
  /**
   * function containing dynamic import for root translation file
   *
   * @returns root translations
   */
  fetchRootTranslations: () => import('./resources/nls/guided-process-drawer-i18n'),
};

/**
 *  Example home page for RAPID applications.
 *
 *  @returns JSX for the home page.
 */
export const GuidedProcessDrawer: FunctionalComponent = () => {
  const navigate = useNavigate();
  const { setEndOpened, endOpened } = useDrawer();
  const { currentStep, updateCurrentStep } = useGuidedProcess();
  const toastMessageRef = useRef<HTMLElement & GbuMessagesToastProps>(null);
  const { gbuData, updateGbuData } = useGuidedProcess();
  const [showErrorMessage, setShowErrorMessage] = useState(false);
  const { loading, translations } = useTranslations<GuidedProcessDrawerTranslations>(translationConfig);
  const validationGroupRef = useRef<ojValidationGroup>(null);
  /**
   * open the guided process drawer
   */
  const openDrawer = (): void => {
    navigate(`/guided-process-drawer/step1`);

    if (!gbuData['fieldType']) {
      gbuData['fieldType'] = ['text', 'amount'];
      updateGbuData(gbuData);
    }

    if (!gbuData['fieldDisplay']) {
      gbuData['fieldDisplay'] = ['initial', 'progress'];
      updateGbuData(gbuData);
    }

    updateCurrentStep('step1');
    setShowErrorMessage(false);
    setEndOpened(true);
  };

  usePageHeader({
    showHeader: true,
    pageTitle: 'Guided Process Drawer Demo',
    pageSubtitle: 'Page Header Demo Subtitle',
    avatar: {
      src: '',
      initials: 'TE',
    },
    timestamp: new Date().toISOString(),
    displayOptions: {
      goToParent: true,
      contextualInfoLabel: false,
      inFlowBack: false,
      mobileMenu: true,
    },
    // The contextual info is a label-value description list located in the header.
    // For an example, remove the smartFilters and search properties from this configuration - they are exclusive
    // Or see the #/general-overview example page
    contextualInfo: [
      { label: 'Business Unit', value: 'Vision Operations' },
      { label: 'Preparer Id', value: '100.100.004.256.766' },
      { label: 'Requisitioning BUId', value: '204' },
      { label: 'Status', value: 'In Process' },
    ],

    // To enable the search slot in the header uncomment the following code.
    // The search property enables the injection of a custom template/component inside the header
    // This property will disable the contextualInfo and the smartFilters property
    // For example, see the Basic Demo Page, or enable the following code
    // search: <SampleSearchSlot content="Test" />,

    primaryAction: {
      label: 'Open Drawer',
      disabled: false,
      display: 'on',
    },

    onspPrimaryAction: openDrawer,

    selectContextValue: 'first',
  });

  usePage({
    mode: 'light',
    theme: 'lilac',
    overrideGlobalSplitBackgroundPosition: 150,
    id: 'basic',
    layout: 'fixedWidth',
  });

  if (!currentStep) {
    updateCurrentStep('step1');
  }

  const [steps] = useState<Step[]>([...initialState]);

  /**
   * Triggered when the user interacts with the skip button.
   *
   */
  const onSkip = (): void => {
    const nextStepId = steps[steps.findIndex((s) => s.id === currentStep) + 1].id;
    setShowErrorMessage(false);
    navigate(`/guided-process-drawer/${nextStepId}`);
    updateCurrentStep(nextStepId);
  };

  /**
   * Triggered when the user interacts with the continue button.
   *
   */
  const onContinue = (): void => {
    // actions triggered when click Continue
  };
  /**
   * Triggered when the user interacts with the cancel button. This event is useful to effectively close the drawer, or perform cleanup logic on the page level.
   *
   */
  const onCancel = (): void => {
    setEndOpened(false);
    navigate(`/guided-process-drawer`);
  };

  /**
   * Triggered when the user interacts with the primary action button on the last step of the process.
   *
   */
  const onPrimaryAction = (): void => {
    navigate(`/guided-process-drawer`);
    setEndOpened(false);
    toastMessageRef.current?.open?.();
  };

  /**
   * Triggered when next(continue) action is invoked or when navigation to another step is triggered through the popup
   * menu in the header of drawer. This event is useful to run step validations and cancel the navigation when necessary.
   */
  const onBeforeNavigateCallback = useCallback(
    (event) => {
      const current = steps.find((s) => s.id === currentStep);
      const nextStepID = event.detail.detail.nextStepID;
      const next = steps.find((s) => s.id === nextStepID);
      if (validationGroupRef.current && validationGroupRef.current.valid === 'valid') {
        setShowErrorMessage(false);
        navigate(`/guided-process-drawer/${nextStepID}`);
        updateCurrentStep(nextStepID);
        if (current) current.status = StepStatus.Success;
        if (next) next.display = StepDisplay.On;
      } else {
        setShowErrorMessage(true);
        validationGroupRef.current?.showMessages();
        validationGroupRef.current?.focusOn('@firstInvalidShown');
        if (current) current.status = StepStatus.Error;
      }
    },
    [currentStep, updateCurrentStep, steps, navigate]
  );

  useEffect(() => {
    /**
     * compensationTypeChange event listener
     *
     * @param event compensationTypeChange event from step 3
     */
    const compensationTypeChangeListener = (event: CustomEvent): void => {
      switch (event.detail.type) {
        case 'salary':
          steps[3].display = StepDisplay.On;
          steps[4].display = StepDisplay.Off;
          break;
        case 'bonus':
          steps[3].display = StepDisplay.Off;
          steps[4].display = StepDisplay.On;
          break;
      }
    };
    window.addEventListener('compensationTypeChange', compensationTypeChangeListener);
    return () => {
      window.removeEventListener('compensationTypeChange', compensationTypeChangeListener);
    };
  }, [steps]);

  return !loading ? (
    <div class={'oj-bg-body oj-gbu-example-global'}>
      <GbuDrawerPopup edge="end" modality="modal" close-gesture="none" opened={endOpened} auto-dismiss="none" aria-label="process title drawer popup">
        <GbuGuidedProcessDrawerTemplate
          id="guided-process-drawer-rapid-demo"
          processTitle="Process title"
          drawerSize="sm"
          steps={steps}
          currentStep={currentStep}
          displayErrorMessageBanner={showErrorMessage}
          errorMessage={translations.someIssuesSummary()}
          onspBeforeStepNavigate={onBeforeNavigateCallback}
          onspSkip={onSkip}
          onspCancel={onCancel}
          onspContinue={onContinue}
          primaryAction={{ label: 'Create' }}
          onspPrimaryAction={onPrimaryAction}
        >
          <GbuValidationGroup ref={validationGroupRef}>
            <Routes>
              <Route path="/" element={<DrawerStep1 />} />
              <Route path="/step1" element={<DrawerStep1 />} />
              <Route path="/step2" element={<DrawerStep2 />} />
              <Route path="/step3" element={<DrawerStep3 />} />
              <Route path="/step4-1" element={<DrawerStep4 />} />
              <Route path="/step4-2" element={<DrawerStep4 />} />
              <Route path="/review-step" element={<DrawerStep5 />} />
              <Route path="*" element={<Navigate to="/guided-process-drawer/" />} />
            </Routes>
          </GbuValidationGroup>
        </GbuGuidedProcessDrawerTemplate>
      </GbuDrawerPopup>
      <GbuMessagesToast ref={toastMessageRef} primaryText={'Process completed'} displayMode="mixed" />
    </div>
  ) : (
    <span />
  );
};

export default GuidedProcessDrawer;
