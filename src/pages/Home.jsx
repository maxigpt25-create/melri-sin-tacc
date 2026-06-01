import Hero from '../components/Hero'
import sinGluten from '../assets/sin-gluten.png'

function Home() {
  return (
    <>
      <Hero />

      <section className="benefits">

        <h2>¿Por qué elegir MELRI?</h2>

        <div className="benefits-grid">

          <div className="benefit-card">
            <span>🥐</span>
            <h3>Elaboración Artesanal</h3>
            <p>
              Productos hechos con dedicación y cuidado en cada detalle.
            </p>
          </div>

          <div className="benefit-card">
            <img
                src={sinGluten}
                alt="Sin Gluten"
                className="benefit-icon"
            />
            <h3>100% Sin Gluten</h3>
            <p>
              Comprometidos con una alimentación segura y libre de gluten.
            </p>
          </div>

          <div className="benefit-card">
            <span>🍰</span>
            <h3>Productos Frescos</h3>
            <p>
              Elaborados con ingredientes seleccionados y de calidad.
            </p>
          </div>

          <div className="benefit-card">
            <span>📍</span>
            <h3>Hecho en Resistencia Chaco</h3>
            <p>
              Emprendimiento familiar nacido con amor y pasión.
            </p>
          </div>

        </div>

      </section>
      <section className="delivery-banner">

            <h2>🚚 Entregamos en</h2>

            <p>
                Resistencia • Fontana • Barranqueras
            </p>

</section>
    </>
  )
}

export default Home