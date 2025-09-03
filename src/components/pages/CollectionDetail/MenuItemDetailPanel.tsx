import { useState, useMemo, useRef } from 'preact/hooks';
import type { FunctionalComponent } from 'preact';
import type { VNode } from 'preact';
import ArrayDataProvider from 'ojs/ojarraydataprovider';
import { GbuTable } from '@gbu/rapid-components';
import { GbuValidationGroup, GbuFormLayout, GbuCInputText, GbuCTextArea, GbuRadioset, GbuOption, GbuCInputNumber } from '@gbu/rapid-components';
import type { ojValidationGroup } from 'ojs/ojvalidationgroup';
import AsyncRegExpValidator from 'ojs/ojasyncvalidator-regexp';
import './MenuItemDetailPanel.css';

/**
 * MenuItemDetailPanel
 *
 * @param props properties
 * @param props.item item
 * @param props.selectedItemsCount number of items selected
 * @returns VNode
 */
export const MenuItemDetailPanel: FunctionalComponent<{ item; selectedItemsCount }> = ({ item, selectedItemsCount }): VNode => {
  const [editMode, setEditMode] = useState<'on' | 'off'>('off');

  const displayOptions = useMemo<{ edit?: 'on' | 'off' }>(() => {
    return { edit: selectedItemsCount === 1 ? 'on' : 'off' };
  }, [selectedItemsCount]);

  const edited = useRef({ ...item });
  window.addEventListener('userResponse', (event: CustomEvent) => {
    if (editMode === 'on') {
      switch (event.detail.response) {
        case 'DISCARD':
          setEditMode('off');
          edited.current = { ...item };
          break;
        case 'CANCEL':
        case '':
          break;
      }
    }
  });

  const validationGroupRef = useRef<ojValidationGroup>(null);

  /**
   * dispatch a custom event to notify the listening component that data has been changed
   *
   * @param event value change event
   */
  const updateDirtyDataFlag = (event): void => {
    if (event.detail.previousValue != undefined) {
      switch (event.srcElement.id) {
        case 'gbu-collection-detail-item-name':
          edited.current.name = event.detail.value;
          break;
        case 'gbu-collection-detail-item-price':
          edited.current.price = event.detail.value;
          break;
        case 'gbu-collection-detail-item-tax':
          edited.current.taxRate = event.detail.value;
          break;
        case 'gbu-collection-detail-item-desc':
          edited.current.description = event.detail.value;
          break;
        case 'gbu-collection-detail-item-sell':
          edited.current.combo = event.detail.value;
          break;
        case 'gbu-collection-detail-item-out-stock':
          edited.current.inStock = event.detail.value;
          break;
      }
      window.dispatchEvent(
        new CustomEvent('detailPanelAction', {
          detail: {
            type: 'dataChange',
          },
        })
      );
    }
  };

  return (
    <oj-sp-detail-panel
      data-oj-binding-provider={'preact'}
      displayOptions={displayOptions}
      editMode={editMode}
      onspCancel={() => {
        if (item.dirtyDataFlag) {
          window.dispatchEvent(
            new CustomEvent('detailPanelAction', {
              detail: {
                type: 'cancel',
              },
            })
          );
        } else {
          setEditMode('off');
        }
      }}
      onspUpdate={() => {
        if (validationGroupRef.current && validationGroupRef.current.valid === 'valid') {
          window.dispatchEvent(
            new CustomEvent('detailPanelAction', {
              detail: {
                type: 'update',
              },
            })
          );
          setEditMode('off');
        } else {
          validationGroupRef.current?.showMessages();
          validationGroupRef.current?.focusOn('@firstInvalidShown');
        }
      }}
      oneditModeChanged={(e) => {
        const { value, previousValue } = e.detail;
        if (value && previousValue !== value) {
          setEditMode(value);
        }
      }}
      panelTitle={item?.name}
      panelSubtitle={item?.price}
    >
      <div>
        {editMode === 'on' ? (
          <GbuValidationGroup ref={validationGroupRef}>
            <GbuFormLayout id="gbu-collection-detail-edit" maxColumns={2} labelWrapping="wrap" userAssistanceDensity="efficient" readonly={false}>
              <GbuCInputText
                required
                id="gbu-collection-detail-item-name"
                value={edited.current.name}
                labelHint="Menu item name"
                placeholder="name"
                onvalueChanged={updateDirtyDataFlag}
              />
              <GbuCInputText
                required
                id="gbu-collection-detail-item-price"
                value={edited.current.price}
                labelHint="Default price"
                placeholder="price"
                validators={[
                  new AsyncRegExpValidator({
                    pattern: '\\$[0-9]*\\.[0-9]+',
                    hint: 'Enter $ sign followed by a number.',
                    messageSummary: 'Invalid price',
                    messageDetail: 'Enter currency followed by a number.',
                  }),
                ]}
                onvalueChanged={updateDirtyDataFlag}
              />
              <GbuCInputNumber
                required
                id="gbu-collection-detail-item-tax"
                value={edited.current.taxRate}
                labelHint="Tax rate"
                placeholder="taxRate"
                onvalueChanged={updateDirtyDataFlag}
              />
              <GbuCTextArea
                required
                id="gbu-collection-detail-item-desc"
                value={edited.current.description}
                labelHint="Description"
                placeholder="description"
                onvalueChanged={updateDirtyDataFlag}
              />
              <GbuRadioset
                id="gbu-collection-detail-item-sell"
                value={edited.current.combo}
                labelHint="Sell items on its own?"
                onvalueChanged={updateDirtyDataFlag}
              >
                <GbuOption value={true}>Yes</GbuOption>
                <GbuOption value={false}>No</GbuOption>
              </GbuRadioset>
              <GbuRadioset
                id="gbu-collection-detail-item-out-stock"
                value={edited.current.inStock}
                labelHint="Items out of stock?"
                onvalueChanged={updateDirtyDataFlag}
              >
                <GbuOption value={true}>Yes</GbuOption>
                <GbuOption value={false}>No</GbuOption>
              </GbuRadioset>
            </GbuFormLayout>
          </GbuValidationGroup>
        ) : (
          <>
            <div class="oj-flex">
              <img class="oj-sp-detail-panel-item-image" src={item?.imageSrc} alt={item?.name} />
              <div class="oj-flex-item oj-flex-bar oj-xs-padding-4x-top oj-sm-padding-6x-top item-detail">
                <div class="oj-flex-bar-start">{item?.description}</div>
                <div class="oj-flex-bar-end">
                  <span class={item?.inStock === true ? 'oj-badge oj-badge-success' : 'oj-badge oj-badge-danger'}>
                    {item?.inStock === true ? 'In-stock' : 'Out of stock'}
                  </span>
                </div>
              </div>
              <div class="oj-flex-item oj-flex-bar oj-xs-padding-4x-top oj-sm-padding-6x-top oj-md-padding-8x-top">
                <div class="oj-sp-detail-panel-search oj-flex-bar-start">
                  <oj-input-search class="oj-form-control-max-width-xl" placeholder="Search" aria-label="My search field" />
                </div>
                <span class="search-columns oj-flex-bar-end oj-sm-align-items-center">Columns</span>
              </div>
            </div>
            <div class="oj-sp-detail-panel-template-table oj-sm-padding-6x-vertical oj-md-padding-8x-vertical oj-xs-only-hide">
              <GbuTable
                aria-label="Ingredients Table"
                data={new ArrayDataProvider(item ? item.ingredient : [])}
                selectionMode={{ row: 'multiple', column: 'multiple' }}
                dnd={{ reorder: { columns: 'enabled' } }}
                scrollPolicy="loadMoreOnScroll"
                scrollPolicyOptions={{ fetchSize: 10 }}
                columns={[
                  {
                    headerText: 'Name',
                    field: 'Name',
                    headerClassName: 'oj-sm-only-hide',
                    className: 'oj-sm-only-hide',
                    resizable: 'enabled',
                    id: 'name',
                  },
                  { headerText: 'Description', field: 'Description', resizable: 'enabled', id: 'description' },
                  {
                    headerText: 'Quantity',
                    field: 'Quantity',
                    headerClassName: 'oj-sm-only-hide',
                    className: 'oj-sm-only-hide',
                    resizable: 'enabled',
                    id: 'quantity',
                  },
                  { headerText: 'Calories', field: 'Calories', resizable: 'enabled', id: 'calories' },
                ]}
              />
            </div>
          </>
        )}
      </div>
    </oj-sp-detail-panel>
  );
};
