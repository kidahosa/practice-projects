import React from 'react'
import './Theway.css'
import Navlogo from '../assets/Brillsvg/navlogo.svg'
import webdlogo from '../assets/Brillsvg/webdlogo.svg'
import wdev from '../assets/Brillsvg/wdev.svg'
import mrlogo from '../assets/Brillsvg/mrlogo.svg'
import dsrlogo from '../assets/Brillsvg/dsrlogo.svg'
import imgkree from '../assets/Brillsvg/imgkree.jpg'
import footer from '../assets/Brillsvg/footer.svg'
import fblogo from '../assets/Brillsvg/fblogo.svg'
import xlogo from '../assets/Brillsvg/xlogo.svg'
import ytlogo from '../assets/Brillsvg/ytlogo.svg'
import gpluslogo from '../assets/Brillsvg/gpluslogo.svg'
import inlogo from '../assets/Brillsvg/inlogo.svg'
import imglogo from '../assets/Brillsvg/imglogo.svg'


function Theway() {
    return(
        <>
        <>
  <header>
    <nav>
      <img
        className="logo"
        src= {Navlogo}
        alt=""
      />
      <ul>
        <li>
          <a href="#" /> The way
        </li>
        <li>
          <a href="#" /> The why
        </li>
        <li>
          <a href="#" /> The Us
        </li>
        <li>
          <a href="#" /> The How
        </li>
      </ul>
    </nav>
  </header>
  <div className="section1">
    <section className="section">
      <div className="section-typography">
        <h4 className='wel'>WE LIVE IN A DIGITAL WORLD</h4>
        <p className="caplock">
          ONLINE <br /> PRESENCE IS ESSENTIAL
        </p>
      </div>
      <div className="auth">
        <h3>AUTHENTICITY</h3>
        <p>
          Interactions between customers and brand must be authentic,part of a
          dialogue and interconnected
        </p>
        <h3>ENGAGE</h3>
        <p>
          Websites need to be engating to hold users' attention and for them to
          want to dig deeeper
        </p>
        <h3>IDEAS</h3>
        <p>
          Wether you are starting from scratch, or looking for a refresh our job
          is to create your idea. you tell us what you like and what you don't
          like. We'll do the rest
        </p>
      </div>
    </section>
    <div className="webd">
      <section className="webd1">
        <img className="webb" src= {webdlogo} alt="" />
        <div className="web">
          <p className="caplock">WEB DESIGN</p>
          <p className="tk"> The key to a good website is design.</p>
          <p className="has">
            Having a sleek user experience and cutting edge design can present
            your company as the best in the business. Often referred to as Front
            end development, this is what your visitor see first so it is
            crucial to get it right and make an impact. First impressions
            matter.
          </p>
        </div>
      </section>
    </div>
    <div className="wdev">
      <section className="webd1">
        <img className="webb" src= {wdev} alt="" />
        <div className="web">
          <p className="caplock">WEB DEVELOPMENT</p>
          <p className="tk">
            {" "}
            Web development is the building blocks that makes your web design
            work.
          </p>
          <p className="has">
            {" "}
            Creating a website that functions is one thing but creating one that
            is flexible, secure and innovative is another. Back end development
            is what supports the design and makes it tick.
          </p>
        </div>
      </section>
    </div>
    <div className="mr">
      <section className="webd1">
        <img className="webb" src= {mrlogo} alt="" />
        <div className="web">
          <p className="caplock">MOBILE RESPONSIVE</p>
          <p className="tk"> Websites that adapt to any device.</p>
          <p className="has">
            With changes in technology, it is important to have a website that
            is dynamic and responsive to any device it is used on. In recent
            years, smart phones have become the most popular way for people to
            access the web so we will ensure your website is mobile responsive
            to reach the widest target audience.
          </p>
        </div>
      </section>
    </div>
    <div className="dsr">
      <section className="webd1">
        <img className="webb" src= {dsrlogo} alt="" />
        <div className="web">
          <p className="caplock">DOMAIN SEARCH &amp; REGISTRATION</p>
          <p className="tk">
            {" "}
            We will work with you to find a domain to fit your business and even
            help you register it.
          </p>
        </div>
      </section>
    </div>
    <div className="lst">
      <p className="caplock">WORK</p>
      <section className="last">
        <div>
          <img className="limg" src="" alt="image" />
          <p className="lstt"> ACUNUV</p>
        </div>
        <div>
          <img className="limg" src= {imgkree} alt="image" />
          <p className="lstt">
            KREE8 <br /> BRANDING
          </p>
        </div>
        <div>
          <img className="limg" src="" alt="image" />
          <p className="lstt"> REACH87</p>
        </div>
        <div>
          <img className="limg" src="" alt="image" />
          <p className="lstt">STRIDE ALLEY</p>
        </div>
      </section>
    </div>
    <footer>
      <div className="section7">
        <section className="section7-grid">
          <img className="blogo" src= {footer} alt="" />
          <ul className="yellow">
            <li>About us</li>
            <li> Services</li>
            <li> portfolio</li>
          </ul>
          <ul className="yellow">
            <li>08005345181</li>
            <li>info@brillworx.com</li>
          </ul>
          <ul className="white">
            <li>company Reg</li>
            <li>10663197</li>
            <li>VAT Reg</li>
            <li>264115131</li>
          </ul>
        </section>
        <div className="follow">
          <h3>FOLLOW US</h3>
          <p className="white">
            Don't forget to follow our news, updates and activities.
          </p>
          <img className="blogo" src= {fblogo} alt="" />
          <img className="blogo" src= {xlogo} alt="" />
          <img className="blogo" src= {ytlogo} alt="" />
          <img className="blogo" src= {gpluslogo} alt="" />
          <img className="blogo" src= {imglogo} alt="" />
          <img className="blogo"src={inlogo} alt=""
          />
        </div>
      </div>
    </footer>
  </div>
</>


        
        
        
        
        </>
  )

}

export default Theway