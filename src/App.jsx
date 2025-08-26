import './App.css'
import Dashboard from './components/Dashboard'
import AppProviders from './components/AppProviders'
import { useNotification } from './contexts/NotificationContext'

function NotificationBanner() {
  const { notification } = useNotification();
  if (!notification) return null;
  return <div className="notification">{notification}</div>;
}

function App() {
  return (
    <AppProviders>
      <div className="app">
        <h1>🛒 Tienda Online - Trabajo Práctico useContext</h1>
        <div className="work-instructions">
          <h2>🎯 Tu Misión: Eliminar el Prop Drilling</h2>
          <p>
            <strong>ESTADO ACTUAL:</strong> Esta aplicación funciona, pero sufre de prop drilling extremo. 
            8 props se pasan a través de 4 niveles de componentes.
          </p>
          <p>
            <strong>TU OBJETIVO:</strong> Refactorizar usando React Context API para que los componentes 
            accedan directamente al estado sin prop drilling.
          </p>
          <div className="drilling-problem">
            <code>App → Dashboard → ShoppingSection → ProductList/Cart</code>
            <br/>
            <small>↑ 8 props viajando por 4 niveles (PROBLEMA)</small>
          </div>
          <div className="clean-organization">
            <p>
              <strong>✨ ORGANIZACIÓN LIMPIA:</strong> Nota cómo usamos <code>AppProviders</code> 
              para mantener App.jsx limpio y organizado.
            </p>
          </div>
        </div>
        <NotificationBanner />
        <Dashboard />
      </div>
    </AppProviders>
  )
}

export default App
