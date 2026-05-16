import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Gallery from './pages/Gallery';
import OurStory from './pages/OurStory';
import Contact from './pages/Contact';
import NewArrivals from './pages/NewArrivals';
import GiftCards from './pages/GiftCards';
import Wholesale from './pages/Wholesale';
import ShippingReturns from './pages/ShippingReturns';
import CareGuide from './pages/CareGuide';
import Sustainability from './pages/Sustainability';
import Privacy from './pages/Privacy';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import Profile from './pages/Profile';
import Checkout from './pages/Checkout';
import AdminOrders from './pages/AdminOrders';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/story" element={<OurStory />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/new-arrivals" element={<NewArrivals />} />
          <Route path="/gift-cards" element={<GiftCards />} />
          <Route path="/wholesale" element={<Wholesale />} />
          <Route path="/shipping-returns" element={<ShippingReturns />} />
          <Route path="/care-guide" element={<CareGuide />} />
          <Route path="/sustainability" element={<Sustainability />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/admin/orders" element={<AdminOrders />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Header />
          <main className="min-h-screen">
            <AnimatedRoutes />
          </main>
          <Footer />
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
