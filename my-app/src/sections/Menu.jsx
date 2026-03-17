import RoomsCard from "../components/Menus"
import {menus} from "../data/menu"
import './menu.css'

export default function Menu() {    
    return (
         <section id="rooms" className="rooms-section">
        <h2>Nuestro Menu</h2>
        <div className="rooms-grid">
             {menus.map((room) => (
                <RoomsCard key={room.id} 
                img={room.img} 
                title={room.title} 
                price={room.price} 
                 description={room.description}/>
             ))}
            </div>
    </section>
  )
}
