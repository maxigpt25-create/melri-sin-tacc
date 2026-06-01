import meli from '../assets/meli.jpg'

function Conocenos() {
  return (
    <section className="conocenos">
      <h1>Conócenos</h1>

      <img
        src={meli}
        alt="Meli"
        className="foto-conocenos"
      />

      <p>
        Melri nació en el corazón de nuestra familia a partir de un momento que transformó nuestras vidas: un diagnóstico de celiaquía.
      </p>

      <p>
        En ese instante nos enfrentamos al desafío de rediseñar nuestra alimentación y descubrimos que había muy pocas opciones que fueran, al mismo tiempo, ricas, seguras y accesibles.
      </p>

      <p>
        Lejos de desanimarnos, decidimos encender los hornos.
      </p>

      <p>
        Lo que comenzó en la cocina de casa como una búsqueda personal para cuidar a los nuestros, se convirtió en un compromiso profundo con la elaboración artesanal libre de gluten.
      </p>

      <p>
        Hoy, en Melri elaboramos productos artesanales Sin TACC con dedicación, cuidado y mucho amor.
      </p>

      <p>
        Nuestra misión es simple: que comer rico, seguro y artesanal deje de ser una excepción y se convierta en parte de todos los días.
      </p>
    </section>
  )
}

export default Conocenos