/**
 * MaIzApp Demo - Design Tokens
 *
 * Sistema de diseño extraído del archivo de Figma (maizapp).
 * Paleta acorde al dominio agrícola (maíz / campo):
 *
 * - Verde hoja sana: #22C55E
 * - Rojo gusano cogollero: #EF4444
 */

export type ColorScale = {
  50: string;
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;
};

export type SemanticColors = {
  /** Hoja sana (regla de negocio AGENTS.md). */
  healthy: string;
  /** Gusano cogollero / hoja infectada (regla de negocio AGENTS.md). */
  infected: string;
};

export type Palette = {
  /** Verde maíz (marca principal). */
  brand: ColorScale;
  /** Tonos tierra / suelo (secundarios). */
  earth: ColorScale;
  /** Grises neutros. */
  neutral: ColorScale;
  /** Colores semánticos de diagnóstico. */
  semantic: SemanticColors;
  primary: string;
  primaryDark: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceElevated: string;
  border: string;
  borderFocus: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textInverse: string;
  success: string;
  warning: string;
  error: string;
  info: string;
  overlay: string;
};

export type Typography = {
  fontFamily: string;
  size: {
    xs: number;
    sm: number;
    base: number;
    lg: number;
    xl: number;
    '2xl': number;
    '3xl': number;
  };
  lineHeight: {
    tight: number;
    normal: number;
    relaxed: number;
  };
  letterSpacing: {
    tight: number;
    normal: number;
    wide: number;
  };
  weight: {
    regular: 400;
    medium: 500;
    semiBold: 600;
    bold: 700;
  };
};

export type Radii = {
  none: 0;
  sm: number;
  base: number;
  md: number;
  lg: number;
  xl: number;
  full: number;
};

export type Spacing = {
  0: 0;
  1: 4;
  2: 8;
  3: 12;
  4: 16;
  5: 20;
  6: 24;
  8: 32;
  10: 40;
  12: 48;
  16: 64;
  20: 80;
};

export type Shadow = {
  shadowColor: string;
  shadowOffset: { width: number; height: number };
  shadowOpacity: number;
  shadowRadius: number;
  elevation: number;
};

export type Shadows = {
  sm: Shadow;
  md: Shadow;
  lg: Shadow;
};

export type Transitions = {
  fast: string;
  base: string;
  slow: string;
};

export interface Tokens {
  colors: Palette;
  typography: Typography;
  radii: Radii;
  spacing: Spacing;
  shadows: Shadows;
  transitions: Transitions;
}

const colorScale: ColorScale = {
  50: '#F0FDF4',
  100: '#DCFCE7',
  200: '#BBF7D0',
  300: '#86EFAC',
  400: '#4ADE80',
  500: '#22C55E',
  600: '#16A34A',
  700: '#15803D',
  800: '#166534',
  900: '#14532D',
};

const earthScale: ColorScale = {
  50: '#FDFCF8',
  100: '#F7F5EE',
  200: '#E7E5DD',
  300: '#D6D3D1',
  400: '#A8A29E',
  500: '#78716C',
  600: '#57534E',
  700: '#44403C',
  800: '#292524',
  900: '#1C1917',
};

const neutralScale: ColorScale = {
  50: '#FAFAFA',
  100: '#F5F5F5',
  200: '#E5E5E5',
  300: '#D4D4D4',
  400: '#A3A3A3',
  500: '#737373',
  600: '#525252',
  700: '#404040',
  800: '#262626',
  900: '#171717',
};

export const tokens: Tokens = {
  colors: {
    brand: colorScale,
    earth: earthScale,
    neutral: neutralScale,
    semantic: {
      healthy: '#22C55E',
      infected: '#EF4444',
    },
    primary: '#15803D',
    primaryDark: '#166534',
    secondary: '#16A34A',
    background: '#FAF9F0',
    surface: '#FFFFFF',
    surfaceElevated: '#FFFFFF',
    border: '#E5E7EB',
    borderFocus: '#15803D',
    textPrimary: '#111827',
    textSecondary: '#4B5563',
    textMuted: '#9CA3AF',
    textInverse: '#FFFFFF',
    success: '#22C55E',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
    overlay: 'rgba(0, 0, 0, 0.5)',
  },
  typography: {
    fontFamily: 'Inter',
    size: {
      xs: 12,
      sm: 14,
      base: 16,
      lg: 18,
      xl: 20,
      '2xl': 24,
      '3xl': 30,
    },
    lineHeight: {
      tight: 20,
      normal: 24,
      relaxed: 28,
    },
    letterSpacing: {
      tight: -0.5,
      normal: 0,
      wide: 0.5,
    },
    weight: {
      regular: 400,
      medium: 500,
      semiBold: 600,
      bold: 700,
    },
  },
  radii: {
    none: 0,
    sm: 4,
    base: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999,
  },
  spacing: {
    0: 0,
    1: 4,
    2: 8,
    3: 12,
    4: 16,
    5: 20,
    6: 24,
    8: 32,
    10: 40,
    12: 48,
    16: 64,
    20: 80,
  },
  shadows: {
    sm: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    md: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 3,
    },
    lg: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.12,
      shadowRadius: 16,
      elevation: 5,
    },
  },
  transitions: {
    fast: '200ms',
    base: '300ms',
    slow: '500ms',
  },
};