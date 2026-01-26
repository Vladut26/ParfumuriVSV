const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
  const tokenHeader = req.headers['authorization'];

  if (!tokenHeader) {
    return res.status(403).json({ error: 'Token lipsă. Acces refuzat.' });
  }
  const token = tokenHeader.split(' ')[1];

  if (!token) {
    return res.status(403).json({ error: 'Format token invalid.' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, decodedUser) => {
    if (err) {
      return res.status(401).json({ error: 'Token invalid sau expirat.' });
    }
    req.user = decodedUser; 
    next(); 
})};

const checkAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Acces interzis! Necesită drepturi de administrator.' });
  }
  next();
};

module.exports = { verifyToken, checkAdmin };