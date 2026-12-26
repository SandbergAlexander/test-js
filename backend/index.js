import express from 'express';

const app = express();
const port = 3000;

// Middleware för att läsa JSON
app.use(express.json());

// GET route
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// POST route
app.post('/post', (req, res) => {
  const data = req.body;

  console.log(data);

  res.status(201).json({
    message: 'Data mottagen!',
    receivedData: data
  });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});