import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import API_BASE_URL from '../config';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY || 'pk_test_TYooMQauvdEDq54NiTphI7jx');

const CheckoutForm = ({ cart, cartTotal, clearCart, user, navigate, setIsOrdered }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('card'); // 'card' or 'upi'
  const [transactionId, setTransactionId] = useState('');
  const [shippingInfo, setShippingInfo] = useState({
    fullName: user?.name || '',
    address: '',
    city: '',
    postalCode: ''
  });

  const upiId = import.meta.env.VITE_UPI_ID || 'mayankg10010@okaxis'; // Using environment variable

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please login');
      navigate('/login');
      return;
    }

    try {
      if (paymentMethod === 'card') {
        if (!stripe || !elements) return;

        const response = await fetch(`${API_BASE_URL}/payment/create-intent`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-auth-token': token },
          body: JSON.stringify({ amount: cartTotal })
        });
        const { clientSecret } = await response.json();

        const result = await stripe.confirmCardPayment(clientSecret, {
          payment_method: { card: elements.getElement(CardElement), billing_details: { name: shippingInfo.fullName } },
        });

        if (result.error) {
          setError(result.error.message);
          setLoading(false);
          return;
        }

        if (result.paymentIntent.status === 'succeeded') {
          await createOrder(result.paymentIntent.id, 'Paid');
        }
      } else {
        // UPI Manual Flow
        if (!transactionId || transactionId.length < 8) {
          setError('Please enter a valid Transaction ID/UTR number after payment');
          setLoading(false);
          return;
        }
        await createOrder(transactionId, 'Pending Verification');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const createOrder = async (paymentId, paymentStatus) => {
    const orderData = {
      items: cart.map(item => ({
        productId: item._id,
        title: item.title,
        price: item.price,
        quantity: item.quantity,
        image: item.image
      })),
      totalAmount: cartTotal,
      shippingAddress: shippingInfo,
      paymentId,
      paymentStatus
    };

    const response = await fetch(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-auth-token': localStorage.getItem('token') },
      body: JSON.stringify(orderData)
    });

    if (response.ok) {
      setIsOrdered(true);
      clearCart();
    } else {
      const data = await response.json();
      setError(data.message || 'Failed to record order');
    }
  };

  return (
    <div className="grid lg:grid-cols-3 gap-xl items-start">
      <div className="lg:col-span-2 flex flex-col gap-lg">
        {/* Shipping Info */}
        <div className="bg-surface-container rounded-2xl p-xl border border-outline-variant/30 shadow-sm">
          <h2 className="font-title-lg text-title-lg text-on-surface mb-xl flex items-center gap-sm">
            <span className="material-symbols-outlined text-secondary bg-secondary/10 p-xs rounded-lg">local_shipping</span>
            Shipping Information
          </h2>
          <div className="grid md:grid-cols-2 gap-x-md gap-y-lg">
            <div className="flex flex-col gap-xs">
              <label className="font-label-md text-on-surface-variant">Full Name</label>
              <input required type="text" value={shippingInfo.fullName} onChange={(e) => setShippingInfo({ ...shippingInfo, fullName: e.target.value })} className="bg-surface border border-outline-variant rounded-xl px-md py-sm focus:border-secondary outline-none" />
            </div>
            <div className="flex flex-col gap-xs">
              <label className="font-label-md text-on-surface-variant">City</label>
              <input required type="text" value={shippingInfo.city} onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })} className="bg-surface border border-outline-variant rounded-xl px-md py-sm focus:border-secondary outline-none" />
            </div>
            <div className="flex flex-col gap-xs md:col-span-2">
              <label className="font-label-md text-on-surface-variant">Street Address</label>
              <input required type="text" value={shippingInfo.address} onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })} className="bg-surface border border-outline-variant rounded-xl px-md py-sm focus:border-secondary outline-none" />
            </div>
          </div>
        </div>

        {/* Payment Selection */}
        <div className="bg-surface-container rounded-2xl p-xl border border-outline-variant/30 shadow-sm">
          <h2 className="font-title-lg text-title-lg text-on-surface mb-xl flex items-center gap-sm">
            <span className="material-symbols-outlined text-secondary bg-secondary/10 p-xs rounded-lg">payments</span>
            Payment Method
          </h2>

          <div className="flex flex-col gap-md">
            {/* UPI Option */}
            <div
              onClick={() => setPaymentMethod('upi')}
              className={`p-lg border-2 rounded-2xl cursor-pointer transition-all ${paymentMethod === 'upi' ? 'border-primary bg-primary/5 shadow-md' : 'border-outline-variant hover:border-outline'}`}
            >
              <div className="flex items-center justify-between mb-md">
                <div className="flex items-center gap-md">
                  <span className="material-symbols-outlined text-primary text-3xl">qr_code_2</span>
                  <div>
                    <span className="font-title-md block">UPI Payment (GPay, PhonePe, Paytm)</span>
                    <span className="text-on-surface-variant text-sm">Pay directly to seller's UPI</span>
                  </div>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'upi' ? 'border-primary' : 'border-outline-variant'}`}>
                  {paymentMethod === 'upi' && <div className="w-3 h-3 bg-primary rounded-full" />}
                </div>
              </div>

              {paymentMethod === 'upi' && (
                <div className="mt-xl flex flex-col items-center animate-in fade-in slide-in-from-top-4 duration-300">
                  <div className="bg-white p-md rounded-2xl shadow-inner mb-md border border-outline-variant">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=upi://pay?pa=${upiId}&pn=Rainbow%20Crochet&am=${cartTotal}&cu=INR`}
                      alt="UPI QR Code"
                      className="w-40 h-40"
                    />
                  </div>
                  <p className="font-title-sm text-on-surface mb-xs">UPI ID: <span className="text-primary">{upiId}</span></p>
                  <p className="text-xs text-on-surface-variant text-center mb-xl">Scan the QR code to pay <b>${cartTotal.toFixed(2)}</b></p>

                  <div className="w-full flex flex-col gap-xs">
                    <label className="font-label-md text-on-surface-variant">Enter Transaction ID / UTR Number</label>
                    <input
                      required
                      type="text"
                      placeholder="Enter 12-digit UTR number"
                      value={transactionId}
                      onChange={(e) => setTransactionId(e.target.value)}
                      className="bg-surface border border-primary/30 rounded-xl px-md py-sm focus:border-primary outline-none"
                    />
                    <p className="text-[10px] text-on-surface-variant italic mt-1">Order will be processed after payment verification.</p>
                  </div>
                </div>
              )}
            </div>

            {/* Card Option */}
            <div
              onClick={() => setPaymentMethod('card')}
              className={`p-lg border-2 rounded-2xl cursor-pointer transition-all ${paymentMethod === 'card' ? 'border-primary bg-primary/5 shadow-md' : 'border-outline-variant hover:border-outline'}`}
            >
              <div className="flex items-center justify-between mb-md">
                <div className="flex items-center gap-md">
                  <span className="material-symbols-outlined text-secondary text-3xl">credit_card</span>
                  <div>
                    <span className="font-title-md block">Credit / Debit Card</span>
                    <span className="text-on-surface-variant text-sm">International secure payment</span>
                  </div>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'card' ? 'border-primary' : 'border-outline-variant'}`}>
                  {paymentMethod === 'card' && <div className="w-3 h-3 bg-primary rounded-full" />}
                </div>
              </div>

              {paymentMethod === 'card' && (
                <div className="mt-md animate-in fade-in duration-300">
                  <div className="bg-white p-md rounded-xl border border-outline-variant shadow-inner">
                    <CardElement options={{ style: { base: { fontSize: '16px', color: '#424770' } } }} />
                  </div>
                </div>
              )}
            </div>

            {error && (
              <div className="p-md bg-error/10 text-error rounded-xl flex items-center gap-sm mt-md animate-shake">
                <span className="material-symbols-outlined text-sm">error</span>
                <p className="text-sm font-medium">{error}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="lg:col-span-1 flex flex-col gap-lg sticky top-24">
        <div className="bg-surface-container-high rounded-2xl p-xl border border-outline-variant/50 shadow-md">
          <h2 className="font-title-lg text-title-lg text-on-surface mb-xl">Order Summary</h2>
          <div className="flex flex-col gap-lg mb-xl max-h-[250px] overflow-y-auto pr-sm custom-scrollbar">
            {cart.map(item => (
              <div key={item._id} className="flex justify-between items-center gap-md">
                <div className="flex gap-md items-center">
                  <img src={item.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                  <p className="font-title-sm text-on-surface truncate max-w-[120px]">{item.title}</p>
                </div>
                <span className="font-label-md">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-outline-variant pt-lg flex flex-col gap-md">
            <div className="flex justify-between font-headline-sm text-headline-sm text-on-surface">
              <span>Total</span>
              <span className="text-primary">${cartTotal.toFixed(2)}</span>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full mt-xl bg-primary text-on-primary py-md rounded-full font-label-lg hover:bg-primary/90 transition-all shadow-md disabled:opacity-50"
          >
            {loading ? 'Processing...' : paymentMethod === 'upi' ? 'Confirm Payment' : 'Complete Purchase'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isOrdered, setIsOrdered] = useState(false);

  useEffect(() => {
    if (isOrdered) {
      window.scrollTo(0, 0);
    }
  }, [isOrdered]);

  if (cart.length === 0 && !isOrdered) {
    navigate('/cart');
    return null;
  }

  if (isOrdered) {
    return (
      <section className="w-full min-h-[70vh] flex flex-col items-center justify-center px-gutter py-xl text-center animate-in fade-in zoom-in duration-700">
        <div className="w-full max-w-[500px] mx-auto">
          <div className="w-24 h-24 bg-secondary-container text-on-secondary-container rounded-full flex items-center justify-center mb-xl mx-auto shadow-lg animate-bounce">
            <span className="material-symbols-outlined text-5xl">check_circle</span>
          </div>
          <h1 className="font-headline-lg text-headline-lg text-on-surface mb-md">Payment Successful!</h1>
          <p className="text-on-surface-variant font-body-lg mb-xl leading-relaxed">
            Your payment has been processed and your artisanal treasures are being prepared.
            A confirmation email has been sent to <strong>{user?.email}</strong>.
          </p>
          <div className="flex flex-col sm:flex-row gap-md justify-center items-center">
            <Link to="/" className="w-full sm:w-[200px] text-center bg-primary text-on-primary py-md rounded-full font-label-lg hover:bg-primary/90 transition-all shadow-md">
              Return to Home
            </Link>
            <Link to="/profile" className="w-full sm:w-[200px] text-center bg-surface-container-high text-on-surface py-md rounded-full font-label-lg hover:bg-surface-container-highest transition-all border border-outline-variant">
              View My Orders
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-container-max mx-auto px-gutter py-xl">
      <div className="mb-xl text-center md:text-left">
        <h1 className="font-headline-lg text-headline-lg text-on-surface mb-xs">Secure Checkout</h1>
        <p className="text-on-surface-variant font-body-md">Complete your artisanal purchase with Stripe secure payments.</p>
      </div>

      <Elements stripe={stripePromise}>
        <CheckoutForm
          cart={cart}
          cartTotal={cartTotal}
          clearCart={clearCart}
          user={user}
          navigate={navigate}
          setIsOrdered={setIsOrdered}
        />
      </Elements>
    </section>
  );
}
