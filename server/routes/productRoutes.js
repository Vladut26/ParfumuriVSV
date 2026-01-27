const express = require('express');
const router = express.Router();
const { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct } = require('../controllers/productController');
const { verifyToken, checkAdmin } = require('../middleware/authMiddleware');
router.get('/', getAllProducts);

router.get('/:id', getProductById);
router.post('/', verifyToken, checkAdmin, createProduct);
router.put('/:id', verifyToken, checkAdmin, updateProduct);
router.delete('/:id', verifyToken, checkAdmin, deleteProduct);



module.exports = router;