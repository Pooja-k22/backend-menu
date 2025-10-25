require('dotenv').config();
const express = require('express');
const cors = require('cors');

// import routes
const categoryRouter = require('./routes');
// connect db
require('./db')

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/api/categories', categoryRouter);




// Server start
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
