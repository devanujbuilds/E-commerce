import express from 'express';
export const router = express.Router();

import {homeController} from '../controller/homeController.js';

router.get('/', homeController);

export default router;