import { GbuFoldoutLayout } from '@gbu/rapid-pages';
import { GbuVerticalOverview, GbuFoldoutPanelOverflow, GbuToolbar, GbuCButton } from '@gbu/rapid-components';
import { OrganizationSection } from './components/OrganizationSection';
import { AboutMeSection } from './components/AboutMeSection';
import { ActivitySection } from './components/ActivitySection';
import { RecommendationSection } from './components/RecommendationSection';
import { NoData } from './components/NoData';
import { Summary } from './components/Summary';
import { Search } from './components/Search';
import { VerticalOverviewBody } from './components/VerticalOverviewBody';
import { useConfiguration, useGbuMetadataService, usePage, usePageHeader, useEmptyState, useMessage } from '@gbu/rapid-providers';
import { useReducer, useEffect, useCallback, useState } from 'preact/hooks';
import { organizationSecondaryActions, activitySecondaryActions } from './assets/FoldoutVerticalLayout.const';
import {
  openActivityDetail,
  closeActivityDetail,
  openOrganizationDetail,
  closeOrganizationDetail,
  setPanelInfo,
  setEmployee,
  setAllEmployee,
  setNextEmployeeId,
  setPrevEmployeeId,
  reducer,
  initialState,
} from './assets/reducer';
import type { State, Action, Employee, Panel } from './assets/reducer';
import type { AboutMe, Recommendation, Organization, Activity } from './assets/definitions';
import type { FunctionalComponent } from 'preact';
import { useNavigate } from 'react-router-dom';
import { configurationDefaults } from '../../../constants/configuration';
import { OrganizationDetail } from './components/OrganizationDetail';
import { ActivityDetail } from './components/ActivityDetail';
import britta from '../../../assets/images/folded-layout/20sAAWoman2.png';
import camille from '../../../assets/images/folded-layout/40sCaucWoman.png';
import peter from '../../../assets/images/folded-layout/50sAsianMan.png';
import type { Message } from '@gbu/rapid-models';
import './FoldoutVerticalLayout.css';

window['faConfig'] = { ...window['faConfig'], ASK_ORACLE_ENABLED: true };
/**
 * Defines an object representing a single message
 */
type CustomAction = {
  link?: string;
  title?: string;
};

/**
 * Defines an object representing a single message
 */
type CustomMessage = Message & {
  id: string;
  action?: CustomAction;
  detailLink?: CustomAction;
};

/**
 *  FoldoutVerticalLayout
 *
 *  @returns JSX for the foldout layout page.
 */
export const FoldoutVerticalLayout: FunctionalComponent = () => {
  usePageHeader({
    pageTitle: 'Foldout Layout Vertical',
    showHeader: false,
  });
  usePage({
    id: 'foldout-layout-vertical',
    parentId: 'foldout-layout-vertical',
    layout: 'edgeToEdge',
  });

  const { showEmptyState } = useEmptyState();
  const [toastMessage, setToastMessage] = useState<Message[]>([]);

  useMessage({
    messages: toastMessage,
    setMessages: setToastMessage,
    /**
     * Close handler for message
     *
     * @param event customEvent
     * @returns boolean to disable default onCLose execution
     */
    onClose: (event: CustomEvent): boolean => {
      let data = toastMessage.slice();
      const closeMessageKey = event.detail.data.id;
      data = data.filter((message) => message.id !== closeMessageKey);
      setToastMessage(data);
      return false;
    },
    /**
     * detailTemplateValue handler
     *
     * @param context of each message
     * @returns VNode
     */
    detailTemplateValue: (context) => {
      if (context.data.action != null) {
        return 'action';
      }
      if (context.data.detailLink != null) {
        return 'detailLink';
      }
      return undefined;
    },
    // Add slot content
    slotContent: {
      /**
       * template content for detailLink
       *
       * @param message each message
       * @returns VNode
       */
      detailLink: (message) => {
        return (
          <div class="oj-flex-item" data-testid="detailLink">
            <span>{message.data.detail}</span>
            <a href={message.data.detailLink.action} class="oj-link-embedded oj-link-subtle-secondary">
              {message.data.detailLink.title}
            </a>
          </div>
        );
      },
      /**
       * template content for action
       *
       * @param message each message
       * @returns VNode
       */
      action: (message) => {
        return (
          <>
            <div class="oj-flex-item" data-testid="action">
              <span>{message.data.detail}</span>
            </div>
            <div class="oj-flex-item oj-sm-padding-2x-top">
              <a
                href={message.data.action.link}
                class="
                      oj-link-standalone
                      oj-typography-body-sm
                      oj-typography-semi-bold
                    "
              >
                {message.data.action.title}
              </a>
            </div>
          </>
        );
      },
    },
  });
  const navigate = useNavigate();
  const [state, dispatch] = useReducer<State<AboutMe & Recommendation & Organization & Activity & { experienceInfo: Record<string, never> }>, Action>(
    reducer,
    initialState
  );

  const configuration = useConfiguration(configurationDefaults);
  const { getMetadata } = useGbuMetadataService();

  const fetchAllEmployees = useCallback(async () => {
    let data: null | { employee: Employee[] } = null;
    try {
      data = await getMetadata({
        endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
        documentId: configuration.FOLDOUT_LAYOUT_EMPLOYEES_DOCUMENT_ID,
        partnerId: configuration.USER_PARTNER_ID,
        userId: configuration.USER_ID,
        tenantId: configuration.USER_TENANT_ID,
        userRoles: configuration.USER_ROLES,
      });
    } catch (error) {
      showEmptyState();
      console.warn(error instanceof Error ? error.message : error);
      return;
    }

    if (!data) {
      console.warn(`Employees data can't be loaded`);
      return;
    }

    dispatch(setAllEmployee(data.employee));
  }, [configuration, getMetadata, showEmptyState]);

  // panel data
  useEffect(() => {
    (async function callFetch() {
      let data: null | Panel<AboutMe | Recommendation | Organization | Activity> = null;
      try {
        data = await getMetadata({
          endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
          documentId: configuration.FOLDOUT_LAYOUT_PANELS_DOCUMENT_ID,
          partnerId: configuration.USER_PARTNER_ID,
          userId: configuration.USER_ID,
          tenantId: configuration.USER_TENANT_ID,
          userRoles: configuration.USER_ROLES,
        });
      } catch (error) {
        showEmptyState();
        console.warn(error instanceof Error ? error.message : error);
        return;
      }

      if (!data) {
        console.warn(`Panel data can't be loaded`);
        return;
      }

      for (const section in data) {
        dispatch(setPanelInfo(data[section]));
      }

      await fetchAllEmployees();
    })();
  }, [configuration, fetchAllEmployees, getMetadata, showEmptyState]);

  const fetchEmployeeById = useCallback(
    async (id) => {
      let data: null | Employee = null;

      try {
        data = await getMetadata({
          endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
          documentId: `${configuration.FOLDOUT_LAYOUT_EMPLOYEE_DOCUMENT_ID.split(',')[+id - 1]}`,
          partnerId: configuration.USER_PARTNER_ID,
          userId: configuration.USER_ID,
          tenantId: configuration.USER_TENANT_ID,
          userRoles: configuration.USER_ROLES,
        });
      } catch (error) {
        showEmptyState();
        console.warn(error instanceof Error ? error.message : error);
        return;
      }

      if (!data) {
        console.warn(`Employee data can't be loaded`);
        return;
      }

      dispatch(setEmployee(data));
    },
    [configuration, getMetadata, showEmptyState]
  );

  // profile data by id
  useEffect(() => {
    fetchEmployeeById(state.employeeIndex);
  }, [state.employeeIndex, fetchEmployeeById]);

  const getInitialsFromName = useCallback((name = '') => {
    const splitted = name.split(' ');
    return splitted.map((w) => w[0]).join('');
  }, []);

  const navigateCB = useCallback(
    (to: string) => {
      navigate(to);
    },
    [navigate]
  );
  const { panels, employee } = state;

  const showToastMessage = useCallback(
    (message, id): void => {
      const data: CustomMessage[] = toastMessage.slice();
      if (id == 'slack')
        data.push({
          id,
          severity: 'confirmation',
          summary: message,
          autoTimeout: 5000,
          action: { title: 'Retry', link: '#/foldout-layout-vertical' },
        });
      else if (id == 'zoom' || id == 'linkedin') {
        data.push({
          id,
          severity: 'confirmation',
          summary: message,
          autoTimeout: 5000,
          detailLink: { title: 'More Info', link: '#viewDetails' },
        });
      } else {
        data.push({
          id,
          severity: 'confirmation',
          summary: message,
          autoTimeout: 5000,
        });
      }
      setToastMessage(data);
    },
    [toastMessage]
  );

  const getImage = useCallback((id): string => {
    const imageSrc = [
      { id: '12', src: britta },
      { id: '11', src: camille },
      { id: '10', src: peter },
    ];
    const srcObj = imageSrc.find((ele) => ele.id == id);
    if (srcObj !== undefined) return srcObj.src;
    return '';
  }, []);

  return (
    <>
      <GbuFoldoutLayout
        animate={'auto'}
        selectedPanel={0}
        displayOptions={{
          bidirectionalNavigation: true,
          goToParent: true,
          background: 'transparent',
          inFlowBack: false,
        }}
        orientation={'vertical'}
        displayMode={'mixed'}
        search={
          <Search
            data={state.employees}
            onojValueAction={(e) => {
              const Index = e.detail.itemContext.data.Index ?? '1';
              fetchEmployeeById(Index);
            }}
          />
        }
        nextStep={{ id: 'nextStep', label: 'Next Step' }}
        previousStep={{ id: 'previousStep', label: 'Previous Step' }}
        onspPrevious={() => dispatch(setPrevEmployeeId())}
        onspNext={() => dispatch(setNextEmployeeId())}
        onspGoToParent={() => navigateCB('/home')}
        overview={
          <GbuVerticalOverview
            itemTitle={employee.DisplayName || ''}
            itemSubtitle={employee.Title || ''}
            displayMode={'mixed'}
            displayOptions={{
              edit: 'on',
              updateMedia: 'on',
            }}
            avatar={{
              src: getImage(employee.PersonId),
              initials: getInitialsFromName(employee.DisplayName),
            }}
            class="employee-overview-section"
            onspEdit={() => showToastMessage('Edit action is triggered.', 'edit')}
            onspUpdateMedia={() => showToastMessage('Update Media action is triggered.', 'media')}
          >
            <div slot="body">
              <VerticalOverviewBody data={employee} />
            </div>
            <span slot="footer">
              <GbuToolbar>
                <GbuCButton
                  display="icons"
                  chroming="borderless"
                  startIcon="oj-ux-ico-zoom"
                  size="lg"
                  title="zoom"
                  onojAction={() => showToastMessage('Footer link to zoom is triggered.', 'zoom')}
                />
                <GbuCButton
                  display="icons"
                  chroming="borderless"
                  startIcon="oj-ux-ico-slack"
                  size="lg"
                  title="slack"
                  onojAction={() => showToastMessage('Footer link to slack is triggered.', 'slack')}
                />
                <GbuCButton
                  display="icons"
                  chroming="borderless"
                  startIcon="oj-ux-ico-linkedin"
                  title="linkedin"
                  size="lg"
                  onojAction={() => showToastMessage(' Footer link to linkedin is triggered.', 'linkedin')}
                />
              </GbuToolbar>
            </span>
          </GbuVerticalOverview>
        }
        drilldown={
          <>
            <ActivityDetail
              visible={panels.activityInfo.openDetail}
              closeAction={() => dispatch(closeActivityDetail())}
              data={panels.activityInfo.data}
            />
            <OrganizationDetail
              visible={panels.organizationInfo.openDetail}
              closeAction={() => dispatch(closeOrganizationDetail())}
              data={panels.organizationInfo.data.purchases}
            />
          </>
        }
      >
        <GbuFoldoutPanelOverflow
          aria-label={panels.organizationInfo.title}
          panelTitle={panels.organizationInfo.title}
          noData={<NoData />}
          summary={<Summary label={panels.organizationInfo.summary?.label as string} value={panels.organizationInfo.summary?.value as string} />}
          secondaryActions={organizationSecondaryActions}
          onspAction={({ detail }) => {
            const [action] = organizationSecondaryActions ?? [];
            if (detail.actionId === action.id) {
              dispatch(openOrganizationDetail());
            }
          }}
        >
          <OrganizationSection title={'Approved Purchase Request'} data={panels.organizationInfo.data.purchases} />
          <OrganizationSection title={'Approved Secondary Purchase Request'} data={panels.organizationInfo.data.purchases} />
        </GbuFoldoutPanelOverflow>
        <GbuFoldoutPanelOverflow
          aria-label={panels.activityInfo.title}
          panelTitle={panels.activityInfo.title}
          noData={<NoData />}
          summary={<Summary label={panels.activityInfo.summary?.label as string} value={panels.activityInfo.summary?.value as string} />}
          secondaryActions={activitySecondaryActions}
          onspAction={({ detail }) => {
            const [action] = activitySecondaryActions ?? [];
            if (detail.actionId === action.id) {
              dispatch(openActivityDetail());
            }
          }}
        >
          <ActivitySection title={'Pending Activities'} data={panels.activityInfo.data.pendingActivities} />
          <ActivitySection title={'Pinned Activities'} data={panels.activityInfo.data.pinnedActivities} />
        </GbuFoldoutPanelOverflow>
        <GbuFoldoutPanelOverflow
          aria-label={panels.aboutMeInfo.title}
          panelTitle={panels.aboutMeInfo.title}
          noData={<NoData />}
          summary={<Summary label={employee.FirstName as string} value={employee.LastName as string} />}
        >
          <AboutMeSection title={'Biography'} data={panels.aboutMeInfo.data.biography} />
          <AboutMeSection title={'Experience'} data={panels.aboutMeInfo.data.experience} />
        </GbuFoldoutPanelOverflow>
        <GbuFoldoutPanelOverflow
          aria-label={'Experience'}
          panelTitle={'Experience'}
          noData={<NoData />}
          summary={
            <div class="oj-flex-bar">
              <div class="oj-sm-margin-10x-end">
                <div class="oj-typography-body-md oj-typography-semi-bold oj-text-color-secondary">
                  {panels.experienceInfo.summary?.label as string}
                </div>
                <div class="oj-typography-body-md oj-text-color-primary">{panels.experienceInfo.summary?.value as string}</div>
              </div>
            </div>
          }
        />
        <GbuFoldoutPanelOverflow aria-label={'Recommendation'} panelTitle={'Recommendation'} noData={<NoData />}>
          <RecommendationSection title={undefined} data={panels.recommendationInfo.data.record1} />
          <RecommendationSection title={undefined} data={panels.recommendationInfo.data.record2} />
        </GbuFoldoutPanelOverflow>
      </GbuFoldoutLayout>
    </>
  );
};

export default FoldoutVerticalLayout;
