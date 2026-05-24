const fs = require('fs');
const path = require('path');
const Booking = require('../models/Booking');
const ContactMessage = require('../models/ContactMessage');
const Subscriber = require('../models/Subscriber');

const BOOKINGS_FILE = path.join(__dirname, '../../bookings.json');
const DB_FILE = path.join(__dirname, '../../database.json');
const SUBSCRIBERS_FILE = path.join(__dirname, '../../newsletter.json');

// @desc    Get dashboard aggregated counts
// @route   GET /api/dashboard
// @access  Private
const getDashboardStats = async (req, res) => {
    try {
        let totalBookings = 0;
        let totalMessages = 0;
        let totalSubscribers = 0;

        // Try reading from MongoDB
        try {
            totalBookings = await Booking.countDocuments();
            totalMessages = await ContactMessage.countDocuments();
            totalSubscribers = await Subscriber.countDocuments();
        } catch (dbErr) {
            console.error("Database counting failed, falling back to local files:", dbErr.message);
            
            // Read from files on database error
            if (fs.existsSync(BOOKINGS_FILE)) {
                totalBookings = JSON.parse(fs.readFileSync(BOOKINGS_FILE, 'utf8') || '[]').length;
            }
            if (fs.existsSync(DB_FILE)) {
                totalMessages = JSON.parse(fs.readFileSync(DB_FILE, 'utf8') || '[]').length;
            }
            if (fs.existsSync(SUBSCRIBERS_FILE)) {
                totalSubscribers = JSON.parse(fs.readFileSync(SUBSCRIBERS_FILE, 'utf8') || '[]').length;
            }
        }

        // If mongo returns 0, let's verify if files have more (merge/fallback)
        if (totalBookings === 0 && fs.existsSync(BOOKINGS_FILE)) {
            totalBookings = JSON.parse(fs.readFileSync(BOOKINGS_FILE, 'utf8') || '[]').length;
        }
        if (totalMessages === 0 && fs.existsSync(DB_FILE)) {
            totalMessages = JSON.parse(fs.readFileSync(DB_FILE, 'utf8') || '[]').length;
        }
        if (totalSubscribers === 0 && fs.existsSync(SUBSCRIBERS_FILE)) {
            totalSubscribers = JSON.parse(fs.readFileSync(SUBSCRIBERS_FILE, 'utf8') || '[]').length;
        }

        res.json({
            success: true,
            stats: {
                bookings: totalBookings,
                messages: totalMessages,
                subscribers: totalSubscribers
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error: ' + error.message });
    }
};

module.exports = { getDashboardStats };
