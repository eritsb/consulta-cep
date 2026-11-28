import { MD3DarkTheme } from 'react-native-paper';

export const colors = {
  background: '#0B1220',
  surface: '#151F32',
  surfaceAlt: '#1B2740',
  border: '#26344D',
  primary: '#3B82F6',
  primaryPressed: '#2563EB',
  text: '#F8FAFC',
  textMuted: '#94A3B8',
  danger: '#F87171',
  dangerSurface: '#2A1520',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 20,
  xl: 28,
};

export const theme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: colors.primary,
    onPrimary: '#FFFFFF',
    primaryContainer: colors.primaryPressed,
    onPrimaryContainer: '#DBEAFE',
    secondary: colors.textMuted,
    onSecondary: colors.background,
    background: colors.background,
    onBackground: colors.text,
    surface: colors.surface,
    onSurface: colors.text,
    surfaceVariant: colors.surfaceAlt,
    onSurfaceVariant: colors.textMuted,
    outline: colors.border,
    outlineVariant: colors.border,
    error: colors.danger,
    onError: '#450A0A',
    errorContainer: colors.dangerSurface,
    onErrorContainer: colors.danger,
    elevation: {
      ...MD3DarkTheme.colors.elevation,
      level0: 'transparent',
      level1: colors.surface,
      level2: colors.surfaceAlt,
      level3: colors.surfaceAlt,
    },
  },
};
