import express from "express";
const router = express.Router();

import AuthenticationController from "../controllers/authentication.js";

router.post("/", AuthenticationController.createToken);

export default router;
