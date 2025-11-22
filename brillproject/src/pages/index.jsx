import { useState } from 'react'
import React from 'react';
import ReactDom from 'react-dom/client'

// import './App.css'
import{ createBrowserRouter, RouterProvider, Route, Switch, Link} from 'react-router-dom'
// import Header from './Components/Header.jsx'
// import Home from './index.jsx'
// import Footer from './Components/Footer.jsx'
import Homee from './Home.jsx'
import Theway from './Theway.jsx'


const router = createBrowserRouter([
  {

   path: "/",
   element: <Homee/> 
  },
  {
    path: "Theway",
    element: <Theway/>
  }




])


export default App