import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css'; //  Only this is needed

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
