export const ACTIONS = {
  SET_PANEL_INFO: 'SET_PANEL_INFO',
  SHOW_PANEL_DETAIL: 'SHOW_PANEL_DETAIL',
  SET_EMPLOYEE: 'SET_EMPLOYEE',
  SET_EMPLOYEE_INDEX: 'SET_EMPLOYEE_INDEX',
  SET_EMPLOYEE_NEXT_INDEX: 'SET_EMPLOYEE_NEXT_INDEX',
  SET_EMPLOYEE_PREV_INDEX: 'SET_EMPLOYEE_PREV_INDEX',
  SET_ALL_EMPLOYEE: 'SET_ALL_EMPLOYEE',
};

const panelInfo = {
  title: '',
  label: undefined,
  href: undefined,
  summary: {
    label: undefined,
    value: undefined,
  },
  data: {},
  openDetail: false,
};

const employeeInfo = {
  DisplayName: undefined,
  FirstName: undefined,
  LastName: undefined,
  WorkEmail: undefined,
  Title: undefined,
  KnownAs: undefined,
  PersonId: undefined,
  Index: '1',
};

/**
 * initialState
 *
 * @returns State
 */
export const initialState = {
  panels: {
    organizationInfo: { ...panelInfo, data: { purchases: [] } },
    activityInfo: { ...panelInfo, data: { pendingActivities: [], pinnedActivities: [] } },
    aboutMeInfo: { ...panelInfo, data: { biography: [], experience: [] } },
    experienceInfo: { ...panelInfo, data: {} },
    recommendationInfo: { ...panelInfo, data: { record1: [], record2: [] } },
  },
  employee: employeeInfo,
  employees: [],
  employeeIndex: '1',
  isDataLoaded: false,
};

/**
 * PanelInfo
 */
export type Info<T> = {
  title: string;
  label?: string;
  href?: string;
  summary?: {
    label?: string;
    value?: string;
  };
  data: T;
  openDetail: boolean;
};
/**
 * Employee
 */
export type Employee = {
  DisplayName?: string;
  FirstName?: string;
  LastName?: string;
  WorkEmail?: string;
  Title?: string;
  KnownAs?: string;
  PersonId?: string;
  Index: string;
  ListName?: string;
};

/**
 * Panel
 */
export type Panel<T> = {
  [Property in keyof T]: Info<T[Property]>;
};

/**
 * State
 */
export type State<T> = {
  panels: Panel<T>;
  employee: Employee;
  employees: Employee[];
  employeeIndex: string;
  isDataLoaded: boolean;
};

/**
 * Action
 */
export type Action<T = never> = { type: string; payload?: T; key?: string };

/**
 * Reducer
 *
 * @param state initial statte
 * @param action actions to be dispatched
 * @param action.type type of action
 * @param action.payload payload
 * @returns nextState
 */
export const reducer = <T>(state: State<T>, action: Action<Info<T> | Employee | Employee[] | string | boolean>): State<T> => {
  switch (action.type) {
    case ACTIONS.SET_PANEL_INFO:
      return {
        ...state,
        panels: {
          ...state.panels,
          [action.key as string]: action.payload as Info<T>,
        },
      };
    case ACTIONS.SHOW_PANEL_DETAIL:
      return {
        ...state,
        panels: {
          ...state.panels,
          [action.key as string]: {
            ...state.panels[action.key as string],
            openDetail: action.payload,
          },
        },
      };
    case ACTIONS.SET_EMPLOYEE:
      return {
        ...state,
        employee: action.payload as Employee,
      };
    case ACTIONS.SET_EMPLOYEE_INDEX:
      return {
        ...state,
        employeeIndex: action.payload as string,
      };
    case ACTIONS.SET_EMPLOYEE_NEXT_INDEX:
      return {
        ...state,
        employeeIndex: `${parseInt(state.employee.Index, 10) + 1}`,
      };
    case ACTIONS.SET_EMPLOYEE_PREV_INDEX:
      return {
        ...state,
        employeeIndex: `${parseInt(state.employee.Index, 10) - 1}`,
      };
    case ACTIONS.SET_ALL_EMPLOYEE:
      return {
        ...state,
        employees: action.payload as Employee[],
      };
    default:
      return state;
  }
};

// Action creators
/**
 * Add panel data
 *
 * @param data section data
 * @returns Action
 */
export const setPanelInfo = (data): Action => {
  return {
    type: ACTIONS.SET_PANEL_INFO,
    key: data.key,
    payload: data,
  };
};
/**
 * Show panel detail
 *
 * @param data boolean / visible
 * @returns Action
 */
export const showPanelDetail = (data): Action => {
  return {
    type: ACTIONS.SHOW_PANEL_DETAIL,
    key: data.key,
    payload: data.value,
  };
};
/**
 * Open activity detail
 *
 * @returns Action
 */
export const openActivityDetail = (): Action => {
  return showPanelDetail({
    key: 'activityInfo',
    value: true,
  });
};
/**
 * Close activity detail
 *
 * @returns Action
 */
export const closeActivityDetail = (): Action => {
  return showPanelDetail({
    key: 'activityInfo',
    value: false,
  });
};
/**
 * Open organization detail
 *
 * @returns Action
 */
export const openOrganizationDetail = (): Action => {
  return showPanelDetail({
    key: 'organizationInfo',
    value: true,
  });
};
/**
 * Close organization detail
 *
 * @returns Action
 */
export const closeOrganizationDetail = (): Action => {
  return showPanelDetail({
    key: 'organizationInfo',
    value: false,
  });
};
/**
 * Add Employee data
 *
 * @param data employee data
 * @returns Action
 */
export const setEmployee = (data): Action => {
  return {
    type: ACTIONS.SET_EMPLOYEE,
    payload: data,
  };
};

/**
 * Add All Employee data
 *
 * @param data employee data
 * @returns Action
 */
export const setAllEmployee = (data): Action => {
  return {
    type: ACTIONS.SET_ALL_EMPLOYEE,
    payload: data,
  };
};

/**
 * Add All Employee data
 *
 * @returns Action
 */
export const setNextEmployeeId = (): Action => {
  return {
    type: ACTIONS.SET_EMPLOYEE_NEXT_INDEX,
  };
};

/**
 * Add All Employee data
 *
 * @returns Action
 */
export const setPrevEmployeeId = (): Action => {
  return {
    type: ACTIONS.SET_EMPLOYEE_PREV_INDEX,
  };
};
