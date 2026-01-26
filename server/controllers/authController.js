const db = require('../db');
const bcrypt = require('bcrypt'); 
const jwt = require('jsonwebtoken');
const Joi = require('joi'); 

const registerSchema = Joi.object({
    name: Joi.string().min(3).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required()
});

const loginSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
});


const registerUser = async (req, res) => {
    try {
        const { email, password, name } = req.body;


        const userSnapshot = await db.collection('users').where('email', '==', email).get();
        if (!userSnapshot.empty) {
            return res.status(400).json({ error: 'Acest email este deja folosit.' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUserRef = await db.collection('users').add({
            name,
            email,
            password: hashedPassword,
            role: 'user',
            createdAt: new Date().toISOString()
        });

        const token = jwt.sign(
            { 
                id: newUserRef.id, 
                email: email, 
                role: 'user' 
            },
            process.env.JWT_SECRET, 
            { expiresIn: '2h' }
        );

        res.status(201).json({ 
            message: 'Cont creat și autentificat!', 
            token, 
            user: {
                id: newUserRef.id,
                name: name,
                email: email,
                role: 'user'
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Eroare la înregistrare.' });
    }
}


const loginUser = async (req, res) => {
    try {
        const { error } = loginSchema.validate(req.body);
        if (error) {
            return res.status(400).json({ error: error.details[0].message });
        }

        const { email, password } = req.body;

        const userSnapshot = await db.collection('users').where('email', '==', email).get();
        
        if (userSnapshot.empty) {
            return res.status(400).json({ error: 'Email sau parolă incorectă.' });
        }

        const userDoc = userSnapshot.docs[0];
        const userData = userDoc.data();

        const validPassword = await bcrypt.compare(password, userData.password);
        if (!validPassword) {
            return res.status(400).json({ error: 'Email sau parolă incorectă.' });
        }

        const token = jwt.sign(
            { 
                id: userDoc.id, 
                email: userData.email, 
                role: userData.role 
            },
            process.env.JWT_SECRET, 
            { expiresIn: '2h' }
        );

        res.json({
            message: 'Autentificare reușită!',
            token,
            user: {
                id: userDoc.id,
                name: userData.name,
                email: userData.email,
                role: userData.role
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Eroare la autentificare.' });
    }
}

module.exports = {
    registerUser,
    loginUser
};