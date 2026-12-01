import { Navigate, Route, Routes } from 'react-router-dom'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Home } from './pages/Home'
import { Catalog } from './pages/Catalog'
import { ProductDetail } from './pages/ProductDetail'
import { Checkout } from './pages/Checkout'
import { SignIn } from './pages/SignIn'
import { SignUp } from './pages/SignUp'
import { AdminProductForm } from './pages/AdminProductForm'

export function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/All" element={<Catalog category="all" />} />
        <Route path="/Body" element={<Catalog category="body" />} />
        <Route path="/Face" element={<Catalog category="face" />} />
        <Route path="/Lips" element={<Catalog category="lips" />} />
        <Route path="/item/:id" element={<ProductDetail />} />
        <Route path="/Checkout" element={<Checkout />} />
        <Route path="/SignIn" element={<SignIn />} />
        <Route path="/SignUp" element={<SignUp />} />
        <Route path="/Create" element={<AdminProductForm />} />
        <Route path="/item/:id/edit" element={<AdminProductForm />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </>
  )
}
