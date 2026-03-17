import React, { useState } from 'react';
import './Reservas.css';

const Reservas = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    fecha: '',
    hora: '',
    tipoEvento: '',
    personas: '',
    mensaje: ''
  });

  const [enviado, setEnviado] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log('Datos de reserva:', formData);
    setEnviado(true);
    
    setTimeout(() => {
      setEnviado(false);
      setFormData({
        nombre: '',
        email: '',
        telefono: '',
        fecha: '',
        hora: '',
        tipoEvento: '',
        personas: '',
        mensaje: ''
      });
    }, 3000);
  };
<br></br>
  return (
    <section id="reservas" className="reservas-container">
      <h2 className="reservas-titulo">Reserva tu Evento</h2>
      <p className="reservas-subtitulo">
        Celebra momentos especiales en Café Cultural
      </p>

      {enviado ? (
        <div className="mensaje-exito">
          <span className="exito-icono">✅</span>
          <h3>¡Reserva enviada con éxito!</h3>
          <p>Te contactaremos en las próximas 24 horas para confirmar.</p>
        </div>
      ) : (
        <form className="reservas-form" onSubmit={handleSubmit}>
          <div className="form-grid">
           
            <div className="form-group">
              <label htmlFor="nombre">Nombre completo *</label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                required
                placeholder="Ej: María González"
              />
            </div>

           
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="tucorreo@ejemplo.com"
              />
            </div>

          
            <div className="form-group">
              <label htmlFor="telefono">Teléfono *</label>
              <input
                type="tel"
                id="telefono"
                name="telefono"
                value={formData.telefono}
                onChange={handleChange}
                required
                placeholder="314 224 5442"
              />
            </div>

          
            <div className="form-group">
              <label htmlFor="tipoEvento">Tipo de evento *</label>
              <select
                id="tipoEvento"
                name="tipoEvento"
                value={formData.tipoEvento}
                onChange={handleChange}
                required
              >
                <option value="">Selecciona una opción</option>
                <option value="cumpleaños">Cumpleaños</option>
                <option value="reunion">Reunión de trabajo</option>
                <option value="cita">Cita romántica</option>
                <option value="familia">Comida familiar</option>
                <option value="artista">Exposición de arte</option>
                <option value="otro">Otro</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="fecha">Fecha *</label>
              <input
                type="date"
                id="fecha"
                name="fecha"
                value={formData.fecha}
                onChange={handleChange}
                required
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            
            <div className="form-group">
              <label htmlFor="hora">Hora *</label>
              <input
                type="time"
                id="hora"
                name="hora"
                value={formData.hora}
                onChange={handleChange}
                required
              />
            </div>

        
            <div className="form-group">
              <label htmlFor="personas">Número de personas *</label>
              <input
                type="number"
                id="personas"
                name="personas"
                value={formData.personas}
                onChange={handleChange}
                required
                min="1"
                max="50"
                placeholder="Ej: 10"
              />
            </div>

           
            <div className="form-group full-width">
              <label htmlFor="mensaje">Mensaje o detalles adicionales</label>
              <textarea
                id="mensaje"
                name="mensaje"
                value={formData.mensaje}
                onChange={handleChange}
                rows="3"
                placeholder="¿Alguna solicitud especial? (opcional)"
              />
            </div>
          </div>

          <div className="form-footer">
            <p className="campos-obligatorios">* Campos obligatorios</p>
            <button type="submit" className="btn-enviar">
              Solicitar reserva 
            </button>
          </div>
        </form>
      )}

      <div className="info-contacto">
        <div className="info-item">
          <span className="info-icono"></span>
          <p>+57 314 224 5442</p>
        </div>
        <div className="info-item">
          <span className="info-icono"></span>
          <p>eventos@cafecultural.com</p>
        </div>
        <div className="info-item">
          <span className="info-icono"></span>
          <p>Lun-Dom: 8am - 8pm</p>
        </div>
      </div>
    </section>
  );
};

export default Reservas;