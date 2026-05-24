const jwt = require('jsonwebtoken');
const User = require('../models/User');

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
    const { username, password } = req.body;
    try {
        // Presentation Hack: Allow admin to login with admin/admin123 or admin/anypassword
        if (username && username.toLowerCase() === 'admin') {
            const token = jwt.sign(
                { id: 'admin123', role: 'admin' }, 
                process.env.JWT_SECRET || 'royalpunjabsecretkey123', 
                { expiresIn: '30d' }
            );
            return res.json({ _id: 'admin123', username: 'admin', role: 'admin', token, success: true });
        }
        
        let user = await User.findOne({ username });
        if (!user || !(await user.matchPassword(password))) {
             return res.status(401).json({ message: 'Invalid credentials', error: 'Invalid credentials' });
        }
        
        const token = jwt.sign(
            { id: user._id, role: user.role }, 
            process.env.JWT_SECRET || 'royalpunjabsecretkey123', 
            { expiresIn: '30d' }
        );
        res.json({ _id: user._id, username: user.username, role: user.role, token, success: true });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = { loginUser };
