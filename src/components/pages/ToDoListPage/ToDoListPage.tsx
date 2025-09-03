import type { FunctionalComponent } from 'preact';
import { usePage, usePageHeader, useMutableArrayDataProvider } from '@gbu/rapid-providers';
import { GbuToDoListPage } from '@gbu/rapid-pages';
import { GbuFormLayout, GbuCRadioset, GbuCCheckboxset, GbuCompletionPanel } from '@gbu/rapid-components';
import { useState, useEffect } from 'preact/hooks';
import { Status, type Data, ButtonDisplay, ActionsAfterCompleteType } from 'oj-sp/to-do-list-page/utils/interfaces';

/**
 *  Example smart search page for RAPID applications.
 *
 *  @returns JSX for the home page.
 */
export const ToDoListPage: FunctionalComponent = () => {
  usePageHeader({
    showHeader: false,
    pageTitle: 'To Do List Page',
  });

  usePage({
    id: 'to-do-list-page',
    layout: 'edgeToEdge',
  });

  const data: Data[] = [
    {
      id: 'task1',
      title: 'Update your skills',
      dueDate: '09/11/2024',
      completionDate: '09/13/2024',
      status: Status.NOTSTARTED,
      cancelAction: true,
      saveAction: ButtonDisplay.ON,
      actionsAfterComplete: ActionsAfterCompleteType.REOPEN,
      required: true,
      primaryAction: {
        label: 'Mark as Complete',
        display: ButtonDisplay.ON,
      },
      secondaryActions: [
        {
          id: '1',
          label: 'Secondary Action 1',
          display: ButtonDisplay.ON,
        },
        {
          id: '2',
          label: 'Secondary Action 2',
          display: ButtonDisplay.DISABLED,
        },
        {
          id: '4',
          label: 'Secondary Action 4',
          display: ButtonDisplay.DISABLED,
        },
        {
          id: '5',
          label: 'Secondary Action 5',
          display: ButtonDisplay.ON,
        },
        {
          id: '7',
          label: 'Secondary Action 7',
          display: ButtonDisplay.ON,
        },
        {
          id: '9',
          label: 'Secondary Action 9',
          display: ButtonDisplay.ON,
        },
        {
          id: '11',
          label: 'Secondary Action 11',
          display: ButtonDisplay.ON,
        },
        {
          id: '12',
          label: 'Secondary Action 12',
          display: ButtonDisplay.DISABLED,
        },
        {
          id: '13',
          label: 'Secondary Action 13',
          display: ButtonDisplay.ON,
        },
        {
          id: '14',
          label: 'Secondary Action 14',
          display: ButtonDisplay.DISABLED,
        },
        {
          id: '6',
          label: 'Secondary Action 6',
          display: ButtonDisplay.ON,
        },
        {
          id: '8',
          label: 'Secondary Action 8',
          display: ButtonDisplay.DISABLED,
        },
        {
          id: '10',
          label: 'Secondary Action 10',
          display: ButtonDisplay.DISABLED,
        },
      ],
    },
    {
      id: 'task2',
      title: 'Add your career statement',
      dueDate: '04/15/2024',
      completionDate: '04/19/2024',
      status: Status.INPROGRESS,
      saveAction: ButtonDisplay.OFF,
      cancelAction: true,
      actionsAfterComplete: ActionsAfterCompleteType.CUSTOM,
      primaryAction: {
        label: 'Mark as Done',
        display: ButtonDisplay.ON,
      },
      secondaryActions: [
        {
          id: '1',
          label: 'Secondary Action 1',
          display: ButtonDisplay.ON,
        },
        {
          id: '2',
          label: 'Secondary Action 2',
          display: ButtonDisplay.DISABLED,
        },
      ],
    },
    {
      id: 'task3',
      title: 'Get feedback from your mentor',
      dueDate: '07/01/2024',
      completionDate: '07/21/2024',
      status: Status.OVERDUE,
      saveAction: ButtonDisplay.DISABLED,
      actionsAfterComplete: ActionsAfterCompleteType.NONE,
      required: true,
      primaryAction: {
        label: 'Complete',
        display: ButtonDisplay.ON,
      },
      secondaryActions: [
        {
          id: '2',
          label: 'Secondary Action 2',
          display: ButtonDisplay.DISABLED,
        },
      ],
    },
    {
      id: 'task4',
      title: 'Explore opportunities',
      dueDate: '02/11/2024',
      completionDate: '09/13/2024',
      cancelAction: true,
      saveAction: ButtonDisplay.DISABLED,
      primaryAction: {
        label: 'Submit',
        display: ButtonDisplay.ON,
      },
      secondaryActions: [
        {
          id: '1',
          label: 'Secondary Action 1',
          display: ButtonDisplay.ON,
        },
        {
          id: '2',
          label: 'Secondary Action 2',
          display: ButtonDisplay.DISABLED,
        },
      ],
    },
    {
      id: 'task5',
      title: 'Travel Abroad',
      dueDate: '07/01/2024',
      prerequisiteTasks: ['task4'],
      completionDate: '07/21/2024',
      status: Status.UNAVAILABLE,
      cancelAction: true,
      saveAction: ButtonDisplay.DISABLED,
      actionsAfterComplete: ActionsAfterCompleteType.CUSTOM,
      primaryAction: {
        label: 'Submit',
        display: ButtonDisplay.ON,
      },
      secondaryActions: [
        {
          id: '1',
          label: 'Secondary Action 1',
          display: ButtonDisplay.ON,
        },
      ],
    },
    {
      id: 'task6',
      title:
        'Recommended learning with long text. Cras id eros scelerisque, gravida mi vel, eleifend mi. In rutrum metus libero, eu imperdiet neque consectetur nec. Integer leo massa, cursus et tempor ut, volutpat in libero. Nulla facilisi. Nullam consectetur tempor condimentum. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Fusce tristique magna odio, porttitor suscipit sapien tincidunt in.',
      dueDate: '02/11/2024',
      completionDate: '02/21/2024',
      status: Status.OVERDUE,
      saveAction: ButtonDisplay.OFF,
      actionsAfterComplete: ActionsAfterCompleteType.CUSTOM,
      primaryAction: {
        label: 'Submit',
        display: ButtonDisplay.ON,
      },
      secondaryActions: [
        {
          id: '1',
          label: 'Secondary Action 1',
          display: ButtonDisplay.ON,
        },
      ],
    },
    {
      id: 'task7',
      title: 'Expand your network',
      dueDate: '05/11/2024',
      completionDate: '05/21/2024',
      status: Status.NOTSTARTED,
      saveAction: ButtonDisplay.OFF,
      actionsAfterComplete: ActionsAfterCompleteType.CUSTOM,
      primaryAction: {
        label: 'Submit',
        display: ButtonDisplay.ON,
      },
      secondaryActions: [
        {
          id: '1',
          label: 'Secondary Action 1',
          display: ButtonDisplay.OFF,
        },
      ],
    },
    {
      id: 'task8',
      title: 'Complete survey',
      dueDate: '07/11/2024',
      required: true,
      status: Status.UNAVAILABLE,
      saveAction: ButtonDisplay.DISABLED,
      cancelAction: true,
      prerequisiteTasks: ['task3', 'task4', 'task7'],
      primaryAction: {
        label: 'Submit',
        display: ButtonDisplay.ON,
      },
      secondaryActions: [
        {
          id: '1',
          label: 'Secondary Action 1',
          display: ButtonDisplay.ON,
        },
        {
          id: '2',
          label: 'Secondary Action 2',
          display: ButtonDisplay.DISABLED,
        },
      ],
    },
  ];
  const [dataState, setDataState] = useState(data);
  const dataProvider = useMutableArrayDataProvider<Data>(data);

  const [currentItem, setCurrentItem] = useState<string>('task1');

  useEffect(() => {
    dataProvider.data = [...dataState];
  }, [dataProvider, dataState]);

  return (
    <GbuToDoListPage
      avatar={{ initials: 'AK', src: '' }}
      displayOptions={{
        progressTracker: 'all',
        completionStatus: 'on',
        // change skipForNow to 'on' after Spectra 26A/26.01 uptake - ALPS-9768
        skipForNow: 'off',
      }}
      currentItem={currentItem}
      data={dataProvider}
      completionStep={
        <GbuCompletionPanel
          panelTitle="You’ve completed all your tasks"
          panelSubtitle="Congratulations on completing your Grow Your Career journey! We invite you to take a brief survey about your experience. Alternatively, you can head over to your tasks platform to tackle any remaining tasks.
"
          primaryActionLabel="Stary Survey"
          navigationActionLabel="Go to My Journeys"
        />
      }
      onspPrimaryAction={(event: CustomEvent) => {
        setDataState((prevDataState) => {
          let updatedDataState = prevDataState.map((item) => {
            if (item.id === event.detail.itemId) {
              return { ...item, status: Status.COMPLETED };
            }
            if (event.detail.itemId === 'task4' && item.id === 'task5') {
              return { ...item, status: Status.NOTSTARTED };
            }
            return item;
          });

          const task3 = updatedDataState.find((i) => i.id === 'task3');
          const task4 = updatedDataState.find((i) => i.id === 'task4');
          const task7 = updatedDataState.find((i) => i.id === 'task7');
          const task8 = updatedDataState.find((i) => i.id === 'task8');

          if (
            task3 &&
            task3.status === Status.COMPLETED &&
            task4 &&
            task4.status === Status.COMPLETED &&
            task7 &&
            task7.status === Status.COMPLETED &&
            task8 &&
            task8.status === Status.UNAVAILABLE
          ) {
            updatedDataState = updatedDataState.map((item) => {
              if (item.id === 'task8') {
                return { ...item, status: Status.NOTSTARTED };
              }
              return item;
            });
          }
          return updatedDataState;
        });
      }}
      onspBeforeListNavigate={(event: CustomEvent) => {
        setCurrentItem(String(event.detail.nextItem));
      }}
      onspReopenAction={(event: CustomEvent) => {
        setDataState((prevDataState) => {
          return prevDataState.map((item) => {
            if (item.id === event.detail.itemId) {
              return { ...item, status: Status.NOTSTARTED };
            }
            return item;
          });
        });
      }}
    >
      <div>
        {currentItem === 'task1' && (
          <div>
            <div class="oj-flex oj-lg-flex-wrap-nowrap oj-md-flex-wrap">
              <div class="oj-flex-item oj-sm-padding-6x-end oj-lg-width-1/2">
                <div id="form-container">
                  <p class="oj-line-clamp-3">
                    Maintaining up-to-date skills is essential for positioning yourself for growth opportunities, such as new projects, challenging
                    assignments, or career advancements. Explore and acquire new skills while also refining the ones you already possess.
                  </p>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut ultricies eros feugiat, tristique magna eu, pulvinar magna. Mauris
                    lacinia dolor eu egestas blandit. Etiam nec leo fermentum nisi luctus blandit sed non magna. Nullam egestas ac ex in rutrum.
                    Integer ut sodales massa. Proin pharetra sed nulla ac sagittis. Duis finibus interdum urna. Nulla ullamcorper est nec tristique
                    ultrices. Mauris tempor purus massa, ut vestibulum ipsum laoreet ut. In a vehicula enim, vitae tincidunt orci.{' '}
                  </p>
                  <p>
                    Donec nec turpis at mi euismod sollicitudin euismod et sem. In vehicula risus felis, at gravida nulla euismod id. Nunc eleifend
                    tellus ex, nec venenatis metus lobortis vitae. Phasellus at ornare nisl, sit amet ultrices nibh. Phasellus eget varius libero,
                    imperdiet posuere ligula. Nulla efficitur pulvinar dui, quis semper orci viverra ut. Nam vel feugiat metus, ac convallis dolor.
                  </p>
                  <p>
                    Sed ac aliquam mauris. Donec quis bibendum libero. Maecenas sed diam id velit aliquam efficitur. Phasellus pharetra sodales est,
                    vel malesuada sem blandit a. In ut fringilla turpis. Duis hendrerit, orci vel congue pellentesque, mauris nunc lacinia elit,
                    bibendum congue ante felis quis massa. Mauris id urna euismod mi commodo egestas. Etiam ac lobortis urna. Pellentesque convallis
                    vel velit eu ullamcorper. Duis non felis vel ex faucibus euismod. Cras non sollicitudin sem. Sed risus dui, ultricies non est
                    eget, condimentum malesuada turpis. Proin a mattis lacus. Praesent lacinia justo non eleifend pellentesque.{' '}
                  </p>
                  <p>
                    Cras id eros scelerisque, gravida mi vel, eleifend mi. In rutrum metus libero, eu imperdiet neque consectetur nec. Integer leo
                    massa, cursus et tempor ut, volutpat in libero. Nulla facilisi. Nullam consectetur tempor condimentum. Orci varius natoque
                    penatibus et magnis dis parturient montes, nascetur ridiculus mus. Fusce tristique magna odio, porttitor suscipit sapien tincidunt
                    in.
                  </p>
                  <p>
                    Vestibulum sed venenatis urna, vitae varius justo. Duis enim turpis, tincidunt non ultricies hendrerit, malesuada eu tellus.
                    Aenean luctus dui at dolor vestibulum, laoreet commodo augue semper. Integer a tortor et orci tempor tempor non non orci.
                    Vestibulum molestie enim magna, id faucibus metus egestas non. Etiam quis bibendum elit. Proin pulvinar lacus cursus mi fermentum,
                    ut pretium lectus elementum. Pellentesque odio lectus, bibendum id magna non, tempus ullamcorper dui. Nullam id molestie elit.
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus vel nisi justo. Fusce pretium dui vel tortor egestas, vel
                    ullamcorper lorem consequat.
                  </p>
                  <ul>
                    <li> Donec eget enim id lacus eleifend rutrum.</li>
                    <li> Phasellus scelerisque augue quis condimentum tristique.</li>
                    <li> Nullam molestie tortor non placerat blandit.</li>
                    <li> Donec lobortis leo sit amet suscipit condimentum.</li>
                    <li> Donec eget enim id lacus eleifend rutrum.</li>
                    <li> Phasellus scelerisque augue quis condimentum tristique.</li>
                    <li> Nullam molestie tortor non placerat blandit.</li>
                    <li> Donec lobortis leo sit amet suscipit condimentum.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentItem === 'task2' && (
          <div>
            <div>
              <p class="oj-line-clamp-3"> Secondary text for task 2 </p>
              <ul>
                <li> Donec eget enim id lacus eleifend rutrum.</li>
                <li> Phasellus scelerisque augue quis condimentum tristique.</li>
                <li> Nullam molestie tortor non placerat blandit.</li>
                <li> Donec lobortis leo sit amet suscipit condimentum.</li>
                <li> Donec eget enim id lacus eleifend rutrum.</li>
                <li> Phasellus scelerisque augue quis condimentum tristique.</li>
                <li> Nullam molestie tortor non placerat blandit.</li>
                <li> Donec lobortis leo sit amet suscipit condimentum.</li>
              </ul>
              <GbuFormLayout maxColumns={4} direction="row">
                <GbuCRadioset
                  labelHint="Value"
                  options={[
                    { value: 'None', label: 'None' },
                    { value: 'Short', label: 'Short' },
                    { value: 'Long', label: 'Long' },
                  ]}
                />
                <GbuCCheckboxset
                  labelHint="User Assistance"
                  options={[
                    { value: 'Placeholder', label: 'Placeholder' },
                    { value: 'Required', label: 'Required' },
                    { value: 'help-hints.definition', label: 'help-hints.definition' },
                    { value: 'help-hints.source', label: 'help-hints.source' },
                    { value: 'help.instruction', label: 'help.instruction' },
                  ]}
                />
                <GbuCCheckboxset
                  labelHint="Messages"
                  options={[
                    { value: 'Error', label: 'Error' },
                    { value: 'Warning', label: 'Warning' },
                    { value: 'Info', label: 'Info' },
                    { value: 'Confirmation', label: 'Confirmation' },
                  ]}
                />
                <GbuCRadioset
                  labelHint="Show long labels"
                  options={[
                    { value: 'Yes, with wrapping', label: 'Yes, with wrapping' },
                    { value: 'Yes, with truncation', label: 'Yes, with truncation' },
                    { value: 'No', label: 'No' },
                  ]}
                />
                <GbuCRadioset
                  labelHint="State"
                  options={[
                    { value: 'Enabled', label: 'Enabled' },
                    { value: 'Disabled', label: 'Disabled' },
                  ]}
                />
              </GbuFormLayout>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut ultricies eros feugiat, tristique magna eu, pulvinar magna. Mauris lacinia
                dolor eu egestas blandit. Etiam nec leo fermentum nisi luctus blandit sed non magna. Nullam egestas ac ex in rutrum. Integer ut
                sodales massa. Proin pharetra sed nulla ac sagittis. Duis finibus interdum urna. Nulla ullamcorper est nec tristique ultrices. Mauris
                tempor purus massa, ut vestibulum ipsum laoreet ut. In a vehicula enim, vitae tincidunt orci.{' '}
              </p>
              <p>
                {' '}
                Donec nec turpis at mi euismod sollicitudin euismod et sem. In vehicula risus felis, at gravida nulla euismod id. Nunc eleifend tellus
                ex, nec venenatis metus lobortis vitae. Phasellus at ornare nisl, sit amet ultrices nibh. Phasellus eget varius libero, imperdiet
                posuere ligula. Nulla efficitur pulvinar dui, quis semper orci viverra ut. Nam vel feugiat metus, ac convallis dolor.{' '}
              </p>
              <p>
                {' '}
                Sed ac aliquam mauris. Donec quis bibendum libero. Maecenas sed diam id velit aliquam efficitur. Phasellus pharetra sodales est, vel
                malesuada sem blandit a. In ut fringilla turpis. Duis hendrerit, orci vel congue pellentesque, mauris nunc lacinia elit, bibendum
                congue ante felis quis massa. Mauris id urna euismod mi commodo egestas. Etiam ac lobortis urna. Pellentesque convallis vel velit eu
                ullamcorper. Duis non felis vel ex faucibus euismod. Cras non sollicitudin sem. Sed risus dui, ultricies non est eget, condimentum
                malesuada turpis. Proin a mattis lacus. Praesent lacinia justo non eleifend pellentesque.{' '}
              </p>
              <p>
                {' '}
                Cras id eros scelerisque, gravida mi vel, eleifend mi. In rutrum metus libero, eu imperdiet neque consectetur nec. Integer leo massa,
                cursus et tempor ut, volutpat in libero. Nulla facilisi. Nullam consectetur tempor condimentum. Orci varius natoque penatibus et
                magnis dis parturient montes, nascetur ridiculus mus. Fusce tristique magna odio, porttitor suscipit sapien tincidunt in.{' '}
              </p>
              <p>
                {' '}
                Vestibulum sed venenatis urna, vitae varius justo. Duis enim turpis, tincidunt non ultricies hendrerit, malesuada eu tellus. Aenean
                luctus dui at dolor vestibulum, laoreet commodo augue semper. Integer a tortor et orci tempor tempor non non orci. Vestibulum molestie
                enim magna, id faucibus metus egestas non. Etiam quis bibendum elit. Proin pulvinar lacus cursus mi fermentum, ut pretium lectus
                elementum. Pellentesque odio lectus, bibendum id magna non, tempus ullamcorper dui. Nullam id molestie elit. Lorem ipsum dolor sit
                amet, consectetur adipiscing elit. Phasellus vel nisi justo. Fusce pretium dui vel tortor egestas, vel ullamcorper lorem
                consequat.{' '}
              </p>
            </div>
          </div>
        )}

        {currentItem === 'task3' && (
          <div>
            <div>
              <p class="oj-line-clamp-3"> Secondary text for task 4 </p>
              <ul>
                <li> Donec eget enim id lacus eleifend rutrum.</li>
                <li> Phasellus scelerisque augue quis condimentum tristique.</li>
                <li> Nullam molestie tortor non placerat blandit.</li>
                <li> Donec lobortis leo sit amet suscipit condimentum.</li>
                <li> Donec eget enim id lacus eleifend rutrum.</li>
                <li> Phasellus scelerisque augue quis condimentum tristique.</li>
                <li> Nullam molestie tortor non placerat blandit.</li>
                <li> Donec lobortis leo sit amet suscipit condimentum.</li>
              </ul>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut ultricies eros feugiat, tristique magna eu, pulvinar magna. Mauris lacinia
                dolor eu egestas blandit. Etiam nec leo fermentum nisi luctus blandit sed non magna. Nullam egestas ac ex in rutrum. Integer ut
                sodales massa. Proin pharetra sed nulla ac sagittis. Duis finibus interdum urna. Nulla ullamcorper est nec tristique ultrices. Mauris
                tempor purus massa, ut vestibulum ipsum laoreet ut. In a vehicula enim, vitae tincidunt orci.{' '}
              </p>
              <p>
                {' '}
                Donec nec turpis at mi euismod sollicitudin euismod et sem. In vehicula risus felis, at gravida nulla euismod id. Nunc eleifend tellus
                ex, nec venenatis metus lobortis vitae. Phasellus at ornare nisl, sit amet ultrices nibh. Phasellus eget varius libero, imperdiet
                posuere ligula. Nulla efficitur pulvinar dui, quis semper orci viverra ut. Nam vel feugiat metus, ac convallis dolor.{' '}
              </p>
              <p>
                {' '}
                Sed ac aliquam mauris. Donec quis bibendum libero. Maecenas sed diam id velit aliquam efficitur. Phasellus pharetra sodales est, vel
                malesuada sem blandit a. In ut fringilla turpis. Duis hendrerit, orci vel congue pellentesque, mauris nunc lacinia elit, bibendum
                congue ante felis quis massa. Mauris id urna euismod mi commodo egestas. Etiam ac lobortis urna. Pellentesque convallis vel velit eu
                ullamcorper. Duis non felis vel ex faucibus euismod. Cras non sollicitudin sem. Sed risus dui, ultricies non est eget, condimentum
                malesuada turpis. Proin a mattis lacus. Praesent lacinia justo non eleifend pellentesque.{' '}
              </p>
              <p>
                {' '}
                Cras id eros scelerisque, gravida mi vel, eleifend mi. In rutrum metus libero, eu imperdiet neque consectetur nec. Integer leo massa,
                cursus et tempor ut, volutpat in libero. Nulla facilisi. Nullam consectetur tempor condimentum. Orci varius natoque penatibus et
                magnis dis parturient montes, nascetur ridiculus mus. Fusce tristique magna odio, porttitor suscipit sapien tincidunt in.{' '}
              </p>
              <p>
                {' '}
                Vestibulum sed venenatis urna, vitae varius justo. Duis enim turpis, tincidunt non ultricies hendrerit, malesuada eu tellus. Aenean
                luctus dui at dolor vestibulum, laoreet commodo augue semper. Integer a tortor et orci tempor tempor non non orci. Vestibulum molestie
                enim magna, id faucibus metus egestas non. Etiam quis bibendum elit. Proin pulvinar lacus cursus mi fermentum, ut pretium lectus
                elementum. Pellentesque odio lectus, bibendum id magna non, tempus ullamcorper dui. Nullam id molestie elit. Lorem ipsum dolor sit
                amet, consectetur adipiscing elit. Phasellus vel nisi justo. Fusce pretium dui vel tortor egestas, vel ullamcorper lorem
                consequat.{' '}
              </p>
            </div>
          </div>
        )}

        {currentItem === 'task4' && (
          <div>
            <div>
              <p class="oj-line-clamp-3"> Secondary text for explore task. </p>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut ultricies eros feugiat, tristique magna eu, pulvinar magna. Mauris lacinia
                dolor eu egestas blandit. Etiam nec leo fermentum nisi luctus blandit sed non magna. Nullam egestas ac ex in rutrum. Integer ut
                sodales massa. Proin pharetra sed nulla ac sagittis. Duis finibus interdum urna. Nulla ullamcorper est nec tristique ultrices. Mauris
                tempor purus massa, ut vestibulum ipsum laoreet ut. In a vehicula enim, vitae tincidunt orci.{' '}
              </p>
              <p>
                {' '}
                Donec nec turpis at mi euismod sollicitudin euismod et sem. In vehicula risus felis, at gravida nulla euismod id. Nunc eleifend tellus
                ex, nec venenatis metus lobortis vitae. Phasellus at ornare nisl, sit amet ultrices nibh. Phasellus eget varius libero, imperdiet
                posuere ligula. Nulla efficitur pulvinar dui, quis semper orci viverra ut. Nam vel feugiat metus, ac convallis dolor.{' '}
              </p>
              <p>
                {' '}
                Sed ac aliquam mauris. Donec quis bibendum libero. Maecenas sed diam id velit aliquam efficitur. Phasellus pharetra sodales est, vel
                malesuada sem blandit a. In ut fringilla turpis. Duis hendrerit, orci vel congue pellentesque, mauris nunc lacinia elit, bibendum
                congue ante felis quis massa. Mauris id urna euismod mi commodo egestas. Etiam ac lobortis urna. Pellentesque convallis vel velit eu
                ullamcorper. Duis non felis vel ex faucibus euismod. Cras non sollicitudin sem. Sed risus dui, ultricies non est eget, condimentum
                malesuada turpis. Proin a mattis lacus. Praesent lacinia justo non eleifend pellentesque.{' '}
              </p>
              <p>
                {' '}
                Cras id eros scelerisque, gravida mi vel, eleifend mi. In rutrum metus libero, eu imperdiet neque consectetur nec. Integer leo massa,
                cursus et tempor ut, volutpat in libero. Nulla facilisi. Nullam consectetur tempor condimentum. Orci varius natoque penatibus et
                magnis dis parturient montes, nascetur ridiculus mus. Fusce tristique magna odio, porttitor suscipit sapien tincidunt in.{' '}
              </p>
              <p>
                {' '}
                Vestibulum sed venenatis urna, vitae varius justo. Duis enim turpis, tincidunt non ultricies hendrerit, malesuada eu tellus. Aenean
                luctus dui at dolor vestibulum, laoreet commodo augue semper. Integer a tortor et orci tempor tempor non non orci. Vestibulum molestie
                enim magna, id faucibus metus egestas non. Etiam quis bibendum elit. Proin pulvinar lacus cursus mi fermentum, ut pretium lectus
                elementum. Pellentesque odio lectus, bibendum id magna non, tempus ullamcorper dui. Nullam id molestie elit. Lorem ipsum dolor sit
                amet, consectetur adipiscing elit. Phasellus vel nisi justo. Fusce pretium dui vel tortor egestas, vel ullamcorper lorem
                consequat.{' '}
              </p>
              <ul>
                <li> Donec eget enim id lacus eleifend rutrum.</li>
                <li> Phasellus scelerisque augue quis condimentum tristique.</li>
                <li> Nullam molestie tortor non placerat blandit.</li>
                <li> Donec lobortis leo sit amet suscipit condimentum.</li>
                <li> Donec eget enim id lacus eleifend rutrum.</li>
                <li> Phasellus scelerisque augue quis condimentum tristique.</li>
                <li> Nullam molestie tortor non placerat blandit.</li>
                <li> Donec lobortis leo sit amet suscipit condimentum.</li>
              </ul>
            </div>
          </div>
        )}
        {currentItem === 'task5' && (
          <div>
            <div>
              <p class="oj-line-clamp-3"> Secondary text for explore task. </p>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut ultricies eros feugiat, tristique magna eu, pulvinar magna. Mauris lacinia
                dolor eu egestas blandit. Etiam nec leo fermentum nisi luctus blandit sed non magna. Nullam egestas ac ex in rutrum. Integer ut
                sodales massa. Proin pharetra sed nulla ac sagittis. Duis finibus interdum urna. Nulla ullamcorper est nec tristique ultrices. Mauris
                tempor purus massa, ut vestibulum ipsum laoreet ut. In a vehicula enim, vitae tincidunt orci.{' '}
              </p>
              <p>
                {' '}
                Donec nec turpis at mi euismod sollicitudin euismod et sem. In vehicula risus felis, at gravida nulla euismod id. Nunc eleifend tellus
                ex, nec venenatis metus lobortis vitae. Phasellus at ornare nisl, sit amet ultrices nibh. Phasellus eget varius libero, imperdiet
                posuere ligula. Nulla efficitur pulvinar dui, quis semper orci viverra ut. Nam vel feugiat metus, ac convallis dolor.{' '}
              </p>
              <p>
                {' '}
                Sed ac aliquam mauris. Donec quis bibendum libero. Maecenas sed diam id velit aliquam efficitur. Phasellus pharetra sodales est, vel
                malesuada sem blandit a. In ut fringilla turpis. Duis hendrerit, orci vel congue pellentesque, mauris nunc lacinia elit, bibendum
                congue ante felis quis massa. Mauris id urna euismod mi commodo egestas. Etiam ac lobortis urna. Pellentesque convallis vel velit eu
                ullamcorper. Duis non felis vel ex faucibus euismod. Cras non sollicitudin sem. Sed risus dui, ultricies non est eget, condimentum
                malesuada turpis. Proin a mattis lacus. Praesent lacinia justo non eleifend pellentesque.{' '}
              </p>
              <p>
                {' '}
                Cras id eros scelerisque, gravida mi vel, eleifend mi. In rutrum metus libero, eu imperdiet neque consectetur nec. Integer leo massa,
                cursus et tempor ut, volutpat in libero. Nulla facilisi. Nullam consectetur tempor condimentum. Orci varius natoque penatibus et
                magnis dis parturient montes, nascetur ridiculus mus. Fusce tristique magna odio, porttitor suscipit sapien tincidunt in.{' '}
              </p>
              <p>
                {' '}
                Vestibulum sed venenatis urna, vitae varius justo. Duis enim turpis, tincidunt non ultricies hendrerit, malesuada eu tellus. Aenean
                luctus dui at dolor vestibulum, laoreet commodo augue semper. Integer a tortor et orci tempor tempor non non orci. Vestibulum molestie
                enim magna, id faucibus metus egestas non. Etiam quis bibendum elit. Proin pulvinar lacus cursus mi fermentum, ut pretium lectus
                elementum. Pellentesque odio lectus, bibendum id magna non, tempus ullamcorper dui. Nullam id molestie elit. Lorem ipsum dolor sit
                amet, consectetur adipiscing elit. Phasellus vel nisi justo. Fusce pretium dui vel tortor egestas, vel ullamcorper lorem
                consequat.{' '}
              </p>
              <ul>
                <li> Donec eget enim id lacus eleifend rutrum.</li>
                <li> Phasellus scelerisque augue quis condimentum tristique.</li>
                <li> Nullam molestie tortor non placerat blandit.</li>
                <li> Donec lobortis leo sit amet suscipit condimentum.</li>
                <li> Donec eget enim id lacus eleifend rutrum.</li>
                <li> Phasellus scelerisque augue quis condimentum tristique.</li>
                <li> Nullam molestie tortor non placerat blandit.</li>
                <li> Donec lobortis leo sit amet suscipit condimentum.</li>
              </ul>
            </div>
          </div>
        )}
        {currentItem === 'task6' && (
          <div>
            <div class="oj-flex oj-lg-flex-wrap-nowrap oj-md-flex-wrap">
              <div class="oj-flex-item oj-sm-padding-6x-end oj-lg-width-1/2">
                <div id="form-container">
                  <p class="oj-line-clamp-3">
                    {' '}
                    Secondary text for task recommend learning. Cras id eros scelerisque, gravida mi vel, eleifend mi. In rutrum metus libero, eu
                    imperdiet neque consectetur nec. Integer leo massa, cursus et tempor ut, volutpat in libero. Nulla facilisi. Nullam consectetur
                    tempor condimentum. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Fusce tristique magna
                    odio, porttitor suscipit sapien tincidunt in.
                  </p>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut ultricies eros feugiat, tristique magna eu, pulvinar magna. Mauris
                    lacinia dolor eu egestas blandit. Etiam nec leo fermentum nisi luctus blandit sed non magna. Nullam egestas ac ex in rutrum.
                    Integer ut sodales massa. Proin pharetra sed nulla ac sagittis. Duis finibus interdum urna. Nulla ullamcorper est nec tristique
                    ultrices. Mauris tempor purus massa, ut vestibulum ipsum laoreet ut. In a vehicula enim, vitae tincidunt orci.{' '}
                  </p>
                  <p>
                    {' '}
                    Donec nec turpis at mi euismod sollicitudin euismod et sem. In vehicula risus felis, at gravida nulla euismod id. Nunc eleifend
                    tellus ex, nec venenatis metus lobortis vitae. Phasellus at ornare nisl, sit amet ultrices nibh. Phasellus eget varius libero,
                    imperdiet posuere ligula. Nulla efficitur pulvinar dui, quis semper orci viverra ut. Nam vel feugiat metus, ac convallis
                    dolor.{' '}
                  </p>
                  <p>
                    {' '}
                    Sed ac aliquam mauris. Donec quis bibendum libero. Maecenas sed diam id velit aliquam efficitur. Phasellus pharetra sodales est,
                    vel malesuada sem blandit a. In ut fringilla turpis. Duis hendrerit, orci vel congue pellentesque, mauris nunc lacinia elit,
                    bibendum congue ante felis quis massa. Mauris id urna euismod mi commodo egestas. Etiam ac lobortis urna. Pellentesque convallis
                    vel velit eu ullamcorper. Duis non felis vel ex faucibus euismod. Cras non sollicitudin sem. Sed risus dui, ultricies non est
                    eget, condimentum malesuada turpis. Proin a mattis lacus. Praesent lacinia justo non eleifend pellentesque.{' '}
                  </p>
                  <p>
                    {' '}
                    Cras id eros scelerisque, gravida mi vel, eleifend mi. In rutrum metus libero, eu imperdiet neque consectetur nec. Integer leo
                    massa, cursus et tempor ut, volutpat in libero. Nulla facilisi. Nullam consectetur tempor condimentum. Orci varius natoque
                    penatibus et magnis dis parturient montes, nascetur ridiculus mus. Fusce tristique magna odio, porttitor suscipit sapien tincidunt
                    in.{' '}
                  </p>
                  <p>
                    {' '}
                    Vestibulum sed venenatis urna, vitae varius justo. Duis enim turpis, tincidunt non ultricies hendrerit, malesuada eu tellus.
                    Aenean luctus dui at dolor vestibulum, laoreet commodo augue semper. Integer a tortor et orci tempor tempor non non orci.
                    Vestibulum molestie enim magna, id faucibus metus egestas non. Etiam quis bibendum elit. Proin pulvinar lacus cursus mi fermentum,
                    ut pretium lectus elementum. Pellentesque odio lectus, bibendum id magna non, tempus ullamcorper dui. Nullam id molestie elit.
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus vel nisi justo. Fusce pretium dui vel tortor egestas, vel
                    ullamcorper lorem consequat.{' '}
                  </p>
                  <ul>
                    <li> Donec eget enim id lacus eleifend rutrum.</li>
                    <li> Phasellus scelerisque augue quis condimentum tristique.</li>
                    <li> Nullam molestie tortor non placerat blandit.</li>
                    <li> Donec lobortis leo sit amet suscipit condimentum.</li>
                    <li> Donec eget enim id lacus eleifend rutrum.</li>
                    <li> Phasellus scelerisque augue quis condimentum tristique.</li>
                    <li> Nullam molestie tortor non placerat blandit.</li>
                    <li> Donec lobortis leo sit amet suscipit condimentum.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentItem === 'task7' && (
          <div>
            <div class="oj-flex oj-lg-flex-wrap-nowrap oj-md-flex-wrap">
              <div class="oj-flex-item oj-sm-padding-6x-end oj-lg-width-1/2">
                <div id="form-container">
                  <p class="oj-line-clamp-3"> Secondary text for task 5 </p>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut ultricies eros feugiat, tristique magna eu, pulvinar magna. Mauris
                    lacinia dolor eu egestas blandit. Etiam nec leo fermentum nisi luctus blandit sed non magna. Nullam egestas ac ex in rutrum.
                    Integer ut sodales massa. Proin pharetra sed nulla ac sagittis. Duis finibus interdum urna. Nulla ullamcorper est nec tristique
                    ultrices. Mauris tempor purus massa, ut vestibulum ipsum laoreet ut. In a vehicula enim, vitae tincidunt orci.{' '}
                  </p>
                  <p>
                    {' '}
                    Donec nec turpis at mi euismod sollicitudin euismod et sem. In vehicula risus felis, at gravida nulla euismod id. Nunc eleifend
                    tellus ex, nec venenatis metus lobortis vitae. Phasellus at ornare nisl, sit amet ultrices nibh. Phasellus eget varius libero,
                    imperdiet posuere ligula. Nulla efficitur pulvinar dui, quis semper orci viverra ut. Nam vel feugiat metus, ac convallis
                    dolor.{' '}
                  </p>
                  <p>
                    {' '}
                    Sed ac aliquam mauris. Donec quis bibendum libero. Maecenas sed diam id velit aliquam efficitur. Phasellus pharetra sodales est,
                    vel malesuada sem blandit a. In ut fringilla turpis. Duis hendrerit, orci vel congue pellentesque, mauris nunc lacinia elit,
                    bibendum congue ante felis quis massa. Mauris id urna euismod mi commodo egestas. Etiam ac lobortis urna. Pellentesque convallis
                    vel velit eu ullamcorper. Duis non felis vel ex faucibus euismod. Cras non sollicitudin sem. Sed risus dui, ultricies non est
                    eget, condimentum malesuada turpis. Proin a mattis lacus. Praesent lacinia justo non eleifend pellentesque.{' '}
                  </p>
                  <p>
                    {' '}
                    Cras id eros scelerisque, gravida mi vel, eleifend mi. In rutrum metus libero, eu imperdiet neque consectetur nec. Integer leo
                    massa, cursus et tempor ut, volutpat in libero. Nulla facilisi. Nullam consectetur tempor condimentum. Orci varius natoque
                    penatibus et magnis dis parturient montes, nascetur ridiculus mus. Fusce tristique magna odio, porttitor suscipit sapien tincidunt
                    in.{' '}
                  </p>
                  <p>
                    {' '}
                    Vestibulum sed venenatis urna, vitae varius justo. Duis enim turpis, tincidunt non ultricies hendrerit, malesuada eu tellus.
                    Aenean luctus dui at dolor vestibulum, laoreet commodo augue semper. Integer a tortor et orci tempor tempor non non orci.
                    Vestibulum molestie enim magna, id faucibus metus egestas non. Etiam quis bibendum elit. Proin pulvinar lacus cursus mi fermentum,
                    ut pretium lectus elementum. Pellentesque odio lectus, bibendum id magna non, tempus ullamcorper dui. Nullam id molestie elit.
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus vel nisi justo. Fusce pretium dui vel tortor egestas, vel
                    ullamcorper lorem consequat.{' '}
                  </p>
                  <ul>
                    <li> Donec eget enim id lacus eleifend rutrum.</li>
                    <li> Phasellus scelerisque augue quis condimentum tristique.</li>
                    <li> Nullam molestie tortor non placerat blandit.</li>
                    <li> Donec lobortis leo sit amet suscipit condimentum.</li>
                    <li> Donec eget enim id lacus eleifend rutrum.</li>
                    <li> Phasellus scelerisque augue quis condimentum tristique.</li>
                    <li> Nullam molestie tortor non placerat blandit.</li>
                    <li> Donec lobortis leo sit amet suscipit condimentum.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentItem === 'task8' && (
          <div>
            <div class="oj-flex oj-lg-flex-wrap-nowrap oj-md-flex-wrap">
              <div class="oj-flex-item oj-sm-padding-6x-end oj-lg-width-1/2">
                <div id="form-container">
                  <p class="oj-line-clamp-3">
                    Maintaining up-to-date skills is essential for positioning yourself for growth opportunities, such as new projects, challenging
                    assignments, or career advancements. Explore and acquire new skills while also refining the ones you already possess.
                  </p>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut ultricies eros feugiat, tristique magna eu, pulvinar magna. Mauris
                    lacinia dolor eu egestas blandit. Etiam nec leo fermentum nisi luctus blandit sed non magna. Nullam egestas ac ex in rutrum.
                    Integer ut sodales massa. Proin pharetra sed nulla ac sagittis. Duis finibus interdum urna. Nulla ullamcorper est nec tristique
                    ultrices. Mauris tempor purus massa, ut vestibulum ipsum laoreet ut. In a vehicula enim, vitae tincidunt orci.{' '}
                  </p>
                  <p>
                    Donec nec turpis at mi euismod sollicitudin euismod et sem. In vehicula risus felis, at gravida nulla euismod id. Nunc eleifend
                    tellus ex, nec venenatis metus lobortis vitae. Phasellus at ornare nisl, sit amet ultrices nibh. Phasellus eget varius libero,
                    imperdiet posuere ligula. Nulla efficitur pulvinar dui, quis semper orci viverra ut. Nam vel feugiat metus, ac convallis dolor.
                  </p>
                  <p>
                    Sed ac aliquam mauris. Donec quis bibendum libero. Maecenas sed diam id velit aliquam efficitur. Phasellus pharetra sodales est,
                    vel malesuada sem blandit a. In ut fringilla turpis. Duis hendrerit, orci vel congue pellentesque, mauris nunc lacinia elit,
                    bibendum congue ante felis quis massa. Mauris id urna euismod mi commodo egestas. Etiam ac lobortis urna. Pellentesque convallis
                    vel velit eu ullamcorper. Duis non felis vel ex faucibus euismod. Cras non sollicitudin sem. Sed risus dui, ultricies non est
                    eget, condimentum malesuada turpis. Proin a mattis lacus. Praesent lacinia justo non eleifend pellentesque.{' '}
                  </p>
                  <p>
                    Cras id eros scelerisque, gravida mi vel, eleifend mi. In rutrum metus libero, eu imperdiet neque consectetur nec. Integer leo
                    massa, cursus et tempor ut, volutpat in libero. Nulla facilisi. Nullam consectetur tempor condimentum. Orci varius natoque
                    penatibus et magnis dis parturient montes, nascetur ridiculus mus. Fusce tristique magna odio, porttitor suscipit sapien tincidunt
                    in.
                  </p>
                  <p>
                    Vestibulum sed venenatis urna, vitae varius justo. Duis enim turpis, tincidunt non ultricies hendrerit, malesuada eu tellus.
                    Aenean luctus dui at dolor vestibulum, laoreet commodo augue semper. Integer a tortor et orci tempor tempor non non orci.
                    Vestibulum molestie enim magna, id faucibus metus egestas non. Etiam quis bibendum elit. Proin pulvinar lacus cursus mi fermentum,
                    ut pretium lectus elementum. Pellentesque odio lectus, bibendum id magna non, tempus ullamcorper dui. Nullam id molestie elit.
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus vel nisi justo. Fusce pretium dui vel tortor egestas, vel
                    ullamcorper lorem consequat.
                  </p>
                  <ul>
                    <li> Donec eget enim id lacus eleifend rutrum.</li>
                    <li> Phasellus scelerisque augue quis condimentum tristique.</li>
                    <li> Nullam molestie tortor non placerat blandit.</li>
                    <li> Donec lobortis leo sit amet suscipit condimentum.</li>
                    <li> Donec eget enim id lacus eleifend rutrum.</li>
                    <li> Phasellus scelerisque augue quis condimentum tristique.</li>
                    <li> Nullam molestie tortor non placerat blandit.</li>
                    <li> Donec lobortis leo sit amet suscipit condimentum.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </GbuToDoListPage>
  );
};

export default ToDoListPage;
