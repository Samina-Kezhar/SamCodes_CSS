import React from 'react'
import Cards from './Cards'
import gujarat from '../assets/images/destinations/rann-of-kutch.jpg'
import patan from '../assets/images/destinations/patan-modhera.jpg'
import Gir from '../assets/images/destinations/gir.jpg'
import rajasthan from '../assets/images/packages/royal-rajasthan.jpg'
import jaipur from '../assets/images/destinations/jaipur.jpg'
import udaipur from '../assets/images/destinations/udaipur.jpg'

function CardSlides() {
  return (
    <>
    <div> 
    <p className="text-center mx-auto pt-4" style={{color:"#6f6359"}}>Featured Trips</p>
    <h2 className="text-center fw-bold" style={{color:"#3c3631"}}>Our most-loved Packages</h2>
    <p className="text-center" style={{color:"#6f6359"}}>Hand-picked routes with the hotels,drivers and timings already stored </p>


    <div className='mx-auto row container mt-4'>
    <Cards  info={{location:"Gujarat",rating:"4.7 (128)",title:"Rann of Kutch Escape",text:"Sleep beside the white desert under a sky full of stars",stay:"3D/2N",Price:"₹8,999",imageUrl:gujarat}}/>
    <Cards  info={{location:"Gujarat",rating:"4.6 (94)",title:"Gujarat Heritage Trail",text:"Stepwells, sun temples and a walk through the old city",stay:"5D/4N",Price:"₹17,499",imageUrl:patan}}/>
    <Cards  info={{location:"Gujarat",rating:"4.8 (156)",title:"Lion Safari and Somnath",text:"Track Asiatic lions, pray at Somnath, relax in Diu	",stay:"4D/3N",Price:"₹14,999",imageUrl:Gir}}/>
    </div>

    <div className='mx-auto row container my-5 '>
    <Cards  info={{location:"Rajasthan",rating:"4.9 (212)",title:"Royal Rajasthan",text:"Forts, palaces and lakes in the Pink, Blue and White cities",stay:"7D/6N",Price:"₹32,999",imageUrl:rajasthan}}/>
    <Cards  info={{location:"Gujarat + Rajasthan",rating:"4.8 (87)",title:"Gujarat + Rajasthan Combo",text:"Nine days from Ahmedabad to Jaipur via Mount Abu",stay:"9D/8N",Price:"₹44,999",imageUrl:jaipur}}/>
    <Cards  info={{location:"Rajasthan",rating:"4.8 (119)",title:"Udaipur Lakes Romance",text:"Sunset boat rides and candlelit dinners in the City of Lakes",stay:"3D/2N",Price:"₹13,999",imageUrl:udaipur}}/>
    </div>
    <div>
    <button type="button" className="btn p-3 d-flex mx-auto" style={{color:"#fb923c",fontSize:15,border:"2px solid #fb923c" ,borderRadius:"25%"}}>view all 10 packages</button>
    </div>

    </div>
    </>
  )
}

export default CardSlides