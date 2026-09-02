import express from 'express';
import v1Router from './V1/index.js';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/v1', v1Router);

export default app;