import { Outlet } from 'react-router'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'

export default function Layout() {
  return (
    <div className="min-h-screen bg-[#050608] text-white">
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  )
}
