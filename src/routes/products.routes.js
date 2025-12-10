// routes/products.routes.js
import { Router } from 'express';
import * as productController from '../controllers/products.controller.js';
// Importamos el middleware
import { verifyToken } from '../middleware/auth.middleware.js';

const router = Router();

// Rutas Públicas (Cualquiera puede ver productos)
router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);

// Rutas Protegidas (Solo usuarios con Token válido)
router.post('/create', [verifyToken], productController.createProduct);
router.delete('/:id', [verifyToken], productController.deleteProduct);

export default router;