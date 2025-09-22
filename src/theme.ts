import { createTheme } from '@mui/material/styles'

const theme = createTheme({
    palette: {
        mode: 'light',
        primary: { main: '#1a6df3' },
        background: { default: '#f3f6f8', paper: '#ffffff' },
        text: { primary: '#101828' },
    },
    shape: { borderRadius: 12 },
    typography: {
        fontFamily:
            'system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, "Helvetica Neue", Arial, sans-serif',
    },
    components: {
        MuiButton: {
            styleOverrides: { root: { textTransform: 'none', fontWeight: 600, borderRadius: 12 } },
        },
        MuiPaper: { styleOverrides: { root: { borderRadius: 12 } } },
    },
})

export default theme
