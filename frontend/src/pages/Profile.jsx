import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import API_BASE_URL from '../config';

export default function Profile() {
  const { user, logout, updateUser, token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });
  const navigate = useNavigate();

  // Form states
  const [editForm, setEditForm] = useState({ name: '', email: '' });
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      setEditForm({ name: user.name, email: user.email });
    }
  }, [user]);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!token) return;

      try {
        const response = await fetch(`${API_BASE_URL}/orders/myorders`, {
          headers: {
            'x-auth-token': token
          }
        });
        const data = await response.json();
        if (response.ok) {
          setOrders(data);
        }
      } catch (err) {
        console.error('Fetch orders error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [token]);

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleEditProfile = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const response = await fetch(`${API_BASE_URL}/auth/update-profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token
        },
        body: JSON.stringify(editForm)
      });
      const data = await response.json();
      if (response.ok) {
        updateUser(data);
        setMessage({ text: 'Profile updated successfully!', type: 'success' });
        setIsEditModalOpen(false);
      } else {
        setMessage({ text: data.message || 'Failed to update profile', type: 'error' });
      }
    } catch (err) {
      setMessage({ text: 'Network error occurred', type: 'error' });
    } finally {
      setSubmitting(false);
      setTimeout(() => setMessage({ text: '', type: '' }), 5000);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setMessage({ text: 'Passwords do not match', type: 'error' });
      return;
    }
    setSubmitting(true);
    try {
      const response = await fetch(`${API_BASE_URL}/auth/change-password`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token
        },
        body: JSON.stringify({
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword
        })
      });
      const data = await response.json();
      if (response.ok) {
        setMessage({ text: 'Password changed successfully!', type: 'success' });
        setIsPasswordModalOpen(false);
        setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      } else {
        setMessage({ text: data.message || 'Failed to change password', type: 'error' });
      }
    } catch (err) {
      setMessage({ text: 'Network error occurred', type: 'error' });
    } finally {
      setSubmitting(false);
      setTimeout(() => setMessage({ text: '', type: '' }), 5000);
    }
  };

  return (
    <section className="max-w-container-max mx-auto px-gutter py-xl relative">
      {/* Notifications */}
      {message.text && (
        <div className={`fixed top-24 left-1/2 -translate-x-1/2 z-[60] px-xl py-md rounded-2xl shadow-xl animate-in fade-in slide-in-from-top-4 duration-300 ${
          message.type === 'success' ? 'bg-secondary text-on-secondary' : 'bg-error text-on-error'
        }`}>
          <div className="flex items-center gap-md">
            <span className="material-symbols-outlined">{message.type === 'success' ? 'check_circle' : 'error'}</span>
            <p className="font-label-lg">{message.text}</p>
          </div>
        </div>
      )}

      <div className="bg-surface-container rounded-2xl p-xl border border-outline-variant/30 shadow-sm">
        <div className="flex flex-col md:flex-row gap-xl items-start md:items-center mb-xl">
          <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center text-on-primary text-4xl font-bold shadow-md">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="font-headline-md text-headline-md text-on-surface">{user.name}</h1>
            <p className="text-on-surface-variant font-body-lg">{user.email}</p>
            <span className="inline-block mt-sm bg-secondary-container text-on-secondary-container px-md py-xs rounded-full font-label-sm">
              {user.role === 'admin' ? 'Shop Admin' : 'Artisanal Member'}
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-lg">
          <div className="flex flex-col gap-md">
            <h2 className="font-headline-sm text-headline-sm text-on-surface border-b border-outline-variant pb-sm">Account Settings</h2>
            <div className="flex flex-col gap-sm">
              {user.role === 'admin' && (
                <button 
                  onClick={() => navigate('/admin/orders')}
                  className="flex items-center gap-md p-md rounded-xl bg-primary/10 hover:bg-primary/20 transition-colors text-left group border border-primary/20"
                >
                  <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">admin_panel_settings</span>
                  <div>
                    <p className="font-title-md text-title-md text-primary font-bold">Admin Dashboard</p>
                    <p className="font-body-sm text-on-surface-variant">Manage customer orders and store status</p>
                  </div>
                </button>
              )}
              <button 
                onClick={() => setIsEditModalOpen(true)}
                className="flex items-center gap-md p-md rounded-xl hover:bg-surface-container-high transition-colors text-left group"
              >
                <span className="material-symbols-outlined text-secondary group-hover:scale-110 transition-transform">person_edit</span>
                <div>
                  <p className="font-title-md text-title-md">Edit Profile</p>
                  <p className="font-body-sm text-on-surface-variant">Update your name and email address</p>
                </div>
              </button>
              <button 
                onClick={() => setIsPasswordModalOpen(true)}
                className="flex items-center gap-md p-md rounded-xl hover:bg-surface-container-high transition-colors text-left group"
              >
                <span className="material-symbols-outlined text-secondary group-hover:scale-110 transition-transform">lock_reset</span>
                <div>
                  <p className="font-title-md text-title-md">Change Password</p>
                  <p className="font-body-sm text-on-surface-variant">Ensure your account is secure</p>
                </div>
              </button>
              <button 
                onClick={logout}
                className="flex items-center gap-md p-md rounded-xl hover:bg-error-container/10 transition-colors text-left group text-error"
              >
                <span className="material-symbols-outlined group-hover:scale-110 transition-transform">logout</span>
                <div>
                  <p className="font-title-md text-title-md">Sign Out</p>
                  <p className="font-body-sm opacity-80">Close your current session</p>
                </div>
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-md">
            <h2 className="font-headline-sm text-headline-sm text-on-surface border-b border-outline-variant pb-sm">Order History</h2>
            
            {loading ? (
              <p className="text-on-surface-variant animate-pulse py-md text-center">Loading your history...</p>
            ) : orders.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-xl bg-surface/50 rounded-xl border border-dashed border-outline-variant">
                <span className="material-symbols-outlined text-outline-variant text-5xl mb-sm">history</span>
                <p className="text-on-surface-variant font-body-md text-center">No orders found yet.<br/>Your artisanal journey begins today!</p>
                <button 
                  onClick={() => navigate('/shop')}
                  className="mt-md text-primary font-label-md hover:underline underline-offset-4"
                >
                  Explore the Shop
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-md">
                {orders.map((order) => (
                  <div key={order._id} className="bg-surface p-md rounded-xl border border-outline-variant/30 shadow-sm flex flex-col gap-sm">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-title-sm text-on-surface">Order #{order._id.slice(-6).toUpperCase()}</p>
                        <p className="text-xs text-on-surface-variant">{new Date(order.createdAt).toLocaleDateString()}</p>
                      </div>
                      <span className={`px-md py-xs rounded-full text-[10px] font-bold uppercase ${
                        order.status === 'Processing' ? 'bg-secondary-container text-on-secondary-container' : 'bg-primary-container text-on-primary-container'
                      }`}>
                        {order.status || 'Placed'}
                      </span>
                    </div>
                    
                    <div className="flex -space-x-2 overflow-hidden py-xs">
                      {order.items.map((item, idx) => (
                        <img key={idx} src={item.image} alt={item.title} className="w-10 h-10 rounded-full border-2 border-surface object-cover shadow-sm" title={item.title} />
                      ))}
                    </div>
                    
                    <div className="flex justify-between items-center border-t border-outline-variant/20 pt-sm mt-xs">
                      <p className="text-xs text-on-surface-variant">{order.items.length} {order.items.length === 1 ? 'item' : 'items'}</p>
                      <p className="font-title-md text-primary">${order.totalAmount.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-md animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsEditModalOpen(false)}></div>
          <div className="bg-surface relative w-full max-w-[500px] rounded-3xl p-xl shadow-2xl animate-in zoom-in-95 duration-300">
            <h3 className="font-headline-sm text-headline-sm mb-xl">Edit Profile</h3>
            <form onSubmit={handleEditProfile} className="flex flex-col gap-lg">
              <div className="flex flex-col gap-xs">
                <label className="font-label-md text-on-surface-variant">Full Name</label>
                <input 
                  required 
                  type="text" 
                  value={editForm.name}
                  onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                  className="bg-surface-container-high border border-outline-variant rounded-xl px-md py-sm focus:border-primary outline-none transition-all" 
                />
              </div>
              <div className="flex flex-col gap-xs">
                <label className="font-label-md text-on-surface-variant">Email Address</label>
                <input 
                  required 
                  type="email" 
                  value={editForm.email}
                  onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                  className="bg-surface-container-high border border-outline-variant rounded-xl px-md py-sm focus:border-primary outline-none transition-all" 
                />
              </div>
              <div className="flex gap-md mt-md">
                <button 
                  type="button" 
                  onClick={() => setIsEditModalOpen(false)}
                  className="flex-1 py-md rounded-full font-label-lg border border-outline hover:bg-surface-container-high transition-colors"
                >
                  Cancel
                </button>
                <button 
                  disabled={submitting}
                  type="submit" 
                  className="flex-1 py-md rounded-full font-label-lg bg-primary text-on-primary hover:bg-primary/90 transition-all shadow-md active:scale-95 disabled:opacity-50"
                >
                  {submitting ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {isPasswordModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-md animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsPasswordModalOpen(false)}></div>
          <div className="bg-surface relative w-full max-w-[500px] rounded-3xl p-xl shadow-2xl animate-in zoom-in-95 duration-300">
            <h3 className="font-headline-sm text-headline-sm mb-xl">Change Password</h3>
            <form onSubmit={handleChangePassword} className="flex flex-col gap-lg">
              <div className="flex flex-col gap-xs">
                <label className="font-label-md text-on-surface-variant">Current Password</label>
                <input 
                  required 
                  type="password" 
                  value={passwordForm.currentPassword}
                  onChange={(e) => setPasswordForm({...passwordForm, currentPassword: e.target.value})}
                  className="bg-surface-container-high border border-outline-variant rounded-xl px-md py-sm focus:border-primary outline-none transition-all" 
                />
              </div>
              <div className="flex flex-col gap-xs">
                <label className="font-label-md text-on-surface-variant">New Password</label>
                <input 
                  required 
                  minLength={6}
                  type="password" 
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm({...passwordForm, newPassword: e.target.value})}
                  className="bg-surface-container-high border border-outline-variant rounded-xl px-md py-sm focus:border-primary outline-none transition-all" 
                />
              </div>
              <div className="flex flex-col gap-xs">
                <label className="font-label-md text-on-surface-variant">Confirm New Password</label>
                <input 
                  required 
                  minLength={6}
                  type="password" 
                  value={passwordForm.confirmPassword}
                  onChange={(e) => setPasswordForm({...passwordForm, confirmPassword: e.target.value})}
                  className="bg-surface-container-high border border-outline-variant rounded-xl px-md py-sm focus:border-primary outline-none transition-all" 
                />
              </div>
              <div className="flex gap-md mt-md">
                <button 
                  type="button" 
                  onClick={() => setIsPasswordModalOpen(false)}
                  className="flex-1 py-md rounded-full font-label-lg border border-outline hover:bg-surface-container-high transition-colors"
                >
                  Cancel
                </button>
                <button 
                  disabled={submitting}
                  type="submit" 
                  className="flex-1 py-md rounded-full font-label-lg bg-primary text-on-primary hover:bg-primary/90 transition-all shadow-md active:scale-95 disabled:opacity-50"
                >
                  {submitting ? 'Updating...' : 'Update Password'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
