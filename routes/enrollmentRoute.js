import { Router } from "express";
import {  createEnrollment, deleteEnrollment, getEnrollments, getMyEnrollments } from "../controllers/enrollmentController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { authorizeRoles } from "../middlewares/roleMiddleware.js";
const enrollmentRouter=Router()
enrollmentRouter.use(authMiddleware)

enrollmentRouter.get("/",authorizeRoles("admin","teacher"),getEnrollments)
enrollmentRouter.get("/my/",authorizeRoles("students"),getMyEnrollments)
enrollmentRouter.delete("/:id",authorizeRoles("admin"),deleteEnrollment)
enrollmentRouter.post("/",authorizeRoles("admin"),createEnrollment)
export default enrollmentRouter;

