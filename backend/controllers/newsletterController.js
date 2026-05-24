const fs = require('fs');
const path = require('path');
const Subscriber = require('../models/Subscriber');

const SUBSCRIBERS_FILE = path.join(__dirname, '../../newsletter.json');

// @desc    Subscribe to newsletter
// @route   POST /api/newsletter
// @access  Public
const subscribeNewsletter = async (req, res) => {
    try {
        const { email } = req.body;
        
        if (!email) {
            return res.status(400).json({ success: false, message: 'Email address is required.' });
        }

        let newSub = null;
        try {
            // Check if already subscribed in MongoDB
            const existing = await Subscriber.findOne({ email });
            if (existing) {
                return res.status(400).json({ success: false, message: 'You are already subscribed to our newsletter!' });
            }
            newSub = await Subscriber.create({ email });
        } catch (dbErr) {
            console.error("Database newsletter signup failed, falling back to local file check:", dbErr.message);
        }

        // Mirror to newsletter.json
        try {
            let fileSubs = [];
            if (fs.existsSync(SUBSCRIBERS_FILE)) {
                const fileData = fs.readFileSync(SUBSCRIBERS_FILE, 'utf8');
                fileSubs = JSON.parse(fileData || '[]');
            }
            
            // Check if already in JSON file
            const fileExisting = fileSubs.find(s => s.email.toLowerCase() === email.toLowerCase());
            if (fileExisting && !newSub) {
                return res.status(400).json({ success: false, message: 'You are already subscribed to our newsletter!' });
            }

            if (!fileExisting) {
                const fileSubItem = {
                    id: (newSub && newSub._id) || Date.now(),
                    email: email,
                    date: (newSub && newSub.createdAt) || new Date().toISOString()
                };
                fileSubs.push(fileSubItem);
                fs.writeFileSync(SUBSCRIBERS_FILE, JSON.stringify(fileSubs, null, 2));
                console.log(`Synced newsletter subscriber to newsletter.json: ${email}`);
            }
        } catch (fileErr) {
            console.error("Failed to sync newsletter subscription:", fileErr);
        }

        res.status(201).json({ 
            success: true, 
            message: 'Congratulations! You have successfully subscribed to the Royal Punjab newsletter.' 
        });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error: ' + error.message });
    }
};

module.exports = { subscribeNewsletter };
