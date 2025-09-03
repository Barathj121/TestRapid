import image1 from '../../../../images/hcm/placeholder-female-01.png';
import image2 from '../../../../images/hcm/placeholder-male-01.png';
import type { AggregateJsonMetadata } from '@gbu/rapid-models';

export const IN_APP_NAV_ITEMS = [
  {
    badgeValue: 99,
    id: 'general-overview',
    label: 'General Overview',
    icon: 'oj-ux-ico-share',
  },
  {
    badgeValue: 100,
    id: 'create-edit-drawer',
    label: 'Create Edit Drawer',
    icon: 'oj-ux-ico-anchor',
  },
];

export const CONTEXT_MENU_ITEMS = [
  {
    id: 'wearables',
    label: 'Wearables',
    address: '369 yellow street',
    avatarSrc: image1,
    avatarInitials: 'AP',
    iconClass: 'oj-ux-ico-anchor',
    iconAltText: 'AnchorIcon',
  },
  {
    id: 'computerAccessories',
    label: 'Computer Accessories',
    address: '647 abc street',
    avatarSrc: image2,
    avatarInitials: 'AP',
    iconClass: 'oj-ux-ico-anchor',
    iconAltText: 'AnchorIcon',
  },
  {
    id: 'smartWatches',
    label: 'Smart Watches',
    address: '785 xyz street',
    avatarSrc: image1,
    avatarInitials: 'AP',
    iconClass: 'oj-ux-ico-anchor',
    iconAltText: 'AnchorIcon',
  },
  {
    id: 'Audio',
    label: 'Audio',
    address: '123 red street',
    avatarSrc: image2,
    avatarInitials: 'AP',
    iconClass: 'oj-ux-ico-anchor',
    iconAltText: 'AnchorIcon',
  },
  {
    id: 'tablets',
    label: 'Tablets',
    address: '345 black street',
    avatarSrc: image1,
    avatarInitials: 'AP',
    iconClass: 'oj-ux-ico-anchor',
    iconAltText: 'AnchorIcon',
  },
  {
    id: 'laptops',
    label: 'Laptops',
    address: '457 green street',
    avatarSrc: image2,
    avatarInitials: 'AP',
    iconClass: 'oj-ux-ico-anchor',
    iconAltText: 'AnchorIcon',
  },
];

const itemProperties: AggregateJsonMetadata = {
  type: 'array',
  description: 'List of filters for UI consumers.',
  discriminator: 'filter',
  polymorphicTypes: {
    commentsLOV: {
      properties: {
        value: {
          type: 'string',
          labelHint: 'Comments',
          readonly: false,
          componentType: 'oj-input-text',
          optionsKeys: {
            label: 'label',
            value: 'value',
          },
        },
      },
    },
  },
  labelHint: 'items',
  properties: {
    filter: {
      type: 'string',
      description: 'Defines a unique filter within a smart query.  The value is used as the discriminator for a polymorphic collection of filters.',
      optionsKeys: {
        value: 'value',
        label: 'label',
      },
      labelHint: 'filter',
      required: true,
      readonly: true,
    },
    label: {
      type: 'string',
      description: 'Localized human readable name given to describe the filter.',
      labelHint: 'label',
      required: true,
      readonly: true,
    },
    count: {
      type: 'integer',
      description: 'Aggregate count associated with some types filters.',
      labelHint: 'count',
      readonly: true,
    },
  },
};

export const FILTER_METADATA: AggregateJsonMetadata = {
  type: 'object',
  labelHint: 'SmartSearchResponse',
  properties: {
    items: itemProperties,
  },
};
