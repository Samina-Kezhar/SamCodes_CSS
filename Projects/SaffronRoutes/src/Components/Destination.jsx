import React from 'react'
import gujarat from '../assets/images/destinations/rann-of-kutch.jpg'

function Destination({image}) {
  return (
    <>
   <div className="card container mt-3 hey image my-3 " style={{width: "18rem",height:"20rem", backgroundImage: `linear-gradient(to top, rgba(0,0,0,.65), rgba(0,0,0,0) 60%), url("${image.imageUrl}")`, backgroundSize: "cover",
        backgroundPosition: "center"}}  >
        
  
  <div className="card-body d-flex flex-column justify-content-end">
        <p className="card-text mb-1 small text-uppercase text-light">{image.state}</p>
        <p className="card-text fw-bold fs-5 mb-1 text-light">{image.title}</p>
        <p className="card-text mb-0 text-light">{image.text}</p>
      </div>
</div>

    </>
  )
}

export default Destination