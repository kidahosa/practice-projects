import React from "react";
import './Header.css'
import Navlogo from '../assets/Brillsvg/navlogo.svg'
import { Link } from "react-router-dom";


const Header = ()=>{
    return(
        <>
         <header>
         <nav>
             <img className="logo"   src={Navlogo} alt="reload"/>
             <ul>

                 <li><Link to= '/The way'>The way</Link> </li>
                 <li><Link to= '/The why'>The why</Link> </li>
                 <li><Link to= '/The us'>The us</Link> </li>
                 <li><Link to= '/the how'>The how</Link> </li>
                
             </ul>
         </nav>
     </header>
        
        
        </>
    )
}

export default Header