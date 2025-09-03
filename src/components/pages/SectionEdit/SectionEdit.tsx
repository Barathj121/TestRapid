import type { FunctionalComponent } from 'preact';
import {
  useArrayDataProvider,
  useConfiguration,
  useDirtyData,
  DirtyDataDialogResponse,
  useDrawer,
  useGbuMetadataService,
  usePage,
  usePageHeader,
} from '@gbu/rapid-providers';
import { GbuGeneralOverviewPage } from '@gbu/rapid-pages';
import {
  GbuCButton,
  GbuDrawerPopup,
  GbuFormLayout,
  GbuGeneralDrawer,
  GbuInputNumber,
  GbuInputText,
  GbuOption,
  GbuRadioset,
  GbuSectionEdit,
  GbuSelectSingle,
  GbuTextArea,
} from '@gbu/rapid-components';
import { useState, useEffect, useCallback, useMemo } from 'preact/hooks';
import './SectionEdit.css';
import { configurationDefaults } from '../../../constants/configuration';

/**
 * enum for identifying editable sections
 */
export enum FocusArea {
  WorkPreference = 'WORK_PREF',
  Relationship = 'RELATIONSHIP',
  ModalDrawer = 'MODAL_DRAWER',
  EmptyState = 'EMPTY_STATE',
}
/**
 * Response Type for SectionEdit - Work Preferences
 */
export type SEWorkPreferencesResponseType = {
  travelDomestically?: string;
  travelInternationally?: string;
  willingToRelocate?: string;
  lengthOfRelocationValue?: string;
  relocationReasonValue?: string;
  workSchedulePreferencesValue?: string;
};
/**
 * Response Type for SectionEdit - Relationship
 */
export type SERelationshipResponseType = {
  relationshipValue?: string;
  countryValue?: string;
  TINTypeValue?: string;
  genderValue?: string;
  benefitsValue?: string;
  TINNumberValue?: string;
};
/**
 * Response Type for SectionEdit - Modal Drawer
 */
export type SEModalDrawerResponseType = {
  messagesText: string;
  textAreaValue: string;
};
/**
 * Response Type for SectionEdit4
 */
export type SEEmptyStateResponseType = {
  emptyStatePrimaryText: string;
  emptyStateSecondaryText: string;
  emptyStatePrimaryActionLabel: string;
};
/**
 * Response Type for all SectionEdits
 */
export type SectionEditsResponseType = {
  sections: {
    WorkPreferencesSectionEdit: SEWorkPreferencesResponseType;
    RelationshipSectionEdit: SERelationshipResponseType;
    ModalDrawerSectionEdit: SEModalDrawerResponseType;
    EmptyStateSectionEdit: SEEmptyStateResponseType;
  };
};

/**
 *  Example Section Edit page for RAPID applications.
 *
 *  @returns JSX for the SectionEdit page.
 */
export const GeneralOverview: FunctionalComponent = () => {
  const { getMetadata } = useGbuMetadataService();
  const configuration = useConfiguration(configurationDefaults);
  const [editWorkPreferences, setEditWorkPreferences] = useState(false);
  const [editRelationship, setEditRelationship] = useState(false);
  const [editModalDrawer, setEditModalDrawer] = useState(false);
  const [editEmptyStateSectionEdit, setEditEmptyStateSectionEdit] = useState(false);
  const { endOpened, setEndOpened } = useDrawer();
  const [eventLog, setEventLog] = useState('');
  const [sectionEditWorkPreferencesData, setSectionEditWorkPreferencesData] = useState<SEWorkPreferencesResponseType>();
  const [sectionEditRelationshipData, setSectionEditRelationshipData] = useState<SERelationshipResponseType>();
  const [sectionEditModalDrawerData, setSectionEditModalDrawerData] = useState<SEModalDrawerResponseType>();
  const [sectionEditEmptyStateData, setSectionEditEmptyStateData] = useState<SEEmptyStateResponseType>();

  const dataKey = { keyAttributes: 'value' };
  const genderData = [
    { value: 'Male', label: 'Male' },
    { value: 'Female', label: 'Female' },
    { value: 'Other', label: 'Other' },
  ];
  const genderDataProvider = useArrayDataProvider(genderData, dataKey);

  const benefitsData = [
    { value: 'Yes', label: 'Yes' },
    { value: 'No', label: 'No' },
  ];
  const benefitsDP = useArrayDataProvider(benefitsData, dataKey);

  const countryData = [
    { value: 'United States', label: 'United States' },
    { value: 'United Kingdom', label: 'United Kingdom' },
  ];
  const countryDP = useArrayDataProvider(countryData, dataKey);

  const relationshipData = [
    { value: 'Spouse', label: 'Spouse' },
    { value: 'Parent', label: 'Parent' },
  ];
  const relationshipDP = useArrayDataProvider(relationshipData, dataKey);

  const workScheduleTasksData = [
    { value: 'Temporary assignments', label: 'Temporary assignments' },
    { value: 'Research tasks', label: 'Research tasks' },
  ];
  const workScheduleTasksDP = useArrayDataProvider(workScheduleTasksData, dataKey);

  const lengthOfRelocationData = [
    { value: '1 Year', label: '1 Year' },
    { value: '2 Year', label: '2 Year' },
    { value: '3 Year', label: '3 Year' },
  ];
  const lengthOfRelocationDP = useArrayDataProvider(lengthOfRelocationData, dataKey);

  const { setIsDirtyDataDialogOpen, initData, activeId, setActiveId, getActiveData, isActiveDataDirty, setIsActiveDataDirty, response, setResponse } =
    useDirtyData();

  usePageHeader({
    pageTitle: 'GBU Section Edit Demo',
    pageSubtitle: 'GbuSectionEdit',
    showHeader: false,
  });

  usePage({
    id: 'section-edit',
    layout: 'fixedWidth',
  });

  useEffect(() => {
    (async () => {
      const response = await getMetadata<SectionEditsResponseType>({
        endpoint: new URL(`${configuration.host}${configuration.METADATA_ENDPOINT}`),
        documentId: configuration.SECTION_EDIT_DOCUMENT_ID,
        partnerId: configuration.USER_PARTNER_ID,
        userId: configuration.USER_ID,
        tenantId: configuration.USER_TENANT_ID,
        userRoles: configuration.USER_ROLES,
      });
      const sections = response.sections;
      if (initData) {
        setSectionEditWorkPreferencesData(initData(sections.WorkPreferencesSectionEdit));
        setSectionEditRelationshipData(initData(sections.RelationshipSectionEdit));
        setSectionEditModalDrawerData(initData(sections.ModalDrawerSectionEdit));
        setSectionEditEmptyStateData(initData(sections.EmptyStateSectionEdit));
      }
    })();
  }, [configuration, getMetadata, initData]);

  /**
   * reset data
   *
   * @param dataId id to identify data
   */
  const resetData = useCallback(
    (dataId: string): void => {
      if (editWorkPreferences && dataId === sectionEditWorkPreferencesData?.['gbuDataId']) {
        const id = sectionEditWorkPreferencesData['gbuDataId'];
        setSectionEditWorkPreferencesData({});
        requestAnimationFrame(() => {
          setSectionEditWorkPreferencesData(getActiveData?.(id));
        });
        setEditWorkPreferences(false);
      }
      if (editRelationship && dataId === sectionEditRelationshipData?.['gbuDataId']) {
        const id = sectionEditRelationshipData['gbuDataId'];
        setSectionEditRelationshipData({});
        requestAnimationFrame(() => {
          setSectionEditRelationshipData(getActiveData?.(id));
        });
        setEditRelationship(false);
      }
      if (editModalDrawer && dataId === sectionEditModalDrawerData?.['gbuDataId']) {
        setSectionEditModalDrawerData(getActiveData?.(sectionEditModalDrawerData['gbuDataId']));
        setEditModalDrawer(false);
      }
      if (editEmptyStateSectionEdit && dataId === sectionEditEmptyStateData?.['gbuDataId']) {
        setSectionEditEmptyStateData(getActiveData?.(sectionEditEmptyStateData['gbuDataId']));
        setEditEmptyStateSectionEdit(false);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [editWorkPreferences, editRelationship, editModalDrawer, editEmptyStateSectionEdit]
  );

  useEffect(() => {
    switch (response) {
      case DirtyDataDialogResponse.Discard:
        resetData(activeId);
        setResponse(DirtyDataDialogResponse.None);
        break;
      case DirtyDataDialogResponse.Cancel:
        setResponse(DirtyDataDialogResponse.None);
        break;
    }
  }, [response, setResponse, resetData, activeId]);

  /**
   * Cancel button event onspCancel handler for Work Preferences Section Edit
   */
  const onCancelWorkPreferencesSE = (): void => {
    if (isActiveDataDirty?.(sectionEditWorkPreferencesData?.['gbuDataId'])) {
      setIsDirtyDataDialogOpen(true);
      setActiveId(sectionEditWorkPreferencesData?.['gbuDataId']);
    } else {
      setEditWorkPreferences(false);
    }
    setEventLog(`Clicked on Work Preference Cancel button \n${eventLog}`);
  };

  /**
   * Update button event onspUpdate handler for Work Preferences Section Edit
   */
  const onUpdateWorkPreferencesSE = (): void => {
    setIsActiveDataDirty?.(sectionEditWorkPreferencesData?.['gbuDataId'], false);
    setEditWorkPreferences(false);
    setEventLog(`Clicked on Work Preference Update button \n${eventLog}`);
  };

  /**
   * Edit button event oneditModeChanges handler for Work Preferences Section Edit
   *
   * @param event work preference edit mode change event
   */
  const onEditModeChangeWorkPreferencesSE = (event: CustomEvent): void => {
    setEventLog(`Clicked on Work Preference Edit button \n${eventLog}`);
    setEditWorkPreferences(event.detail.value);
  };

  /**
   * Cancel button event onspCancel handler for Relationship Section Edit
   */
  const onCancelRelationshipSE = (): void => {
    if (isActiveDataDirty?.(sectionEditRelationshipData?.['gbuDataId'])) {
      setIsDirtyDataDialogOpen(true);
      setActiveId(sectionEditRelationshipData?.['gbuDataId']);
    } else {
      setEditRelationship(false);
    }
    setEventLog(`Clicked on Relationship Cancel button \n${eventLog}`);
  };

  /**
   * Update button event onspUpdate handler for Relationship Section Edit
   */
  const onUpdateRelationshipSE = (): void => {
    setIsActiveDataDirty?.(sectionEditRelationshipData?.['gbuDataId'], false);
    setEditRelationship(false);
    setEventLog(`Clicked on Relationship Update button \n${eventLog}`);
  };

  /**
   * Edit button event oneditModeChanges handler for Relationship Section Edit
   *
   * @param event edit mode change event
   */
  const onEditModeChangeRelationshipSE = (event: CustomEvent): void => {
    setEditRelationship(event.detail.value);
    setEventLog(`Clicked on Relationship Edit button \n${eventLog}`);
  };

  /**
   * Cancel button event onspCancel handler for Modal Drawer Section Edit
   */
  const onCancelModalDrawerSE = (): void => {
    if (isActiveDataDirty?.(sectionEditModalDrawerData?.['gbuDataId'])) {
      setIsDirtyDataDialogOpen(true);
      setActiveId(sectionEditModalDrawerData?.['gbuDataId']);
    } else {
      setEditModalDrawer(false);
    }
    setEventLog(`Clicked on Drawer Cancel button \n${eventLog}`);
  };

  /**
   * Update button event onspUpdate handler for Modal Drawer Section Edit
   */
  const onUpdateModalDrawerSE = (): void => {
    setIsActiveDataDirty?.(sectionEditModalDrawerData?.['gbuDataId'], false);
    setEditModalDrawer(false);
    setEventLog(`Clicked on Drawer Update button \n${eventLog}`);
  };

  /**
   * Edit button event oneditModeChanges handler for Modal Drawer Section Edit
   *
   * @param event edit mode change event
   */
  const onEditModeChangeModalDrawerSE = (event: CustomEvent): void => {
    setEditModalDrawer(event.detail.value);
    setEventLog(`Clicked on Drawer Edit button \n${eventLog}`);
  };

  /**
   * Cancel button event onspCancel handler for Empty State Section Edit
   */
  const onCancelEmptyStateSE = (): void => {
    if (isActiveDataDirty?.(sectionEditEmptyStateData?.['gbuDataId'])) {
      setIsDirtyDataDialogOpen(true);
      setActiveId(sectionEditEmptyStateData?.['gbuDataId']);
    } else {
      setEditEmptyStateSectionEdit(false);
    }
    setEventLog(`Clicked on Empty State Cancel button \n${eventLog}`);
  };

  /**
   * Update button event onspUpdate handler for Empty State Section Edit
   */
  const onUpdateEmptyStateSE = (): void => {
    setIsActiveDataDirty?.(sectionEditEmptyStateData?.['gbuDataId'], false);
    setEditEmptyStateSectionEdit(false);
    setEventLog(`Clicked on Empty State Update button \n${eventLog}`);
  };

  /**
   * Edit button event oneditModeChanges handler for Empty State Section Edit
   *
   * @param event edit mode change event
   */
  const onEditModeChangeEmptyStateSE = (event: CustomEvent): void => {
    setEditEmptyStateSectionEdit(event.detail.value);
    setEventLog(`Clicked on Empty State Edit button \n${eventLog}`);
  };

  const workPreferencesSection = useMemo(() => {
    return (
      <GbuSectionEdit
        id="sectionEditWorkPreferences"
        sectionTitle="Work preferences"
        displayOptions={{
          edit: 'on',
        }}
        editMode={editWorkPreferences}
        oneditModeChanged={onEditModeChangeWorkPreferencesSE}
        onspCancel={onCancelWorkPreferencesSE}
        onspUpdate={onUpdateWorkPreferencesSE}
      >
        <GbuFormLayout maxColumns={3} direction="row" colspanWrap="nowrap" label-wrapping="wrap" readonly={!editWorkPreferences}>
          <GbuRadioset
            labelHint={'Travel Domestically'}
            value={sectionEditWorkPreferencesData?.travelDomestically}
            label-edge="inside"
            class="oj-choice-direction-row"
            readonly={!editWorkPreferences}
            onvalueChanged={(event) => {
              if (sectionEditWorkPreferencesData) sectionEditWorkPreferencesData.travelDomestically = event.detail.value;
            }}
          >
            <GbuOption value={'Yes'}>Yes</GbuOption>
            <GbuOption value={'No'}>No</GbuOption>
          </GbuRadioset>
          <GbuRadioset
            labelHint={'Travel Internationally'}
            value={sectionEditWorkPreferencesData?.travelInternationally}
            label-edge="inside"
            class="oj-choice-direction-row"
            readonly={!editWorkPreferences}
            onvalueChanged={(event) => {
              if (sectionEditWorkPreferencesData) sectionEditWorkPreferencesData.travelInternationally = event.detail.value;
            }}
          >
            <GbuOption value={'Yes'}>Yes</GbuOption>
            <GbuOption value={'No'}>No</GbuOption>
          </GbuRadioset>
          <GbuRadioset
            labelHint={'Willing to relocate'}
            value={sectionEditWorkPreferencesData?.willingToRelocate}
            label-edge="inside"
            class="oj-choice-direction-row"
            readonly={!editWorkPreferences}
            onvalueChanged={(event) => {
              if (sectionEditWorkPreferencesData) sectionEditWorkPreferencesData.willingToRelocate = event.detail.value;
            }}
          >
            <GbuOption value={'Yes'}>Yes</GbuOption>
            <GbuOption value={'No'}>No</GbuOption>
          </GbuRadioset>
          <GbuSelectSingle
            labelHint="Length of Relocation"
            value={sectionEditWorkPreferencesData?.lengthOfRelocationValue}
            data={lengthOfRelocationDP}
            label-edge="inside"
            class="oj-choice-direction-row"
            readonly={!editWorkPreferences}
            onvalueChanged={(event) => {
              if (sectionEditWorkPreferencesData) sectionEditWorkPreferencesData.lengthOfRelocationValue = event.detail.value;
            }}
          />
          <GbuInputText
            labelHint="Relocation Reason"
            value={sectionEditWorkPreferencesData?.relocationReasonValue}
            label-edge="inside"
            class="oj-choice-direction-row"
            readonly={!editWorkPreferences}
            onvalueChanged={(event) => {
              if (sectionEditWorkPreferencesData) sectionEditWorkPreferencesData.relocationReasonValue = event.detail.value;
            }}
          />
          <GbuSelectSingle
            labelHint="Work schedule Preference"
            value={sectionEditWorkPreferencesData?.workSchedulePreferencesValue}
            data={workScheduleTasksDP}
            label-edge="inside"
            class="oj-choice-direction-row"
            readonly={!editWorkPreferences}
            onvalueChanged={(event) => {
              if (sectionEditWorkPreferencesData) sectionEditWorkPreferencesData.workSchedulePreferencesValue = event.detail.value;
            }}
          />
        </GbuFormLayout>
      </GbuSectionEdit>
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editWorkPreferences, sectionEditWorkPreferencesData]);

  const relationshipSection = useMemo(() => {
    return (
      <GbuSectionEdit
        id="sectionEditRelationship"
        sectionTitle="Relationship"
        displayOptions={{
          edit: 'on',
        }}
        editMode={editRelationship}
        oneditModeChanged={onEditModeChangeRelationshipSE}
        onspCancel={onCancelRelationshipSE}
        onspUpdate={onUpdateRelationshipSE}
      >
        <GbuFormLayout maxColumns={3} direction="row" colspanWrap="nowrap" label-wrapping="wrap" readonly={!editRelationship}>
          <GbuSelectSingle
            labelHint="Relationship"
            value={sectionEditRelationshipData?.relationshipValue}
            data={relationshipDP}
            label-edge="inside"
            class="oj-choice-direction-row"
            readonly={!editRelationship}
            onvalueChanged={(event) => {
              if (sectionEditRelationshipData) sectionEditRelationshipData.relationshipValue = event.detail.value;
            }}
          />
          <GbuSelectSingle
            labelHint="Country"
            value={sectionEditRelationshipData?.countryValue}
            data={countryDP}
            label-edge="inside"
            class="oj-choice-direction-row"
            readonly={!editRelationship}
            onvalueChanged={(event) => {
              if (sectionEditRelationshipData) sectionEditRelationshipData.countryValue = event.detail.value;
            }}
          />
          <GbuInputText
            labelHint="TIN Type"
            value={sectionEditRelationshipData?.TINTypeValue}
            //label-edge="inside"
            class="oj-choice-direction-row"
            readonly={!editRelationship}
            onvalueChanged={(event) => {
              if (sectionEditRelationshipData) sectionEditRelationshipData.TINTypeValue = event.detail.value;
            }}
          />
          <GbuSelectSingle
            labelHint="Gender"
            value={sectionEditRelationshipData?.genderValue}
            data={genderDataProvider}
            //label-edge="inside"
            class="oj-choice-direction-row"
            readonly={!editRelationship}
            onvalueChanged={(event) => {
              if (sectionEditRelationshipData) sectionEditRelationshipData.genderValue = event.detail.value;
            }}
          />
          <GbuSelectSingle
            labelHint="Benefits Offered Conditionally"
            value={sectionEditRelationshipData?.benefitsValue}
            data={benefitsDP}
            label-edge="inside"
            class="oj-choice-direction-row"
            readonly={!editRelationship}
            onvalueChanged={(event) => {
              if (sectionEditRelationshipData) sectionEditRelationshipData.benefitsValue = event.detail.value;
            }}
          />
          <GbuInputText
            labelHint="TIN Number"
            value={sectionEditRelationshipData?.TINNumberValue}
            label-edge="inside"
            class="oj-choice-direction-row"
            readonly={!editRelationship}
            onvalueChanged={(event) => {
              if (sectionEditRelationshipData) sectionEditRelationshipData.TINNumberValue = event.detail.value;
            }}
          />
        </GbuFormLayout>
      </GbuSectionEdit>
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editRelationship, sectionEditRelationshipData]);

  return (
    <GbuGeneralOverviewPage
      badge={{
        text: 'RAPID UI',
        status: 'info',
      }}
      primaryAction={{
        label: 'Primary',
        disabled: false,
        display: 'on',
      }}
      avatar={{
        initials: 'SE',
      }}
      info={
        <>
          <GbuSectionEdit
            id="sectionEditEmptyState"
            class="empty-state-section-edit"
            sectionTitle="Empty state demo"
            displayOptions={{
              edit: 'on',
            }}
            editMode={editEmptyStateSectionEdit}
            emptyState={{
              display: !editEmptyStateSectionEdit,
              primaryText: sectionEditEmptyStateData?.emptyStatePrimaryText as string,
              secondaryText: sectionEditEmptyStateData?.emptyStateSecondaryText as string,
              primaryActionLabel: sectionEditEmptyStateData?.emptyStatePrimaryActionLabel as string,
            }}
            oneditModeChanged={onEditModeChangeEmptyStateSE}
            onspCancel={onCancelEmptyStateSE}
            onspUpdate={onUpdateEmptyStateSE}
          >
            <GbuFormLayout maxColumns={1} direction="row" colspanWrap="nowrap" label-wrapping="wrap">
              <GbuInputText labelHint="First Name" label-edge="inside" class="oj-choice-direction-row" required />
              <GbuInputText labelHint="Last Name" label-edge="inside" class="oj-choice-direction-row" required />
              <GbuInputNumber labelHint="Phone" label-edge="inside" class="oj-choice-direction-row" required />
            </GbuFormLayout>
          </GbuSectionEdit>
        </>
      }
    >
      <>
        <GbuCButton
          label="Open Modal Drawer"
          startIcon={'oj-ux-ico-menu'}
          onojAction={() => {
            setEventLog(`Opening Modal Drawer \n${eventLog}`);
            setEndOpened(true);
          }}
        />
        {workPreferencesSection}
        {relationshipSection}
        <GbuFormLayout maxColumns={1} direction="row">
          <h4>Event Log</h4>
          <GbuCButton
            label="Reset event log"
            onojAction={() => {
              setEventLog('');
            }}
          />
          <GbuTextArea id="eventLog" value={eventLog} rows={10} />
        </GbuFormLayout>
        <GbuDrawerPopup class="section-edit-drawer-popup" edge="end" modality="modal" close-gesture="none" opened={endOpened} auto-dismiss="none">
          <GbuGeneralDrawer
            drawerTitle="Sections - popup drawer"
            drawerSize="md"
            onspClose={() => {
              setEventLog(`Closing Modal Drawer \n${eventLog}`);
              setEndOpened(false);
            }}
          >
            <GbuSectionEdit
              id="sectionEditModalDrawer"
              sectionTitle="Lorem ipsum"
              displayOptions={{ edit: 'on' }}
              editMode={editModalDrawer}
              oneditModeChanged={onEditModeChangeModalDrawerSE}
              onspCancel={onCancelModalDrawerSE}
              onspUpdate={onUpdateModalDrawerSE}
            >
              <div slot={'messages'}>{sectionEditModalDrawerData?.messagesText}</div>
              <GbuTextArea
                readonly={!editModalDrawer}
                rows={10}
                value={sectionEditModalDrawerData?.textAreaValue}
                onvalueChanged={(event) => {
                  if (sectionEditModalDrawerData) sectionEditModalDrawerData.textAreaValue = event.detail.value;
                }}
              />
            </GbuSectionEdit>
            <GbuSectionEdit sectionTitle="Lorem ipsum" displayOptions={{ edit: 'disabled' }} id="sectionEditDisabled">
              <GbuTextArea
                readonly={true}
                rows={10}
                value={sectionEditModalDrawerData?.textAreaValue}
                onvalueChanged={(event) => {
                  if (sectionEditModalDrawerData) sectionEditModalDrawerData.textAreaValue = event.detail.value;
                }}
              />
            </GbuSectionEdit>
          </GbuGeneralDrawer>
        </GbuDrawerPopup>
      </>
    </GbuGeneralOverviewPage>
  );
};

export default GeneralOverview;
