/**
 * Global listeners
 */

import { DEFAULT_EVENT, GlobalEventSystem } from '@gbu/rapid-providers';

// sample subscriptions for events to be used with telemetry
GlobalEventSystem.addEventListener('telemetryComponentEnabled', (callbackProperties, asyncResponse) => {
  // callbackProperties -- and object containing the passed DOM event and globalEventDetails prop from the triggering Enhanced component
  // asyncResponse -- promise returned from async event handlers (function props beginning with 'on')
  console.info('TELEMETRY:: component data', callbackProperties, asyncResponse);
});
// example utilizing the promise passed to the callback
GlobalEventSystem.addEventListener('telemetryRuntimeEnabled', async (callbackProperties, asyncResponse) => {
  console.groupCollapsed('TELEMETRY:: runtime data');
  console.info(callbackProperties, asyncResponse);
  console.groupEnd();
  await asyncResponse;
  console.info('TELEMETRY:: runtime interaction ended');
});

// by default every handled interaction on enhanced components will trigger the DEFAULT_EVENT
// here, closing the message banner will fire this with no additional configuration
GlobalEventSystem.addEventListener(DEFAULT_EVENT, (callbackProperties, asyncResponse) => {
  console.info('default interaction called', callbackProperties, asyncResponse);
});
