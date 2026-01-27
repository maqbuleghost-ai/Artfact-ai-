import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { backgroundBase64 } from './assets/background';

// Apply a global background with a dark overlay for readability
document.body.style.backgroundImage = `linear-gradient(rgba(10, 10, 18, 0.85), rgba(10, 10, 18, 0.85)), url(${backgroundBase64})`;


const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
    <App />
);