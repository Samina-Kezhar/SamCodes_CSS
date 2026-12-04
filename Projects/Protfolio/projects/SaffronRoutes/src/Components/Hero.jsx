function Hero({ hero, active }) {
  return (
    <div className={active ? "carousel-item active" : "carousel-item"} style={{backgroundImage: `linear-gradient(to top, rgba(0,0,0,.65), rgba(0,0,0,0) 70%)`}} >
      <div className="carousel-caption d-block" >
        <p className="text-white fw-light" style={{fontFamily:"cursive",color:"#ffff"}}>{hero.label}</p>
        <h1 className="fw-bold " style={{fontFamily:"cursive", color:"#3c3631"}}>{hero.title}</h1>
        <p className=" fw-light" style={{fontFamily:"cursive"}}>{hero.text}</p>
        <button type="button" className=" rounded text-dark border-light p-2" style={{fontFamily:"cursive"}}>{hero.button}</button>
      </div>
      <img src={hero.imageUrl} className="d-block w-100" alt={hero.title} />
    </div>
  )
}

export default Hero