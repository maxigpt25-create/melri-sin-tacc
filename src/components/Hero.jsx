function Hero() {
  return (
    <section className="hero">

      <div className="hero-overlay">

        <h1>MELRI SIN TACC</h1>

        <p>
          Productos artesanales libres de gluten
        </p>

        <div className="hero-buttons">

          <a href="/productos">
            <button>Ver Productos</button>
          </a>

          <a href="/conocenos">
            <button className="secondary">
              Conócenos
            </button>
          </a>

        </div>

      </div>

    </section>
  )
}

export default Hero