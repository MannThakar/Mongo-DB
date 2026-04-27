const mongoose = require('mongoose');
const {config} = require('../config/index')


const connectDB = async () => {
  try {
    await mongoose.connect(config.DB_URL);
    console.log('Mongoose connected to MongoDB');
  } catch (err) {
    console.error('Mongoose connection error:', err);
  }
};


module.exports={connectDB}