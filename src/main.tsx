import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import ConsentBar from './components/ConsentBar';
import './fonts.css';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
    <ConsentBar />
  </React.StrictMode>,
);
