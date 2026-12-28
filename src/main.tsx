import { createRoot } from 'react-dom/client';
import { Box } from 'kalki-ui';
import './index.css';
import App from './App.tsx';
import { ThemeProvider, useTheme } from './components/context/ThemeContext.tsx';
import { Toaster } from 'kalki-ui-toast';

// eslint-disable-next-line react-refresh/only-export-components
const Main = () => {
  const { theme } = useTheme();

  return (
    <Box className="min-h-screen bg-background text-foreground">
      <App />
      <Toaster position="top-center" theme={theme} />
    </Box>
  );
};

createRoot(document.getElementById('root')!).render(
  <ThemeProvider>
    <Main />
  </ThemeProvider>
);
