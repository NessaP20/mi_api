import express from 'express';
import dotenv from 'dotenv';
import userRouter from './routes/users.js';

dotenv.config();

const app = express();


app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hola, mundo UNICAES! El servidor está funcionando correctamente ');
});

app.use('/users', userRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});