const User = require('../models/User');

const admin = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      console.log('Admin check failed: User not found', req.user.id);
      return res.status(404).json({ message: 'User not found' });
    }
    if (user.role !== 'admin') {
      console.log('Admin check failed: User is not admin', user.email, 'Role:', user.role);
      return res.status(403).json({ message: 'Access denied. Admin only.' });
    }
    console.log('Admin access granted for:', user.email);
    next();
  } catch (error) {
    console.error('Admin middleware error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = admin;
