export const colors = {
  primary:         "#5c3fee",
  secondary:       "#262a33",
  secondaryText:   "#757c8d",
  primaryText:     "#262a33",
  background1:     "#f4f2ff",
  background2:     "#f9f9ff",
  textfieldBg:     "#f7f5ff",
  line1:           "#e3e5e8",
  line2:           "#eeeeec",
  error:           "#e03b3b",
  success:         "#15b001",
  accentBlue:      "#2754f5",
} as const;

export const spacing = {
  1:  2,
  2:  4,
  3:  8,
  4:  12,
  5:  16,
  6:  20,
  7:  24,
  8:  32,
  9:  40,
  10: 48,
  11: 64,
  12: 80,
  13: 96,
} as const;

export const radius = {
  sm: 4,
  md: 8,
  lg: 24,
} as const;

export const typography = {
  fontSans: "Space Grotesk",
  fontMono: "Space Mono",
  sizeDisplay:  40,
  sizeHeading:  18,
  sizeBody:     16,
  sizeCaption:  14,
} as const;
