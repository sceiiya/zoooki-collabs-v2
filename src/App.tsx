import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import RouteSeo from './components/RouteSeo';
import Home from './pages/Home';
import About from './pages/About';
import Contacts from './pages/Contacts';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Success from './pages/Success';
import Cancel from './pages/Cancel';

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <RouteSeo />
        <header>
          <NavBar />
        </header>
        <main>
          <Routes>
            <Route path="/" element={<Navigate to="/campaign" replace />} />
            <Route path="/campaign" element={<Home />} />
            <Route path="/home" element={<Navigate to="/campaign" replace />} />
            <Route path="/about" element={<About />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/success" element={<Success />} />
            <Route path="/cancel" element={<Cancel />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
