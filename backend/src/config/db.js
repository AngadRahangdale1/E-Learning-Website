import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      family: 4,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    if (error.name === 'MongoNetworkError' || error.message.includes('ENOTFOUND')) {
      console.error('\n--> SUGGESTION: This is likely a DNS issue.');
      console.error('    1. Try changing your PC DNS to Google (8.8.8.8).');
      console.error('    2. Or use the "Standard Connection String" (starts with mongodb://) instead of SRV (mongodb+srv://) in your .env file.\n');
    }
    process.exit(1);
  }
};

export default connectDB;
