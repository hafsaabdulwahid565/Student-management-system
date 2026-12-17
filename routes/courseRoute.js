import { Router } from "express";
import { createCourse, deleteCourse, getCourses, getOneCourse, updateCourse, } from "../controllers/courseController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { authorizeRoles } from "../middlewares/roleMiddleware.js";
const courseRouter=Router()
courseRouter.use(authMiddleware)
courseRouter.get("/",getCourses)
courseRouter.get("/:id",getOneCourse)
courseRouter.post("/",authorizeRoles("admin"),createCourse)
courseRouter.delete("/:id",authorizeRoles("admin"),deleteCourse)
courseRouter.put("/:id",authorizeRoles("admin"),updateCourse)
export default courseRouter;