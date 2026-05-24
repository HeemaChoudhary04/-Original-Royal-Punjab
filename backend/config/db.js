const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const connectDB = async () => {
    try {
        let uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/royal_punjab';
        
        // Try connecting to MongoDB
        try {
            const conn = await mongoose.connect(uri, {
                serverSelectionTimeoutMS: 2000 // Quick timeout to fallback if down
            });
            console.log(`📡 MongoDB Connected (Local/Remote): ${conn.connection.host}`);
            return;
        } catch (err) {
            console.log('⚠️ Local MongoDB is not running. Starting In-Memory MongoDB Fallback Server...');
            
            const mongoServer = await MongoMemoryServer.create();
            const memoryUri = mongoServer.getUri();
            
            const conn = await mongoose.connect(memoryUri);
            console.log(`💾 In-Memory MongoDB Fallback Active at: ${conn.connection.host}`);
        }

    } catch (error) {
        console.error(`❌ Mongoose Connection Failure: ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;
