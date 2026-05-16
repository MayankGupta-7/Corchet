const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./models/User');

const email = process.argv[2];

if (!email) {
  console.log('Please provide an email address. Usage: node makeAdmin.js your-email@gmail.com');
  process.exit(1);
}

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    const user = await User.findOneAndUpdate(
      { email: email.toLowerCase() },
      { role: 'admin' },
      { new: true }
    );

    if (user) {
      console.log(`SUCCESS: ${user.name} (${user.email}) is now an Admin.`);
    } else {
      console.log(`ERROR: User with email ${email} not found.`);
    }
    process.exit(0);
  })
  .catch(err => {
    console.error('Database connection error:', err);
    process.exit(1);
  });
