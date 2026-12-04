import React from 'react'
import Destination from './Destination'
import jaipur from '../assets/images/destinations/jaipur.jpg'
import udaipur from '../assets/images/destinations/udaipur.jpg'
import Gir from '../assets/images/destinations/gir.jpg'
import gujarat from '../assets/images/destinations/rann-of-kutch.jpg'

function DestinationSlides() {
  return (
    <>
    <div className="container-fluid mt-5" style={{backgroundColor:"#f8eee3"}}>
         
    <p className="text-center mx-auto pt-5" style={{color:"#6f6359",fontSize:"19px"}}>Destinations</p>
    <h2 className="text-center fw-bold" style={{color:"#3c3631"}}>Where do you want to go?</h2>
    <div className='row container  mx-auto my-3 '>
    <Destination image={{state:"Gujarat",title:"Rann of Kutch",text:"A white salt desert that glows under the moon",imageUrl:gujarat}}/>
    <Destination image={{state:"Rajasthan",title:"Jaipur",text:"The Pink City of forts, palaces and bazaars",imageUrl:jaipur}}/>
    <Destination image={{state:"Gujarat",title:"Gir National Park",text:"The only home of the Asiatic lion.",imageUrl:Gir}}/>
    <Destination image={{state:"Rajasthan",title:"Udaipur",text:"The City of Lakes",imageUrl:udaipur}} />
    <p className="text-center mx-auto pt-4" style={{color:"#c7620f", fontSize:"19px"}}>See all destinations</p>
    </div>
    </div>
    </>
  )
}

export default DestinationSlides