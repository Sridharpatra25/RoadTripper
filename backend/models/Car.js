import mongoose from 'mongoose';

const carSchema = new mongoose.Schema({
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // This creates a relationship to the User model
    required: true,
  },
  make: {
    type: String,
    required: [true, 'Car make is required'],
    trim: true,
  },
  model: {
    type: String,
    required: [true, 'Car model is required'],
    trim: true,
  },
  year: {
    type: Number,
    required: [true, 'Car year is required'],
  },
  pricePerDay: {
    type: Number,
    required: [true, 'Price per day is required'],
  },
  location: {
    type: String,
    required: [true, 'Location is required'],
    trim: true,
  },
  description: {
    type: String,
    trim: true,
  },
  images: {
    type: [String], // An array of image URLs
    default: [],
  },
  isAvailable: {
    type: Boolean,
    default: true,
  },
}, { timestamps: true });

const Car = mongoose.model('Car', carSchema);

export default Car;