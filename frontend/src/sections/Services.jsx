import experiencia from '../assets/audiovisual-experiencia.jpeg'
import pizza from '../assets/audiovisual-pizza.jpeg'
import trafego from '../assets/trafego.jpeg'

function Services() {
  return (
    <section className="services" id="servicos">
      <div className="container">
        <span className="services-badge">O que fazemos</span>

        <h2 className="services-title">
          Criamos presença digital com imagem, estratégia e performance.
        </h2>

        <div className="service-feature reveal">
          <div className="service-feature-image reveal-left">
            <img src={experiencia} alt="Produção audiovisual" />
          </div>

          <div className="service-feature-content reveal-right">
            <h3>Audiovisual</h3>
            <p>
              Produzimos conteúdos visuais que fortalecem a percepção da marca,
              geram desejo e tornam sua presença digital mais profissional.
            </p>
          </div>
        </div>

        <div className="service-feature service-feature-reverse reveal">
          <div className="service-feature-image reveal-right">
            <img src={trafego} alt="Tráfego pago de performance" />
          </div>

          <div className="service-feature-content reveal-left">
            <h3>Tráfego pago de performance</h3>
            <p>
              Criamos campanhas com estratégia, criativos fortes e foco em
              alcance, leads e oportunidades reais para o negócio.
            </p>
          </div>
        </div>

        <div className="service-feature reveal">
          <div className="service-feature-image reveal-left">
            <img src={pizza} alt="Branding e produção gastronômica" />
          </div>

          <div className="service-feature-content reveal-right">
            <h3>Branding e presença digital</h3>
            <p>
              Organizamos a comunicação visual da marca para que cada ponto de
              contato transmita valor, consistência e profissionalismo.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services