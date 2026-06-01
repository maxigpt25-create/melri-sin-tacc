function ProductCard({ image, title, description, price, category }) {
  return (
    <div className="product-card">
      <img src={image} alt={title} className="product-image" />

      <div className="product-info">
        <small className="category">{category}</small>

        <h3>{title}</h3>

        <p>{description}</p>

        <h4>{price}</h4>

        <a
          href={`https://wa.me/5493624046000?text=Hola%20MELRI,%20quiero%20consultar%20por:%0A%0A📦%20Producto:%20${title}%0A💲%20Precio:%20${price}`}
          target="_blank"
          rel="noreferrer"
        >
          <button>📲 Pedir por WhatsApp</button>
        </a>

      </div>
    </div>
  )
}

export default ProductCard