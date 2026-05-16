import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <section className="min-h-[60vh] flex flex-col items-center justify-center px-gutter text-center">
        <span className="material-symbols-outlined text-6xl text-outline-variant mb-md">shopping_bag</span>
        <h1 className="font-headline-md text-headline-md text-on-surface mb-sm">Your cart is empty</h1>
        <p className="text-on-surface-variant font-body-md mb-xl">Looks like you haven't added anything to your cart yet.</p>
        <Link to="/shop" className="bg-primary text-on-primary px-xl py-sm rounded-full font-label-lg hover:bg-primary/90 transition-colors">
          Start Shopping
        </Link>
      </section>
    );
  }

  return (
    <section className="max-w-container-max mx-auto px-gutter py-xl">
      <h1 className="font-headline-lg text-headline-lg text-on-surface mb-xl">Your Shopping Cart</h1>
      
      <div className="grid lg:grid-cols-3 gap-xl">
        <div className="lg:col-span-2 flex flex-col gap-md">
          {cart.map((item) => (
            <div key={item._id} className="flex gap-md bg-surface-container rounded-xl p-md border border-outline-variant/30">
              <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-surface">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              </div>
              
              <div className="flex-grow flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-title-md text-title-md text-on-surface">{item.title}</h3>
                    <p className="text-on-surface-variant font-body-sm">{item.category}</p>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item._id)}
                    className="material-symbols-outlined text-on-surface-variant hover:text-error transition-colors"
                  >
                    delete
                  </button>
                </div>
                
                <div className="flex justify-between items-end">
                  <div className="flex items-center bg-surface rounded-full border border-outline-variant px-xs">
                    <button 
                      onClick={() => updateQuantity(item._id, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center text-on-surface hover:text-secondary"
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-label-md">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item._id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center text-on-surface hover:text-secondary"
                    >
                      +
                    </button>
                  </div>
                  <span className="font-title-lg text-title-lg text-secondary">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="lg:col-span-1">
          <div className="bg-surface-container-high rounded-xl p-xl sticky top-24 border border-outline-variant/50">
            <h2 className="font-title-lg text-title-lg text-on-surface mb-lg">Order Summary</h2>
            
            <div className="flex flex-col gap-md mb-xl">
              <div className="flex justify-between font-body-md text-on-surface-variant">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-body-md text-on-surface-variant">
                <span>Shipping</span>
                <span className="text-secondary font-label-md">Calculated at checkout</span>
              </div>
              <div className="border-t border-outline-variant pt-md flex justify-between font-headline-sm text-headline-sm text-on-surface">
                <span>Total</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
            </div>
            
            <Link to="/checkout" className="block text-center w-full bg-primary text-on-primary py-md rounded-full font-label-lg hover:bg-primary/90 transition-all shadow-md hover:shadow-lg">
              Proceed to Checkout
            </Link>
            
            <p className="mt-md text-center text-on-surface-variant font-label-sm">
              Taxes and shipping calculated at checkout.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
