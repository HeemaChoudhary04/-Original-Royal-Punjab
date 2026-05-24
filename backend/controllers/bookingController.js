const fs = require('fs');
const path = require('path');
const Booking = require('../models/Booking');

const BOOKINGS_FILE = path.join(__dirname, '../../bookings.json');

// @desc    Submit a travel booking reservation
// @route   POST /api/bookings
// @access  Public
const createBooking = async (req, res) => {
    try {
        const { name, email, package: selectedPackage, date, message } = req.body;
        
        if (!name || !email || !selectedPackage || !date) {
            return res.status(400).json({ success: false, message: 'Name, email, package and date are required.' });
        }

        let newBooking = null;
        try {
            newBooking = await Booking.create({ name, email, package: selectedPackage, date, message });
        } catch (dbErr) {
            console.error("Database Booking.create failed, falling back to local file only:", dbErr.message);
        }

        // Mirror to bookings.json for real-time local file viewing/backups
        try {
            let fileBookings = [];
            if (fs.existsSync(BOOKINGS_FILE)) {
                const fileData = fs.readFileSync(BOOKINGS_FILE, 'utf8');
                fileBookings = JSON.parse(fileData || '[]');
            }
            const fileBookingItem = {
                id: (newBooking && newBooking._id) || Date.now(),
                name: name,
                email: email,
                package: selectedPackage,
                date: date,
                message: message || '',
                status: 'Pending',
                bookingDate: (newBooking && newBooking.createdAt) || new Date().toISOString()
            };
            fileBookings.push(fileBookingItem);
            fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(fileBookings, null, 2));
            console.log(`Synced booking to bookings.json for ${name}`);
        } catch (fileErr) {
            console.error("Failed to sync booking to bookings.json:", fileErr);
        }

        res.status(201).json({ 
            success: true, 
            message: 'Thank you! Your travel booking has been registered successfully.', 
            data: newBooking 
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Get all bookings
// @route   GET /api/bookings
// @access  Private
const getBookings = async (req, res) => {
    try {
        let bookings = [];
        try {
            bookings = await Booking.find().sort({ createdAt: -1 });
        } catch (dbErr) {
            console.error("Database query failed in getBookings, using file database fallback:", dbErr.message);
        }
        
        // Fallback if MongoDB is empty or down
        if (bookings.length === 0 && fs.existsSync(BOOKINGS_FILE)) {
            try {
                const fileData = fs.readFileSync(BOOKINGS_FILE, 'utf8');
                const fileBookings = JSON.parse(fileData || '[]');
                // Sort by bookingDate/id descending
                bookings = fileBookings.sort((a, b) => new Date(b.bookingDate) - new Date(a.bookingDate));
            } catch (err) {
                console.error("Error reading bookings.json fallback:", err);
            }
        }
        
        res.json({ success: true, data: bookings });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

module.exports = { createBooking, getBookings };
