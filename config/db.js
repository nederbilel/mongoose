// db.js
// Purpose: Handle connection to MongoDB Atlas using Mongoose.
// Notes: Loads MONGO_URI from environment. Ensure the URI in `.env` has quotes and no spaces around '='.

import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Load environment variables from .env
dotenv.config();

const uri = process.env.MONGO_URI;

if (!uri) {
  // Provide a clear error if MONGO_URI is missing
  throw new Error('MONGO_URI is not set. Create a `.env` file based on `.env.example` and set MONGO_URI in quotes.');
}

// Connect using recommended options per instructions
export async function connectDB() {
  // Using the provided syntax with options
  await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
}

export default mongoose;
