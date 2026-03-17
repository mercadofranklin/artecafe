import React from 'react'
import './Header.css'

export default function Header() {
  return (
    <header className="hotel-header">
        <div className="logo">CAFE</div>
            <nav>
            <a href="#hero">Inicio</a>
            <a href="#rooms">Menu</a>
            <a href="#biografia">Biografía</a>
            <a href="#history">Historia</a>
            <a href="#reservas">Reservas</a>
        </nav>
    </header>
  )
}


