
import { Router } from "express"
import { deleteStudents, getOneStudent ,getStudents, registerStudent, updateStudent,deleteAllStudents} from "../controllers/studentController.js"
import { authorizeRoles } from "../middlewares/roleMiddleware.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
const studentRoutes = Router();
studentRoutes.use(authMiddleware)

studentRoutes.get("/",authorizeRoles("admin","teacher"),getStudents)
studentRoutes.get("/:id",getOneStudent)
studentRoutes.put("/:id",authorizeRoles("admin","teacher"),updateStudent)
studentRoutes.delete("/:id",authorizeRoles("admin"),deleteStudents)
studentRoutes.post("/register",authorizeRoles("admin"),registerStudent)
studentRoutes.delete("/",authorizeRoles("admin"),deleteAllStudents)






export default studentRoutes;