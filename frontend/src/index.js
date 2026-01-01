import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // ✅ wrap here
import App from './App';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import './styles/home.css'; 
import './styles/course.css';
import './styles/navbar.css';
import './styles/breadcrumbs.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>  {/* ✅ Router here */}
    <React.StrictMode>
      <App />
    </React.StrictMode>
  </BrowserRouter>
);
