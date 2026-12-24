/**
 * Display names for the Select components
 */
export const DISPLAY_NAME = {
  ROOT: 'KhulnasoftUINative.Select.Root',
  TRIGGER: 'KhulnasoftUINative.Select.Trigger',
  TRIGGER_BACKGROUND: 'KhulnasoftUINative.Select.TriggerBackground',
  VALUE: 'KhulnasoftUINative.Select.Value',
  PORTAL: 'KhulnasoftUINative.Select.Portal',
  OVERLAY: 'KhulnasoftUINative.Select.Overlay',
  CONTENT: 'KhulnasoftUINative.Select.Content',
  CONTENT_BACKGROUND: 'KhulnasoftUINative.Select.ContentBackground',
  ITEM: 'KhulnasoftUINative.Select.Item',
  ITEM_LABEL: 'KhulnasoftUINative.Select.ItemLabel',
  ITEM_DESCRIPTION: 'KhulnasoftUINative.Select.ItemDescription',
  ITEM_INDICATOR: 'KhulnasoftUINative.Select.ItemIndicator',
  LIST_LABEL: 'KhulnasoftUINative.Select.ListLabel',
  CLOSE: 'KhulnasoftUINative.Select.Close',
  TRIGGER_INDICATOR: 'KhulnasoftUINative.Select.TriggerIndicator',
  CHEVRON_DOWN_ICON: 'KhulnasoftUINative.Select.ChevronDownIcon',
} as const;

/**
 * Default icon size for the indicator
 */
export const DEFAULT_ICON_SIZE = 16;

/**
 * Spring configuration for indicator animation
 */
export const INDICATOR_SPRING_CONFIG = {
  damping: 140,
  stiffness: 1000,
  mass: 4,
};

/**
 * Default offset from trigger element
 */
export const DEFAULT_OFFSET = 8;

/**
 * Default alignment offset
 */
export const DEFAULT_ALIGN_OFFSET = 0;

/**
 * Default screen edge insets
 */
export const DEFAULT_INSETS = {
  top: 12,
  bottom: 12,
  left: 12,
  right: 12,
};
