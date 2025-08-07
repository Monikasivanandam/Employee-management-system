const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'your_secret_key';

router.post('/login', (req, res) => {
    const { name, email } = req.body;


    if (name === 'admin' && email === 'admin@gmail.com') {
        const token = jwt.sign({ role: 'admin', name, email }, JWT_SECRET, { expiresIn: '1h' });
        return res.json({ token });
    } else {
        return res.status(401).json({ message: 'Invalid admin credentials' });
    }
});

module.exports = router;



