import mongoose from "mongoose";
import Student from "../models/Student.js";

export async function getStudents(req, res) {
  try{
    const sortField = req.query.sort || "studentName"; // Default sort field
    const order = req.query.order || "asc";   
    const sortOrder = order === "asc" ? -1 : 1; 
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;
    const skip = (page - 1) * limit;
    //counting students from mongo 
    const totalStudents = await Student.countDocuments();
    const totalPages = Math.ceil(totalStudents / limit);
    const students = await Student.find()
      .sort({ 
        [sortField]:sortOrder 
      }) 
      .skip(skip) //ignores previous records
      .limit(limit); // return only required records 
    res.status(200).json({
      success: true,
      page,
      limit,
      totalStudents,
      totalPages,
      students,
    });
  }catch(error){
    res.status(500).json({
      success: false,
      message: "Error fetching students",
    });
  }
}

export async function getStudentById(req, res) {
  try {
    const id = req.params.id;
    let student;

    if (mongoose.Types.ObjectId.isValid(id)) {
      student = await Student.findById(id);
      if (!student) {
        student = await Student.findOne({ studentId: id });
      }
    } else {
      student = await Student.findOne({ studentId: id });
    }

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }
    res.status(200).json({
      success: true,
      student,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching student",
      error: error.message,
    });
  }
}
//adding a student 
export async function addStudent(req, res) {
  console.log("Body:", req.body);
  console.log("File:", req.file);
  try {
    const {
      studentName,
      studentId,
      email,
      phone,
      branch,
      cgpa,
    } = req.body;
    const image = req.file ? req.file.filename : "";
    if (
      !studentName ||
      !email ||
      !phone ||
      !branch ||
      cgpa === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all student details.",
      });
    }
    let id = studentId;

    if (!id) {
        id = new mongoose.Types.ObjectId().toString();
    }
    const newStudent = await Student.create({
        studentName,
        studentId: id,
        email,
        phone,
        branch,
        cgpa,
        image,
    });
    res.status(201).json({
      success: true,
      message: "Student registered successfully",
      student: newStudent,
    });

  }catch(error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Student ID or Email already exists.",
      });
    }
    res.status(500).json({
      success: false,
      message: "Error registering student",
      error: error.message,
    });
  }
}
//updating a student
export async function updateStudent(req, res) {
  try {
    const id = req.params.id;
    let student;
    if (mongoose.Types.ObjectId.isValid(id)) {
      student = await Student.findByIdAndUpdate(
        id,
        req.body,
        {
          new: true,
          runValidators: true,
        }
      );
    } else {
      student = await Student.findOneAndUpdate(
        { studentId: id },
        req.body,
        {
          new: true,
          runValidators: true,
        }
      );
    }
    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "Student updated successfully",
      student,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating student",
      error: error.message,
    });
  }
}

//delete student logic
export async function deleteStudent(req, res) {
  try {
    const id = req.params.id;
    let student;
    if (mongoose.Types.ObjectId.isValid(id)) {
      student = await Student.findByIdAndDelete(id);
      if (!student) {
        student = await Student.findOneAndDelete({ studentId: id });
      }
    } else {
      student = await Student.findOneAndDelete({ studentId: id });
    }
    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "Student deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting student",
      error: error.message,
    });
  }
} 

//searching student
export const searchStudents = async (req,res)=>{
try{   
  const search = req.query.query || "";
  const students = await Student.find({ 
      studentName:{
        //matches the student data 
        $regex:search,
        //ignore uppercase and lowercase
        $options:"i"
      },
      branch:{
        //matches the student data 
        $regex:search,
        //ignore uppercase and lowercase
        $options:"i"
      },
      email:{
        //matches the student data 
        $regex:search,
        //ignore uppercase and lowercase
        $options:"i"
      },
      phone:{
        //matches the student data 
        $regex:search,
        //ignore uppercase and lowercase
        $options:"i"
      }
    })
    
    res.status(200).json({
      success:true,
      students
    });
  }catch(error){
    res.status(500).json({
      success:false,
      message:error.message
    })
  }
} 

  