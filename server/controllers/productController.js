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

const createProduct = async (req, res) => {
    try {
        const data = req.body;

        if (!data.name || !data.price) {
            return res.status(400).json({ error: 'Numele și prețul sunt obligatorii' });
        }

        const newProduct = {
            name: data.name,
            brand: data.brand || '',
            price: parseFloat(data.price),
            description: data.description || '',
            imageUrl: data.imageUrl || '',
            createdAt: new Date().toISOString(),

        
            stock: {
                quantity: data.stock?.quantity !== undefined ? parseInt(data.stock.quantity) : 0,
                warehouse: data.stock?.warehouse || 'Depozit Central'
            },

            
            category: {
                name: data.category?.name || 'Parfumuri',
                id: data.category?.id || 'auto-gen',
                features: Array.isArray(data.features) ? data.features : [] 
            }
        };


        const docRef = await db.collection('products').add(newProduct);
        res.status(201).json({ id: docRef.id, ...newProduct });

    } catch (error) {
        console.error("Eroare la creare:", error);
        res.status(500).json({ error: error.message });
    }
};

const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const data = req.body;

        const productRef = db.collection('products').doc(id);
        const doc = await productRef.get();

        if (!doc.exists) {
            return res.status(404).json({ error: 'Produsul nu există' });
        }

        const oldData = doc.data();
        const updatedData = {
            name: data.name || oldData.name,
            brand: data.brand || oldData.brand,
            price: data.price !== undefined ? parseFloat(data.price) : oldData.price,
            description: data.description || oldData.description,
            imageUrl: data.imageUrl || oldData.imageUrl,
            

            stock: {
                quantity: data.stock?.quantity !== undefined 
                    ? parseInt(data.stock.quantity) 
                    : (oldData.stock?.quantity || 0),
                warehouse: data.stock?.warehouse || oldData.stock?.warehouse || ''
            },

            category: {
                name: data.category?.name || oldData.category?.name || 'Parfumuri',
                id: data.category?.id || oldData.category?.id || 'auto-gen',
                features: data.features || oldData.category?.features || []
            }
        };

        await productRef.update(updatedData);
        
        res.json({ id, ...updatedData });

    } catch (error) {
        console.error("Eroare la update:", error);
        res.status(500).json({ error: error.message });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        await db.collection('products').doc(id).delete();
        res.json({ message: 'Produs șters cu succes' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};