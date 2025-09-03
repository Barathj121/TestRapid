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
      dateOfJoining: faker.datatype.datetime,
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

export const RECOMMENDED_FILTERS = [
  {
    filter: 'salary',
    filterLabel: 'Salary',
    label: 'Salary',
    value: {
      gte: 0,
      lte: 100000,
    },
  },
  {
    filter: 'keyword',
    label: 'Keyword - er',
    value: 'er',
    count: 3,
  },
  {
    filter: 'status',
    filterLabel: 'Status',
    label: 'active',
    value: 'active',
    count: 20,
  },
  {
    filter: 'designation',
    filterLabel: 'Designation',
    label: 'Vice President',
    value: ['Vice President'],
    count: 33,
  },
  {
    filter: 'age',
    plugin: 'numberRangeLOV',
    filterLabel: 'age',
    label: '20 - 50',
    count: 10,
    value: '20 - 50',
  },
] as FilterChip[];

export const AGGREGATE_STATUS_RESPONSE = {
  items: [
    { filter: 'status', value: 'active', label: 'Active', count: 123, filterLabel: 'Status' },
    { filter: 'status', value: 'on-leave', label: 'On-Leave', count: 456, filterLabel: 'Status' },
    { filter: 'status', value: 'terminated', label: 'Terminated', count: 12, filterLabel: 'Status' },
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
    { filter: 'designation', value: 'President', label: 'President', count: 1, filterLabel: 'Designation' },
    { filter: 'designation', value: 'CEO', label: 'CEO', count: 2, filterLabel: 'Designation' },
    { filter: 'designation', value: 'Vice President', label: 'Vice President', count: 3, filterLabel: 'Designation' },
  ],
  took: 1,
  offset: 0,
  limit: 10,
  hasMore: false,
  totalResults: 3,
  count: 3,
};
