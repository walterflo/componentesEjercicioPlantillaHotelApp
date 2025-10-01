import React from 'react';

import NavigationBar from './componentes/NavigationBar'
import HeaderBooking from './componentes/HeaderBooking'
import RoomCard from './componentes/RoomCard'
import ContactForm from './componentes/ContactForm'
import FooterComponent from './componentes/FooterComponent'

import './App.css'

function App() {

  return (
    <>
    <div className="w3-light-grey">
      
      <NavigationBar />
      
      <HeaderBooking />

      <div className="w3-content" style={{ maxWidth: '1532px' }}>
        
        <div className="w3-container w3-margin-top" id="rooms">
          <h3>Rooms</h3>
          <p>Make yourself at home is our slogan. We offer the best beds in the industry. Sleep well and rest well.</p>
        </div>

        <div className="w3-row-padding">
          <div className="w3-col m3">
            <label><i className="fa fa-calendar-o"></i> Check In</label>
            <input className="w3-input w3-border" type="text" placeholder="DD MM YYYY" />
          </div>
          <div className="w3-col m3">
            <label><i className="fa fa-calendar-o"></i> Check Out</label>
            <input className="w3-input w3-border" type="text" placeholder="DD MM YYYY" />
          </div>
          <div className="w3-col m2">
            <label><i className="fa fa-male"></i> Adults</label>
            <input className="w3-input w3-border" type="number" placeholder="1" />
          </div>
          <div className="w3-col m2">
            <label><i className="fa fa-child"></i> Kids</label>
            <input className="w3-input w3-border" type="number" placeholder="0" />
          </div>
          <div className="w3-col m2">
            <label><i className="fa fa-search"></i> Search</label>
            <button className="w3-button w3-block w3-black">Search</button>
          </div>
        </div>

        <RoomCard />

        <div className="w3-row-padding" id="about">
          <div className="w3-col l4 12">
            <h3>About</h3>
            <h6>Our hotel is one of a kind... [texto largo del about]... Ut enim ad minim veniam.</h6>
            <p>We accept: <i className="fa fa-credit-card w3-large"></i> <i className="fa fa-cc-mastercard w3-large"></i> <i className="fa fa-cc-amex w3-large"></i> <i className="fa fa-cc-cc-visa w3-large"></i><i className="fa fa-cc-paypal w3-large"></i></p>
          </div>
          <div className="w3-col l8 12">
            <img src="https://www.w3schools.com/w3images/map.jpg" className="w3-image w3-greyscale" style={{ width: '100%' }} alt="Map location" />
          </div>
        </div>
        
        <div className="w3-row-padding w3-large w3-center" style={{ margin: '32px 0' }}>
          <div className="w3-third"><i className="fa fa-map-marker w3-text-red"></i> 423 Some adr, Chicago, US</div>
          <div className="w3-third"><i className="fa fa-phone w3-text-red"></i> Phone: +00 151515</div>
          <div className="w3-third"><i className="fa fa-envelope w3-text-red"></i> Email: mail@mail.com</div>
        </div>

        <div className="w3-panel w3-red w3-leftbar w3-padding-32">
          <h6><i className="fa fa-info w3-deep-orange w3-padding w3-margin-right"></i> On demand, we can offer playstation, babycall, children care, dog equipment, etc.</h6>
        </div>

        <div className="w3-container">
          <h3>Our Hotels</h3>
          <h6>You can find our hotels anywhere in the world:</h6>
        </div>
        
        <div className="w3-row-padding w3-padding-16 w3-text-white w3-large">
        </div>

        <div className="w3-container w3-padding-32 w3-black w3-opacity w3-card w3-hover-opacity-off" style={{ margin: '32px 0' }}>
          <h2>Get the best offers first!</h2>
          <p>Join our newsletter.</p>
          <label>E-mail</label>
          <input className="w3-input w3-border" type="text" placeholder="Your Email address" />
          <button type="button" className="w3-button w3-red w3-margin-top">Subscribe</button>
        </div>

        <ContactForm />

      </div> 
      
      <FooterComponent />
      
    </div>
    </>
  )
}

export default App
