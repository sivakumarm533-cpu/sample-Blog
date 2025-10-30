require('dotenv').config();
const express = require('express');
const cors =require('cors');
const mongoose =require('mongoose');

const blogRoutes = require('./routes/blogRoutes.js');

const app = express();
app.use(cors());
app.use(express.json());

// for routes 
app.use('/api/blog', blogRoutes);

// mongodb connect
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Mongodb connected'))
    .catch(err => console.log('Mongodb error', err))

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));