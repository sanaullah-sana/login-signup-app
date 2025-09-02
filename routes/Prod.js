import express from 'express'
import { handleGetAllProducts, handlePostProduct, handleDeleteProduct, handleUpdateProduct, handleUpdatePartialProduct } from '../controllers/productController.js';

const router = express.Router()


router.route('/')
.get( handleGetAllProducts)
.post(handlePostProduct)

router.route('/:id')
.delete(handleDeleteProduct)
.put(handleUpdateProduct)
.patch(handleUpdatePartialProduct)


export default router;
