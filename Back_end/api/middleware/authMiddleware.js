const jwt = require('jsonwebtoken');
const User = require('../models/User');

const authMiddleware = async (req, res, next) => {
    try {
        const token = req.header('Authorization')?.split(' ')[1];
        if (!token) {
            return res.status(401).json({ message: 'Access denied: No Token Provided'});   
        }

        const decoded = jwt.verify(token, 'yourSecretKey');
        const user = await User.findById(decoded.id);

        if (!user) {
            return res.status(401).json({ message: 'Invalid Token'});
        }

        req.user = user.id;
        next();
    } catch (err) {
        res.status(500).json({ message: 'Unauthorized: Invalid Token' });
    }
};

module.exports = authMiddleware;