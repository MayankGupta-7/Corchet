import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import API_BASE_URL from '../config';
import { motion, AnimatePresence, useScroll } from 'framer-motion';

export default function ProductGrid() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const { cart, addToCart, removeFromCart, updateQuantity } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  const { scrollY } = useScroll(); // Add this if needed or just use AnimatePresence

  const queryParams = new URLSearchParams(location.search);
  const searchTerm = queryParams.get('search');

  useEffect(() => {
    fetch(`${API_BASE_URL}/products`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch products');
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching products:', err);
        setProducts([
          {
            _id: '1',
            title: "Zesty Kiwi Keychain",
            description: "Realistic hand-stitched kiwi slice.",
            priceLabel: "$12.00",
            price: 12,
            image: "/products/keychains.jpeg",
            category: "Accessories"
          },
          {
            _id: '2',
            title: "Fresh Watermelon Keychain",
            priceLabel: "$12.00",
            price: 12,
            image: "/products/keychains.jpeg",
            badge: "Best Seller",
            category: "Accessories"
          },
          {
            _id: '3',
            title: "Sunflower Keychain",
            priceLabel: "$18.00",
            price: 18,
            image: "/products/sunflower.png",
            badge: "New",
            category: "Accessories"
          },
          {
            _id: '4',
            title: "Tulip Trio Keychain",
            priceLabel: "$20.00",
            price: 20,
            image: "/products/tulip.png",
            category: "Accessories"
          },
          {
            _id: '5',
            title: "Mini Flower Bouquet",
            priceLabel: "$25.00",
            price: 25,
            image: "/products/bouquet.png",
            badge: "Artisan Choice",
            category: "Accessories"
          },
          {
            _id: '6',
            title: "Artisan Phone Case",
            priceLabel: "$25.00",
            price: 25,
            image: "/products/phonecase.webp",
            category: "Accessories"
          }
        ]);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (searchTerm) {
      const filtered = products.filter(product => 
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (product.description && product.description.toLowerCase().includes(searchTerm.toLowerCase()))
      );
      setFilteredProducts(filtered);
    } else {
      setFilteredProducts(products);
    }
  }, [searchTerm, products]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section className="w-full max-w-container-max mx-auto px-gutter py-xl">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex flex-col md:flex-row justify-between items-end mb-xl gap-md"
      >
        <div>
          <h2 className="font-headline-md text-headline-md text-on-surface mb-xs">
            {searchTerm ? `Search results for "${searchTerm}"` : 'The Seasonal Edit'}
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            {searchTerm ? `${filteredProducts.length} items found` : 'Carefully crafted staples for a slower pace of life.'}
          </p>
        </div>
        <motion.a 
          whileHover={{ x: 5 }}
          className="font-label-md text-label-md text-primary flex items-center gap-xs hover:underline decoration-2 underline-offset-4" 
          href="#"
        >
          View all items <span className="material-symbols-outlined">arrow_forward</span>
        </motion.a>
      </motion.div>

      {loading ? (
        <div className="flex justify-center items-center py-xl">
          <p className="font-body-lg text-primary animate-pulse">Loading collection...</p>
        </div>
      ) : (
        <>
          {filteredProducts.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-xl bg-surface p-xl rounded-2xl border border-outline-variant"
            >
              <span className="material-symbols-outlined text-6xl text-outline-variant mb-md">search_off</span>
              <p className="font-body-lg text-on-surface-variant">No items match your search.</p>
              <button onClick={() => navigate('/shop')} className="mt-md text-primary font-label-md hover:underline">Clear search</button>
            </motion.div>
          ) : (
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-md"
            >
              {filteredProducts.map((product, index) => (
                <motion.div 
                  key={product._id || index} 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group relative bg-surface rounded-xl overflow-hidden shadow-md hover:shadow-xl border border-outline-variant/30 flex flex-col transition-all duration-300"
                >
                  <div className="relative flex-grow grain-overlay overflow-hidden aspect-square">
                      <motion.img 
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.6 }}
                        className="w-full h-full object-cover" 
                        alt={product.title} 
                        src={product.image} 
                        onError={(e) => {
                          e.target.onerror = null; 
                          e.target.src = 'https://images.unsplash.com/photo-1615484477778-ca3b77940c25?auto=format&fit=crop&q=80&w=600';
                        }}
                      />
                    {product.badge && (
                      <div className="absolute top-md left-md z-10">
                        <span className="bg-primary text-on-primary px-md py-xs rounded-full font-label-sm text-label-sm shadow-lg">{product.badge}</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center z-20 backdrop-blur-[1px] gap-md">
                      {cart.find(item => item._id === product._id) ? (
                        <div className="flex items-center bg-surface-container-highest rounded-full shadow-xl p-xs border border-primary/20 scale-110">
                          <motion.button 
                            whileTap={{ scale: 0.8 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              updateQuantity(product._id, (cart.find(item => item._id === product._id)?.quantity || 1) - 1);
                              if ((cart.find(item => item._id === product._id)?.quantity || 0) === 1) {
                                removeFromCart(product._id);
                              }
                            }}
                            className="w-10 h-10 flex items-center justify-center text-primary hover:bg-primary/10 rounded-full"
                          >
                            <span className="material-symbols-outlined">remove</span>
                          </motion.button>
                          <span className="w-10 text-center font-display-md text-primary">
                            {cart.find(item => item._id === product._id)?.quantity}
                          </span>
                          <motion.button 
                            whileTap={{ scale: 0.8 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              updateQuantity(product._id, (cart.find(item => item._id === product._id)?.quantity || 0) + 1);
                            }}
                            className="w-10 h-10 flex items-center justify-center text-primary hover:bg-primary/10 rounded-full"
                          >
                            <span className="material-symbols-outlined">add</span>
                          </motion.button>
                        </div>
                      ) : (
                        <motion.button 
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            addToCart(product);
                          }}
                          className="bg-primary text-on-primary px-xl py-sm rounded-full font-label-md shadow-xl flex items-center gap-sm"
                        >
                          <span className="material-symbols-outlined text-[20px]">add_shopping_cart</span>
                          Add to Cart
                        </motion.button>
                      )}
                      
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProduct(product);
                        }}
                        className="text-on-surface-variant font-label-sm hover:text-primary transition-colors bg-white/80 px-md py-xs rounded-full backdrop-blur-sm"
                      >
                        Quick View
                      </button>
                    </div>
                  </div>
                  <div className="p-md bg-surface flex justify-between items-center cursor-pointer" onClick={() => setSelectedProduct(product)}>
                    <div>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface truncate max-w-[120px]">{product.title}</h3>
                      {product.category && <p className="text-on-surface-variant font-label-sm">{product.category}</p>}
                    </div>
                    <div className="text-right">
                      <span className="text-primary font-headline-sm block">{product.priceLabel}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
          
          {/* Product Detail Modal */}
          <AnimatePresence>
            {selectedProduct && (
              <div className="fixed inset-0 z-[100] flex items-center justify-center px-gutter py-xl">
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSelectedProduct(null)}
                  className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm"
                />
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 20 }}
                  className="relative w-full max-w-[800px] bg-surface rounded-3xl overflow-hidden shadow-2xl border border-outline-variant flex flex-col md:flex-row"
                >
                  <div className="w-full md:w-1/2 aspect-square grain-overlay">
                    <img src={selectedProduct.image} alt={selectedProduct.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="w-full md:w-1/2 p-xl flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-md">
                        <span className="bg-secondary-container text-on-secondary-container px-md py-xs rounded-full font-label-sm">{selectedProduct.category}</span>
                        <button onClick={() => setSelectedProduct(null)} className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">close</button>
                      </div>
                      <h2 className="font-headline-md text-headline-md text-on-surface mb-sm">{selectedProduct.title}</h2>
                      <p className="text-primary font-display-md text-display-md mb-lg">{selectedProduct.priceLabel}</p>
                      <p className="text-on-surface-variant font-body-md mb-xl leading-relaxed">
                        {selectedProduct.description || "Every stitch in this piece carries the warmth of artisanal craftsmanship. Made with premium, sustainably sourced cotton, it's designed to bring a touch of handcrafted love to your daily life."}
                      </p>
                    </div>
                    
                    <div className="flex flex-col gap-md">
                      {cart.find(item => item._id === selectedProduct._id) ? (
                        <div className="flex items-center justify-between bg-surface-container rounded-2xl p-md border border-outline-variant">
                          <span className="font-label-lg text-on-surface-variant">In your cart</span>
                          <div className="flex items-center bg-surface rounded-full shadow-sm border border-outline-variant">
                            <button 
                              onClick={() => {
                                const currentQty = cart.find(item => item._id === selectedProduct._id)?.quantity || 1;
                                updateQuantity(selectedProduct._id, currentQty - 1);
                                if (currentQty === 1) removeFromCart(selectedProduct._id);
                              }}
                              className="w-10 h-10 flex items-center justify-center text-primary hover:bg-primary/10 rounded-full"
                            >
                              <span className="material-symbols-outlined">remove</span>
                            </button>
                            <span className="w-10 text-center font-display-md">{cart.find(item => item._id === selectedProduct._id)?.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(selectedProduct._id, (cart.find(item => item._id === selectedProduct._id)?.quantity || 0) + 1)}
                              className="w-10 h-10 flex items-center justify-center text-primary hover:bg-primary/10 rounded-full"
                            >
                              <span className="material-symbols-outlined">add</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button 
                          onClick={() => addToCart(selectedProduct)}
                          className="w-full bg-primary text-on-primary py-md rounded-full font-label-lg hover:bg-primary/90 transition-all shadow-md flex items-center justify-center gap-sm"
                        >
                          <span className="material-symbols-outlined">shopping_cart</span>
                          Add to Shopping Bag
                        </button>
                      )}
                      <p className="text-center text-on-surface-variant text-[12px] opacity-70">✨ Hand-hooked with love. Free shipping on orders over $50.</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </>
      )}
    </section>
  );
}
