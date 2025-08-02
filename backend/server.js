const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(cookieParser());
app.use(express.json());

// Route to set cookie
app.post('/set-cookie', (req, res) => {
  const { name, value } = req.body;
  if (!name || !value) {
    return res.status(400).json({ error: 'Name and value required' });
  }
  
  res.cookie(name, value, { 
    maxAge: 86400000, // 1 day
    httpOnly: true,
    sameSite: 'lax'
  });
  
  res.status(200).json({ message: 'Cookie set successfully' });
});

// Route to get all cookies
app.get('/get-cookies', (req, res) => {
  res.status(200).json(req.cookies);
});

// Route to demonstrate different response codes
app.get('/response-demo', (req, res) => {
  const { code } = req.query;
  
  switch (code) {
    case '200':
      return res.status(200).json({ status: 'OK', message: 'Success!' });
    case '201':
      return res.status(201).json({ status: 'Created', message: 'Resource created' });
    case '400':
      return res.status(400).json({ error: 'Bad Request', details: 'Invalid input' });
    case '404':
      return res.status(404).json({ error: 'Not Found', details: 'Resource not found' });
    case '500':
      return res.status(500).json({ error: 'Server Error', details: 'Internal server error' });
    default:
      return res.status(400).json({ error: 'Invalid code', validCodes: ['200', '201', '400', '404', '500'] });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});