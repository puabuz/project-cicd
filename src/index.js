import express from 'express__';

const app = express();
const PORT = process.env.PORT || 4545;

app.get('/', (req, res) => {
  res.send('Hello from CI/CD! 🚀 Привет лунатикам');
});

app.get('/ping', (req, res) => {
  res.send({ message: 'pong' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

export default app;
