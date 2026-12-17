import mongoose from "mongoose";
const enrollmentSchema=mongoose.Schema({
    "student":{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Student",
        required:true,
    },
    "course":{
        type:mongoose.Schema.Types.ObjectId,
        ref: "Course",
    },
    "status":{
        type:String,
        enum:["enrolled","completed","dropped"],
        default:"enrolled"

    },
    "enrollmentDate":{
        type:Date,
        default: Date.now

    }
})
    
const Enrollment=mongoose.model("Enrollment",enrollmentSchema)
export default Enrollment;