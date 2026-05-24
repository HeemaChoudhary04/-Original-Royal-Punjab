const fs = require('fs');
const path = require('path');
const ContactMessage = require('../models/ContactMessage');

const DB_FILE = path.join(__dirname, '../../database.json');

// @desc    Submit contact message
// @route   POST /api/contact
// @access  Public
const createContact = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;
        
        if (!name || !email || !message) {
            return res.status(400).json({ success: false, message: 'Name, email and message are required.' });
        }

        let newMessage = null;
        try {
            newMessage = await ContactMessage.create({ name, email, subject, message });
        } catch (dbErr) {
            console.error("Database ContactMessage.create failed, falling back to local file only:", dbErr.message);
        }

        // Mirror to database.json for local file viewing/backups
        try {
            let fileMessages = [];
            if (fs.existsSync(DB_FILE)) {
                const fileData = fs.readFileSync(DB_FILE, 'utf8');
                fileMessages = JSON.parse(fileData || '[]');
            }
            const fileMessageItem = {
                id: (newMessage && newMessage._id) || Date.now(),
                name: name,
                email: email,
                subject: subject || '',
                message: message,
                date: (newMessage && newMessage.createdAt) || new Date().toISOString()
            };
            fileMessages.push(fileMessageItem);
            fs.writeFileSync(DB_FILE, JSON.stringify(fileMessages, null, 2));
            console.log(`Synced message to database.json for ${name}`);
        } catch (fileErr) {
            console.error("Failed to sync message to database.json:", fileErr);
        }

        res.status(201).json({ 
            success: true, 
            message: 'Thank you! Your message has been received.', 
            data: newMessage 
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Get all contact messages
// @route   GET /api/contact
// @access  Private
const getContacts = async (req, res) => {
    try {
        let messages = [];
        try {
            messages = await ContactMessage.find().sort({ createdAt: -1 });
        } catch (dbErr) {
            console.error("Database query failed in getContacts, using file database fallback:", dbErr.message);
        }
        
        // Fallback if MongoDB is empty or down
        if (messages.length === 0 && fs.existsSync(DB_FILE)) {
            try {
                const fileData = fs.readFileSync(DB_FILE, 'utf8');
                const fileMessages = JSON.parse(fileData || '[]');
                messages = fileMessages.sort((a, b) => b.id - a.id);
            } catch (err) {
                console.error("Error reading database.json fallback:", err);
            }
        }
        
        res.json({ success: true, data: messages });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

// @desc    Compatibility endpoint returning a raw array of messages
// @route   GET /api/messages
// @access  Public (matches login.js expectations)
const getMessagesCompat = async (req, res) => {
    try {
        let messages = [];
        try {
            messages = await ContactMessage.find().sort({ createdAt: -1 });
        } catch (dbErr) {
            console.log("DB query failed in compat messages, using file database");
        }
        
        if (messages.length === 0 && fs.existsSync(DB_FILE)) {
            const fileData = fs.readFileSync(DB_FILE, 'utf8');
            const fileMessages = JSON.parse(fileData || '[]');
            messages = fileMessages.sort((a, b) => b.id - a.id);
        }
        
        // Format to map standard expected attributes
        const formatted = messages.map(msg => ({
            id: msg._id || msg.id,
            name: msg.name,
            email: msg.email,
            message: msg.message,
            date: msg.createdAt || msg.date
        }));
        
        res.json(formatted);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

module.exports = { createContact, getContacts, getMessagesCompat };
