
import Enrollment from "../models/enrollmentModel.js";
import User from "../models/userModel.js"
import Student from "../models/studentModel.js";
import Course from "../models/courseModel.js";

export const getEnrollments = async (req, res) => {
    try {
        const enrollments = await Enrollment.find()
            .populate("student")
            .populate("course");

        res.status(200).json({
            success: true,
            data: enrollments
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


export const getMyEnrollments = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user || !user.student) {
            return res.status(404).json({
                success: false,
                message: "Student account not found"
            });
        }

        const enrollments = await Enrollment.find({
            student: user.student
        }).populate("course");

        return res.status(200).json({
            success: true,
            message: "Your enrollments retrieved successfully",
            data: enrollments
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};export const createEnrollment = async (req, res) => {
    try {
        const { student, course } = req.body;
        const studentData = await Student.findById(student);
        const courseData = await Course.findById(course);
        if (!studentData || !courseData) {
            return res.status(404).json({
                success: false,
                message: "Student or course not found"
            });
        }
        if (studentData.department.toString() !== courseData.department.toString()) {
            return res.status(403).json({
                success: false,
                message: "Student cannot enroll in a course outside their department"
            });
        }
        const enrollment = await Enrollment.create({
            student,
            course
        });

        res.status(201).json({
            success: true,
            message: "Enrollment created successfully",
            data: enrollment
        });

    } catch (error) {
        console.error("ENROLLMENT ERROR:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const deleteEnrollment = async (req, res) => {
    try {
        const enrollment = await Enrollment.findByIdAndDelete(req.params.id);

        if (!enrollment) {
            return res.status(404).json({
                success: false,
                message: "Enrollment not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Enrollment deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
