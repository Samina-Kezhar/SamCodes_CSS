

function Cards({info}) {
  return (
    <>
    
<div className="card  container" style={{width: "18rem",borderColor:"#eadfd3"}}>
  <img src={info.imageUrl} className="card-img-top mt-2" alt="..."/>
  <div className="card-body">
    <div className='d-flex justify-content-between'>
      <p className='card-text' style={{color:"#b3a79d", fontSize:12}}><i className="fa-solid fa-location-dot" style={{color: "rgb(189, 182, 182)"}}></i>{info.location}</p>
      <p className='card-text' style={{color:"#b3a79d",fontSize:12}}><i className="fa-solid fa-star" style={{color: "rgb(255, 212, 59)"}}></i>{info.rating}</p>
    </div>
    <h5 className="card-title" style={{color:"#6f6359",fontSize:16}}>{info.title}</h5>
    <p className="card-text" style={{color:"#b3a79d",fontSize:13}}>{info.text}</p><hr/>
    <div className='d-flex justify-content-between wrap'>
      <p className='card-text' style={{color:"#b3a79d",fontSize:13}}><i className="fa-regular fa-clock" style={{color: "rgb(189, 182, 182)"}}></i>{info.stay}</p>
      <div>
      <p className='card-text' style={{color:"#b3a79d",fontSize:10}}>from</p>
      <p className='card-text' style={{color:"#fb923c",fontSize:15}}>{info.Price}</p>
      </div>
    </div>
  </div>
  
</div>
    </>
  )
}

export default Cards