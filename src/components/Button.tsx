/**
 * MaIzApp Demo - Componente Button
 *
 * Botón primario usando los design tokens de src/theme/tokens.ts.
 */

import { Pressable, StyleSheet, Text, TextStyle, View, ViewStyle } from 'react-native';
import { tokens } from '@/theme/tokens';

export type ButtonVariant = 'primary' | 'outline' | 'ghost';

export interface ButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: ButtonVariant;
  style?: ViewStyle;
  textStyle?: TextStyle;
  loading?: boolean;
}

const baseContainer: ViewStyle = {
  borderRadius: tokens.radii.md,
  paddingVertical: tokens.spacing[4],
  alignItems: 'center',
  justifyContent: 'center',
};

const baseText: TextStyle = {
  fontFamily: tokens.typography.fontFamily,
  fontSize: tokens.typography.size.base,
  fontWeight: tokens.typography.weight.semiBold,
  letterSpacing: tokens.typography.letterSpacing.normal,
};

const variantStyles: Record<ButtonVariant, { container: ViewStyle; text: TextStyle }> = {
  primary: {
    container: { backgroundColor: tokens.colors.primary },
    text: { color: tokens.colors.textInverse },
  },
  outline: {
    container: {
      borderWidth: 1.5,
      borderColor: tokens.colors.primary,
      backgroundColor: 'transparent',
    },
    text: { color: tokens.colors.primary },
  },
  ghost: {
    container: { backgroundColor: 'transparent' },
    text: { color: tokens.colors.textSecondary },
  },
};

export function Button({
  title,
  onPress,
  disabled = false,
  variant = 'primary',
  style,
  textStyle,
  loading = false,
}: ButtonProps) {
  const isDisabled = disabled || loading;
  const variantStyle = variantStyles[variant];

  return (
    <Pressable
      style={[
        baseContainer,
        variantStyle.container,
        style,
        isDisabled ? { opacity: 0.5 } : {},
      ]}
      disabled={isDisabled}
      onPress={isDisabled ? undefined : onPress}
    >
      <Text style={[baseText, variantStyle.text, textStyle]}>
        {loading ? 'Cargando...' : title}
      </Text>
    </Pressable>
  );
}