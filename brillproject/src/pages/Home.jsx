import navlogo from '../assets/Brillsvg/navlogo.svg'
import Header from '../Components/Header.jsx'
import './Home.css'
import Navlogo from '../assets/Brillsvg/navlogo.svg'
import Guymouth from '../assets/Brillsvg/Guymouth.png'
import Collaborate from '../assets/Brillsvg/collaborate.svg'
import Blog from '../assets/Brillsvg/Blog.svg'
import contact from '../assets/Brillsvg/contactus.svg'
import brillicon from '../assets/Brillsvg/brillicon.svg'
import mobile from '../assets/Brillsvg/mobile.svg'
import tab from '../assets/Brillsvg/tab.svg'
import retina from '../assets/Brillsvg/retina.svg'
import flexible from '../assets/Brillsvg/flexible.svg'
import aboutus from '../assets/Brillsvg/aboutus.svg'
import footer from '../assets/Brillsvg/footer.svg'
import fblogo from '../assets/Brillsvg/fblogo.svg'
import xlogo from '../assets/Brillsvg/xlogo.svg'
import ytlogo from '../assets/Brillsvg/ytlogo.svg'
import gpluslogo from '../assets/Brillsvg/gpluslogo.svg'
import inlogo from '../assets/Brillsvg/inlogo.svg'
import imglogo from '../assets/Brillsvg/imglogo.svg'


function Home() {
    return(
    <>
    <body>
      
   

  <header>
    <nav>
      <img
        className="logo"
        src= {Navlogo} alt="" />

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
        <h4 className='wel'>WELCOME TO BRILWORX</h4>
        <p className="caplock">WE BUILD JAW-DROPPING WEBSITES</p>
        <article>
          Creative website design for start-ups, sole traders & settled
          businesses
        </article>
      </div>
      <img
        className="open"
        src={Guymouth}
        alt=""
      />
    </section>
    <section className="cbc">
      <div className="colab">
        <img className="small" src= {Collaborate} alt="IMG" />
        <h5>COLLABORATE</h5>
        <p className="colab2">
          Work collaboratively with supportive designers and create your perfect
          website.
        </p>
        <button className="btn">CHECK OUR WORK</button>
      </div>
      <div className="colab">
        <img className="small" src= {Blog} alt="IMG" />
        <h5>BLOG</h5>
        <p className="colab2">
          Explore our blog to educate and accentuate your online presence.
        </p>
        <button className="btn">READ OUR POST</button>
      </div>
      <div className="colab">
        <img className="small" src= {contact} alt="" />
        <h5>CONTACT US</h5>
        <p className="colab2">
          Build customizable packages and get your free quote now.
        </p>
        <button className="btn"> ASK FOR A QUOTE</button>
      </div>
    </section>
  </div>
  
   <div className="section2">
     <section className="section2-grid">
        <img className="brilly" src= {brillicon} alt="" />
        <div className="content">
            <div className="top">
            <h2 className="op"> OUR PROCESS</h2>
            <p className="tw">THE WAY</p>
            <p className="mtwb">Make the web beautiful</p>
            
        </div>
   

         <div className="buttom">
          <section className="dru">
            <div className="bottom-grid">
            <h2>Discuss</h2>
            <p className="discuss">
                Collaboration is key. We want to understand your business and
                customers
            </p>
        </div>

    <div className="bottom-grid">
              <h2>Design</h2>
              <p>We'll create carefully crafted designs</p>
            </div>
            <div className="bottom-grid">
              <h2>Deliver</h2>
              <p>
                Collaboration is key. We want to understand your business and
                customers
              </p>
    </div>
          </section>
        </div>
      </div>
    </section>
  </div>

  <div className="section3">
    <section className="section3-grid">
      <div className="top">
        <h2 className="op"> RESPONSIVE DESIGN</h2>
        <p className="tw">FEATURES</p>
        <p className="mtwb">
          Increasingly, people are viewing the web on a variety of device -
          tablet, smartphone, and other mobile devices. If your website doesn't
          support them then you coule be missing out
        </p>
      </div>
      <div className="rd2">
        <div className="icon-container">
          <img className= "" src= {mobile} alt="" />
          <p> MOBILE READY</p>
        </div>
        <div className="icon-container">
          <img src= {tab} alt="" />
          <p> 100% RESPONSIVE</p>
        </div>
        <div className="icon-container">
          <img src= {retina} alt="" />
          <p> RETINA READY</p>
        </div>
        <div className="icon-container">
          <img src= {flexible} alt="" />
          <p> FLEXIBLE DESIGN</p>
        </div>
      </div>
    </section>
  </div>
  <div className="section4">
    <section className="section4-grid">
      <img
        className="brilly"
        src= {brillicon}
        alt=""
      />
      <div className="content">
        <div className="top">
          <h2 className="op"> WHATEVER YOU NEED</h2>
          <p className="tw"> SERVICES</p>
          <p className="mtwb">
            {" "}
            We want to make your company stand out, because first impressions
            count.
          </p>
        </div>
        <div className="buttom">
          <section className="dru">
            <div className="bottom-grid">
              <h2>WEB DESIGN</h2>
              <p className="discuss">
                Always look fresh with sharp designs and stunning layouts.
              </p>
            </div>
            <div className="bottom-grid">
              <h2>WEB DEVELOPMENT</h2>
              <p>
                Flexible, secure and innovative back end development that makes
                your site tick
              </p>
            </div>
            <div className="bottom-grid">
              <h2>DOMAIN REGISTRATION</h2>
              <p>Find the right domain to fit your company</p>
            </div>
            <div className="bottom-grid">
              <h2>HOSTING</h2>
              <p>
                We'll setup a hosting solution for you to give you peace of mind
              </p>
            </div>
          </section>
        </div>
      </div>
    </section>
  </div>
  <div className="section5">
    <section className="section5-grid">
      <img src= {aboutus} alt="" />
      <h2 className="abs"> ABOUT US</h2>
      <p className="discuss">
        
      Work with everyone, big or small, and we want to find the best solution
        for you
      </p>
      <button className="btn2"> GET TO KNOW US</button>
    </section>
  </div>
  <div className="section6">
    <section className="section6-grid">
      <img
        className="brilly"
        src= {brillicon}
        alt=""
      />
      <div className="content">
        <h2 className="op"> WHATEVER YOU NEED</h2>
        <p className="tw"> THE HOW </p>
        <p className="mtwb">
          {" "}
          Stop blending in with the crowd and start leaving your mark on the
          web.
        </p>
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
        <img className="blogo" src={ytlogo} alt="" />
        <img className="blogo" src= {gpluslogo} alt="" />
        <img className="blogo" src={imglogo} alt="" />
        <img className="blogo" src= {inlogo} alt="" />
      </div>
    </div>
  </footer>
   </body>
  </>
    )
}

export default Home