import type { FunctionalComponent } from 'preact';
import { useCallback, useMemo, useEffect, useState } from 'preact/hooks';
import {
  usePage,
  usePageHeader,
  useTranslations,
  useGuidedProcess,
  useFetch,
  useGbuMetadataService,
  useConfiguration,
  useDialog,
} from '@gbu/rapid-providers';
import { GbuGuidedProcess } from '@gbu/rapid-pages';
import './GuidedProcess.css';
import 'ojs/ojinputtext';
import 'ojs/ojformlayout';
import 'ojs/ojlabelvalue';
import 'ojs/ojlabel';
import 'ojs/ojtable';
import 'ojs/ojselectsingle';
import { Route, Routes, Navigate, useNavigate, useLocation } from 'react-router-dom';
import type { TranslationConfig, GuidedProcessStep } from '@gbu/rapid-models';
import type { BundleType as GuidedProcessTranslations } from './resources/nls/guided-process-i18n';
import Step1 from './steps/Step1';
import Step2 from './steps/Step2';
import Step3 from './steps/Step3';
import { configurationDefaults } from '../../../constants/configuration';
import Step4 from './steps/Step4';
import Step5 from './steps/Step5';
import Step6 from './steps/Step6';
import Step8 from './steps/Step8';
import Step9 from './steps/Step9';
import Step10 from './steps/Step10';
import Step7 from './steps/Step7';
import { GbuCButton } from '@gbu/rapid-components';

/**
 * Type for personal information
 */
export interface PersonalInformation {
  name: string;
  email: string;
  lastUpdated: string;
  costCentre: string;
  jobDetails: string;
  jobDescription: string;
  salary: string;
  displaySalaryStep: boolean;
  bonus: string;
  phone: Phone;
  empHistory: EmpHistory;
  displayEmpHistoryStep: boolean;
  comments: string;
  salaryStepsValue: Array<string>;
  empHistoryStepsValue: Array<string>;
}

/**
 * Type for Step
 */
export interface Step {
  name: string;
  position: string;
  startDate: string;
  endDate: string;
  readonly: boolean;
  ref: string;
  description: string;
}

/**
 * Type for Employee History
 */
export interface EmpHistory {
  step5: Step;
  step6: Step;
  step7: Step;
  step8: Step;
}

/**
 * Type for phone
 */
export interface Phone {
  internationalDialingCode: string;
  subscriberNumber: string;
  extensionNumber: string;
  countryCode: string;
}

/**
 *  Example Guided Process page for RAPID applications.
 *
 *  @returns VNode for the Guided Process page.
 */
export const GuidedProcess: FunctionalComponent = () => {
  const { gbuData, updateCurrentStep, updateGbuData } = useGuidedProcess();
  const { setBodyContent, setFooterContent, setOpen, setDialogTitle } = useDialog();
  const navigate = useNavigate();
  const location = useLocation();
  const { getMetadata } = useGbuMetadataService();
  const configuration = useConfiguration(configurationDefaults);
  const [completionStatus, setCompletionStatus] = useState<'on' | 'off' | undefined>('off');
  const [initialDataFetched, setInitialDataFetched] = useState(false);
  const translationConfig: TranslationConfig<GuidedProcessTranslations> = {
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
    fetchLanguageTranslations: (lang) => import(`./resources/nls/${lang}/guided-process-i18n`),

    /**
     * function containing dynamic import for root translation file
     *
     * @returns root translations
     */
    fetchRootTranslations: () => import('./resources/nls/guided-process-i18n'),
  };
  const { translations, loading } = useTranslations<GuidedProcessTranslations>(translationConfig);
  useMemo(() => updateCurrentStep(location.pathname.split('/')[2]), [location.pathname, updateCurrentStep]);
  const fetch = useFetch();
  const stepsConfig = useMemo<GuidedProcessStep[]>(() => {
    return [
      {
        id: 'step1',
        title: 'Personal Information',
        display: 'on',
        description: 'Enter the personal information.',
        timestamp: gbuData.lastUpdated as string,
        checklist: [
          { label: 'Item1', checked: true },
          { label: 'Item2', checked: true },
          { label: 'Item3', checked: true },
          { label: 'Item4', checked: true },
        ],
      },
      {
        id: 'step2',
        title: 'Job Details',
        display: 'on',
        optional: true,
        description: 'Enter the job details.',
        timestamp: gbuData.lastUpdated as string,
        checklist: [
          { label: 'Item1', checked: true },
          { label: 'Item2', checked: true },
        ],
      },
      {
        id: 'step3',
        title: 'Salary',
        description: 'Enter salary details.',
        display: gbuData.displaySalaryStep ? 'on' : 'disabled',
        status: 'error',
        checklist: [{ label: 'Item1', checked: false }],
        timestamp: gbuData.lastUpdated as string,
      },
      {
        id: 'step4',
        title: 'Bonus',
        description: 'Enter bonus details.',
        display: gbuData.displaySalaryStep ? 'on' : 'off',
        status: 'none',
        checklist: [{ label: 'Item1', checked: false }],
        timestamp: gbuData.lastUpdated as string,
      },
      {
        id: 'step5',
        title: 'Employment history - 2018',
        display: gbuData.displayEmpHistoryStep ? 'on' : 'off',
        status: 'none',
        timestamp: gbuData.lastUpdated as string,
        checklist: [
          { label: 'Item1', checked: true },
          { label: 'Item2', checked: true },
          { label: 'Item3', checked: false },
          { label: 'Item4', checked: false },
        ],
      },
      {
        id: 'step6',
        title: 'Employment history - 2016',
        timestamp: gbuData.lastUpdated as string,
        display: gbuData.displayEmpHistoryStep ? 'on' : 'off',
        status: 'none',
        checklist: [
          { label: 'Item1', checked: true },
          { label: 'Item2', checked: true },
          { label: 'Item3', checked: true },
          { label: 'Item4', checked: true },
        ],
      },
      {
        id: 'step7',
        title: 'Employment history - 2014',
        display: gbuData.displayEmpHistoryStep ? 'on' : 'off',
        status: 'none',
        timestamp: gbuData.lastUpdated as string,
        checklist: [
          { label: 'Item1', checked: true },
          { label: 'Item2', checked: true },
          { label: 'Item3', checked: true },
          { label: 'Item4', checked: true },
        ],
      },
      {
        id: 'step8',
        title: 'Employment history - 2013',
        display: gbuData.displayEmpHistoryStep ? 'on' : 'off',
        timestamp: gbuData.lastUpdated as string,
        status: 'none',
        checklist: [
          { label: 'Item1', checked: true },
          { label: 'Item2', checked: true },
          { label: 'Item3', checked: true },
          { label: 'Item4', checked: true },
        ],
      },
      {
        id: 'step9',
        title: 'Comments',
        timestamp: gbuData.lastUpdated as string,
        display: 'on',
        checklist: [{ label: 'Item1', checked: true }],
      },
      {
        id: 'step10',
        title: 'Review and Submit',
        timestamp: gbuData.lastUpdated as string,
        display: 'on',
      },
    ];
  }, [gbuData]);

  const handlePrimaryAction = useCallback(() => {
    setCompletionStatus('on');
    (async () => {
      const response = await fetch('/project', {
        method: 'POST',
        mode: 'cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(gbuData),
      });

      if (!response.ok) {
        console.log('Error sending personal information to endpoint!', response);
      }
    })();
  }, [gbuData, fetch]);

  usePageHeader({
    pageTitle: 'Guided Process',
    primaryAction: {
      label: translations.primaryAction(),
      disabled: false,
      display: 'on',
    },
    showHeader: false,
  });

  usePage({
    id: 'guided-process',
    layout: 'edgeToEdge',
  });

  const fetchPersonalInformation = useCallback(async () => {
    let data;
    try {
      data = await getMetadata({
        endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
        documentId: configuration.PERSONAL_INFORMATION_MOCK,
        partnerId: configuration.USER_PARTNER_ID,
        userId: configuration.USER_ID,
        tenantId: configuration.USER_TENANT_ID,
        userRoles: configuration.USER_ROLES,
      });
      const response: PersonalInformation = {
        name: data.data.name,
        phone: data.data.phone,
        comments: data.data.comments,
        costCentre: data.data.costCentre,
        email: data.data.email,
        empHistory: data.data.empHistory,
        salary: data.data.salary,
        displaySalaryStep: false,
        displayEmpHistoryStep: false,
        bonus: data.data.bonus,
        jobDetails: data.data.jobDetails,
        jobDescription: data.data.jobDescription,
        lastUpdated: data.data.lastUpdated,
        salaryStepsValue: [],
        empHistoryStepsValue: [],
      };

      updateGbuData({ ...response });
    } catch (error) {
      console.warn(error instanceof Error ? error.message : error);
      return;
    }
  }, [configuration, getMetadata, updateGbuData]);

  useEffect(() => {
    if (!initialDataFetched) {
      fetchPersonalInformation();
      setInitialDataFetched(true);
    }
  }, [fetchPersonalInformation, initialDataFetched]);

  const navigateCallback = useCallback(() => {
    navigate('/guided-process/step1', { replace: true });
  }, [navigate]);

  const onBeforeNavigateCallback = useCallback(
    (event) => {
      navigate(`/guided-process/${event.detail.nextStep}`);
    },
    [navigate]
  );

  const onCancel = useCallback(() => {
    setDialogTitle('Discard your changes?');
    setBodyContent(
      <div class="oj-dialog-body">
        <p>If you leave now, your changes won't be saved.</p>
      </div>
    );
    setFooterContent(
      <div class="oj-dialog-footer">
        <GbuCButton
          class="oj-button"
          onojAction={() => {
            setOpen(false);
            navigate('/home');
          }}
          label={'Close'}
        />
        <GbuCButton
          chroming="danger"
          class="oj-button"
          onojAction={() => {
            setOpen(false);
            navigate('/home');
          }}
          label={'Discard'}
        />
      </div>
    );
    setOpen(true);
  }, [navigate, setBodyContent, setDialogTitle, setFooterContent, setOpen]);

  const onSave = useCallback(() => {
    setDialogTitle('Save your changes?');
    setBodyContent(
      <div>
        <p />
      </div>
    );
    setFooterContent(
      <div class="oj-dialog-footer">
        <GbuCButton
          class="oj-button"
          onojAction={() => {
            setOpen(false);
          }}
          label={'Save'}
        />
        <GbuCButton
          class="oj-button"
          chroming="danger"
          onojAction={() => {
            setOpen(false);
          }}
          label={'Discard'}
        />
      </div>
    );
    setOpen(true);
  }, [setBodyContent, setDialogTitle, setFooterContent, setOpen]);

  return !loading ? (
    <>
      <GbuGuidedProcess
        onGbuOverviewStartButtonClicked={navigateCallback}
        processTitle={translations.title()}
        processSubtitle={translations.subtitle()}
        onspBeforeStepNavigate={onBeforeNavigateCallback}
        displayOptions={{
          save: 'on',
        }}
        primaryAction={{
          label: translations.primaryAction(),
          availableFromStep: 'step9',
        }}
        onspPrimaryAction={handlePrimaryAction}
        steps={stepsConfig}
        avatar={{ initials: 'RG' }}
        completionStatus={completionStatus}
        completionStep={
          <p class="blocktext">
            <div class="oj-sp-completion-panel-content ">
              <div class="oj-flex oj-sm-flex-items-initial demo-center-panels">
                <h3>You’ve finished this task.</h3>
              </div>
              <div aria-label="task content" class="oj-flex-item oj-sp-completion-panel-subtitle">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. quis
                nostrud exercitation ullamco laboris nisi ut aliquip consequat.
              </div>

              <div class="goBack">
                <a href="#/home" id="completion-panel_navigationLink" class="oj-link-standalone oj-sp-completion-panel-nav-action">
                  Go to My Tasks
                </a>
              </div>
            </div>
          </p>
        }
        onspCancel={onCancel}
        onspSave={onSave}
      >
        <Routes>
          <Route path="/" element={<Step1 />} />
          <Route path="/step1" element={<Step1 />} />
          <Route path="/step2" element={<Step2 />} />
          <Route path="/step3" element={<Step3 />} />
          <Route path="/step4" element={<Step4 />} />
          <Route path="/step5" element={<Step5 />} />
          <Route path="/step6" element={<Step6 />} />
          <Route path="/step7" element={<Step7 />} />
          <Route path="/step8" element={<Step8 />} />
          <Route path="/step9" element={<Step9 />} />
          <Route path="/step10" element={<Step10 />} />
          <Route path="*" element={<Navigate to="/guided-process/" />} />
        </Routes>
      </GbuGuidedProcess>
    </>
  ) : (
    <></>
  );
};

export default GuidedProcess;
