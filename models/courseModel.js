import mongoose from "mongoose";
const courseSchema=mongoose.Schema({
    "name":{
        type:String,
        required:true,
        trim:true
    },
    "code":{
        type:String,
        unique:true,
        required:true
    },
    "description":{
        type:String,

    },
    "creditHours":{
        type:Number,
        required:true
    },
    "department":{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Department",
        required:true

    }
})
const Course=mongoose.model("Course",courseSchema)
export default Course;