import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { createTheme, ThemeProvider } from '@mui/material/styles';

const theme = createTheme({ 
  components: {
    MuiButton: { // disable the setting that all muiButton is default uppercase text
      styleOverrides: {
        root: {
          textTransform: 'none'
        }
      }
    }
  }
});


createRoot(document.getElementById('root')!).render(
  <StrictMode >
    <ThemeProvider theme={theme}>
      <App />
    </ThemeProvider>
  </StrictMode>,
)
