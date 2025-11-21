import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors'; 
import authRoutes from './routes/auth.js';
import noteRoutes from './routes/note.js';
import connectToMongoDB from './db/db.js';
const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/notes', noteRoutes);
app.listen(5000, () => {
  connectToMongoDB();
  console.log('Server is running on port 5000');
});

