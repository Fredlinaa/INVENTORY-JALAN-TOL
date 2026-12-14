// app.js
import express from 'express';
import 'dotenv/config';
import authRouter from './routes/authRoutes.js';
import rambuRoutes from './routes/rambuRoutes.js';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 4000;

const corsOptions = {
    origin: ['http://localhost:3000', 'http://192.168.1.11:3000', 'https://cd9c8b23642b.ngrok-free.app',
    'https://*.ngrok-free.app'], // Ganti dengan domain frontend Anda
    optionsSuccessStatus: 200,
    credentials: true // Untuk legacy browser
}

// Middleware standard
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors(corsOptions));

// PENTING: Sambungkan router autentikasi ke path /api/auth
app.use('/api/auth', authRouter);

// PENTING: Sambungkan router rambu ke path /api/rambu
app.use('/api/rambu', rambuRoutes);

// Handling Root endpoint
app.get('/', (req, res) => {
    res.send('Sistem Inventaris Perlengkapan Jalan Tol API berjalan.');
});

// Jalankan server
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
    console.log(`Endpoint Login: http://localhost:${PORT}/api/auth/login`);
    console.log(`Endpoint Rambu: http://localhost:${PORT}/api/rambu`);
});