import express from "express";

import UsersController from "../controllers/users.js";

const router = express.Router();

router.post("/", UsersController.create);

export default router;
