import { createTheme } from '@mui/material';

export default createTheme({
  palette: {
    primary:    { main: '#6366F1', dark: '#4F46E5', light: '#A5B4FC', contrastText: '#fff' },
    secondary:  { main: '#F59E0B', contrastText: '#fff' },
    success:    { main: '#10B981', dark: '#059669' },
    error:      { main: '#EF4444', dark: '#DC2626' },
    warning:    { main: '#F59E0B' },
    info:       { main: '#06B6D4' },
    background: { default: '#F1F5F9', paper: '#FFFFFF' },
    text:       { primary: '#0F172A', secondary: '#64748B' },
    divider:    '#E2E8F0',
  },
  shape: { borderRadius: 8 },
  shadows: [
    'none',
    '0 1px 2px rgba(0,0,0,.04)',
    '0 1px 4px rgba(0,0,0,.06)',
    '0 4px 12px rgba(0,0,0,.07)',
    '0 8px 24px rgba(0,0,0,.09)',
    '0 16px 40px rgba(0,0,0,.12)',
    ...Array(19).fill('0 16px 40px rgba(0,0,0,.12)'),
  ],
  typography: {
    fontFamily: '"Inter", system-ui, -apple-system, sans-serif',
    h4: { fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.15 },
    h5: { fontWeight: 800, letterSpacing: '-0.025em', lineHeight: 1.25 },
    h6: { fontWeight: 700, letterSpacing: '-0.015em', lineHeight: 1.35, '@media (max-width:600px)': { fontSize: '1rem' } },
    subtitle1: { fontWeight: 600, letterSpacing: '-0.01em' },
    subtitle2: { fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', fontSize: '0.65rem', letterSpacing: '0.1em' },
    body1: { fontSize: '0.9rem', lineHeight: 1.6 },
    body2: { fontSize: '0.82rem', lineHeight: 1.55 },
    button: { textTransform: 'none', fontWeight: 700, letterSpacing: '0.01em' },
    caption: { color: '#94A3B8', fontSize: '0.74rem' },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        '*, *::before, *::after': { boxSizing: 'border-box' },
        body: { margin: 0, background: '#F1F5F9' },
        '#root': { overflowX: 'clip' },
        '::-webkit-scrollbar': { width: 4, height: 4 },
        '::-webkit-scrollbar-track': { background: 'transparent' },
        '::-webkit-scrollbar-thumb': { background: '#CBD5E1', borderRadius: 99 },
        '::-webkit-scrollbar-thumb:hover': { background: '#94A3B8' },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          borderRadius: 16,
          border: '1px solid #E8EDFB',
          background: '#fff',
          boxShadow: '0 1px 3px rgba(99,102,241,.06), 0 1px 2px rgba(0,0,0,.04)',
          transition: 'box-shadow .2s ease, transform .2s ease',
          '&:hover': {
            boxShadow: '0 8px 24px rgba(99,102,241,.12), 0 2px 8px rgba(0,0,0,.06)',
            transform: 'translateY(-1px)',
          },
        },
      },
    },
    MuiCardContent: {
      styleOverrides: { root: { padding: '20px', '&:last-child': { paddingBottom: '20px' } } },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 10, padding: '8px 18px', fontSize: '0.84rem', fontWeight: 700 },
        contained: {
          boxShadow: 'none',
          '&:hover': { boxShadow: '0 4px 14px rgba(99,102,241,.35)', transform: 'translateY(-1px)' },
          '&:active': { transform: 'translateY(0)' },
        },
        outlined: { borderWidth: '1.5px', '&:hover': { borderWidth: '1.5px' } },
        sizeSmall: { padding: '5px 12px', fontSize: '0.77rem', borderRadius: 8 },
        sizeLarge: { padding: '12px 28px', fontSize: '0.95rem', borderRadius: 12 },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 8, fontWeight: 700, fontSize: '0.71rem' },
        sizeSmall: { height: 22, fontSize: '0.69rem' },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          fontWeight: 700, background: '#F8FAFF', color: '#64748B',
          fontSize: '0.67rem', textTransform: 'uppercase', letterSpacing: '0.08em',
          borderBottom: '1px solid #E8EDFB', whiteSpace: 'nowrap', padding: '10px 14px',
        },
        body: { borderBottom: '1px solid #F1F5F9', fontSize: '0.83rem', padding: '11px 14px', color: '#1E293B' },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          '&:last-child td': { borderBottom: 0 },
          '&:hover td': { background: '#F8FAFF' },
        },
      },
    },
    MuiTextField: {
      defaultProps: { size: 'small' },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 10, background: '#fff',
            '& fieldset': { borderColor: '#E2E8F0' },
            '&:hover fieldset': { borderColor: '#A5B4FC' },
            '&.Mui-focused fieldset': { borderColor: '#6366F1', borderWidth: '1.5px' },
          },
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: { borderRadius: 20, boxShadow: '0 25px 60px rgba(0,0,0,.18)', margin: 16, width: 'calc(100% - 32px)' },
      },
    },
    MuiDialogTitle: {
      styleOverrides: { root: { fontWeight: 800, fontSize: '1.05rem', padding: '22px 24px 10px', letterSpacing: '-0.02em' } },
    },
    MuiDialogContent: {
      styleOverrides: { root: { padding: '8px 24px' } },
    },
    MuiDialogActions: {
      styleOverrides: { root: { padding: '12px 24px 20px', gap: 8 } },
    },
    MuiTab: {
      styleOverrides: { root: { textTransform: 'none', fontWeight: 700, minHeight: 42, fontSize: '0.84rem', letterSpacing: '-0.01em' } },
    },
    MuiTabs: {
      styleOverrides: {
        root: { borderBottom: '1px solid #E8EDFB', minHeight: 42 },
        indicator: { height: 2.5, borderRadius: 99, background: 'linear-gradient(90deg,#6366F1,#8B5CF6)' },
      },
    },
    MuiLinearProgress: {
      styleOverrides: { root: { borderRadius: 99, height: 6, background: '#EEF2FF' } },
    },
    MuiAlert: {
      styleOverrides: { root: { borderRadius: 12, fontSize: '0.83rem' } },
    },
    MuiDrawer: {
      styleOverrides: { paper: { border: 'none' } },
    },
    MuiAppBar: {
      styleOverrides: { root: { boxShadow: 'none' } },
    },
    MuiListItemButton: {
      styleOverrides: { root: { borderRadius: 10 } },
    },
    MuiRating: {
      styleOverrides: { root: { color: '#F59E0B' } },
    },
    MuiTooltip: {
      styleOverrides: { tooltip: { borderRadius: 8, fontSize: '0.74rem', background: '#1E293B' } },
    },
    MuiSnackbar: {
      // sit above the mobile bottom nav
      styleOverrides: { root: { '@media (max-width:959.95px)': { bottom: 'calc(74px + env(safe-area-inset-bottom,0px))' } } },
    },
  },
});
