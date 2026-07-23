import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  studentName:{ 
    type: String, 
    required: true,
    trim: true,
  },
  studentId: {
    type: String,
    required: true,
    unique: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  phone: {
    type: String,
    required: true,
  },
  branch: {
    type: String,
    required: true,
    enum: ["CSE", "ECE", "EEE", "MECH", "CIVIL", "DS", "AI"],
  },
  cgpa: {
    type: Number,
    required: true,
    min: 0,
    max: 10
  },
  image:{
    type:String, 
    default:"",
  }
},{
    timestamps: true
});                                                    
//Model:represents a MongoDB collection 
//and used to perform CRUD operations 

const Student = mongoose.model(
    "Student", 
    studentSchema
); 

export default Student; 