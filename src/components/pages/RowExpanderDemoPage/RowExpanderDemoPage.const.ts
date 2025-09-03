export const SELECTED_CONTEXT_ITEMS = [
  { value: 'first', label: 'First Page', displayLabel: 'First Item', secondaryText: 'First Description', avatarInitials: 'FI' },
  { value: 'second', label: 'Second Page', displayLabel: 'Second Item', secondaryText: 'Second Description', avatarInitials: 'SE' },
];

export const HEADER_SELECT_CONTEXT_VALUE = SELECTED_CONTEXT_ITEMS[0];

export const data = [
  {
    id: 't1',
    name: 'Task 1',
    resource: 'Larry',
    start: '1/1/2014',
    end: '10/1/2014',
    children: [
      {
        id: 't1:1',
        name: 'Task 1-1',
        resource: 'Larry',
        start: '1/1/2014',
        end: '3/1/2014',
        children: [
          {
            id: 't1:1:1',
            name: 'Task 1-1-1',
            resource: 'Larry',
            start: '1/1/2014',
            end: '2/1/2014',
          },
          {
            id: 't1:1:2',
            name: 'Task 1-1-2',
            resource: 'Larry',
            start: '2/1/2014',
            end: '3/1/2014',
          },
        ],
      },
      {
        id: 't1:2',
        name: 'Task 1-2',
        resource: 'Larry',
        start: '3/1/2014',
        end: '6/1/2014',
        children: [
          {
            id: 't1:2:1',
            name: 'Task 1-2-1',
            resource: 'Larry',
            start: '3/1/2014',
            end: '5/1/2014',
          },
          {
            id: 't1:2:2',
            name: 'Task 1-2-2',
            resource: 'Larry',
            start: '5/1/2014',
            end: '6/1/2014',
          },
        ],
      },
      {
        id: 't1:3',
        name: 'Task 1-3',
        resource: 'Larry',
        start: '6/1/2014',
        end: '8/1/2014',
      },
      {
        id: 't1:4',
        name: 'Task 1-4',
        resource: 'Larry',
        start: '8/1/2014',
        end: '10/1/2014',
      },
    ],
  },
  {
    id: 't2',
    name: 'Task 2',
    resource: 'Larry',
    start: '4/1/2014',
    end: '12/1/2014',
    children: [
      {
        id: 't2:1',
        name: 'Task 2-1',
        resource: 'Larry',
        start: '4/1/2014',
        end: '5/1/2014',
      },
      {
        id: 't2:2',
        name: 'Task 2-2',
        resource: 'Larry',
        start: '5/1/2014',
        end: '8/1/2014',
        children: [
          {
            id: 't2:2:1',
            name: 'Task 2-2-1',
            resource: 'Larry',
            start: '5/1/2014',
            end: '7/1/2014',
          },
          {
            id: 't2:2:2',
            name: 'Task 2-2-2',
            resource: 'Larry',
            start: '7/1/2014',
            end: '8/1/2014',
          },
        ],
      },
      {
        id: 't2:3',
        name: 'Task 2-3',
        resource: 'Larry',
        start: '8/1/2014',
        end: '12/1/2014',
        children: [
          {
            id: 't2:3:1',
            name: 'Task 2-3-1',
            resource: 'Larry',
            start: '8/1/2014',
            end: '11/1/2014',
            children: [
              {
                id: 't2:3:1:1',
                name: 'Task 2-3-1-1',
                resource: 'Larry',
                start: '8/1/2014',
                end: '9/1/2014',
              },
              {
                id: 't2:3:1:2',
                name: 'Task 2-3-1-2',
                resource: 'Larry',
                start: '9/1/2014',
                end: '11/1/2014',
              },
            ],
          },
          {
            id: 't2:3:2',
            name: 'Task 2-3-2',
            resource: 'Larry',
            start: '11/1/2014',
            end: '12/1/2014',
          },
        ],
      },
    ],
  },
  {
    id: 't3',
    name: 'Task 3',
    resource: 'Larry',
    start: '5/1/2014',
    end: '11/1/2014',
    children: [
      {
        id: 't3:1',
        name: 'Task 3-1',
        resource: 'Larry',
        start: '5/1/2014',
        end: '8/1/2014',
        children: [
          {
            id: 't3:1:1',
            name: 'Task 3-1-1',
            resource: 'Larry',
            start: '5/1/2014',
            end: '6/1/2014',
          },
          {
            id: 't3:1:2',
            name: 'Task 3-1-2',
            resource: 'Larry',
            start: '6/1/2014',
            end: '8/1/2014',
          },
        ],
      },
      {
        id: 't3:2',
        name: 'Task 3-2',
        resource: 'Larry',
        start: '8/1/2014',
        end: '11/1/2014',
      },
    ],
  },
  {
    id: 't4',
    name: 'Task 4',
    resource: 'Larry',
    start: '11/1/2014',
    end: '12/1/2014',
  },
];

export const data2 = [
  {
    id: 'm1',
    name: 'Module 1',
    resource: 'Anna',
    start: '2/1/2015',
    end: '11/1/2015',
    children: [
      {
        id: 'm1:1',
        name: 'Module 1-1',
        resource: 'Anna',
        start: '2/1/2015',
        end: '5/1/2015',
        children: [
          {
            id: 'm1:1:1',
            name: 'Module 1-1-1',
            resource: 'Anna',
            start: '2/1/2015',
            end: '3/1/2015',
          },
          {
            id: 'm1:1:2',
            name: 'Module 1-1-2',
            resource: 'Anna',
            start: '3/1/2015',
            end: '5/1/2015',
          },
        ],
      },
      {
        id: 'm1:2',
        name: 'Module 1-2',
        resource: 'Anna',
        start: '5/1/2015',
        end: '9/1/2015',
      },
      {
        id: 'm1:3',
        name: 'Module 1-3',
        resource: 'Anna',
        start: '9/1/2015',
        end: '11/1/2015',
      },
    ],
  },
  {
    id: 'm2',
    name: 'Module 2',
    resource: 'Ben',
    start: '1/15/2015',
    end: '10/15/2015',
    children: [
      {
        id: 'm2:1',
        name: 'Module 2-1',
        resource: 'Ben',
        start: '1/15/2015',
        end: '4/15/2015',
      },
      {
        id: 'm2:2',
        name: 'Module 2-2',
        resource: 'Ben',
        start: '4/15/2015',
        end: '7/15/2015',
        children: [
          {
            id: 'm2:2:1',
            name: 'Module 2-2-1',
            resource: 'Ben',
            start: '4/15/2015',
            end: '6/1/2015',
          },
          {
            id: 'm2:2:2',
            name: 'Module 2-2-2',
            resource: 'Ben',
            start: '6/1/2015',
            end: '7/15/2015',
          },
        ],
      },
      {
        id: 'm2:3',
        name: 'Module 2-3',
        resource: 'Ben',
        start: '7/15/2015',
        end: '10/15/2015',
      },
    ],
  },
  {
    id: 'm3',
    name: 'Module 3',
    resource: 'Clara',
    start: '3/1/2015',
    end: '9/1/2015',
    children: [
      {
        id: 'm3:1',
        name: 'Module 3-1',
        resource: 'Clara',
        start: '3/1/2015',
        end: '6/1/2015',
      },
      {
        id: 'm3:2',
        name: 'Module 3-2',
        resource: 'Clara',
        start: '6/1/2015',
        end: '9/1/2015',
      },
    ],
  },
  {
    id: 'm4',
    name: 'Module 4',
    resource: 'Daniel',
    start: '9/1/2015',
    end: '12/1/2015',
  },
];
