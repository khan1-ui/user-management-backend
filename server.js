require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');
const errorMiddleware = require('./middlewares/errorMiddleware');

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use('/uploads', express.static('uploads')); // serve profile pics

// connect DB
connectDB(process.env.MONGO_URL);

// routes
app.use('/api/users', userRoutes);

// global error handler (last)
app.use(errorMiddleware);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`server running on http://localhost:${PORT}`));
