require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json()); 
app.use(cors()); 
app.use(morgan('dev')); 


app.get('/', (req, res) => {
  res.send({ message: 'Perfume API is running 🌸' });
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