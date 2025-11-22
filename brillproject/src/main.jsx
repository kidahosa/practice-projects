import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import './index.css'
// import App from './App.jsx'
// import Header from './Components/Header.jsx'
// import Footer from './Components/Footer.jsx'
// import Home from './pages/Home.jsx'
// import Theway from './pages/Theway.jsx'
// import Theus from './pages/Theus.jsx'
import App from './App.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />

    {/* <Home /> */}
    
    
  </StrictMode>
);
