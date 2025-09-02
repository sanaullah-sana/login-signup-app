import express from 'express'
import { handleGetAllUsers, handlePostUser, handleLoginUser } from "../controllers/userController.js";


const router = express.Router();

router.route('/')
.get(handleGetAllUsers)
.post(handlePostUser)

router.post('/login', handleLoginUser)

export default router;