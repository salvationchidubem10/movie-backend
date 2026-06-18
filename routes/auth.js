const express = require('express');
const route = express.Router();
const db = require('../db');
const bcrypt = require('bcrypt');

route.post('/login', async (req,res) =>{
    const {email, password} = req.body;
    try {
        const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
        if (rows.length === 0) {
            return res.status(404).json({message: 'User does not exist'});
        }
        if (rows.length > 0) {
            const user = rows[0];
            const validPassword = await bcrypt.compare(password, user.password);
            if (!validPassword) {
                return res.status(405).json({ message: 'Invalid credentials' });
            }
        }
        res.status(201).json({ message: 'Login successful' });
    } catch (error) {
        console.error('Error logging user:', error);
        res.status(500).json({ message: 'Internal server error' });
    }

})


route.post('/register', async (req,res) =>{
    const {fName, lName, phone, email, password} = req.body;
    //console.log(fName, lName, phone, email, password);
    try {
        const existingUser = await db.query('SELECT * FROM users WHERE email = ?', [email]);
        if (existingUser[0].length > 0) {
            return res.status(400).json({ message: 'User already exists' });
        }
/*
        const existingPhone = await db.query('SELECT * FROM users WHERE phone = ?', [phone]);
                if (existingPhone[0].length > 0) {
                    return res.status(400).json({ message: 'User already exists' });
                }
                    */
        const hashedPassword = await bcrypt.hash(password, 10);

        await db.query('INSERT INTO users (firstname, lastname, phone, email, password) VALUES (?, ?, ?, ?, ?)',
             [fName, lName, phone, email, hashedPassword]);
        
        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        console.error('Error registering user:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
})

module.exports = route;
