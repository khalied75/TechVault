import { Outlet } from 'react-router'
import CartDrawer from './components/CartDrawer.jsx'
import CheckoutModal from './components/CheckoutModal.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import { CartProvider } from './context/CartContext.jsx'

export default function Layout() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-[#050608] text-white">
        <Navbar />
        <Outlet />
        <Footer />
        <CartDrawer />
        <CheckoutModal />
      </div>
    </CartProvider>
  )
}
