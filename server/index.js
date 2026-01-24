const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const db = require('./db')

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json()); 
app.use(cors()); 
app.use(morgan('dev')); 


app.get('/', (req, res) => {
  res.send({ message: 'Perfume API is running 🌸' });
});

// app.get('/api/test-db', async (req, res) => {
//   try {
//     const snapshot = await db.collection('products').get();
    
//     res.json({
//       message: 'Conexiune Firestore reușită!',
//       totalProducts: snapshot.size,
//       allproducts: snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
//     });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

app.get('/api/products', async (req, res) => {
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
});

app.get('/api/products/:id', async (req, res) => {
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
});



app.get('/api/status', (req, res) => {
  res.json({
    message: 'Backend-ul este conectat cu succes!',
    timestamp: new Date().toISOString(),
  });
});



app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});