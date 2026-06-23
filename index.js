import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import userRoutes from './routes/userRoute.js'
import authRoutes from './routes/authRoute.js'
import postRoutes from './routes/postRoute.js'
import commentRoute from './routes/commentRoute.js'
import uploadRoutes from './routes/uploadRoute.js'
import cookieParser from 'cookie-parser';
import path from 'path';

dotenv.config();

mongoose.set('bufferCommands', false);
mongoose.connect(process.env.MONGO, {
    serverSelectionTimeoutMS: 10000,
    socketTimeoutMS: 45000,
})
    .then(() => {
        console.log('MongoDB :  Connected');
    }).catch((err) => {
        console.log(err);
    });

const __dirname = path.resolve();
const app = express();

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));
app.use(cookieParser());

app.use('/api/user', userRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/post', postRoutes);
app.use('/api/comment', commentRoute);
app.use('/api/upload', uploadRoutes);

app.use(express.static(path.join(__dirname, '/Blog/dist')));
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'Blog', 'dist', 'index.html'));
});

app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal Server Error"
    res.status(statusCode).json({
        success: false,
        statusCode,
        message,
    })
});

if (process.env.NODE_ENV !== 'production') {
    app.listen(3000, () => {
        console.log('Server running');
    });
}

export default app;