import { useState } from 'react'
import React from 'react';

// import './App.css'
import{ BrowserRouter, Routes, Route, Switch, Link} from 'react-router-dom'
// import Header from './Components/Header.jsx'
import Home from './pages/Home.jsx'
import Theway from './pages/Theway'
// import Footer from './Components/Footer'
import Theus from './pages/Theus'


const App = () => {

  return (
    <BrowserRouter>
      <Routes>
  
      {/* <Header /> */}


        <Route path='/' element={Home}/>
        <Route path="/Theway" element={Theway} />
        <Route path='/Theus' element={Theus} />

               
         
          {/* <Footer /> */}

     </Routes>
    </BrowserRouter>
  );
};

export default App
