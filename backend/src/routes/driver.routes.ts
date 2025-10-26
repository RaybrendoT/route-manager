import { Router } from 'express';
import { verifyToken } from '../middleware/auth.middleware';
import { getDrivers, createDriver, updateDriver, deleteDriver } from '../controllers/driver.controller';

const router = Router();
router.get('/', verifyToken, getDrivers);
router.post('/', verifyToken, createDriver);
router.put('/:id', verifyToken, updateDriver);
router.delete('/:id', verifyToken, deleteDriver);
export default router;