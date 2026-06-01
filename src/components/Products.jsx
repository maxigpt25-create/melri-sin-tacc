import { useState } from 'react'
import ProductCard from './ProductCard'

import alfajoresArtesanales from '../assets/alfajores-artesanales.jpg'
import alfajoresMaicena from '../assets/alfajores-maicena.jpg'
import budin from '../assets/budin.jpg'
import masitas from '../assets/masitas.jpg'
import panDeMolde from '../assets/pan-de-molde.jpg'
import tartas from '../assets/tartas.jpg'
import pastafrola from '../assets/pastafrola.jpg'
import pepas from '../assets/pepas.jpg'
import pastelitos from '../assets/pastelitos.jpg'
import empanadas from '../assets/empanadas.jpg'

function Products() {

  const [selectedCategory, setSelectedCategory] = useState('Todos')

  const products = [
    {
      image: panDeMolde,
      title: 'Pan de Molde Clásico',
      description: 'Suave, esponjoso y dorado. El infaltable en tu mesa.',
      price: '$10.000',
      category: 'Panificados'
    },
    {
      image: pepas,
      title: 'Pepas',
      description: 'Variedades: Membrillo o Batata.',
      price: '$6.000',
      category: 'Mate y Té'
    },
    {
      image: pastafrola,
      title: 'Pasta Frola',
      description: 'Variedades: Membrillo o Batata.',
      price: '$6.500',
      category: 'Mate y Té'
    },
    {
      image: masitas,
      title: 'Masitas Secas de Vainilla',
      description: 'Clásicas, suaves y artesanales.',
      price: '$4.500',
      category: 'Mate y Té'
    },
    {
      image: budin,
      title: 'Budines Artesanales',
      description: 'Naranja, Limón, Vainilla, Chips de Chocolate.',
      price: '$7.000',
      category: 'Mate y Té'
    },
    {
      image: alfajoresMaicena,
      title: 'Alfajores de Maicena',
      description: 'Pack x 4 unidades.',
      price: '$4.700',
      category: 'Dulces'
    },
    {
      image: alfajoresArtesanales,
      title: 'Alfajores Artesanales',
      description: 'Pack x 4 unidades. Dulce de leche.',
      price: '$8.000',
      category: 'Dulces'
    },
    {
      image: tartas,
      title: 'Tarta Frutal Chica',
      description: 'Con arándanos y frutillas frescas.',
      price: '$7.000',
      category: 'Dulces'
    },
    {
      image: pastelitos,
      title: 'Pastelitos Caseros',
      description: 'Crujientes, hojaldrados y con mucho relleno.',
      price: ' $13.000 Media  $24.000  Docena',
      category: 'Dulces'
    },

  {
  image: empanadas,
  title: 'Empanadas x6',
  description: 'Jamón y Queso o Carne cortada a cuchillo. Listas para comer o congeladas.',
  price: '$8.500',
  category: 'Panificados'
  } 
  ]

  const filteredProducts =
    selectedCategory === 'Todos'
      ? products
      : products.filter(
          (product) => product.category === selectedCategory
        )

  return (
    <section className="products" id="productos">

      <h2>Nuestros Productos</h2>

      <p className="products-subtitle">
        Todos nuestros productos son sin TACC
      </p>

      <div className="categories">

        <button
          className={selectedCategory === 'Todos' ? 'active' : ''}
          onClick={() => setSelectedCategory('Todos')}
        >
          Todos
        </button>

        <button
          className={selectedCategory === 'Panificados' ? 'active' : ''}
          onClick={() => setSelectedCategory('Panificados')}
        >
          Panificados
        </button>

        <button
          className={selectedCategory === 'Mate y Té' ? 'active' : ''}
          onClick={() => setSelectedCategory('Mate y Té')}
        >
          Mate y Té
        </button>

        <button
          className={selectedCategory === 'Dulces' ? 'active' : ''}
          onClick={() => setSelectedCategory('Dulces')}
        >
          Dulces
        </button>

      </div>

      <div className="products-container">

        {filteredProducts.map((product, index) => (
          <ProductCard
            key={index}
            image={product.image}
            title={product.title}
            description={product.description}
            price={product.price}
            category={product.category}
          />
        ))}

      </div>

    </section>
  )
}

export default Products