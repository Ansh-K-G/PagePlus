import {Router} from "express";
import * as auditController from "../controllers/auditController.js"

const auditRouter = Router();

auditRouter.post("/audit", auditController.audit);

export default auditRouter;