import { useDispatch, useSelector } from 'react-redux'
import { addItem } from './CartSlice.jsx'
import Header from './Header.jsx'

const PLANT_CATEGORIES = [
  {
    category: 'Air Purifying Plants',
    plants: [
      {
        name: 'Snake Plant',
        image:
          'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?auto=format&fit=crop&w=600&q=80',
        cost: 15,
      },
      {
        name: 'Spider Plant',
        image:
          'https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=600&q=80',
        cost: 12,
      },
      {
        name: 'Peace Lily',
        image:
          'https://images.unsplash.com/photo-1620571477689-12d6da42988f?auto=format&fit=crop&w=600&q=80',
        cost: 18,
      },
    ],
  },
  {
    category: 'Low-Maintenance Succulents',
    plants: [
      {
        name: 'Aloe Vera',
        image:
          'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=600&q=80',
        cost: 10,
      },
      {
        name: 'Echeveria',
        image:
          'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=600&q=80',
        cost: 9,
      },
      {
        name: 'Jade Plant',
        image:
          'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=600&q=80',
        cost: 14,
      },
    ],
  },
  {
    category: 'Tropical Greenery',
    plants: [
      {
        name: 'Monstera Deliciosa',
        image:
          'https://images.unsplash.com/photo-1545239351-cefa43af60f3?auto=format&fit=crop&w=600&q=80',
        cost: 28,
      },
      {
        name: 'Fiddle Leaf Fig',
        image:
          'https://images.unsplash.com/photo-1597055181449-b3a646ed62ee?auto=format&fit=crop&w=600&q=80',
        cost: 35,
      },
      {
        name: 'Bird of Paradise',
        image:
          'https://images.unsplash.com/photo-1602940659805-770d1b3b9911?auto=format&fit=crop&w=600&q=80',
        cost: 40,
      },
    ],
  },
]

function ProductList() {
  const dispatch = useDispatch()
  const cartItems = useSelector((state) => state.cart.items)
  const inCart = (name) => cartItems.some((item) => item.name === name)

  const handleAdd = (plant) => {
    dispatch(addItem(plant))
  }

  return (
    <div className="products-page">
      <Header />
      <main className="products-container">
        {PLANT_CATEGORIES.map(({ category, plants }) => (
          <section key={category} className="category-section">
            <h2 className="category-title">{category}</h2>
            <div className="plants-grid">
              {plants.map((plant) => {
                const added = inCart(plant.name)
                return (
                  <article key={plant.name} className="plant-card">
                    <img
                      src={plant.image}
                      alt={plant.name}
                      className="plant-thumb"
                    />
                    <div className="plant-body">
                      <h3 className="plant-name">{plant.name}</h3>
                      <div className="plant-price">${plant.cost}</div>
                      <button
                        className="add-to-cart-btn cursor-pointer"
                        onClick={() => handleAdd(plant)}
                        disabled={added}
                      >
                        {added ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  </article>
                )
              })}
            </div>
          </section>
        ))}
      </main>
    </div>
  )
}

export default ProductList
