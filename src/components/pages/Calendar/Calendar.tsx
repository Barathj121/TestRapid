import { calendarEvents, getPersonDataById } from './calendar.const';
import type { FunctionalComponent } from 'preact';
import {
  GbuCalendar,
  GbuCreateEditDrawerTemplate,
  GbuFormLayout,
  GbuInputDate,
  GbuInputText,
  GbuInputTime,
  GbuSelectSingle,
  GbuSuspenseFallback,
  GbuSwitch,
  GbuTextArea,
  GbuValidationGroup,
} from '@gbu/rapid-components';
import {
  DirtyDataDialogResponse,
  DrawerComponent,
  useArrayDataProvider,
  useDirtyData,
  useDrawer,
  useMessage,
  usePage,
  usePageHeader,
  useTranslations,
} from '@gbu/rapid-providers';
import { GbuGeneralOverviewPage } from '@gbu/rapid-pages';
import { useState, useEffect, useRef } from 'preact/hooks';
import type { Message, TranslationConfig } from '@gbu/rapid-models';
import type { ojValidationGroup } from 'ojs/ojvalidationgroup';
import { IntlConverterUtils } from 'ojs/ojconverterutils-i18n';
import { validateEndTimeValue, validateEndDateValue, updateCalendarEventsMonth } from './Utils/Utils';
import type { BundleType as CalendarTranslations } from './resources/nls/calendar-i18n';

/**
 * Demo calendar page
 *
 * @returns VNode the rendered page.
 */
export const Calendar: FunctionalComponent = () => {
  const { endOpened, setEndOpened } = useDrawer();
  const [eventAllDay, setEventAllDay] = useState<boolean>(false);
  const [calendarType, setCalendarType] = useState<string>('open_shifts');
  const [eventTitle, setEventTitle] = useState<string>('');
  const [startDate, setStartDate] = useState<string>(new Date().toISOString());
  const [startTime, setStartTime] = useState<string>(IntlConverterUtils.dateToLocalIso(new Date()));
  const [endDate, setEndDate] = useState<string>(new Date().toISOString());
  const [endTime, setEndTime] = useState<string>(IntlConverterUtils.dateToLocalIso(new Date()));
  const [notes, setNotes] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<Message[]>([]);
  const { setIsDirtyDataDialogOpen, response, setResponse } = useDirtyData();
  const validationGroupRef = useRef<ojValidationGroup>(null);
  const translationConfig: TranslationConfig<CalendarTranslations> = {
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
    fetchLanguageTranslations: (lang: 'en-us' | 'es-MX') => import(`./resources/nls/${lang}/calendar-i18n`),

    /**
     * function containing dynamic import for root translation file
     *
     * @returns root translations
     */
    fetchRootTranslations: () => import('./resources/nls/calendar-i18n'),
  };
  const { translations, loading } = useTranslations<CalendarTranslations>(translationConfig);

  useMessage({
    messages: toastMessage,
    setMessages: setToastMessage,
  });

  usePage({
    id: 'calendar',
    layout: 'fixedWidth',
  });

  usePageHeader({
    pageTitle: 'Calendar',
    pageSubtitle: 'Demo page for calendar',
    showHeader: false,
  });

  const dataKeyValue = { keyAttributes: 'value' };
  const calendarTypeData = [
    { value: 'pto', label: 'PTO' },
    { value: 'unavailable_shifts', label: 'Unavailable Shifts' },
    { value: 'open_shifts', label: 'Open Shifts' },
    { value: 'registered_shifts', label: 'Registered Shifts' },
  ];
  const calendarTypeDataProvider = useArrayDataProvider(calendarTypeData, dataKeyValue);
  const data: Message[] = toastMessage.slice();

  useEffect(() => {
    // Switch cases for Dialog Discard or Cancel button events
    switch (response) {
      case DirtyDataDialogResponse.Discard:
        setEndOpened(false);
        // Resetting the state variables to default values
        resetNewEventFormStateVariables();
        setResponse(DirtyDataDialogResponse.None);
        break;
      case DirtyDataDialogResponse.Cancel:
        setEndOpened(true);
        setResponse(DirtyDataDialogResponse.None);
        break;
    }
  }, [response, setEndOpened, setResponse]);

  /**
   * Handle Create Action on Drawer Create New Event
   */
  const onCreateNewEvent = (): void => {
    // Pushing the new event to CalendarEvents
    const ID = calendarEvents.length + 1;
    calendarEvents.push({
      id: `${ID}`,
      start: `${startDate}`,
      end: `${endDate}`,
      eventTitle: `${eventTitle}`,
      calendarProvider: `${calendarType}`,
      allDay: eventAllDay,
      metaText: 'Assigned',
      icon: 'oj-ux-ico-calendar-remove',
      tertiaryText: notes,
      iconLabel: 'Icon label',
    });
    setEndOpened(false);
    // Resetting the state variables to default values
    resetNewEventFormStateVariables();
    // Displaying a toast message
    data.push({
      id: 'Primary Action',
      severity: 'confirmation',
      summary: translations.eventCreatedMessage(),
      autoTimeout: 5000,
    });
    setToastMessage(data);
  };

  /**
   * Set startDate, startTime, endDate, and endTime according to the event.
   * Because there are 2 types of event.
   * 1. Triggered when clicking on + button to create a new event
   * 2. Triggered when clicking on a Day on Calender to create a new event
   *
   * @param event Event
   */
  const setStartEndTime = (event): void => {
    const clickedDate = new Date(event.detail.startTime.split('T')[0]);
    clickedDate.setDate(new Date(clickedDate).getDate() + 1);
    if (event.detail.endTime !== null) {
      setEventAllDay(true);
      setStartDate(clickedDate.toISOString());
      setEndDate(clickedDate.toISOString());
      setStartTime(IntlConverterUtils.dateToLocalIso(new Date(clickedDate)));
      setEndTime(IntlConverterUtils.dateToLocalIso(new Date(clickedDate)));
    } else {
      resetNewEventFormStateVariables();
    }
  };

  /**
   * Resetting state variables
   */
  const resetNewEventFormStateVariables = (): void => {
    setEventAllDay(false);
    setCalendarType('open_shifts');
    setEventTitle('');
    setStartDate(new Date().toISOString());
    setStartTime(IntlConverterUtils.dateToLocalIso(new Date()));
    setEndDate(new Date().toISOString());
    setEndTime(IntlConverterUtils.dateToLocalIso(new Date()));
    setNotes('');
  };

  return !loading ? (
    <GbuGeneralOverviewPage displayOptions={{ responsivePadding: 'on' }}>
      <GbuCalendar
        displayOptions={{ eventDetailMode: 'on', monthView: 'on', weekView: 'on', dayView: 'on', listView: 'on', createEvent: 'on' }}
        slot="main"
        visibleCalendars={['registered_shifts', 'holiday', 'unavailable_shifts', 'open_shifts']}
        calendarEvents={updateCalendarEventsMonth(calendarEvents)}
        calendarProviders={[
          { displayName: 'PTO', color: 'sienna', name: 'pto' },
          { displayName: 'Registered Shifts', color: 'blue', name: 'registered_shifts' },
          { displayName: 'Open Shifts', color: 'pine', name: 'open_shifts' },
          { displayName: 'US Holidays', color: 'plum', name: 'holiday' },
          { displayName: 'Unavailable Shifts', color: 'rose', name: 'unavailable_shifts' },
        ]}
        onspCalendarEventCreate={(event) => {
          setStartEndTime(event);
          setEndOpened(true);
        }}
      >
        <template
          slot="eventDetailTemplate"
          render={(data) => {
            const personInfo = getPersonDataById(data.id);
            return (
              <GbuFormLayout maxColumns={1} direction="row" colspanWrap="nowrap" label-wrapping="wrap" readonly={true}>
                <GbuInputText labelHint="Shift Time" readonly={true} value={personInfo?.StartDateTime} />
                <GbuInputText labelHint="Shift Type" readonly={true} value={personInfo?.ShiftType} />
                <GbuInputText
                  labelHint="Total Duration"
                  readonly={true}
                  value={(new Date(personInfo?.EndDateTime ?? '').getTime() - new Date(personInfo?.StartDateTime ?? '').getTime()) / 3600}
                />
              </GbuFormLayout>
            );
          }}
        />
      </GbuCalendar>
      <DrawerComponent position="end" display="overlay" open={endOpened}>
        <GbuCreateEditDrawerTemplate
          drawerTitle="New event"
          drawerSize="sm"
          primaryAction={{
            label: 'Create',
            display: 'on',
          }}
          onspCancel={() => setIsDirtyDataDialogOpen(true)}
          onspPrimaryAction={() => {
            if (validationGroupRef.current && validationGroupRef.current.valid === 'valid') {
              onCreateNewEvent();
            } else {
              validationGroupRef.current?.showMessages();
              validationGroupRef.current?.focusOn('@firstInvalidShown');
            }
          }}
        >
          <GbuValidationGroup ref={validationGroupRef}>
            <GbuFormLayout columns={1}>
              <GbuSelectSingle
                labelHint="Calendar"
                value={calendarType}
                data={calendarTypeDataProvider}
                label-edge="inside"
                class="oj-choice-direction-row oj-sm-margin-4x-bottom"
                readonly={false}
                required={true}
                onvalueChanged={(event) => setCalendarType(event.detail.value)}
              />
              <GbuInputText
                labelHint="Event Name"
                value={eventTitle}
                label-edge="inside"
                class="oj-choice-direction-row oj-sm-margin-4x-bottom"
                required={true}
                onvalueChanged={(event) => setEventTitle(event.detail.value)}
              />
              <GbuSwitch
                labelHint="All day"
                value={eventAllDay}
                class="oj-sm-margin-4x-bottom"
                onvalueChanged={(event) => setEventAllDay(event.detail.value)}
              />
              <div class="oj-flex oj-sm-margin-4x-bottom">
                <div class="oj-flex-item oj-sm-only-12 oj-md-6 oj-md-padding-3x-end">
                  <GbuInputDate
                    id="newEventStartDate"
                    labelHint="Start Date"
                    labelEdge="inside"
                    value={startDate}
                    onvalueChanged={(event) => {
                      validateEndDateValue(endDate, event.detail.value, translations.startDateErrorMessage());
                      setStartDate(event.detail.value);
                    }}
                  />
                </div>
                {!eventAllDay && (
                  <div class="oj-flex-item oj-sm-only-12 oj-md-6">
                    <GbuInputTime
                      id="newEventStartTime"
                      labelEdge="inside"
                      labelHint="Start Time"
                      value={startTime}
                      onvalueChanged={(event) => {
                        setStartTime(event.detail.value);
                      }}
                    />
                  </div>
                )}
              </div>
              <div class="oj-flex oj-sm-margin-4x-bottom">
                <div class="oj-flex-item oj-sm-only-12 oj-md-6 oj-md-padding-3x-end">
                  <GbuInputDate
                    labelHint="End Date"
                    labelEdge="inside"
                    value={endDate}
                    onvalueChanged={(event) => {
                      validateEndDateValue(event.detail.value, startDate, translations.startDateErrorMessage());
                      setEndDate(event.detail.value);
                    }}
                  />
                </div>
                {!eventAllDay && (
                  <div class="oj-flex-item oj-sm-only-12 oj-md-6">
                    <GbuInputTime
                      labelEdge="inside"
                      labelHint="End Time"
                      required={true}
                      value={endTime}
                      onvalueChanged={(event) => {
                        validateEndTimeValue(event.detail.value, endDate, startTime, translations.startTimeErrorMessage());
                        setEndTime(event.detail.value);
                      }}
                    />
                  </div>
                )}
              </div>
              <GbuTextArea labelEdge="inside" labelHint="Notes" rows={5} value={notes} onvalueChanged={(event) => setNotes(event.detail.value)} />
            </GbuFormLayout>
          </GbuValidationGroup>
        </GbuCreateEditDrawerTemplate>
      </DrawerComponent>
    </GbuGeneralOverviewPage>
  ) : (
    <GbuSuspenseFallback />
  );
};

export default Calendar;
