import type { FunctionalComponent, VNode } from 'preact';
import type { ChangeEvent } from 'preact/compat';
import { useCallback, useMemo, useRef, useState } from 'preact/hooks';
import { useNavigate } from 'react-router-dom';
import type { CFilePickerElement } from 'oj-c/file-picker';
import { useArrayDataProvider, usePage, usePageHeader } from '@gbu/rapid-providers';
import { GbuCButton, GbuCFilePicker, GbuCInputNumber, GbuCInputText, GbuLabel, GbuSection, GbuTabBar } from '@gbu/rapid-components';
import * as FilePickerUtils from 'ojs/ojfilepickerutils';
import {
  areNotificationsSupported,
  isNotificationPermissionGranted,
  showNotification,
  requestNotificationPermission,
  setAppBadge,
  clearAppBadge,
} from '@gbu/rapid-pwa';
import './PWA.css';
/**
 *  Page with examples of PWA features for RAPID applications.
 *
 *  @returns JSX for the page.
 */
export const PWA: FunctionalComponent = () => {
  const navigate = useNavigate();
  const navigateCallback = useCallback(() => {
    navigate('/home');
  }, [navigate]);

  usePageHeader({
    pageTitle: 'PWA',
    onspGoToParent: navigateCallback,
  });

  usePage({
    id: 'pwa',
    layout: 'fixedWidth',
  });

  /* CAMERA */
  const inputFileRef = useRef<HTMLInputElement>(null);
  const imagePreviewRef = useRef<HTMLImageElement>(null);
  const videoPreviewRef = useRef<HTMLVideoElement>(null);

  const updateImagePreview = useCallback(
    (file: File | null): void => {
      if (file) {
        const fileReader = new FileReader();
        fileReader.addEventListener(
          'load',
          () => {
            if (imagePreviewRef.current) {
              imagePreviewRef.current.src = fileReader.result as string;
            }
          },
          { once: true }
        );
        fileReader.readAsDataURL(file);
      }
    },
    [imagePreviewRef]
  );

  const onClearCamera = useCallback(() => {
    if (inputFileRef.current) {
      inputFileRef.current.value = '';
    }
    if (imagePreviewRef.current) {
      imagePreviewRef.current.src = '';
    }
    if (videoPreviewRef.current) {
      videoPreviewRef.current.pause();
      videoPreviewRef.current.srcObject = null;
    }
  }, [inputFileRef, imagePreviewRef, videoPreviewRef]);

  const onSelectCamera = useCallback(
    (event: CFilePickerElement.ojSelect): void => {
      const { files } = event.detail;
      const file = files.item(0); // selection mode = single
      updateImagePreview(file);
    },
    [updateImagePreview]
  );

  const onClickCamera = useCallback(async (): Promise<void> => {
    FilePickerUtils.pickFiles(
      (files: FileList) => {
        updateImagePreview(files[0]);
      },
      {
        accept: ['image/*'],
        capture: 'user',
        selectionMode: 'multiple',
      }
    );
  }, [updateImagePreview]);

  const onChangeCamera = useCallback(
    (event: ChangeEvent<HTMLInputElement> & { target: { files: FileList } }): void => {
      const { files } = event.target;
      const file = files.item(0); // selection mode = single
      updateImagePreview(file);
    },
    [updateImagePreview]
  );

  const onClickUserMedia = useCallback(
    async (event: Event): Promise<void> => {
      event.stopImmediatePropagation();
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoPreviewRef.current) {
        videoPreviewRef.current.srcObject = mediaStream;
        videoPreviewRef.current.play();
      }
    },
    [videoPreviewRef]
  );

  /* FILE SYSTEM */
  const fileListRef = useRef<HTMLTextAreaElement>(null);
  const downloadRef = useRef<HTMLAnchorElement>(null);

  const updateFileList = useCallback(
    (files?: FileList): void => {
      const fileArr: string[] = [];
      if (files) {
        for (const file of files) {
          fileArr.push(file.name);
        }
      }
      if (fileListRef.current) {
        fileListRef.current.value = fileArr.join('\n');
      }
    },
    [fileListRef]
  );

  const onSelectFile = useCallback(
    (event: CFilePickerElement.ojSelect): void => {
      const { files } = event.detail;
      updateFileList(files);
    },
    [updateFileList]
  );

  const onClickFile = useCallback(async (): Promise<void> => {
    FilePickerUtils.pickFiles(updateFileList, {
      accept: ['image/*'],
      capture: 'none',
      selectionMode: 'multiple',
    });
  }, [updateFileList]);

  const onClearFileList = useCallback(() => {
    updateFileList();
  }, [updateFileList]);

  const onSaveFileList = useCallback(() => {
    if (fileListRef.current) {
      const contents = fileListRef.current.value;
      if (contents) {
        const blob = new Blob([contents], {
          type: 'text/plain',
        });
        const fileReader = new FileReader();
        fileReader.addEventListener(
          'load',
          () => {
            if (downloadRef.current) {
              downloadRef.current.href = fileReader.result as string;
              downloadRef.current.click();
            }
          },
          { once: true }
        );
        fileReader.readAsDataURL(blob);
      }
    }
  }, [fileListRef, downloadRef]);

  /* NOTIFICATIONS */
  const [permissionStatus, setPermissionStatus] = useState(Notification.permission);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const areNotificationsAvailable = useMemo(() => {
    return areNotificationsSupported() && Notification.permission !== 'denied';
  }, []);

  const isPermissionGranted = useMemo(() => {
    return isNotificationPermissionGranted();
  }, [permissionStatus]); // eslint-disable-line react-hooks/exhaustive-deps

  const onSubscribeNotifications = useCallback(async () => {
    const permission = await requestNotificationPermission();
    setPermissionStatus(permission);
  }, [setPermissionStatus]);

  const onChangeTitle = useCallback(
    (event: CustomEvent) => {
      setTitle(event.detail.value ?? '');
    },
    [setTitle]
  );

  const onChangeBody = useCallback(
    (event: CustomEvent) => {
      setBody(event.detail.value ?? '');
    },
    [setBody]
  );

  /**
   * Executes when user clicks on Show Notification button
   */
  const onShowNotification = async (): Promise<void> => {
    await showNotification(title, { body });
  };

  /* BADGING */
  const [badgeCount, setBadgeCount] = useState<number | null>();

  const onChangeBadgeCount = useCallback(
    (event: CustomEvent) => {
      setBadgeCount(event.detail.value);
    },
    [setBadgeCount]
  );

  /**
   * Executes when user clicks on Set App Badge button
   */
  const onSetAppBadge = async (): Promise<void> => {
    await setAppBadge(badgeCount ?? undefined);
  };

  /**
   * Executes when user clicks on Clear App Badge button
   */
  const onClearAppBadge = async (): Promise<void> => {
    await clearAppBadge();
  };

  /* TABS */
  const tabData = useArrayDataProvider(
    [
      { name: 'Camera', id: 'camera', icons: 'oj-ux-ico-camera' },
      { name: 'File System', id: 'file-system', icons: 'oj-ux-ico-hardrive' },
      { name: 'Notifications and Badging', id: 'notifications-badging', icons: 'oj-ux-ico-notification' },
    ],
    { keyAttributes: 'id' }
  );

  const [selection, setSelection] = useState('camera');

  const onSelectionChanged = useCallback(
    (event: CustomEvent) => {
      setSelection(event.detail.value);
    },
    [setSelection]
  );

  let activeTab: VNode | null = null;
  if (selection === 'camera') {
    activeTab = (
      <GbuSection sectionTitle="Camera">
        <div class="grid-section">
          <div class="section-grid-area">
            <p>Options for accessing the device camera(s) include:</p>
            <ol>
              <li>GbuCFilePicker</li>
              <li>FilePickerUtils.pickFiles</li>
              <li>HTML input tag</li>
              <li>getUserMedia API</li>
            </ol>
            <p>All methods will require the user to grant access to the camera.</p>
            <p>
              Option 1 for GbuCFilePicker is the highly recommended approach. It provides a consistent experience within a RAPID application and
              allows access to the device's native camera overlay.
            </p>
            <p>
              Option 2 is the next recommended choice, where the JET FilePickerUtils can be combined with another GbuC component. This would provide a
              different UI than the standard GbuCFilePicker, but would still integrate seamlessly into a RAPID UI.
            </p>
            <p>
              For more information, visit the <a href="https://gbuconfluence.oraclecorp.com/display/CDSTS/PWA+-+RAPID">RAPID PWA</a> documentation on
              Confluence.
            </p>
          </div>
          <div>
            <GbuLabel class="oj-sm-margin-2x-bottom">GbuCFilePicker</GbuLabel>
            <GbuCFilePicker
              accept={['image/*']}
              capture="user"
              primaryText="Camera"
              secondaryText="Default behavior"
              selectionMode="single"
              onojSelect={onSelectCamera}
            />
            <GbuLabel class="oj-sm-margin-2x-bottom oj-sm-margin-8x-top">GbuCButton w/ FilePickerUtils</GbuLabel>
            <GbuCButton label="Camera" onojAction={onClickCamera} />
            <GbuLabel class="oj-sm-margin-2x-bottom oj-sm-margin-8x-top">HTML input type="file"</GbuLabel>
            <input ref={inputFileRef} type="file" accept="image/*" capture="user" onChange={onChangeCamera} />
          </div>
          <div>
            <GbuLabel class="oj-sm-margin-2x-bottom">Image Preview</GbuLabel>
            <img ref={imagePreviewRef} alt="Preview" class="preview" />
          </div>
          <div>
            <GbuLabel class="oj-sm-margin-2x-bottom">getUserMedia</GbuLabel>
            <GbuCFilePicker
              accept={['image/*']}
              capture="user"
              primaryText="Camera"
              secondaryText="Override with navigator.mediaDevices.getUserMedia"
              selectionMode="single"
              onClickCapture={onClickUserMedia}
            />
            <GbuCButton label="Clear" class="oj-sm-margin-8x-top oj-sm-margin-8x-bottom" onojAction={onClearCamera} />
          </div>
          <div>
            <GbuLabel class="oj-sm-margin-2x-bottom">Video Preview</GbuLabel>
            <video ref={videoPreviewRef} class="preview" />
          </div>
        </div>
      </GbuSection>
    );
  } else if (selection === 'file-system') {
    activeTab = (
      <GbuSection sectionTitle="File System">
        <div class="grid-section">
          <div class="section-grid-area">
            <p>Options for accessing the device file system include:</p>
            <ol>
              <li>GbuCFilePicker</li>
              <li>FilePickerUtils.pickFile</li>
              <li>HTML anchor tag</li>
              <li>showFilePicker APIs</li>
            </ol>
            <p>Options 1 and 2 are recommended for selecting a file, and option 3 is recommended for saving a file.</p>
            <p>
              Option 4 can support both selecting and saving files, but it is <strong>not</strong> recommended since it does not work for mobile
              devices.
            </p>
          </div>
          <div>
            <GbuLabel class="oj-sm-margin-2x-bottom">GbuCFilePicker</GbuLabel>
            <GbuCFilePicker accept={['image/*']} onojSelect={onSelectFile} />
            <GbuLabel class="oj-sm-margin-2x-bottom oj-sm-margin-8x-top">GbuCButton w/ FilePickerUtils</GbuLabel>
            <GbuCButton label="Select File" onojAction={onClickFile} />
          </div>
          <div>
            <GbuLabel class="oj-sm-margin-2x-bottom">File List</GbuLabel>
            <textarea ref={fileListRef} className="text-area-container" />
          </div>
          <div>
            <GbuCButton label="Clear" class="oj-sm-margin-8x-bottom" onojAction={onClearFileList} />
          </div>
          <div>
            <GbuCButton label="Save File List" class="oj-sm-margin-8x-bottom" onojAction={onSaveFileList} />
            <a ref={downloadRef} download="fileList.txt" className="save-file-button">
              Download
            </a>
          </div>
        </div>
      </GbuSection>
    );
  } else if (selection === 'notifications-badging') {
    activeTab = (
      <>
        <GbuSection sectionTitle="Notifications">
          <div className="grid-section">
            <div class="section-grid-area">
              <p>RAPID PWA includes support for:</p>
              <ul>
                <li>checking if notification features are supported</li>
                <li>checking if notification permissions have been granted by the user</li>
                <li>requesting notification permissions from the user</li>
                <li>showing a notification to the user</li>
              </ul>
              <p>
                Notification feature support can vary significantly between browsers and platforms. For sending notifications, best attempts are made
                but are not guaranteed to work for all browsers and platforms.
              </p>
            </div>
            <div>
              <GbuCInputText
                labelHint="Permission status"
                class="oj-sm-margin-8x-bottom"
                value={permissionStatus}
                readonly={true}
                disabled={!areNotificationsAvailable}
              />
              <GbuCButton
                label="Subscribe to Notifications"
                class="oj-sm-margin-8x-bottom"
                onojAction={onSubscribeNotifications}
                disabled={!areNotificationsAvailable}
              />
            </div>
            <div>
              <GbuCInputText
                labelHint="Title"
                class="oj-sm-margin-8x-bottom"
                value={title}
                onvalueChanged={onChangeTitle}
                disabled={!isPermissionGranted}
              />
              <GbuCInputText
                labelHint="Body"
                class="oj-sm-margin-8x-bottom"
                value={body}
                onvalueChanged={onChangeBody}
                disabled={!isPermissionGranted}
              />
              <GbuCButton label="Show Notification" class="oj-sm-margin-8x-bottom" onojAction={onShowNotification} disabled={!isPermissionGranted} />
            </div>
          </div>
        </GbuSection>
        <GbuSection sectionTitle="Badging">
          <div class="grid-section">
            <div class="section-grid-area">
              <p>RAPID PWA includes support for setting and clearing the app badge.</p>
              <p>For setting the app badge, a count may be specified. This is often used to signify how many unread notifications there are.</p>
              <p>
                These APIs are not widely supported by all browsers and platforms, but can be safely called as they include feature checks under the
                hood.
              </p>
              <p>Best attempts will be made for interacting with the app badge, and will usually work for an installed PWA app.</p>
            </div>
            <div>
              <GbuCInputNumber labelHint="Badge count" class="oj-sm-margin-8x-bottom" value={badgeCount} onvalueChanged={onChangeBadgeCount} />
            </div>
            <div>
              <GbuCButton label="Set App Badge" class="oj-sm-margin-8x-bottom oj-sm-margin-4x-end" onojAction={onSetAppBadge} />
              <GbuCButton label="Clear App Badge" class="oj-sm-margin-8x-bottom" onojAction={onClearAppBadge} />
            </div>
          </div>
        </GbuSection>
      </>
    );
  }

  return (
    <div class="oj-sm-padding-3x-top oj-md-padding-6x-top oj-sm-only-margin-3x-horizontal oj-md-only-margin-6x-horizontal oj-lg-margin-10x-horizontal oj-lg-padding-2x-horizontal">
      <GbuTabBar data={tabData} selection={selection} onselectionChanged={onSelectionChanged} class="oj-tabbar-horizontal" edge="top" display="all">
        <template
          slot="itemTemplate"
          render={(item) => (
            <li>
              <a href="#">
                <span class={`oj-tabbar-item-icon ${item.data.icons}`} />
                {item.data.name}
              </a>
            </li>
          )}
        />
      </GbuTabBar>
      {activeTab}
    </div>
  );
};

export default PWA;
