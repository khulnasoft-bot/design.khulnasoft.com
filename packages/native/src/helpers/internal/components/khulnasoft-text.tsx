import React from 'react';
import { Text as RNText, type TextProps as RNTextProps } from 'react-native';
import { useTextComponent } from '../../external/hooks';
import { cn } from '../../external/utils';
import type { TextRef } from '../types';

/**
 * Props for KhulnasoftText component
 */
export interface KhulnasoftTextProps extends RNTextProps {
  /**
   * Additional CSS classes that will be merged with the default 'khulnasoft-text' class (font-normal)
   */
  className?: string;
}

/**
 * KhulnasoftText component that automatically applies global text configuration
 * from KhulnasoftUINativeProvider.
 *
 * This component is distinct from React Native's Text component and includes
 * a default 'khulnasoft-text' className (font-normal, base layer) that can be extended via the className prop.
 *
 * Global text props that can be configured:
 * - adjustsFontSizeToFit: Auto-scale text to fit constraints
 * - allowFontScaling: Respect Text Size accessibility settings
 * - maxFontSizeMultiplier: Maximum font scale when allowFontScaling is enabled
 * - minimumFontScale: Minimum scale when adjustsFontSizeToFit is enabled (iOS only)
 *
 * @example
 * ```tsx
 * <KhulnasoftText>Hello World</KhulnasoftText>
 * ```
 *
 * @example
 * With custom className:
 * ```tsx
 * <KhulnasoftText className="text-lg font-bold">Hello World</KhulnasoftText>
 * ```
 *
 * @example
 * Global configuration in KhulnasoftUINativeProvider:
 * ```tsx
 * <KhulnasoftUINativeProvider config={{
 *   textProps: {
 *     allowFontScaling: false,
 *     adjustsFontSizeToFit: false,
 *     maxFontSizeMultiplier: 1.5
 *   }
 * }}>
 *   <App />
 * </KhulnasoftUINativeProvider>
 * ```
 */
export const KhulnasoftText = React.forwardRef<TextRef, KhulnasoftTextProps>(
  (props, ref) => {
    const { className, ...restProps } = props;
    const { textProps } = useTextComponent();

    const mergedProps = Object.assign({}, textProps, restProps);

    return (
      <RNText
        ref={ref}
        className={cn('khulnasoft-text', className)}
        {...mergedProps}
      />
    );
  },
);

KhulnasoftText.displayName = 'KhulnasoftText';
