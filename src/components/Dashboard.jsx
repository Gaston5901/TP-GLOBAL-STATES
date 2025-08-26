import { useUser } from '../contexts/UserContext'
import { useCart } from '../contexts/CartContext'
import { useProducts } from '../contexts/ProductsContext'
import ShoppingSection from './ShoppingSection'
import PropDrillingAnalysis from './PropDrillingAnalysis'

function Dashboard() {
  const { user } = useUser();
  const { cartItems, addToCart, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();
  const { products } = useProducts();

  return (
    <div className="dashboard">
      <div className="user-info">
        <h2>👤 Bienvenido, {user.name}</h2>
        <p>Email: {user.email} | Presupuesto: ${user.budget}</p>
      </div>
      
      <div className="dashboard-stats">
        <p>📊 Productos en carrito: {cartItems.length}</p>
        <p>💰 Total: ${getTotalPrice()}</p>
      </div>

      <p className="level-indicator">
        📍 NIVEL 2: Dashboard - Pasando {Object.keys({
          user, cartItems, products, addToCart, removeFromCart, 
          updateQuantity, getTotalPrice, clearCart
        }).length} props al siguiente nivel ⚠️ PROBLEMA!
      </p>
      
      {/* Análisis visual del prop drilling */}
      <PropDrillingAnalysis />
      
      {/* 🔴 PROBLEMA: Pasamos TODAS las props al siguiente nivel sin usarlas aquí */}
      {/* 🔴 TODO: Después de refactorizar, ShoppingSection no debería recibir props */}
      <ShoppingSection />
    </div>
  )
}

export default Dashboard
