/**
 * MaIzApp Demo - Componente Card
 *
 * Tarjeta base con borde, radio y sombra usando los design tokens.
 */

import {
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { tokens } from '@/theme/tokens';

export interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  padding?: number;
  elevated?: boolean;
}

export function Card({
  children,
  style,
  padding = tokens.spacing[4],
  elevated = false,
}: CardProps) {
  return (
    <View
      style={[
        styles.container,
        elevated ? styles.elevated : {},
        { padding },
        style,
      ]}
    >
      {children}
    </View>
  );
}

export interface CardHeaderProps {
  title: string;
  subtitle?: string;
  titleStyle?: TextStyle;
  subtitleStyle?: TextStyle;
  containerStyle?: ViewStyle;
}

export function CardHeader({
  title,
  subtitle,
  titleStyle,
  subtitleStyle,
  containerStyle,
}: CardHeaderProps) {
  return (
    <View style={[styles.header, containerStyle]}>
      <Text style={[styles.title, titleStyle]}>{title}</Text>
      {subtitle && (
        <Text style={[styles.subtitle, subtitleStyle]}>
          {subtitle}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: tokens.colors.surfaceElevated,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    borderRadius: tokens.radii.lg,
  },
  elevated: {
    ...tokens.shadows.md,
  },
  header: {
    marginBottom: tokens.spacing[3],
  },
  title: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.lg,
    fontWeight: tokens.typography.weight.bold,
    color: tokens.colors.textPrimary,
  },
  subtitle: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.sm,
    color: tokens.colors.textSecondary,
    marginTop: tokens.spacing[1],
  },
});