import './flat-assets-runtime.js';
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './src__pc-simulator__App.jsx';
import './src__pc-simulator__style.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
