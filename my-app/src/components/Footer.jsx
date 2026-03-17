import React from 'react';
import './Footer.css';

const Footer = () => {
  const añoActual = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-contenido">
       
        <div className="footer-seccion footer-logo">
          <h3 className="logo-texto">Café Cultural</h3>
          <p className="footer-descripcion">
            Más que café, creamos momentos y conexiones. Desde 2018 compartiendo 
            la pasión por el café de especialidad en un ambiente único y acogedor.
          </p>
          <div className="footer-redes">
            <a href="#" className="red-social" aria-label="Instagram">
              <span></span>
            </a>
            <a href="" className="red-social" aria-label="Facebook">
              <span></span>
            </a>
            <a href="#" className="red-social" aria-label="Twitter">
              <span></span>
            </a>
            <a href="#" className="red-social" aria-label="TikTok">
              <span></span>
            </a>
          </div>
        </div>

       
        <div className="footer-seccion">
          <h4 className="footer-titulo">Enlaces rápidos</h4>
          <ul className="footer-enlaces">
            <li><a href="#hero">Inicio</a></li>
            <li><a href="#rooms">Menú</a></li>
            <li><a href="#biografia">Biografia</a></li>
            <li><a href="#historia">Historia</a></li>
            <li><a href="#reservas">Reservas</a></li>
          </ul>
        </div>

        <div className="footer-seccion">
          <h4 className="footer-titulo">Horarios</h4>
          <ul className="footer-horarios">
            <li>
              <span className="dia">Lunes a Viernes</span>
              <span className="hora">8:00 am - 8:00 pm</span>
            </li>
            <li>
              <span className="dia">Sábados</span>
              <span className="hora">9:00 am - 9:00 pm</span>
            </li>
            <li>
              <span className="dia">Domingos</span>
              <span className="hora">9:00 am - 6:00 pm</span>
            </li>
            <li className="nota">
              * Abierto días festivos
            </li>
          </ul>
        </div>

        
        <div className="footer-seccion">
          <h4 className="footer-titulo">Contacto</h4>
          <ul className="footer-contacto">
            <li>
              <span className="contacto-icono"></span>
              <span>Sur-oriental: Avenida El Poblado (Carrera 43A)<br />Medellin, Colombia</span>
            </li>
            <li>
              <span className="contacto-icono"></span>
              <span>+57 314 224 5442</span>
            </li>
            <li>
              <span className="contacto-icono"></span>
              <span>hola@cafecultural.com</span>
            </li>
            <li>
              <span className="contacto-icono"></span>
              <span>WhatsApp: +57 314 224 5442</span>
            </li>
          </ul>
        </div>
      </div>

      
      <div className="footer-bottom">
        <div className="footer-bottom-contenido">
          <p className="copyright">
            © {añoActual} Café Cultural. Todos los derechos reservados.
          </p>
          <div className="footer-legal">
            <a href="#privacidad">Aviso de privacidad</a>
            <span className="separador">|</span>
            <a href="#terminos">Términos y condiciones</a>
          </div>
        </div>
      </div>

      
      <button 
        className="btn-arriba"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Volver arriba"
      >
        ↑
      </button>
    </footer>
  );
};

export default Footer;