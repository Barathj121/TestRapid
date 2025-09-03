import type { FunctionalComponent } from 'preact';
import ArrayDataProvider from 'ojs/ojarraydataprovider';
import { GbuConfigurationDrawerTemplate, GbuInputText, GbuSelectSingle, GbuLabel, GbuChartConfigurationPanel } from '@gbu/rapid-components';
import { type OrientationType } from 'oj-sp/chart-configuration-panel/chart-configuration-panel-types';
import { useEffect, useState, useRef } from 'preact/hooks';
import { type ContentInfo, ViewType } from 'oj-sp/internal-resources/components/dynamic-component/DynamicComponentTypes';
import './ConfigPanel.css';
import { chartTypes, capitalizeFirstLetter, getColumnsData, values, categories, dataLabelPositionOptions } from './ChartUtil';
import type { PageInfo } from 'oj-sp/data-authoring-page/data-authoring-page-types';
import 'oj-sp/columns-configuration-panel/loader';
import type { Column } from 'oj-sp/columns-configuration-panel/utils/columns-configuration-panel-types';

const chartTypesDP = new ArrayDataProvider(chartTypes, {
  keyAttributes: 'value',
});

/**
 *  Configuration panel for data authoring page.
 *
 *  @param props properties for ConfigPanel
 *  @returns JSX for the configuration panel.
 */
export const ConfigPanel: FunctionalComponent<{ selectedItem; selectedPageInfo; setSelectedItem; pagesProvider }> = (props) => {
  const { selectedItem, selectedPageInfo, setSelectedItem, pagesProvider } = props;

  const [panelContent, setPanelContent] = useState<ContentInfo>();
  const [kpiContent, setkpiContent] = useState<ContentInfo>();
  const [subtitle, setSubtitle] = useState<ViewType | undefined>();
  const [configChanged, setConfigChanged] = useState<boolean>(false);

  const initialData = useRef<PageInfo>(JSON.parse(JSON.stringify(selectedPageInfo)));

  const columnData = useRef<Column[]>(getColumnsData() as Column[]);

  useEffect(() => {
    if (selectedItem.type === 'kpi') {
      setkpiContent(selectedPageInfo.cards.find((kpi) => kpi.id === selectedItem.id).content);
    } else {
      const content = selectedPageInfo.panels.find((panel) => panel.id === selectedItem.id).content;
      setPanelContent(content);
      setSubtitle(content.viewType);
    }
  }, [selectedPageInfo, selectedItem]);

  return (
    <GbuConfigurationDrawerTemplate
      drawerTitle={selectedItem?.type === 'vis' ? panelContent?.title : kpiContent?.title}
      drawerSubtitle={selectedItem?.type === 'vis' ? subtitle : kpiContent?.title}
      primaryAction={{
        label: 'Restore Defaults',
        display: configChanged ? 'on' : 'disabled',
      }}
      onspPrimaryAction={() => {
        setConfigChanged(false);
        if (panelContent?.data.collectionType === 'DataGrid') {
          columnData.current = getColumnsData() as Column[];
        }
        const defaultToRestore = JSON.parse(JSON.stringify(initialData.current));
        pagesProvider.updateItem({ data: defaultToRestore, metadata: { key: defaultToRestore.id } });
      }}
      onspClose={() => {
        setSelectedItem(undefined);
      }}
    >
      {selectedItem?.type === 'vis' ? (
        panelContent?.data.isCollection ? (
          panelContent.data.collectionType === 'DataGrid' ? (
            <oj-sp-columns-configuration-panel
              columns={columnData.current}
              oncolumnsChanged={(event) => {
                const indexArray: number[] = [];
                event.detail.value.forEach((column, index) => {
                  if (column.hidden === true) {
                    indexArray.push(index - 1);
                  }
                });
                panelContent.data.hiddenColumns = indexArray;
                setConfigChanged(JSON.stringify(selectedPageInfo) !== JSON.stringify(initialData.current));
                pagesProvider?.updateItem({ data: selectedPageInfo, metadata: { key: selectedPageInfo.id } });
              }}
            />
          ) : (
            <GbuInputText id="dapt-tableTitle" label-hint="Table Title" readonly class="oj-sm-padding-2x-vertical" value={panelContent.title} />
          )
        ) : (
          <>
            <div class="oj-flex oj-sm-flex-items-initial oj-sm-justify-content-space-between oj-sm-padding-4x-bottom">
              <GbuLabel for="select_viewType" class="view-type-label">
                View Type
              </GbuLabel>
              <GbuSelectSingle
                id="select_viewType"
                class="oj-form-control-max-width-md"
                data={chartTypesDP}
                value={panelContent?.data.chartType}
                onvalueChanged={(event) => {
                  if (panelContent) {
                    panelContent.data.chartType = event.detail.value;
                    const translatableViewType = `${capitalizeFirstLetter(panelContent.data.chartType)}Chart`;
                    panelContent.viewType = translatableViewType as ViewType;
                    setSubtitle(panelContent.viewType);
                    setConfigChanged(JSON.stringify(selectedPageInfo) !== JSON.stringify(initialData.current));
                    pagesProvider?.updateItem({ data: selectedPageInfo, metadata: { key: selectedPageInfo.id } });
                  }
                }}
              />
            </div>
            <GbuChartConfigurationPanel
              displayOptions={{
                orientation: 'on',
                dataLabelPosition: 'on',
                showLegend: 'on',
                stacked: 'on',
                transparent: 'off',
                shape: 'on',
              }}
              values={values}
              selectedValues={panelContent?.data.selectedValues}
              onselectedValuesChanged={(event) => {
                if (panelContent) {
                  panelContent.data.selectedValues = event.detail.value;
                  panelContent.data = Object.assign({}, panelContent.data);
                  setConfigChanged(JSON.stringify(selectedPageInfo) !== JSON.stringify(initialData.current));
                  pagesProvider?.updateItem({ data: selectedPageInfo, metadata: { key: selectedPageInfo.id } });
                }
              }}
              showLegend={true}
              categories={categories}
              selectedCategory={panelContent?.data.selectedCategory}
              onselectedCategoryChanged={(event) => {
                if (panelContent) {
                  panelContent.data.selectedCategory = event.detail.value;
                  panelContent.data = Object.assign({}, panelContent.data);
                  setConfigChanged(JSON.stringify(selectedPageInfo) !== JSON.stringify(initialData.current));
                  pagesProvider?.updateItem({ data: selectedPageInfo, metadata: { key: selectedPageInfo.id } });
                }
              }}
              dataLabelPosition={'auto'}
              ondataLabelPositionChanged={(event) => {
                if (panelContent) {
                  let position = 'auto';
                  const selectedOption = dataLabelPositionOptions.filter((option) => option.value == event.detail.value);
                  const dataLabelPositionValue =
                    selectedOption.length > 0 &&
                    selectedOption[0].supportedTypes
                      .filter((supportedType) => supportedType.types.includes(panelContent.data.chartType))
                      .map((item) => item.value);

                  if (dataLabelPositionValue && dataLabelPositionValue.length > 0) {
                    position = dataLabelPositionValue[0];
                  }

                  panelContent.data.dataLabelPosition = position;
                  setConfigChanged(JSON.stringify(selectedPageInfo) !== JSON.stringify(initialData.current));
                  pagesProvider?.updateItem({ data: selectedPageInfo, metadata: { key: selectedPageInfo.id } });
                }
              }}
              selectedColorBy={{
                key: 'orderDate',
                value: 'Order Date',
              }}
              onselectedColorByChanged={(event) => {
                if (panelContent) {
                  panelContent.data.selectedColorBy = event.detail.value;
                  panelContent.data = Object.assign({}, panelContent.data);
                  setConfigChanged(JSON.stringify(selectedPageInfo) !== JSON.stringify(initialData.current));
                  pagesProvider?.updateItem({ data: selectedPageInfo, metadata: { key: selectedPageInfo.id } });
                }
              }}
              stacked={panelContent?.data.stacked}
              onstackedChanged={(event) => {
                if (panelContent) {
                  panelContent.data.stacked = event.detail.value;
                  setConfigChanged(JSON.stringify(selectedPageInfo) !== JSON.stringify(initialData.current));
                  pagesProvider?.updateItem({ data: selectedPageInfo, metadata: { key: selectedPageInfo.id } });
                }
              }}
              orientation={panelContent?.data.orientation as OrientationType}
              onorientationChanged={(event) => {
                if (panelContent) {
                  panelContent.data.orientation = event.detail.value as unknown as OrientationType;
                  setConfigChanged(JSON.stringify(selectedPageInfo) !== JSON.stringify(initialData.current));
                  pagesProvider?.updateItem({ data: selectedPageInfo, metadata: { key: selectedPageInfo.id } });
                }
              }}
            />
          </>
        )
      ) : (
        <GbuInputText readonly={true} labelHint="Title" value={kpiContent?.title} />
      )}
    </GbuConfigurationDrawerTemplate>
  );
};

export default ConfigPanel;
