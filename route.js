import express from "express";
import { userLogin, userSignup } from "./controller";

//here we will strore router interface
const router = express.Router()

//using this router we will create routes
router.get('/login', userLogin)
router.get('/signup', userSignup)

//export this router
export default router;