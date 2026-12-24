import type { ReactNode } from 'react';
import type { KhulnasoftUINativeConfig } from '../khulnasoft-ui-native/types';

/**
 * Configuration object for KhulnasoftUINativeProviderRaw
 *
 * @description
 * A subset of {@link KhulnasoftUINativeConfig} containing only the configuration
 * options supported by the raw provider.
 */
export type KhulnasoftUINativeConfigRaw = Pick<
  KhulnasoftUINativeConfig,
  'textProps' | 'textInputProps' | 'animation' | 'devInfo' | 'isRTL'
>;

/**
 * Props for KhulnasoftUINativeProviderRaw component
 *
 * @interface KhulnasoftUINativeProviderRawProps
 *
 * @description
 * Props for the raw variant of the provider that includes only
 * a subset of functionality from {@link KhulnasoftUINativeProviderProps}.
 */
export interface KhulnasoftUINativeProviderRawProps {
  /**
   * Child components to render within the raw provider
   */
  children: ReactNode;

  /**
   * Configuration object for the raw provider
   *
   * @description
   * A subset of configuration options supported by the raw provider.
   * See {@link KhulnasoftUINativeConfigRaw} for available options.
   */
  config?: KhulnasoftUINativeConfigRaw;
}
