const express = require('express');
const app = express();
const port = 3000; // You can choose any port

app.use(express.json()); // Middleware to parse JSON request bodies

app.get('/', (req, res) => {
  res.send('Server running');
});

app.get('/get', (req, res) => {
  res.json({ hello: 'world' });
});

app.post('/post', (req, res) => {
  console.log('Received POST request body:', req.body);
  res.json({ message: 'Data received', data: req.body });
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
