require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');

// Connect to Database (with local and memory fallback mechanisms)
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploads folder locally
app.use('/uploads', express.static(path.join(__dirname, '../frontend/uploads')));

// Serve the main frontend directory
app.use(express.static(path.join(__dirname, '../frontend')));

// Routes mapping
app.use('/api/auth', require('./routes/auth'));
app.use('/api/bookings', require('./routes/bookings'));
app.use('/api/contact', require('./routes/contact'));
app.use('/api/newsletter', require('./routes/newsletter'));
app.use('/api/dashboard', require('./routes/dashboard'));

// Compatibility Routes for older frontend variants
const { loginUser } = require('./controllers/authController');
const { getMessagesCompat } = require('./controllers/contactController');

app.post('/api/login', loginUser);
app.get('/api/messages', getMessagesCompat);

// Media Upload Configuration
const multer = require('multer');
const storage = multer.diskStorage({
    destination(req, file, cb) {
        cb(null, path.join(__dirname, '../frontend/uploads/'));
    },
    filename(req, file, cb) {
        cb(null, `${Date.now()}-${file.originalname}`);
    }
});
const upload = multer({ storage });

app.post('/api/media', upload.single('media'), (req, res) => {
    if (!req.file) return res.status(400).send('No file uploaded.');
    res.json({ success: true, filePath: `/uploads/${req.file.filename}` });
});

// Fallback to index.html for any unknown routes (SPA behavior)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(`Error: ${err.message}`);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`==================================================`);
    console.log(`🚀 Royal Punjab Backend running on port ${PORT}`);
    console.log(`==================================================`);
});
