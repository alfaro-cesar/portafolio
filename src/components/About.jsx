import foto from '../assets/images/foto.png';
import '../styles/About.css';

function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <h2 className="section-title">
          <span>01.</span> Sobre mí
        </h2>
        <div className="about-content">
          <div className="about-text">
           

            <p>Hola, soy <strong>Cesar Augusto Rodriguez</strong>, desarrollador web Full Stack apasionado por crear productos digitales modernos, funcionales y accesibles que generen impacto en internet. Disfruto transformar ideas en experiencias interactivas, rápidas y optimizadas, enfocándome siempre en el rendimiento, la usabilidad y el diseño limpio.
              Trabajo principalmente con tecnologías como React, Vue.js, Node.js y JavaScript, desarrollando aplicaciones web dinámicas tanto en frontend como backend. Me gusta aprender constantemente nuevas tecnologías, mejorar mis habilidades y enfrentar retos que me permitan crecer profesionalmente.
              Actualmente estoy enfocado en construir proyectos innovadores, escalables y con soluciones reales para usuarios y empresas. Siempre estoy abierto a nuevas oportunidades, colaboraciones y desafíos dentro del mundo del desarrollo web y la tecnología.
            </p>

          </div>
          <div className="about-image-wrapper">
            <img src={foto} alt="Cesar Augusto Rodriguez" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
