export const COLORS = {
  primary: '#3B6D11', // Forest Green
  primaryDark: '#2C520C',
  primaryLight: '#E0FFC6',
  secondary: '#1A1A18', // Dark charcoal/black
  secondaryDark: '#0D0D0C',
  secondaryLight: '#F2F2F0',
  tertiary: '#9A407B', // Grape/magenta
  tertiaryLight: '#FCEBF5',
  neutralBg: '#F7F7F6', // Off-white canvas
  neutralCard: '#FFFFFF', // Clean white card panels
  border: '#E5E5E2', // Fine lines, dividers, input borders
  text: '#1A1A18',
  textSecondary: '#6B6B69',
  textLight: '#A3A39F',
  white: '#FFFFFF',
  
  // Statuses & Priority styling (text + background pairs)
  priority: {
    High: {
      text: '#C0392B',
      bg: '#FFF0F0',
    },
    Medium: {
      text: '#B9770E',
      bg: '#FEF5E7',
    },
    Low: {
      text: '#3B6D11',
      bg: '#E0FFC6',
    },
  },
  
  status: {
    Pending: '#7F7F7F',
    Completed: '#3B6D11',
  },
  
  error: '#C0392B',
  errorLight: '#FFF0F0',
  success: '#3B6D11',
  warning: '#E67E22',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const BORDER_RADIUS = {
  xs: 4,
  sm: 6,
  md: 8, // For inputs and buttons
  lg: 12, // For task cards and main containers
  xl: 16,
  round: 9999,
};

export const SHADOWS = {
  small: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  medium: {
    shadowColor: '#1A1A18',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 3,
  },
  large: {
    shadowColor: '#1A1A18',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 5,
  },
};

export const TYPOGRAPHY = {
  fontFamily: {
    regular: 'System', // Will default to Inter/Roboto/San Francisco system-wide
    medium: 'System',
    bold: 'System',
  },
  fontSize: {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 17,
    xl: 20,
    xxl: 24,
    xxxl: 32,
  },
  lineHeight: {
    xs: 14,
    sm: 18,
    md: 22,
    lg: 26,
    xl: 30,
    xxl: 34,
  },
};
