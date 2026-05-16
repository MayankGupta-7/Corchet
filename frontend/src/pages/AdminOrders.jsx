import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import API_BASE_URL from '../config';

export default function AdminOrders() {
  const { user, token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/profile');
      return;
    }

    const fetchAllOrders = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/orders/all`, {
          headers: { 'x-auth-token': token }
        });
        const data = await response.json();
        if (response.ok) {
          setOrders(data);
        }
      } catch (err) {
        console.error('Fetch all orders error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAllOrders();
  }, [user, token, navigate]);

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdating(orderId);
    try {
      const response = await fetch(`${API_BASE_URL}/orders/${orderId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (response.ok) {
        setOrders(orders.map(order => 
          order._id === orderId ? { ...order, status: newStatus } : order
        ));
      }
    } catch (err) {
      console.error('Update status error:', err);
    } finally {
      setUpdating(null);
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
    </div>
  );

  return (
    <section className="max-w-container-max mx-auto px-gutter py-xl">
      <div className="flex justify-between items-center mb-xl">
        <div>
          <div className="flex items-center gap-md">
            <h1 className="font-display-md text-display-md text-on-surface">Order Management</h1>
            <span className="bg-primary text-on-primary px-md py-xs rounded-full text-xs font-bold">
              {orders.length} Total Orders
            </span>
          </div>
          <p className="text-on-surface-variant">Oversee all customer purchases and update shipping status</p>
        </div>
        <button 
          onClick={() => navigate('/profile')}
          className="flex items-center gap-sm text-secondary font-label-lg hover:underline"
        >
          <span className="material-symbols-outlined">arrow_back</span>
          Back to Profile
        </button>
      </div>

      <div className="grid gap-lg">
        {orders.length === 0 ? (
          <div className="bg-surface-container rounded-3xl p-xl text-center border border-dashed border-outline-variant">
            <p className="text-on-surface-variant font-body-lg">No orders found in the system yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto bg-surface-container rounded-3xl border border-outline-variant/30 shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-high border-b border-outline-variant">
                  <th className="p-xl font-label-lg text-on-surface">Order Details</th>
                  <th className="p-xl font-label-lg text-on-surface">Customer</th>
                  <th className="p-xl font-label-lg text-on-surface">Total</th>
                  <th className="p-xl font-label-lg text-on-surface">Current Status</th>
                  <th className="p-xl font-label-lg text-on-surface">Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id} className="border-b border-outline-variant/20 hover:bg-surface/50 transition-colors">
                    <td className="p-xl">
                      <div className="flex flex-col gap-xs">
                        <span className="font-title-md">#{order._id.slice(-6).toUpperCase()}</span>
                        <span className="text-xs text-on-surface-variant">{new Date(order.createdAt).toLocaleString()}</span>
                        <div className="flex -space-x-1 mt-xs">
                          {order.items.map((item, idx) => (
                            <img key={idx} src={item.image} alt="" className="w-8 h-8 rounded-full border border-surface object-cover" />
                          ))}
                        </div>
                      </div>
                    </td>
                    <td className="p-xl">
                      <div className="flex flex-col">
                        <span className="font-title-sm text-on-surface">{order.user?.name || 'Unknown'}</span>
                        <span className="text-xs text-on-surface-variant">{order.user?.email}</span>
                      </div>
                    </td>
                    <td className="p-xl">
                      <span className="font-title-md text-primary font-bold">${order.totalAmount.toFixed(2)}</span>
                    </td>
                    <td className="p-xl">
                      <span className={`px-md py-xs rounded-full text-[10px] font-bold uppercase ${
                        order.status === 'Processing' ? 'bg-secondary-container text-on-secondary-container' : 
                        order.status === 'Dispatched' ? 'bg-primary-container text-on-primary-container' :
                        'bg-tertiary-container text-on-tertiary-container'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="p-xl">
                      <select 
                        disabled={updating === order._id}
                        value={order.status}
                        onChange={(e) => handleStatusChange(order._id, e.target.value)}
                        className="bg-surface border border-outline rounded-xl px-md py-sm font-label-md focus:border-primary outline-none cursor-pointer disabled:opacity-50"
                      >
                        <option value="Processing">Processing</option>
                        <option value="Dispatched">Dispatched</option>
                        <option value="Out for Delivery">Out for Delivery</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
