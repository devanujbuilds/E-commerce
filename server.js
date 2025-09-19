import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

import './config/config.js';
import {router} from './routes/routes.js';

app.get('/', router);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});