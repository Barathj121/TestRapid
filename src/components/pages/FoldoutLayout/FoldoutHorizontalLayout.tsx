import { GbuFoldoutLayout } from '@gbu/rapid-pages';
import { GbuHorizontalOverview, GbuFoldoutPanelSummarizing } from '@gbu/rapid-components';
import { OrganizationSection } from './components/OrganizationSection';
import { AboutMeSection } from './components/AboutMeSection';
import { ActivitySection } from './components/ActivitySection';
import { ProfileContextualInfo } from './components/ProfileContextualInfo';
import { RecommendationSection } from './components/RecommendationSection';
import { NoData } from './components/NoData';
import { Summary } from './components/Summary';
import { Search } from './components/Search';
import { useConfiguration, useGbuMetadataService, usePage, usePageHeader, useEmptyState } from '@gbu/rapid-providers';
import { useReducer, useEffect, useCallback } from 'preact/hooks';
import {
  openActivityDetail,
  closeActivityDetail,
  openOrganizationDetail,
  closeOrganizationDetail,
  setPanelInfo,
  setAllEmployee,
  setNextEmployeeId,
  setEmployee,
  setPrevEmployeeId,
  reducer,
  initialState,
  type Panel,
} from './assets/reducer';
import type { State, Action, Employee } from './assets/reducer';
import type { AboutMe, Recommendation, Organization, Activity } from './assets/definitions';
import type { FunctionalComponent } from 'preact';
import { configurationDefaults } from '../../../constants/configuration';
import { OrganizationDetail } from './components/OrganizationDetail';
import { ActivityDetail } from './components/ActivityDetail';

window['faConfig'] = { ...window['faConfig'], ASK_ORACLE_ENABLED: true };
/**
 *  FoldoutHorizontalLayout
 *
 *  @returns JSX for the foldout layout page.
 */
export const FoldoutHorizontalLayout: FunctionalComponent = () => {
  usePageHeader({
    pageTitle: 'Foldout Layout Horizontal',
    showHeader: false,
  });
  usePage({
    id: 'foldout-layout-horizontal',
    layout: 'edgeToEdge',
  });

  const { showEmptyState } = useEmptyState();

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
      let data: null | Panel<unknown> = null;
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

  const { panels, employee } = state;

  return (
    <GbuFoldoutLayout
      animate={'auto'}
      selectedPanel={0}
      displayOptions={{
        bidirectionalNavigation: true,
        goToParent: true,
        background: 'default',
        inFlowBack: false,
      }}
      orientation={'horizontal'}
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
      overview={
        <GbuHorizontalOverview
          itemTitle="Horizontal Overview"
          badge={{
            text: 'Active',
            status: 'success',
          }}
          displayOptions={{
            showDetails: 'on',
          }}
          displayMode="mixed"
          contextualInfo={<ProfileContextualInfo data={employee} />}
        />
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
      <GbuFoldoutPanelSummarizing
        aria-label={panels.organizationInfo.title}
        panelTitle={panels.organizationInfo.title}
        noData={<NoData />}
        summary={<Summary label={panels.organizationInfo.summary?.label as string} value={panels.organizationInfo.summary?.value as string} />}
        overflowActionLabel={panels.organizationInfo.label}
        overflowActionHref={panels.organizationInfo.href}
        onspOverflowAction={() => dispatch(openOrganizationDetail())}
      >
        <OrganizationSection title={'Approved Purchase Request'} data={panels.organizationInfo.data.purchases} />
        <OrganizationSection title={'Approved Secondary Purchase Request'} data={panels.organizationInfo.data.purchases} />
      </GbuFoldoutPanelSummarizing>

      <GbuFoldoutPanelSummarizing
        aria-label={panels.activityInfo.title}
        panelTitle={panels.activityInfo.title}
        noData={<NoData />}
        summary={<Summary label={panels.activityInfo.summary?.label as string} value={panels.activityInfo.summary?.value as string} />}
        overflowActionLabel={panels.activityInfo.label}
        overflowActionHref={panels.activityInfo.href}
        onspOverflowAction={() => dispatch(openActivityDetail())}
      >
        <ActivitySection title={'Pending Activities'} data={panels.activityInfo.data.pendingActivities} />
        <ActivitySection title={'Pinned Activities'} data={panels.activityInfo.data.pinnedActivities} />
      </GbuFoldoutPanelSummarizing>

      <GbuFoldoutPanelSummarizing
        aria-label={panels.aboutMeInfo.title}
        panelTitle={panels.aboutMeInfo.title}
        noData={<NoData />}
        summary={<Summary label={employee.FirstName as string} value={employee.LastName as string} />}
        overflowActionLabel={panels.aboutMeInfo.label}
        overflowActionHref={panels.aboutMeInfo.href}
      >
        <AboutMeSection title={'Biography'} data={panels.aboutMeInfo.data.biography} />
        <AboutMeSection title={'Experience'} data={panels.aboutMeInfo.data.experience} />
      </GbuFoldoutPanelSummarizing>
      <GbuFoldoutPanelSummarizing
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
      <GbuFoldoutPanelSummarizing aria-label={'Recommendation'} panelTitle={'Recommendation'} noData={<NoData />}>
        <RecommendationSection title={undefined} data={panels.recommendationInfo.data.record1} />
        <RecommendationSection title={undefined} data={panels.recommendationInfo.data.record2} />
      </GbuFoldoutPanelSummarizing>
    </GbuFoldoutLayout>
  );
};

export default FoldoutHorizontalLayout;
