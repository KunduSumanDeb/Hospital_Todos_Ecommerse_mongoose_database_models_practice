import mongoose from 'mongoose';

const hospitalSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  adress: {
    trpe: String
    required: true,
  }
  street,road: {
    type: String
    required: true,
  },
  city: {
    type: String,
    required: true,
  },
  state: {
    type: String,
    required: true,
  },
  pincode: {
    type: String,
    required: true,
  },
  specializedIn: [
    {
      type: String,
    },
  ],
}, { timestamps: true });

export const Hospital = mongoose.model('Hospital', hospitalSchema);
