import express from 'express'
import { connectDB } from './config/db.js'
import v1Routes from './routes/index.js';
connectDB();

const app = express()
app.use(express.json())

app.use('/api/v1', v1Routes);

app.get('/', (req, res) => {
  res.send('Halo! Server ESM & PostgreSQL sudah menyala 🐘🚀');
});

const PORT = process.env.PORT || 5001;


app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});

