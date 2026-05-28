function Contact() {
  function handleSubmit(event) {
    event.preventDefault()
    alert('Obrigado! Nossa equipe entrará em contato para entender melhor o seu negócio.')
  }

  return (
    <section className="contact" id="contato">
      <div className="container contact-content">
        <span className="contact-badge">Fale com a gente</span>

        <h2 className="contact-title">
          Pronto para construir uma presença digital que gera resultado?
        </h2>

        <p className="contact-description">
          Preencha o formulário e nossa equipe entrará em contato para entender
          seu negócio e indicar o melhor caminho.
        </p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <input type="text" placeholder="Nome completo" required />
            <input type="tel" placeholder="WhatsApp" required />
          </div>

          <div className="form-row">
            <input type="text" placeholder="Segmento do negócio" required />
            <input type="text" placeholder="Maior desafio hoje" required />
          </div>

          <button type="submit">
            Quero minha estratégia gratuita
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contact