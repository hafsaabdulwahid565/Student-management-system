import mongoose from "mongoose";
const studentSchema=mongoose.Schema({
    "name":{
        type:String,
        required:true,
        maxlength:15},
    "email":{
        type:String,
        required:true,
        unique:true,
        maxlength:20
    },
    "studentId":{
        type:String,
        unique:true,
        required:true
    },
    "phone":{
        type:String,
        required:true,

    },
    department: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Department",
    required: true
},
    "year":{
        type:Number,
        required:true,
    }

})
const Student=mongoose.model("Student",studentSchema)
export default Student