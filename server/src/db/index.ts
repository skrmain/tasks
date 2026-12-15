import mongoose from 'mongoose';
import { env } from '../config/index.js';
import { log, logError } from '../utils/logger.js';

export const connectToDatabase = async () => {
    try {
        await mongoose.connect(env.MONGODB_URI as string, { dbName: env.DB_NAME as string });
        log('Connected to MongoDB');
    } catch (error) {
        logError('Error connecting to MongoDB:', error);
        process.exit(1);
    }
};
