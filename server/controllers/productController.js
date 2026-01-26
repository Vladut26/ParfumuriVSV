const db = require('../db');

const getAllProducts = async (req, res) => {
    try {
        const snapshot = await db.collection('products').get();
        const products = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

const getProductById = async (req, res) => {
    try {
        const id = req.params.id;
        const docRef = db.collection('products').doc(id);
        const doc = await docRef.get();

        if (!doc.exists) {
            return res.status(404).json({ error: 'Produsul nu a fost găsit.' });
        }

        res.json({ id: doc.id, ...doc.data() });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

module.exports = {
  getAllProducts,
  getProductById
};