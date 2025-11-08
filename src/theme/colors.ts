// Neo-Matrix color palette
export const colors = {
  // Matrix greens
  matrix: {
    primary: '#00FF41',      // Bright neon green
    secondary: '#008F11',    // Deep green
    tertiary: '#003B00',     // Dark green
    glow: '#39FF14',         // Neon green glow
    dark: '#001a00',         // Almost black green
  },

  // Background layers
  background: {
    primary: '#000000',      // Pure black
    secondary: '#0a0a0a',    // Slight gray
    tertiary: '#0d1b0d',     // Dark green tint
    card: 'rgba(0, 255, 65, 0.05)',
    cardHover: 'rgba(0, 255, 65, 0.1)',
  },

  // Text hierarchy
  text: {
    primary: '#00FF41',      // Bright green
    secondary: '#00CC33',    // Medium green
    tertiary: '#008F11',     // Darker green
    muted: '#004d00',        // Very dark green
    white: '#E0FFE0',        // Off-white with green tint
  },

  // Status colors
  status: {
    success: '#00FF41',
    warning: '#FFD700',
    danger: '#FF0040',
    info: '#00FFFF',
  },

  // Chart colors
  chart: {
    positive: '#00FF41',
    negative: '#FF0040',
    neutral: '#00FFFF',
    line1: '#00FF41',
    line2: '#39FF14',
    line3: '#00FFFF',
    line4: '#FFD700',
  },

  // Special effects
  effects: {
    glow: '#00FF41',
    shadow: 'rgba(0, 255, 65, 0.3)',
    blur: 'rgba(0, 0, 0, 0.8)',
    overlay: 'rgba(0, 26, 0, 0.9)',
  },
};

// Gradient presets
export const gradients = {
  primary: ['#000000', '#001a00', '#003B00'],
  card: ['rgba(0, 255, 65, 0.05)', 'rgba(0, 255, 65, 0.02)'],
  glow: ['rgba(0, 255, 65, 0.3)', 'rgba(0, 255, 65, 0)'],
  overlay: ['rgba(0, 0, 0, 0.95)', 'rgba(0, 26, 0, 0.95)'],
};
