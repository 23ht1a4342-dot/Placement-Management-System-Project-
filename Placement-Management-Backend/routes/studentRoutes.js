import express from "express";
import { 
    getStudents,
    getStudentById,   
    addStudent,
    updateStudent,
    deleteStudent,
    searchStudents
} from "../controllers/studentController.js";
import upload from "../middleware/upload.js";
import { auth } from "../middleware/authMiddleware.js";


//router object
const router = express.Router(); 
//get all students
router.get("/",
    auth,
    getStudents);
//searching route
router.get("/search",
    auth,
    searchStudents); 
//get student by ID
router.get("/:id",
    auth,
    getStudentById);
//Post adding a student
router.post("/",
    auth,
    //receive one file as image
    upload.single("image"),
    addStudent);
//Put updating a student
router.put("/:id",
    auth,
    updateStudent);
//Delete a student
router.delete("/:id",
    auth,
    deleteStudent);



export default router; 