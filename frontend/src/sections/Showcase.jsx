import video from '../assets/video-hero.mp4'
import experiencia from '../assets/audiovisual-experiencia.jpeg'
import pizza from '../assets/audiovisual-pizza.jpeg'
import trafego from '../assets/trafego.jpeg'

function Showcase() {
  return (
    <section className="showcase" id="showcase">
      <div className="container showcase-container">
        <div className="showcase-text">
          <span className="showcase-badge">
            Resultados na prática
          </span>

          <h2>
            Conteúdo visual que fortalece marcas.
          </h2>

          <p>
            Unimos estratégia, audiovisual e presença digital para criar
            conteúdos modernos, profissionais e preparados para gerar percepção
            de valor.
          </p>
        </div>

        <div className="showcase-media">
          <div className="showcase-video-card">
            <video
              src={video}
              controls
              className="showcase-video"
            />
          </div>

          <div className="showcase-images">
            <div className="showcase-image-card">
              <img
                src={experiencia}
                alt="Experiência de marca"
              />
              <span>Audiovisual</span>
            </div>

            <div className="showcase-image-card">
              <img
                src={pizza}
                alt="Produção gastronômica"
              />
              <span>Produção</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Showcase