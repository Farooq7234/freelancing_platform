import { createTheme, PaletteMode } from '@mui/material/styles';

const getDesignTokens = (mode: PaletteMode) => ({
  palette: {
    mode,

    // 🌿 Primary – Forest Green
    primary: {
      main: '#14532d',
      light: '#166534',
      dark: '#052e16',
      contrastText: '#ffffff',
    },

    // 🟠 Secondary – Copper / Burnt Orange
    secondary: {
      main: '#c2410c',
      light: '#ea580c',
      dark: '#7c2d12',
      contrastText: '#ffffff',
    },

    // ✅ Success – Emerald Tone
    success: {
      main: '#15803d',
      light: '#22c55e',
      dark: '#14532d',
    },

    // ⚠️ Warning – Golden Amber
    warning: {
      main: '#ca8a04',
      light: '#eab308',
      dark: '#854d0e',
    },

    // ❌ Error – Deep Crimson
    error: {
      main: '#991b1b',
      light: '#dc2626',
      dark: '#7f1d1d',
    },

    // ℹ️ Info – Muted Teal (not blue)
    info: {
      main: '#0f766e',
      light: '#14b8a6',
      dark: '#134e4a',
    },

    ...(mode === 'light'
      ? {
          background: {
            default: '#fefcfb', // warm neutral background
            paper: '#ffffff',
          },
          text: {
            primary: '#1c1917',
            secondary: '#57534e',
          },
          divider: 'rgba(28, 25, 23, 0.08)',
        }
      : {
          background: {
            default: '#0c1f17', // deep forest background
            paper: '#132a22',
          },
          text: {
            primary: '#ecfdf5',
            secondary: '#a7f3d0',
          },
          divider: 'rgba(167, 243, 208, 0.15)',
        }),
  },
});

export const createAppTheme = (mode: PaletteMode) => {
  const baseTheme = createTheme({
    ...getDesignTokens(mode),
    breakpoints: {
      values: {
        xs: 0,
        sm: 600,
        md: 900,
        lg: 1200,
        xl: 1536,
      },
    },
    spacing: 8,
    shape: {
      borderRadius: 10,
    },
  });

  return createTheme(baseTheme, {
    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
      h1: { fontSize: '2.5rem', fontWeight: 600, lineHeight: 1.2 },
      h2: { fontSize: '2rem', fontWeight: 600, lineHeight: 1.3 },
      h3: { fontSize: '1.75rem', fontWeight: 600, lineHeight: 1.3 },
      h4: { fontSize: '1.5rem', fontWeight: 600 },
      h5: { fontSize: '1.25rem', fontWeight: 600 },
      h6: { fontSize: '1.125rem', fontWeight: 600 },
      body1: { fontSize: '1rem', lineHeight: 1.6 },
      body2: { fontSize: '0.875rem', lineHeight: 1.6 },
      button: { textTransform: 'none', fontWeight: 500 },
    },

    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            padding: '8px 18px',
            boxShadow: 'none',
            '&:hover': {
              boxShadow:
                mode === 'light'
                  ? '0 4px 12px rgba(20,83,45,0.15)'
                  : '0 4px 12px rgba(0,0,0,0.4)',
            },
          },
        },
      },

      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 14,
            border:
              mode === 'light'
                ? '1px solid rgba(0,0,0,0.05)'
                : '1px solid rgba(255,255,255,0.06)',
            boxShadow:
              mode === 'light'
                ? '0 2px 6px rgba(0,0,0,0.06)'
                : '0 2px 8px rgba(0,0,0,0.4)',
          },
        },
      },

      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor:
              mode === 'light' ? '#ffffff' : '#132a22',
            color:
              mode === 'light' ? '#1c1917' : '#ecfdf5',
            boxShadow:
              mode === 'light'
                ? '0 1px 3px rgba(0,0,0,0.08)'
                : '0 1px 3px rgba(0,0,0,0.4)',
          },
        },
      },

      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
        },
      },
    },
  });
};

export const theme = createAppTheme('light');