const express = require('express');
const router = express.Router();
const { getAllUsers, updateUserRole } = require('../controllers/userController');
const { verifyToken,checkAdmin } = require('../middleware/authMiddleware');

router.get('/', verifyToken, checkAdmin, getAllUsers);
router.put('/:userId/role', verifyToken, checkAdmin, updateUserRole);

module.exports = router;