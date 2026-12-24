import type { DemoItem } from '@/demos';

export const demos: Record<string, DemoItem> = {
  'accordion-basic': {
    file: 'en/accordion/basic.tsx',
    loader: () => import('./accordion/basic').then((m) => m.Basic),
  },
  'alert-basic': {
    file: 'en/alert/basic.tsx',
    loader: () => import('./alert/basic').then((m) => m.Basic),
  },
  'alert-dialog-basic': {
    file: 'en/alert-dialog/basic.tsx',
    loader: () => import('./alert-dialog/basic').then((m) => m.Basic),
  },
  'alert-variants': {
    file: 'en/alert/variants.tsx',
    loader: () => import('./alert/variants').then((m) => m.Variants),
  },
  'autocomplete-basic': {
    file: 'en/autocomplete/basic.tsx',
    loader: () => import('./autocomplete/basic').then((m) => m.Basic),
  },
  'avatar-basic': {
    file: 'en/avatar/basic.tsx',
    loader: () => import('./avatar/basic').then((m) => m.Basic),
  },
  'avatar-group-basic': {
    file: 'en/avatar-group/basic.tsx',
    loader: () => import('./avatar-group/basic').then((m) => m.Basic),
  },
  'avatar-sizes': {
    file: 'en/avatar/sizes.tsx',
    loader: () => import('./avatar/sizes').then((m) => m.Sizes),
  },
  'badge-basic': {
    file: 'en/badge/basic.tsx',
    loader: () => import('./badge/basic').then((m) => m.Basic),
  },
  'badge-variants': {
    file: 'en/badge/variants.tsx',
    loader: () => import('./badge/variants').then((m) => m.Variants),
  },
  'breadcrumbs-basic': {
    file: 'en/breadcrumbs/basic.tsx',
    loader: () => import('./breadcrumbs/basic').then((m) => m.Basic),
  },
  'button-basic': {
    file: 'en/button/basic.tsx',
    loader: () => import('./button/basic').then((m) => m.Basic),
  },
  'button-group-basic': {
    file: 'en/button-group/basic.tsx',
    loader: () => import('./button-group/basic').then((m) => m.Basic),
  },
  'button-icons': {
    file: 'en/button/icons.tsx',
    loader: () => import('./button/icons').then((m) => m.Icons),
  },
  'button-sizes': {
    file: 'en/button/sizes.tsx',
    loader: () => import('./button/sizes').then((m) => m.Sizes),
  },
  'calendar-basic': {
    file: 'en/calendar/basic.tsx',
    loader: () => import('./calendar/basic').then((m) => m.Basic),
  },
  'card-basic': {
    file: 'en/card/basic.tsx',
    loader: () => import('./card/basic').then((m) => m.Basic),
  },
  'card-variants': {
    file: 'en/card/variants.tsx',
    loader: () => import('./card/variants').then((m) => m.Variants),
  },
  'checkbox-basic': {
    file: 'en/checkbox/basic.tsx',
    loader: () => import('./checkbox/basic').then((m) => m.Basic),
  },
  'checkbox-group-basic': {
    file: 'en/checkbox-group/basic.tsx',
    loader: () => import('./checkbox-group/basic').then((m) => m.Basic),
  },
  'chip-basic': {
    file: 'en/chip/basic.tsx',
    loader: () => import('./chip/basic').then((m) => m.Basic),
  },
  'close-button-basic': {
    file: 'en/close-button/basic.tsx',
    loader: () => import('./close-button/basic').then((m) => m.Basic),
  },
  'color-swatch-basic': {
    file: 'en/color-swatch/basic.tsx',
    loader: () => import('./color-swatch/basic').then((m) => m.Basic),
  },
  'combo-box-basic': {
    file: 'en/combo-box/basic.tsx',
    loader: () => import('./combo-box/basic').then((m) => m.Basic),
  },
  'date-field-basic': {
    file: 'en/date-field/basic.tsx',
    loader: () => import('./date-field/basic').then((m) => m.Basic),
  },
  'date-range-picker-basic': {
    file: 'en/date-range-picker/basic.tsx',
    loader: () => import('./date-range-picker/basic').then((m) => m.Basic),
  },
  'description-basic': {
    file: 'en/description/basic.tsx',
    loader: () => import('./description/basic').then((m) => m.Basic),
  },
  'disclosure-basic': {
    file: 'en/disclosure/basic.tsx',
    loader: () => import('./disclosure/basic').then((m) => m.Basic),
  },
  'disclosure-group-basic': {
    file: 'en/disclosure-group/basic.tsx',
    loader: () => import('./disclosure-group/basic').then((m) => m.Basic),
  },
  'drawer-basic': {
    file: 'en/drawer/basic.tsx',
    loader: () => import('./drawer/basic').then((m) => m.Basic),
  },
  'dropdown-basic': {
    file: 'en/dropdown/basic.tsx',
    loader: () => import('./dropdown/basic').then((m) => m.Basic),
  },
  'empty-state-basic': {
    file: 'en/empty-state/basic.tsx',
    loader: () => import('./empty-state/basic').then((m) => m.Basic),
  },
  'fieldset-basic': {
    file: 'en/fieldset/basic.tsx',
    loader: () => import('./fieldset/basic').then((m) => m.Basic),
  },
  'form-basic': {
    file: 'en/form/basic.tsx',
    loader: () => import('./form/basic').then((m) => m.Basic),
  },
  'input-basic': {
    file: 'en/input/basic.tsx',
    loader: () => import('./input/basic').then((m) => m.Basic),
  },
  'input-group-basic': {
    file: 'en/input-group/basic.tsx',
    loader: () => import('./input-group/basic').then((m) => m.Basic),
  },
  'input-otp-basic': {
    file: 'en/input-otp/basic.tsx',
    loader: () => import('./input-otp/basic').then((m) => m.Basic),
  },
  'input-states': {
    file: 'en/input/states.tsx',
    loader: () => import('./input/states').then((m) => m.States),
  },
  'kbd-basic': {
    file: 'en/kbd/basic.tsx',
    loader: () => import('./kbd/basic').then((m) => m.Basic),
  },
  'link-basic': {
    file: 'en/link/basic.tsx',
    loader: () => import('./link/basic').then((m) => m.Basic),
  },
  'menu-basic': {
    file: 'en/menu/basic.tsx',
    loader: () => import('./menu/basic').then((m) => m.Basic),
  },
  'meter-basic': {
    file: 'en/meter/basic.tsx',
    loader: () => import('./meter/basic').then((m) => m.Basic),
  },
  'modal-basic': {
    file: 'en/modal/basic.tsx',
    loader: () => import('./modal/basic').then((m) => m.Basic),
  },
  'number-field-basic': {
    file: 'en/number-field/basic.tsx',
    loader: () => import('./number-field/basic').then((m) => m.Basic),
  },
  'pagination-basic': {
    file: 'en/pagination/basic.tsx',
    loader: () => import('./pagination/basic').then((m) => m.Basic),
  },
  'popover-basic': {
    file: 'en/popover/basic.tsx',
    loader: () => import('./popover/basic').then((m) => m.Basic),
  },
  'progress-bar-basic': {
    file: 'en/progress-bar/basic.tsx',
    loader: () => import('./progress-bar/basic').then((m) => m.Basic),
  },
  'progress-circle-basic': {
    file: 'en/progress-circle/basic.tsx',
    loader: () => import('./progress-circle/basic').then((m) => m.Basic),
  },
  'radio-basic': {
    file: 'en/radio/basic.tsx',
    loader: () => import('./radio/basic').then((m) => m.Basic),
  },
  'radio-group-basic': {
    file: 'en/radio-group/basic.tsx',
    loader: () => import('./radio-group/basic').then((m) => m.Basic),
  },
  'range-calendar-basic': {
    file: 'en/range-calendar/basic.tsx',
    loader: () => import('./range-calendar/basic').then((m) => m.Basic),
  },
  'scroll-shadow-basic': {
    file: 'en/scroll-shadow/basic.tsx',
    loader: () => import('./scroll-shadow/basic').then((m) => m.Basic),
  },
  'search-field-basic': {
    file: 'en/search-field/basic.tsx',
    loader: () => import('./search-field/basic').then((m) => m.Basic),
  },
  'select-basic': {
    file: 'en/select/basic.tsx',
    loader: () => import('./select/basic').then((m) => m.Basic),
  },
  'separator-basic': {
    file: 'en/separator/basic.tsx',
    loader: () => import('./separator/basic').then((m) => m.Basic),
  },
  'sheet-basic': {
    file: 'en/sheet/basic.tsx',
    loader: () => import('./sheet/basic').then((m) => m.Basic),
  },
  'skeleton-basic': {
    file: 'en/skeleton/basic.tsx',
    loader: () => import('./skeleton/basic').then((m) => m.Basic),
  },
  'slider-basic': {
    file: 'en/slider/basic.tsx',
    loader: () => import('./slider/basic').then((m) => m.Basic),
  },
  'spinner-basic': {
    file: 'en/spinner/basic.tsx',
    loader: () => import('./spinner/basic').then((m) => m.Basic),
  },
  'switch-basic': {
    file: 'en/switch/basic.tsx',
    loader: () => import('./switch/basic').then((m) => m.Basic),
  },
  'switch-group-basic': {
    file: 'en/switch-group/basic.tsx',
    loader: () => import('./switch-group/basic').then((m) => m.Basic),
  },
  'table-basic': {
    file: 'en/table/basic.tsx',
    loader: () => import('./table/basic').then((m) => m.Basic),
  },
  'tabs-basic': {
    file: 'en/tabs/basic.tsx',
    loader: () => import('./tabs/basic').then((m) => m.Basic),
  },
  'tag-basic': {
    file: 'en/tag/basic.tsx',
    loader: () => import('./tag/basic').then((m) => m.Basic),
  },
  'tag-group-basic': {
    file: 'en/tag-group/basic.tsx',
    loader: () => import('./tag-group/basic').then((m) => m.Basic),
  },
  'textarea-basic': {
    file: 'en/textarea/basic.tsx',
    loader: () => import('./textarea/basic').then((m) => m.Basic),
  },
  'time-field-basic': {
    file: 'en/time-field/basic.tsx',
    loader: () => import('./time-field/basic').then((m) => m.Basic),
  },
  'toast-basic': {
    file: 'en/toast/basic.tsx',
    loader: () => import('./toast/basic').then((m) => m.Basic),
  },
  'toggle-button-basic': {
    file: 'en/toggle-button/basic.tsx',
    loader: () => import('./toggle-button/basic').then((m) => m.Basic),
  },
  'toggle-button-group-basic': {
    file: 'en/toggle-button-group/basic.tsx',
    loader: () => import('./toggle-button-group/basic').then((m) => m.Basic),
  },
  'toolbar-basic': {
    file: 'en/toolbar/basic.tsx',
    loader: () => import('./toolbar/basic').then((m) => m.Basic),
  },
  'tooltip-basic': {
    file: 'en/tooltip/basic.tsx',
    loader: () => import('./tooltip/basic').then((m) => m.Basic),
  },
  'tooltip-positions': {
    file: 'en/tooltip/positions.tsx',
    loader: () => import('./tooltip/positions').then((m) => m.Positions),
  },
  'typography-basic': {
    file: 'en/typography/basic.tsx',
    loader: () => import('./typography/basic').then((m) => m.Basic),
  },
};
