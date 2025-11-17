require('dotenv').config();
const createApp = require('./app');
const connectDB = require('./config/db');
const env=require('../environments/env.json');


// Set environment variables from env.json due to limitaion in docker db creation
process.env.MONGO_URI=env.MONGO_URI;
process.env.PORT=env.PORT;

const PORT = process.env.PORT || 4000;

const start = async () => {
  await connectDB(process.env.MONGO_URI);
  const app = createApp();
  app.listen(PORT, () => console.log(`Server running on ${PORT}`));
};

start();