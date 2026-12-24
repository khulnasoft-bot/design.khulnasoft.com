import type { WithSpringConfig } from 'react-native-reanimated';

export const DISPLAY_NAME = {
  ROOT: 'KhulnasoftUINative.Tabs.Root',
  LIST: 'KhulnasoftUINative.Tabs.List',
  LIST_BACKGROUND: 'KhulnasoftUINative.Tabs.ListBackground',
  SCROLL_VIEW: 'KhulnasoftUINative.Tabs.ScrollView',
  TRIGGER: 'KhulnasoftUINative.Tabs.Trigger',
  LABEL: 'KhulnasoftUINative.Tabs.Label',
  INDICATOR: 'KhulnasoftUINative.Tabs.Indicator',
  SEPARATOR: 'KhulnasoftUINative.Tabs.Separator',
  CONTENT: 'KhulnasoftUINative.Tabs.Content',
} as const;

export const DEFAULT_INDICATOR_SPRING_CONFIG: WithSpringConfig = {
  stiffness: 1200,
  damping: 120,
};
