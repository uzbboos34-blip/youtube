import { Router } from "express";
import userControllar from "../controllars/users.js";
import validation from "../middleware/validation.js";

const router = Router()

router
    .post("/api/register", validation.register, userControllar.register)
    .post("/api/login", validation.login, userControllar.login)
    .get("/api/users", userControllar.getAllUsers)

export default router
