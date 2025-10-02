const jwt = require('jsonwebtoken');

function verifyToken(req, res, next) {
  console.log('Authorization header:', req.headers.authorization); // Debug log
  try {
    if (!req.headers.authorization) {
      return res.status(401).json({ err: 'Authorization header missing' });
    }
    const parts = req.headers.authorization.split(' ');
    if (parts.length !== 2 || parts[0] !== 'Bearer') {
      return res.status(401).json({ err: 'Invalid Authorization header format. Use: Bearer <token>' });
    }
    const token = parts[1];
    if (!token) {
      return res.status(401).json({ err: 'Token missing' });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log('Decoded token:', decoded); // Debug log
    req.user = decoded.payload; // Set req.user to the payload field
    if (!req.user) {
      return res.status(401).json({ err: 'Invalid token payload' });
    }
    console.log('req.user:', req.user); // Debug log
    next();
  } catch (err) {
    console.error('Token verification error:', err.message); // Debug log
    res.status(401).json({ err: `Invalid token: ${err.message}` });
  }
}

// We'll need to export this function to use it in our controller files
module.exports = verifyToken;