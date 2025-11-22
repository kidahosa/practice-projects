import './Theus.css'
import Navlogo from '../assets/Brillsvg/Navlogo.svg'
import passion from "../assets/Brillsvg/passion.svg"
import dialogue from '../assets/Brillsvg/dialogue.svg'
import people from '../assets/Brillsvg/people.svg'
import culture from '../assets/Brillsvg/culture.svg'
import essence from '../assets/Brillsvg/essence.svg'
import footer from '../assets/Brillsvg/footer.svg'
import fblogo from '../assets/Brillsvg/fblogo.svg'
import xlogo from '../assets/Brillsvg/xlogo.svg'
import ytlogo from '../assets/Brillsvg/ytlogo.svg'
import gpluslogo from '../assets/Brillsvg/gpluslogo.svg'
import inlogo from '../assets/Brillsvg/inlogo.svg'
import imglogo from '../assets/Brillsvg/imglogo.svg'


function Theus(){
    return(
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
        <h4>HERE AT BRILWORX</h4>
        <p className="caplock">WE'RE ALL ABOUT EXPERIENCE</p>
      </div>
      <div className="auth">
        <h3>WE CRAFT</h3>
        <p>
          We craft versatile, interesting and functional Websites that make it
          easy for users to navigate and interact with.
        </p>
        <h3>WE TRANSFORM</h3>
        <p>
          It's about creating an online experience that transforms users into
          followers, customers into ambassadors.
        </p>
        <h3>WE LISTEN</h3>
        <p>
          We do this by listening to you so we understand your customers and
          your business goals to build a compelling website to showcase your
          business.
        </p>
      </div>
    </section>
    <div className="section2">
      <section className="section2-grid">
        <p className="caplock"> OUR AIM</p>
        <p className="oa">
          {" "}
          We're passionate about giving you the best results to make your vision
          a reality. By providing great support and applying our focus, we are a
          company who can and we can for you. We believe in educating our
          customers so we write articles to improve their knowledge about the
          power of the web. you can find our articles here.
        </p>
      </section>
    </div>
    <div className="section2b">
      <div className="collab">
        <img className="small" src= {passion} alt="" />
        <h3>PASSION</h3>
        <p className="colab2">It's what we love, so it's what we will do.</p>
      </div>
      <div className="collab">
        <img className="small" src= {dialogue} alt="" />
        <h3>DIALOGUE</h3>
        <p className="colab2">We prefer jargon-free approach.</p>
      </div>
      <div className="collab">
        <img className="small" src= {people} alt="" />
        <h3>PEOPLE</h3>
        <p className="colab2">We have a people-focused attitude.</p>
      </div>
      <div className="collab">
        <img className="small" src= {culture} alt="" />
        <h3>CULTURE</h3>
        <p className="colab2">Breakfast meetings are our favorite.</p>
      </div>
      <div className="collab">
        <img className="small" src= {essence} alt="" />
        <h3>ESSENCE</h3>
        <p className="colab2">
          We love style, but that doesn't mean we compromise on substance
        </p>
      </div>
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
          <img className="blogo" src= {inlogo} alt="" />
        </div>
      </div>
    </footer>
  </div>
</>

        
    )
}

export default Theus