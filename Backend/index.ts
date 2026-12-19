import express from 'express';
import user from './routes/user.js';

const app = express();

app.use('/usuarios', user);

app.listen(3000, () => {
  console.log('Servidor en http://localhost:3000');
});