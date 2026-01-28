import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './server/models/User.js';
import Order from './server/models/Order.js';

dotenv.config();

const verifyData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to DB');

        const admin = await User.findOne({ email: 'admin@mawa.com' });
        console.log('Admin User:', admin ? `${admin.name} (${admin.email}) - Role: ${admin.role}` : 'NOT FOUND');

        const orders = await Order.find();
        console.log('Total Orders:', orders.length);
        orders.forEach(o => console.log(`- Order: ${o.item} by ${o.name} (${o.status})`));

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

verifyData();
