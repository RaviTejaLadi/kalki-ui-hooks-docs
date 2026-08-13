import { createRoot } from 'react-dom/client';
import '../node_modules/kalki-ui/dist/kalki-ui.css';
import './index.css';
import App from './App.tsx';
import { ThemeProvider, useTheme } from './components/context/ThemeContext.tsx';
import { Toaster } from 'kalki-ui-toast';

const Main = () => {
  const { theme } = useTheme();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <App />
      <Toaster position="top-center" theme={theme} />
    </div>
  );
};

createRoot(document.getElementById('root')!).render(
  <ThemeProvider>
    <Main />
  </ThemeProvider>
);
