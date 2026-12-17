
import { Router } from "express";
import { deleteDepartment, getOneDepartment ,getDepartments, createDepartment, updateDepartment} from "../controllers/departmentController.js"
import { authorizeRoles } from "../middlewares/roleMiddleware.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
const departmentRoutes = Router();
departmentRoutes.use(authMiddleware)
departmentRoutes.get("/",getDepartments)
departmentRoutes.get("/:id",getOneDepartment)
departmentRoutes.put("/:id",authorizeRoles("admin"),updateDepartment)
departmentRoutes.delete("/:id",authorizeRoles("admin"),deleteDepartment)
departmentRoutes.post("/",authorizeRoles("admin"),createDepartment)
export default departmentRoutes;



