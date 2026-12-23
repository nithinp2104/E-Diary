/**
 * E-Diary design tokens, derived from the E-Diary mobile UI screen pack.
 * Screens and components must reference these values instead of hardcoding styles.
 */
import { Platform, type TextStyle, type ViewStyle } from 'react-native';

export const colors = {
  /** Maroon brand colour: buttons, links, header bands, selected states. */
  primary: '#7F1D2D',
  primaryPressed: '#621522',
  primarySoft: '#F8E1E4',
  onPrimary: '#FFFFFF',

  /** Golden-yellow accent: highlights, progress, badges, logo ring. Never used for body text on white. */
  accent: '#F5B400',
  accentPressed: '#D99A00',
  accentSoft: '#FFF4D1',
  accentBorder: '#F6D77A',
  onAccent: '#4A0F19',

  background: '#FBF6EE',
  surface: '#FFFFFF',
  surfaceMuted: '#FDF9F3',

  text: '#2B1418',
  textSecondary: '#5E4A4D',
  textMuted: '#7A6568',
  textDisabled: '#AE9EA0',

  border: '#EFE3D6',
  borderStrong: '#DCC9B8',

  danger: '#C62828',
  dangerSoft: '#FDF0F0',
  dangerBorder: '#F5C2C2',
  success: '#2E7D32',
  successSoft: '#F1F8EE',
  successBorder: '#C5E1B9',
  info: '#7F1D2D',
  infoSoft: '#FFF6DB',
  infoBorder: '#F6D77A',
  warning: '#B45309',
  warningSoft: '#FFF8E6',

  /** Welcome (splash) screen and brand logo. */
  splashBackground: '#3D0A13',
  brandRing: '#F5B400',
  brandBolt: '#E3262F',

  /** Maroon header band shared by every screen. */
  hero: '#7F1D2D',
  heroDeep: '#5A1220',
  heroDecor: 'rgba(255, 196, 46, 0.12)',
  onPrimaryMuted: '#FFE3A3',
  backdrop: 'rgba(43, 10, 18, 0.6)',

  /** Holiday calendar (2027 GO): general (offices closed) and optional holidays. */
  holiday: '#C62828',
  holidaySoft: '#FDE8E8',
  holidayBorder: '#F2B8B8',
  optionalHoliday: '#7B2D8E',
  optionalHolidaySoft: '#F4E8F7',
  optionalHolidayBorder: '#DDBCE6',

  disabled: '#DCC9B8',
  overlay: 'rgba(251, 246, 238, 0.96)',
} as const;

export const fontSizes = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 22,
  xxl: 28,
  hero: 30,
  price: 48,
} as const;

export const lineHeights = {
  xs: 16,
  sm: 20,
  md: 24,
  lg: 26,
  xl: 30,
  xxl: 36,
  hero: 38,
  price: 56,
} as const;

export const fontWeights = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const satisfies Record<string, TextStyle['fontWeight']>;

export const typography = {
  hero: { fontSize: fontSizes.hero, lineHeight: lineHeights.hero, fontWeight: fontWeights.bold, letterSpacing: -0.3 },
  price: { fontSize: fontSizes.price, lineHeight: lineHeights.price, fontWeight: fontWeights.bold, letterSpacing: -1 },
  display: { fontSize: fontSizes.xxl, lineHeight: lineHeights.xxl, fontWeight: fontWeights.bold },
  title: { fontSize: fontSizes.xl, lineHeight: lineHeights.xl, fontWeight: fontWeights.bold },
  heading: { fontSize: fontSizes.lg, lineHeight: lineHeights.lg, fontWeight: fontWeights.semibold },
  body: { fontSize: fontSizes.md, lineHeight: lineHeights.md, fontWeight: fontWeights.regular },
  bodyStrong: { fontSize: fontSizes.md, lineHeight: lineHeights.md, fontWeight: fontWeights.semibold },
  label: { fontSize: fontSizes.sm, lineHeight: lineHeights.sm, fontWeight: fontWeights.semibold },
  small: { fontSize: fontSizes.sm, lineHeight: lineHeights.sm, fontWeight: fontWeights.regular },
  caption: { fontSize: fontSizes.xs, lineHeight: lineHeights.xs, fontWeight: fontWeights.regular },
  overline: {
    fontSize: fontSizes.xs,
    lineHeight: lineHeights.xs,
    fontWeight: fontWeights.bold,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  link: { fontSize: fontSizes.sm, lineHeight: lineHeights.sm, fontWeight: fontWeights.semibold },
} as const satisfies Record<string, TextStyle>;

export type TypographyVariant = keyof typeof typography;

/** Elegant serif for display headings (system fonts, no download needed). */
export const fontFamilies = {
  serif: Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia, "Times New Roman", serif' }),
} as const;

export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 48,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 999,
} as const;

export const sizes = {
  inputHeight: 52,
  buttonHeight: 52,
  buttonHeightSm: 40,
  minTouchTarget: 44,
  brandMark: 36,
  statusIcon: 64,
  successIcon: 88,
  radio: 22,
  maxContentWidth: 480,
  borderWidth: 1,
  borderWidthFocus: 1.5,
} as const;

export const shadows = {
  card: Platform.select<ViewStyle>({
    ios: {
      shadowColor: '#3D0A13',
      shadowOpacity: 0.08,
      shadowRadius: 20,
      shadowOffset: { width: 0, height: 8 },
    },
    android: { elevation: 4 },
    default: { boxShadow: '0 8px 24px rgba(61, 10, 19, 0.08)' },
  }),
  button: Platform.select<ViewStyle>({
    ios: {
      shadowColor: '#7F1D2D',
      shadowOpacity: 0.25,
      shadowRadius: 10,
      shadowOffset: { width: 0, height: 4 },
    },
    android: { elevation: 3 },
    default: { boxShadow: '0 4px 12px rgba(127, 29, 45, 0.28)' },
  }),
} as const;

export const cardStyle: ViewStyle = {
  backgroundColor: colors.surface,
  borderRadius: radius.xl,
  borderWidth: sizes.borderWidth,
  borderColor: colors.border,
  padding: spacing.xxl,
  ...shadows.card,
};

/**
 * Soft category tints (avatars, icon tiles, banners). `from`/`to` drive the
 * gradient behind initials, `fg` is the text/icon colour drawn on top.
 */
export const tones = {
  maroon: { from: '#F8E1E4', to: '#EBB3BC', fg: '#7F1D2D', solid: '#7F1D2D', solidDeep: '#5A1220' },
  gold: { from: '#FFF1C7', to: '#F7D673', fg: '#7A4E00', solid: '#C98F00', solidDeep: '#8F6400' },
  sand: { from: '#F3E3CF', to: '#E0C39E', fg: '#6B4423', solid: '#B45309', solidDeep: '#8A3F07' },
  wine: { from: '#F4DDE8', to: '#E0AFC6', fg: '#6E1E45', solid: '#8E2A5A', solidDeep: '#661B40' },
  olive: { from: '#ECEBD2', to: '#D3D1A2', fg: '#4F4E16', solid: '#7A7A22', solidDeep: '#585816' },
  peach: { from: '#FBE6D4', to: '#F0C7A4', fg: '#8A3F07', solid: '#C2410C', solidDeep: '#9A3412' },
} as const;

export type Tone = keyof typeof tones;
