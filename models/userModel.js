
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student",
        required: function () {
            return this.role === "student";
        }
    },
    name: {
        type: String,
        maxlength: 15,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        maxlength: 50
    },
    role: {
        type: String,
        enum: ["admin", "teacher", "student"],
        default: "teacher",
        required: true
    },
    password: {
        type: String,
        required: true
    }
});

userSchema.pre("save", async function () {
    if (!this.isModified("password")) return;
    this.password = await bcrypt.hash(this.password, 10);
});

const User = mongoose.model("User", userSchema);
export default User;
