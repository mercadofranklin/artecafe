import React from 'react';
import './biografia.css'; 

const Biografia = () => {
  const artista = {
    nombre: "Ana García",
    edad: 28,
    pais: "Colombia",
    genero: "Femenino",
    foto: "https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    biografia: "Ana García es el corazón y alma de nuestra cafetería desde hace 3 años. Originaria de Medellin, COlombia, su amor por el café comenzó de manera inesperada mientras estudiaba Gastronomía, cuando descubrió que detrás de cada taza hay todo un mundo de aromas, sabores e historias por descubrir.\n\nLo que más la caracteriza es su calidez y esa habilidad especial para recordar el pedido de cada cliente habitual, siempre acompañado de una sonrisa genuina y una palabra amable. Para Ana, servir café no es solo un trabajo, es crear momentos de conexión y pausa en el día a día de las personas. Es común verla charlando con los clientes, recomendando nuevos granos o compartiendo datos curiosos sobre los orígenes de cada mezcla.\n\nSu especialidad son los cappuccinos con diseños personalizados: corazones, rosas y hasta animalitos que dibuja con destreza en la espuma, alegrando las mañanas de grandes y chicos. Además, ha desarrollado un ojo clínico para identificar los granos de mejor calidad y constantemente nos sorprende con nuevas propuestas de bebidas de temporada, como su famoso 'Caramelo de Sal Marina' que se ha vuelto el favorito de nuestros clientes.\n\nPero ana es mucho más que una excelente barista. Es el pilar que mantiene unido al equipo, siempre dispuesta a enseñar a los nuevos compañeros, a cubrir a alguien que lo necesita y a llegar temprano para asegurarse de que todo esté perfecto. Su energía positiva es contagiosa y ha logrado crear un ambiente de trabajo donde todos se sienten como en familia.\n\nCuando no está detrás de la barra, le encanta experimentar en casa con nuevas recetas, tomar fotografías de sus cafés para su cuenta de Instagram y visitar otras cafeterías para seguir aprendiendo. Su sueño es pronto abrir su propio pequeño café, donde pueda seguir compartiendo su pasión por esta bebida que le ha dado tanto..",
    exposicionesDestacadas: [
    "Empleada del Mes en 5 ocasiones (¡récord en la cafetería!)",
    "Creación de la bebida 'Caramelo de Sal Marina' - Más vendida en 2023",
    "Certificación Internacional en Latte Art por la Specialty Coffee Association",
    "Instructora de nuevos baristas - Ha capacitado a 8 compañeros"
    ],
    redes: {
        instagram: "@valentina_cafecultural",
        tiktok: "@valecafe"
    }
  };

  return (
    <section id="biografia" className="artista-mes-container">
      <h2 className="artista-titulo">Biografía del Artista</h2>
      
      <div className="artista-contenido">
       
        <div className="artista-foto-container">
          <img 
            src={artista.foto} 
            alt={`${artista.nombre} - Artista del mes`}
            className="artista-foto"
          />
          <div className="artista-info-rapida">
            <span className="artista-pais">{artista.pais}</span>
            <span className="artista-genero">{artista.genero}</span>
          </div>
        </div>

        
        <div className="artista-biografia-container">
          <h3 className="artista-nombre">{artista.nombre}</h3>
          
          <div className="artista-biografia">
            <p className="biografia-texto">{artista.biografia}</p>
          </div>

         
          <div className="artista-exposiciones">
            <h4>Exposiciones Destacadas</h4>
            <ul>
              {artista.exposicionesDestacadas.map((expo, index) => (
                <li key={index}>{expo}</li>
              ))}
            </ul>
          </div>

        
          <div className="artista-redes">
            <h4>Conoce más de su trabajo:</h4>
            <div className="redes-links">
                <a href="#" className="red-social"> Instagram : {artista.redes.instagram}</a>
                <a href="#" className="red-social"> Tik tok : {artista.redes.tiktok}</a>
            </div>
          </div>
        </div>
      </div>
      <br></br>
    </section>
  );
};
export default Biografia;