import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import '@fontsource-variable/fraunces';
import '@fontsource-variable/manrope';
import './index.css';
import './App.css';
import App from './App.jsx';
import { ToastProvider } from './hooks/useToast.jsx';
import { WishlistProvider } from './hooks/useWishlist.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <ToastProvider>
          <WishlistProvider>
            <App />
          </WishlistProvider>
        </ToastProvider>
      </MotionConfig>
    </BrowserRouter>
  </StrictMode>,
);
