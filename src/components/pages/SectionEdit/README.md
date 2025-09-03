# Dirty data management in RAPID

One of the common UI patterns is dirty data management. Once user change the input data, the data becomes _dirty_. When user want to navigate away before saving the data, or decide to discard the change, a confirmation dialog will be presented to user.

RAPID provides default way to manage dirty data using `DirtyDataContext`. You can access the context using the `useDirtyData` hook

Here are 2 recommended way to implement this pattern in your application

## simple

if you just want to manage a simple dirty data flag

`const { isDataDirty, setIsDataDirty, setIsDirtyDataDialogOpen, response, setResponse } = useDirtyData();`

- developer is responsible for setting/resetting data dirty flag using `setIsDataDirty()`
- check `isDataDirty` to see if page is dirty

## granular

There are pages with multiple forms on the same page. You will need to manage the dirty data state for each form individually.

`const { setIsDirtyDataDialogOpen, initData, activeId, setActiveId, getActiveData, isActiveDataDirty, setIsActiveDataDirty, response, setResponse } = useDirtyData();`

- first call `initData()`, use the returned object to display and receive user input
- the returned object from `initData()` will have `gbuDataId` prop, use this value to invoke `setActiveId`, `getActiveData()`, `isActiveDataDirty()`, `setIsActiveDataDirty()`
- you can check which form/section of the page user is interacting with (active) by checking the `activeId`, you can also `setActiveId()` when necessary and `getActiveData()`,
- dirty data flag for a particular section will automatically set to true when data input is changed, you can check by `isActiveDataDirty()`
- if user choose to `Discard` the change, the managed data will be reverted to the original value in the context automatically. developer need to
  `getActiveData()` from the context and reset it on the page.
- reset the flag by `setIsActiveDataDirty(id, value)` when needed
  Example can be found in /src/components/pages/SectionEdit/SectionEdit.tsx

For user confirmation (same for simple or granular)

- use `setIsDirtyDataDialogOpen()` to open or close the confirmation dialog when needed
- the default confirmation dialog present 2 options `Cancel` or `Discard`
- `response` value in the context will be updated according to user selection, either `DirtyDataDialogResponse.Discard` or `DirtyDataDialogResponse.Cancel`,
- add logic based on the `response`
- once done `setResponse()` to `DirtyDataDialogResponse.None`
