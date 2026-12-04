import Hero from './Hero'
import hero1 from '../assets/images/hero/hero1.jpg'
import hero2 from '../assets/images/hero/hero2.jpg'
import hero3 from '../assets/images/hero/hero3.jpg'
import hero4 from '../assets/images/hero/hero4.jpg'

function HeroSlides() {
  return (
    <div id="myCarousel" className="carousel slide" data-bs-ride="carousel">
      <div className="carousel-inner">

        <Hero active={true} hero={{label:"RANN OF KUTCH", title:"Walk on the white desert", text:"Tent stays, folk music and a moonlit salt desert that stretches to the horizon.", button:"See Rann trips->", imageUrl:hero1}}/>

        <Hero hero={{label:"GIR NATIONAL PARK", title:"Meet the Asiatic lion", text:"Early-morning jeep safaris in the only wild home of the Asiatic lion.", button:"Explore wildlife trips->", imageUrl:hero2}}/>

        <Hero hero={{label:"RAJASTHAN", title:"Live like royalty", text:"Forts in Jaipur and Jodhpur, palaces in Udaipur and sunsets over the dunes.", button:"Browse Rajasthan->", imageUrl:hero3}}/>

        <Hero hero={{label:"UDAIPUR", title:"Sunsets over the lakes", text:"Boat rides, candlelit dinners and lake-view rooms for a slow, romantic break.", button:"Plan a getaway->", imageUrl:hero4}}/>

      </div>

      <button className="carousel-control-prev" type="button" data-bs-target="#myCarousel" data-bs-slide="prev">
        <span className="carousel-control-prev-icon"></span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#myCarousel" data-bs-slide="next">
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>
  )
}

export default HeroSlides