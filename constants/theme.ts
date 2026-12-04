import { Platform } from 'react-native';

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const C = {
  bg: '#F3F1E8',
  paper: '#FFFEFA',
  sheet: '#FBF8EE',
  ink: '#13241D',
  muted: '#5A6A62',
  line: '#E0DACA',
  brand: '#173A30',
  brand2: '#21503F',
  onBrand: '#F4F8E6',
  lime: '#D6EC6A',
  soft: '#E6EEDF',
  hi: '#B3261E',
  lo: '#1F5EA8',
  warn: '#8A5300',
  warnBg: '#FFF4D6',
  okBg: '#DCEFD9',
  ok: '#1D5A34',
  stopBg: '#F3E1DF',
  allergyBg: '#FBE9E7',
  allergy: '#7D221C',
  scrim: 'rgba(11,19,15,0.55)',
};

export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
