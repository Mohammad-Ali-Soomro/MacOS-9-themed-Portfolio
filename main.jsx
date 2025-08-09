import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './app.jsx';
import './src/tailwind.css';
import './src/macos9.css';

createRoot(document.getElementById('root')).render(<App />);
