import React from 'react';
import './History.css';

const History = () => {
  const historiaData = {
    origen: {
      titulo: "El Origen de Nuestro Café",
      añoFundacion: 2018,
      fundadores: "Ana y Carlos Mendoza",
      lugar: "Medellin - Colombia",
      historiaCompleta: "Café Cultural nació de un sueño compartido: crear un espacio donde el café fuera más que una bebida, un puente entre personas, culturas e historias. Todo comenzó en 2018, cuando Ana y Carlos Mendoza, una pareja de emprendedores apasionados por el café de especialidad, decidieron dejar sus trabajos corporativos para seguir su verdadera vocación.\n\nEl nombre 'Café Cultural' no fue una coincidencia. Desde el primer día, nuestra visión fue rendir homenaje a los países y regiones que nos regalan estos granos maravillosos. Por eso, cada rincón de nuestra cafetería cuenta una historia: las mesas de madera reciclada representan la tradición artesanal, los murales en las paredes son obra de artistas locales, y la música que suena siempre tiene raíces latinoamericanas.\n\nNuestros primeros días no fueron fáciles. Comenzamos con una pequeña barra y apenas cinco mesas, pero con un corazón enorme y granos de café traídos directamente de fincas en Chiapas y Oaxaca. Poco a poco, los vecinos se convirtieron en amigos, y los amigos en familia. Descubrimos que lo que la gente buscaba no era solo un buen café, sino un lugar donde sentirse escuchada, donde el barista supiera tu nombre y tu pedido favorito.\n\nHoy, después de 5 años, hemos crecido gracias al cariño de nuestra comunidad. Seguimos viajando personalmente a las fincas para seleccionar los mejores granos, manteniendo relaciones justas y directas con los productores. Cada taza que servimos lleva consigo no solo el sabor de tierras lejanas, sino también el compromiso con la calidad, la sostenibilidad y el comercio justo.",
      valores: [
        {
          icono: "",
          titulo: "Comercio Justo",
          descripcion: "Trabajamos directamente con pequeños productores, asegurando un pago justo por su trabajo"
        },
        {
          icono: "",
          titulo: "Sostenibilidad",
          descripcion: "Usamos empaques biodegradables y granos de cultivos responsables con el medio ambiente"
        },
        {
          icono: "",
          titulo: "Comunidad",
          descripcion: "Creamos un espacio donde todos son bienvenidos y cada persona importa"
        }
      ]
    },
    vision: {
      titulo: "Nuestra Visión",
      texto: "Soñamos con un mundo donde el café sea el pretexto perfecto para conectar personas. Visualizamos a Café Cultural como una red de pequeños espacios acogedores en diferentes barrios de la ciudad, cada uno con su personalidad única pero manteniendo la esencia que nos caracteriza: calidad humana, café excepcional y un profundo respeto por las comunidades cafetaleras.\n\nQueremos ser reconocidos no solo por la excelencia de nuestras bebidas, sino por ser un lugar que impulsa el talento local, donde artistas emergentes encuentran un espacio para exponer, donde músicos independientes tienen un escenario, y donde cada cliente encuentra una pausa cálida en medio del caos de la ciudad.\n\nAspiramos a seguir educando sobre la cultura del café, ofreciendo talleres, catas y experiencias que permitan a las personas apreciar el trabajo detrás de cada grano. Nuestra meta es que cuando alguien piense en café de especialidad, piense también en historias, en personas, en tradiciones que merecen ser preservadas y celebradas.",
      metas: [
        {
          año: "2024",
          objetivo: "Abrir nuestra segunda sucursal con espacio para exposiciones de arte"
        },
        {
          año: "2025",
          objetivo: "Crear nuestra propia línea de café tostado para venta al público"
        },
        {
          año: "2026",
          objetivo: "Establecer una alianza con 10 fincas familiares en diferentes regiones"
        }
      ]
    }
  };

  return (
    <section id="history" className="historia-container">
      <h2 className="historia-titulo-principal">Nuestra Historia</h2>
      
      
      <div className="origen-section">
        <h3 className="origen-titulo">{historiaData.origen.titulo}</h3>
        
        <div className="origen-grid">
          <div className="origen-texto">
            <div className="fundacion-badge">
              <span className="año">{historiaData.origen.añoFundacion}</span>
              <p>Fundado por {historiaData.origen.fundadores}</p>
              <p className="lugar">{historiaData.origen.lugar}</p>
            </div>
            
            <p className="historia-completa">{historiaData.origen.historiaCompleta}</p>
          </div>
          
          <div className="origen-imagen">
            <img 
              src="https://images.unsplash.com/photo-1724452145136-09146b975941?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
              alt="Nuestra primera cafetería"
              className="historia-imagen"
            />
            <p className="imagen-caption">Nuestra primera barra en 2018</p>
          </div>
        </div>

        <div className="valores-container">
          <h4>Nuestros Valores</h4>
          <div className="valores-grid">
            {historiaData.origen.valores.map((valor, index) => (
              <div key={index} className="valor-card">
                <div className="valor-icono">{valor.icono}</div>
                <h5>{valor.titulo}</h5>
                <p>{valor.descripcion}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="vision-section">
        <h3 className="vision-titulo">{historiaData.vision.titulo}</h3>
        
        <div className="vision-contenido">
          <div className="vision-texto">
            <p className="vision-parrafo">{historiaData.vision.texto}</p>
          </div>
          
          <div className="metas-container">
            <h4>Metas a Futuro</h4>
            <div className="timeline">
              {historiaData.vision.metas.map((meta, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-año">{meta.año}</div>
                  <div className="timeline-contenido">
                    <p>{meta.objetivo}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

     
      <div className="timeline-historia">
        <h4>Nuestra Línea del Tiempo</h4>
        <div className="timeline-grid">
          <div className="timeline-punto">
            <span className="fecha">2018</span>
            <p>Apertura de la primera sucursal</p>
          </div>
          <div className="timeline-punto">
            <span className="fecha">2020</span>
            <p>Certificación de Comercio Justo</p>
          </div>
          <div className="timeline-punto">
            <span className="fecha">2022</span>
            <p>Lanzamiento de talleres de café</p>
          </div>
          <div className="timeline-punto">
            <span className="fecha">2024</span>
            <p>Segunda sucursal</p>
          </div>
        </div>
      </div>
      <br></br>
    </section>
    
  );
};
export default History;