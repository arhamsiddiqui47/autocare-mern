const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');
const dotenv   = require('dotenv');
dotenv.config();

const User    = require('./models/User');
const Service = require('./models/Service');

mongoose.connect(process.env.MONGO_URI).then(async () => {
  await User.deleteMany({});
  await Service.deleteMany({});

  await User.create({
    name: 'Admin', email: 'admin@autocare.com',
    password: await bcrypt.hash('admin123', 10), role: 'admin'
  });

  await Service.insertMany([
    { name: 'Oil Change',          description: 'Full synthetic oil change',       price: 2500, duration: '30 mins', category: 'Oil Change'   },
    { name: 'Car Wash',            description: 'Full exterior & interior wash',   price: 800,  duration: '45 mins', category: 'Car Wash'     },
    { name: 'Vehicle Diagnostics', description: 'Complete OBD scan and report',    price: 1500, duration: '1 hour',  category: 'Diagnostics'  },
    { name: 'Tire Service',        description: 'Rotation, balancing & pressure',  price: 1200, duration: '45 mins', category: 'Tire Service' },
  ]);

  console.log('✅ Database seeded!');
  process.exit();
});