import React from 'react'
import About from './About'
import user from '../assets/images/Svg/user-regular-full.svg'
import slider from '../assets/images/Svg/sliders-solid-full.svg'
import money from '../assets/images/Svg/money-bill-1-regular-full.svg'
import headset from '../assets/images/Svg/headset-solid-full.svg'

function AboutSlides() {
  return (
    <>
    <div className='mt-5'>

    <p className="text-center mx-auto pt-4" style={{color:"#6f6359", fontSize:"19px"}}>Why Saffron Routes</p>
    <h2 className="text-center fw-bold" style={{color:"#3c3631"}}>Planned by locals,built around you</h2>
    <div className='row container mx-auto my-4 '>
    <About about={{title : "Local trip designers", text : "Every itinerary is planned by people who know the roads, hotels and the best time to be at each place.",icon:user}}/>
    <About about={{icon:"",title:"Flexible plans",text:"Swap a stop, add a night or change the hotel. Every package is a starting point, not a fixed script.",icon:slider}}/>
    <About about={{icon:"",title:"Clear pricing",text:"You see what's included and what isn't before you enquire, so there are no surprises later.",icon:money}}/>
    <About about={{icon:"",title:"Support on the trip",text:"A single point of contact answers your calls and WhatsApp messages while you travel.",icon:headset}}/>
    </div>
    <div className='d-flex justify-content-around p-5  container-fluid ' style={{backgroundColor:"#bf620c"}}>
      <div className='d-flex flex-column container  align-items-center'>
        <h3 className='fs-1 text-light'>0+</h3>
        <p className='text-light'>Happy travellers</p>
      </div>
      <div className='d-flex flex-column container  align-items-center'>
        <h3 className='fs-1 text-light'>0+</h3>
        <p className='text-light'>Trip routes</p>
      </div>
      <div className='d-flex flex-column container  align-items-center'>
        <h3 className='fs-1 text-light'>0</h3>
        <p className='text-light'>Destination</p>
      </div>
      <div className='d-flex flex-column container  align-items-center'>
        <h3 className='fs-1 text-light'>0.0</h3>
        <p className='text-light'>Average rating</p>
      </div>
    </div>
    </div>
    </>
  ) 
}

export default AboutSlides