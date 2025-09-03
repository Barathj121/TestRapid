import { factory, primaryKey, manyOf } from '@mswjs/data';
import { faker } from '@faker-js/faker';
import RESULT_DATA from './resultData.json';
import { mockResponseBody } from './searchFilterHandler.const';
import type { FilterChip } from 'oj-sp/smart-filters/common/interfaces';

export const RESULT_DB = factory({
  searchResult: {
    id: primaryKey(faker.datatype.uuid),
    totalResults: Number,
    count: Number,
    hasMore: Boolean,
    limit: Number,
    offset: Number,
    took: Number,
    items: manyOf('items'),
  },
  items: {
    _id: primaryKey(String),
    _index: String,
    _score: Number,
    _type: String,
    _source: {
      tenant_id: String,
      lastName: String,
      image: String,
      address: String,
      gender: String,
      salary: Number,
      firstName: String,
      dateOfJoining: Date,
      designation: String,
      interests: String,
      age: Number,
      maritalStatus: String,
      email: String,
      status: String,
    },
  },
});

(function initializeDataset() {
  const items = [];
  RESULT_DATA.items.forEach((item) => [...items, RESULT_DB.items.create(item)]);
  RESULT_DB.searchResult.create({ ...mockResponseBody, items, totalResults: items.length });
})();

export const SUGGESTION_ITEMS = [
  {
    id: 1,
    firstName: 'Mauro',
    lastName: 'Cohen',
  },
  {
    id: 2,
    firstName: 'Leonia',
    lastName: 'Diomato',
  },
];
export const RECOMMENDED_FILTERS_WITHOUT_SALARY_AND_SALARY_BIG_NUM: FilterChip[] = [
  {
    filter: 'ageLOV',
    filterLabel: 'Age',
    label: '20 - 50',
    count: 167,
    value: '20 - 50',
  },
  {
    filter: 'designationLOV',
    filterLabel: 'Designation',
    label: 'President',
    count: 179,
    value: 'President',
  },
  {
    filter: 'statusLOV',
    filterLabel: 'Status',
    label: 'Active',
    count: 167,
    value: 'active',
  },
  {
    filter: 'gender',
    filterLabel: 'Gender',
    label: 'Male',
    count: 167,
    value: ['Male'],
  },
  {
    filter: 'dateOfJoining',
    filterLabel: 'Join date',
    label: 'Join date',
    value: {
      gte: '2020-01-01',
      lte: '2023-02-01',
    },
  },
  {
    filter: 'keyword',
    label: 'Keyword - er',
    value: 'er',
    count: 3,
  },
  {
    filter: 'firstName',
    label: 'First Name',
    value: '',
  },
];

export const RECOMMENDED_FILTERS: FilterChip[] = [
  ...RECOMMENDED_FILTERS_WITHOUT_SALARY_AND_SALARY_BIG_NUM,
  {
    filter: 'salary',
    filterLabel: 'Salary',
    label: 'Salary',
    count: 100,
    value: {
      gte: 10000,
      lte: 100000,
    },
  },
  {
    filter: 'salaryBigNum',
    filterLabel: 'Salary',
    label: 'Salary',
    count: 110,
    value: {
      gte: '000000000000000000000000000000000001',
      lte: '100000000000000000000000000000000000',
    },
  },
];

export const RECOMMENDED_FILTERS_WITH_SALARY: FilterChip[] = [
  ...RECOMMENDED_FILTERS_WITHOUT_SALARY_AND_SALARY_BIG_NUM,
  {
    filter: 'salary',
    filterLabel: 'Salary',
    label: 'Salary',
    count: 100,
    value: {
      gte: 10000,
      lte: 100000,
    },
  },
];

export const RECOMMENDED_FILTERS_WITH_SALARY_BIG_NUM: FilterChip[] = [
  ...RECOMMENDED_FILTERS_WITHOUT_SALARY_AND_SALARY_BIG_NUM,
  {
    filter: 'salaryBigNum',
    filterLabel: 'Salary',
    label: 'Salary',
    count: 110,
    value: {
      gte: '000000000000000000000000000000000001',
      lte: '100000000000000000000000000000000000',
    },
  },
];

export const AGGREGATE_STATUS_RESPONSE = {
  items: [
    { filter: 'statusLOV', value: 'active', label: 'Active', count: 165, filterLabel: 'Status' },
    { filter: 'statusLOV', value: 'on-leave', label: 'On-Leave', count: 34, filterLabel: 'Status' },
    { filter: 'statusLOV', value: 'terminated', label: 'Terminated', count: 68, filterLabel: 'Status' },
  ],
  took: 1,
  offset: 0,
  limit: 10,
  hasMore: false,
  totalResults: 3,
  count: 3,
};

export const AGGREGATE_DESIGNATION_RESPONSE = {
  items: [
    { filter: 'designationLOV', value: 'President', label: 'President', count: 6, filterLabel: 'Designation' },
    { filter: 'designationLOV', value: 'CEO', label: 'CEO', count: 2, filterLabel: 'Designation' },
    { filter: 'designationLOV', value: 'Vice President', label: 'Vice President', count: 34, filterLabel: 'Designation' },
  ],
  took: 1,
  offset: 0,
  limit: 10,
  hasMore: false,
  totalResults: 3,
  count: 3,
};

export const AGGREGATE_AGE_RESPONSE = {
  items: [
    { filter: 'ageLOV', value: '- 20', label: '0 - 20', count: 6, filterLabel: '0 - 20' },
    { filter: 'ageLOV', value: '20 - 50', label: '20 - 50', count: 35, filterLabel: '20 - 50' },
    { filter: 'ageLOV', value: '50 -', label: '50 -', count: 34, filterLabel: '50 -' },
  ],
  took: 1,
  offset: 0,
  limit: 10,
  hasMore: false,
  totalResults: 3,
  count: 3,
};

export const AGGREGATE_GENDER_RESPONSE = {
  items: [
    { filter: 'gender', value: 'Male', label: 'Male', count: 51, filterLabel: 'Male' },
    { filter: 'gender', value: 'Female', label: 'Female', count: 52, filterLabel: 'Female' },
  ],
  took: 1,
  offset: 0,
  limit: 10,
  hasMore: false,
  totalResults: 2,
  count: 2,
};

export const AGGREGATE_NO_MATCH_RESPONSE = {
  items: [],
  took: 1,
  offset: 0,
  limit: 10,
  hasMore: false,
  totalResults: 0,
  count: 0,
};
