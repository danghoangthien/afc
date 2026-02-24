import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    primary: {
      main: '#FF963C',
      light: '#FFCC21',
      dark: '#EA6C00',
    },
    secondary: {
      main: '#8FE9D0',
    },
    background: {
      default: '#F7F7F7',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#414141',
      secondary: '#777777',
    },
  },
  typography: {
    fontFamily: '"Hiragino Kaku Gothic Pro", "Noto Sans JP", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '22px',
      fontWeight: 400,
      lineHeight: '27px',
    },
    h2: {
      fontSize: '18px',
      fontWeight: 400,
      lineHeight: '22px',
    },
    body1: {
      fontSize: '14px',
      fontWeight: 300,
      lineHeight: '20px',
    },
    body2: {
      fontSize: '12px',
      fontWeight: 300,
      lineHeight: '17px',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: '4px',
          padding: '14px 32px',
        },
      },
    },
  },
})

export default theme

