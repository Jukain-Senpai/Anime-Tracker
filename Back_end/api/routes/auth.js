const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const User = require('../models/User');

const JWT_SECRET = 'yourSecretKey';

router.post('/register', async (req, res)=> {
    const { username, password } = req.body;

    try{
        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return res.status(400).json({error: 'Username already exists'});
            
            
        }
        const hashedPassword = await bcrypt.hash(password, 10);
            const newUser = new User({
                username,
                password: hashedPassword
            });

        await newUser.save();

        res.status(201).json({ message: 'User registered successfully!' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


router.post('/login', async (req, res) => {
    const { username, password } = req.body;

    try {
        const user = await User.findOne({ username });
        if (!user) return res.status(400).json({ error: 'Invalid username or password'});

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ error: 'Invalid username or password' });

        const token = jwt.sign({ id: user._id}, JWT_SECRET, {expiresIn: '2d'});

        res.json({token, user: { id: user._id, username: user.username}});
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;