import mongoose from "mongoose";
const departmentSchema=mongoose.Schema({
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

    }
})
const Department=mongoose.model("Department",departmentSchema)
export default Department;