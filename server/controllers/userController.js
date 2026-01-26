const db = require('../db');

const getAllUsers = async (req, res) => {
    try {
        const snapshot = await db.collection('users').get();
        const users = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
            password: null
        }));
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

const updateUserRole = async (req, res) => {
    try {
        const userId = req.params.userId;
        const { role } = req.body;
        if (!['admin', 'user'].includes(role)) {
            return res.status(400).json({ error: 'Rol invalid. Trebuie să fie "admin" sau "user".' });
        }
        await db.collection('users').doc(userId).update({ role });
        res.json({ message: 'Rolul utilizatorului a fost actualizat cu succes.' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

module.exports = {
  getAllUsers,
  updateUserRole
};  