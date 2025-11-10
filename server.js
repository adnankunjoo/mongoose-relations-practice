const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 5000;

// connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('Mongo connection error:', err));

// sample route
app.get('/', (req, res) => res.send('Mongoose relations practice running...'));

// use routes
const routes = require('./routes/index');
app.use('/api', routes);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
