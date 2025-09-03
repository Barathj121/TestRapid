import type { InputTimeElement, InputDateElement, ojInputDateSettableProperties } from 'ojs/ojdatetimepicker';
import type { CalendarEvent } from 'oj-sp/calendar/calendar-types';

/**
 * Validating EndTime value
 *
 * @param endTimeValue endTime value
 * @param endDate endDate
 * @param startTime startTime
 * @param errorMessage errorMessage
 */
export const validateEndTimeValue = (endTimeValue, endDate, startTime, errorMessage): void => {
  const endDateTime = endDate.split('T')[0] + endTimeValue.split('+')[0];
  const startTimeField = document.getElementById('newEventStartTime') as InputTimeElement;
  if (new Date(startTime) > new Date(endDateTime)) {
    startTimeField.messagesCustom = [
      {
        summary: 'Error',
        detail: errorMessage,
        severity: 'error',
      },
    ];
  }
};

/**
 * Validate EndDate
 *
 * @param endDate EndDate from event
 * @param startDate StartDate
 * @param errorMessage errorMessage
 */
export const validateEndDateValue = (endDate, startDate, errorMessage): void => {
  const startDateField = document.getElementById('newEventStartDate') as InputDateElement<ojInputDateSettableProperties>;
  if (new Date(startDate) > new Date(endDate)) {
    startDateField.messagesCustom = [
      {
        summary: 'Error',
        detail: errorMessage,
        severity: 'error',
      },
    ];
  }
};

/**
 * Update CalendarEvents test data to Current Month
 *
 * @param calendarEvents Calendar Events
 * @returns Calendar Events
 */
export const updateCalendarEventsMonth = (calendarEvents: CalendarEvent[]): CalendarEvent[] => {
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  for (const calendarEvent of calendarEvents) {
    // Updating Start Date Month to Current Month
    const currentMonthStartDate = new Date(calendarEvent.start);
    currentMonthStartDate.setMonth(currentMonth);
    currentMonthStartDate.setFullYear(currentYear);
    calendarEvent.start = currentMonthStartDate.toISOString();

    // Updating End Date Month to Current Month
    const currentMonthEndDate = new Date(calendarEvent.end);
    currentMonthEndDate.setMonth(currentMonth);
    currentMonthEndDate.setFullYear(currentYear);
    calendarEvent.end = currentMonthEndDate.toISOString();
  }
  return calendarEvents;
};
