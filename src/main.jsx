import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Urutan stylesheet: token -> global -> layout -> fitur
import './styles/tokens.css';
import './styles/global.css';
import './styles/layout.css';
import './styles/shelf.css';
import './styles/modal.css';
import './styles/top5.css';
import './styles/recap.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
