// Premium theme configuration inspired by Robinhood, CashApp, and OKX
// Features smooth gradients, glass morphism, and sophisticated color palette

export const theme = {
  colors: {
    // Primary brand colors - sophisticated green for growth
    primary: '#00D4AA',
    primaryDark: '#00A88A',
    primaryLight: '#4DE8D1',
    primaryGradient: ['#00D4AA', '#00F5CC'],
    
    // Accent colors for contrast
    accent: '#FF6B6B',
    accentDark: '#FF4757',
    accentLight: '#FF8787',
    
    // Sentiment colors
    bullish: '#00D4AA',
    bearish: '#FF6B6B',
    neutral: '#8B92A9',
    
    // Background colors - dark theme first
    background: '#0A0E1A',
    backgroundSecondary: '#141823',
    backgroundTertiary: '#1C2230',
    backgroundElevated: '#242B3D',
    
    // Card and surface colors with glass effect
    surface: 'rgba(255, 255, 255, 0.05)',
    surfaceElevated: 'rgba(255, 255, 255, 0.08)',
    surfacePressed: 'rgba(255, 255, 255, 0.03)',
    
    // Text colors
    text: '#FFFFFF',
    textSecondary: '#8B92A9',
    textTertiary: '#5A6278',
    textInverse: '#0A0E1A',
    
    // Utility colors
    success: '#00D4AA',
    warning: '#FFB800',
    error: '#FF4757',
    info: '#4A90E2',
    
    // Chart colors
    chartPrimary: '#00D4AA',
    chartSecondary: '#4A90E2',
    chartTertiary: '#FFB800',
    chartGrid: 'rgba(139, 146, 169, 0.1)',
    
    // Border and divider
    border: 'rgba(139, 146, 169, 0.2)',
    borderLight: 'rgba(139, 146, 169, 0.1)',
    borderFocused: '#00D4AA',
    
    // Gradient combinations for premium feel
    gradients: {
      primary: ['#00D4AA', '#00F5CC'],
      accent: ['#FF6B6B', '#FF8787'],
      dark: ['#0A0E1A', '#141823'],
      card: ['rgba(255, 255, 255, 0.08)', 'rgba(255, 255, 255, 0.03)'],
      success: ['#00D4AA', '#4DE8D1'],
      danger: ['#FF4757', '#FF6B6B'],
    },
    
    // Transparent overlays
    overlay: {
      light: 'rgba(255, 255, 255, 0.1)',
      medium: 'rgba(0, 0, 0, 0.5)',
      dark: 'rgba(0, 0, 0, 0.8)',
    },
  },
  
  typography: {
    // Font families
    fontFamily: {
      regular: 'System',
      medium: 'System',
      semibold: 'System',
      bold: 'System',
      mono: 'Courier',
    },
    
    // Font sizes
    fontSize: {
      xs: 11,
      sm: 13,
      base: 15,
      md: 17,
      lg: 20,
      xl: 24,
      '2xl': 28,
      '3xl': 34,
      '4xl': 42,
      '5xl': 52,
    },
    
    // Font weights
    fontWeight: {
      regular: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
      heavy: '800',
    },
    
    // Line heights
    lineHeight: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.75,
      loose: 2,
    },
    
    // Letter spacing
    letterSpacing: {
      tight: -0.5,
      normal: 0,
      wide: 0.5,
      wider: 1,
      widest: 2,
    },
  },
  
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    base: 16,
    lg: 20,
    xl: 24,
    '2xl': 32,
    '3xl': 40,
    '4xl': 48,
    '5xl': 64,
    '6xl': 80,
  },
  
  borderRadius: {
    none: 0,
    sm: 4,
    base: 8,
    md: 12,
    lg: 16,
    xl: 20,
    '2xl': 24,
    '3xl': 32,
    full: 9999,
  },
  
  shadows: {
    none: {},
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    base: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 4,
      elevation: 2,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.12,
      shadowRadius: 8,
      elevation: 4,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.15,
      shadowRadius: 16,
      elevation: 8,
    },
    xl: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 12 },
      shadowOpacity: 0.18,
      shadowRadius: 24,
      elevation: 12,
    },
    glow: {
      shadowColor: '#00D4AA',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.3,
      shadowRadius: 20,
      elevation: 0,
    },
  },
  
  animation: {
    duration: {
      instant: 0,
      fast: 200,
      normal: 300,
      slow: 500,
      slower: 800,
    },
    
    easing: {
      linear: 'linear',
      easeIn: 'ease-in',
      easeOut: 'ease-out',
      easeInOut: 'ease-in-out',
      spring: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    },
  },
  
  breakpoints: {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
  },
};

// Helper function to get glass morphism style
export const getGlassStyle = (opacity: number = 0.1) => ({
  backgroundColor: `rgba(255, 255, 255, ${opacity})`,
  backdropFilter: 'blur(20px)',
  WebkitBackdropFilter: 'blur(20px)',
});

// Helper function to get gradient style
export const getGradientStyle = (colors: string[], angle: number = 135) => ({
  background: `linear-gradient(${angle}deg, ${colors.join(', ')})`,
});

export default theme;
