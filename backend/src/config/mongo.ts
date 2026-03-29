import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { runSeeder } from '../utils/seeder';

export const connectDB = async () => {
  try {
    console.log('Spinning up completely isolated In-Memory MongoDB container...');
    const mongod = await MongoMemoryServer.create();
    const uri = mongod.getUri();
    
    await mongoose.connect(uri);
    console.log(`MongoDB Connected: Auto-provisioned In-Memory Instance`);
    
    console.log('Seeding initial data into memory...');
    await runSeeder();
  } catch (error) {
    console.error(`Critical MongoDB Error: ${error}`);
    process.exit(1);
  }
};
