import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import logo from '../assets/logo.jpeg';

export default function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { cartCount } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-surface/80 dark:bg-surface-dim/80 backdrop-blur-lg border-b border-outline-variant shadow-sm transition-all duration-300">
      {/* Scroll Progress Bar */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary origin-left z-50"
        style={{ scaleX }}
      />
      
      <div className="max-w-container-max mx-auto h-20 px-gutter flex justify-between items-center relative">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-md"
        >
          <Link to="/" className="flex items-center gap-sm hover:opacity-80 transition-opacity">
            <img src={logo} alt="Rainbow Crochet Logo" className="h-10 w-10 object-cover rounded-full border border-primary/20" />
            <span className="font-headline-sm text-headline-sm font-bold text-primary dark:text-primary-fixed-dim hidden sm:block">
              Rainbow Crochet
            </span>
          </Link>
        </motion.div>
        
        <AnimatePresence>
          {isSearchOpen && (
            <motion.form 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              onSubmit={handleSearch} 
              className="absolute inset-0 bg-surface px-gutter flex items-center z-10"
            >
              <motion.input 
                autoFocus
                initial={{ width: "50%" }}
                animate={{ width: "100%" }}
                type="text" 
                placeholder="Search handcrafted items..." 
                className="w-full bg-transparent border-none outline-none font-headline-sm text-headline-sm text-on-surface"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <motion.button 
                whileHover={{ rotate: 90 }}
                type="button" 
                onClick={() => setIsSearchOpen(false)} 
                className="material-symbols-outlined text-primary p-xs"
              >
                close
              </motion.button>
            </motion.form>
          )}
        </AnimatePresence>

        <nav className="hidden md:flex items-center gap-lg">
          {['Shop', 'Gallery', 'Story', 'Contact'].map((item) => (
            <Link 
              key={item}
              to={item === 'Story' ? '/story' : `/${item.toLowerCase()}`} 
              className="relative text-on-surface-variant dark:text-on-tertiary-fixed-variant font-label-md text-label-md group"
            >
              <span className="relative z-10">{item}</span>
              <motion.span 
                className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"
              />
            </Link>
          ))}
        </nav>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-md"
        >
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsSearchOpen(true)} 
            className="material-symbols-outlined text-primary p-xs"
          >
            search
          </motion.button>
          
          <Link to="/cart" className="relative p-xs group">
            <motion.span 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="material-symbols-outlined text-primary block"
            >
              shopping_cart
            </motion.span>
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute top-0 right-0 bg-secondary text-on-secondary text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          <motion.button 
            whileHover={{ scale: 1.1, color: "#ba1a1a" }}
            whileTap={{ scale: 0.9 }}
            className="material-symbols-outlined text-primary p-xs"
          >
            favorite
          </motion.button>
          
          {user ? (
            <div className="flex items-center gap-xs">
              <Link to="/profile" className="p-xs">
                <motion.span 
                  whileHover={{ scale: 1.1 }}
                  className="material-symbols-outlined text-primary block"
                >
                  person
                </motion.span>
              </Link>
              <button onClick={logout} className="font-label-sm text-on-surface-variant hover:text-primary transition-colors">Logout</button>
            </div>
          ) : (
            <Link to="/login" className="p-xs">
              <motion.span 
                whileHover={{ scale: 1.1 }}
                className="material-symbols-outlined text-primary block"
              >
                person
              </motion.span>
            </Link>
          )}
        </motion.div>
      </div>
    </header>
  );
}
