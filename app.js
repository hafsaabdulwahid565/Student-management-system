
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from "./config/db.js";

import studentRoutes from './routes/studentRoutes.js';
import departmentRoutes from './routes/departmentRoutes.js';
import courseRouter from './routes/courseRoute.js';
import enrollmentRouter from './routes/enrollmentRoute.js';
import authRouter from './routes/authRoute.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/students', studentRoutes);
app.use('/api/department',departmentRoutes)
app.use('/api/courses',courseRouter)
app.use('/api/enrollments',enrollmentRouter)
app.use("/api/auth",authRouter)
import errorMiddleware from "./middlewares/errorMiddleware.js";

app.use(errorMiddleware);

app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Student Management API is running'
    });
});


const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});
