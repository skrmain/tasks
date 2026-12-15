import mongoose from 'mongoose';
import { env } from '../config/index.js';

export const connectToDatabase = async () => {
    try {
        await mongoose.connect(env.MONGODB_URI as string, { dbName: env.DB_NAME as string });
        console.log('Connected to MongoDB');
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
        process.exit(1);
    }
};
