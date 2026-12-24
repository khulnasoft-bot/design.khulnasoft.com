import React from 'react';
import {
  TextInput as RNTextInput,
  type TextInputProps as RNTextInputProps,
} from 'react-native';
import { useTextInputComponent } from '../../external/hooks';
import type { TextInputRef } from '../types';

/**
 * Props for KhulnasoftTextInput component
 */
export interface KhulnasoftTextInputProps extends RNTextInputProps {}

/**
 * KhulnasoftTextInput component that automatically applies global text input
 * configuration from KhulnasoftUINativeProvider.
 *
 * This component is distinct from React Native's TextInput component and
 * merges globally configured props (applied as defaults) with the props
 * passed directly to the component.
 *
 * Global text input props that can be configured:
 * - allowFontScaling: Respect Text Size accessibility settings
 * - maxFontSizeMultiplier: Maximum font scale when allowFontScaling is enabled
 *
 * @example
 * ```tsx
 * <KhulnasoftTextInput value={value} onChangeText={setValue} />
 * ```
 *
 * @example
 * Global configuration in KhulnasoftUINativeProvider:
 * ```tsx
 * <KhulnasoftUINativeProvider config={{
 *   textInputProps: {
 *     allowFontScaling: false,
 *     maxFontSizeMultiplier: 1.5
 *   }
 * }}>
 *   <App />
 * </KhulnasoftUINativeProvider>
 * ```
 */
export const KhulnasoftTextInput = React.forwardRef<
  TextInputRef,
  KhulnasoftTextInputProps
>((props, ref) => {
  const { textInputProps } = useTextInputComponent();

  const mergedProps = Object.assign({}, textInputProps, props);

  return <RNTextInput ref={ref} {...mergedProps} />;
});

KhulnasoftTextInput.displayName = 'KhulnasoftTextInput';
