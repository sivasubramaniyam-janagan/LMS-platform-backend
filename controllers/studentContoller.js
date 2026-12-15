import Student from "../models/student.js";
import bcrypt from "bcrypt";

export async function createStudent(req, res) {
    const { name, id, email } = req.body;
    const plainPassword = req.body.password;
    const courses = []
    
    const password =  bcrypt.hashSync(plainPassword, 10);

    const newStudent = new Student({ name, id, email, password, courses });
    try {

        await newStudent.save();
        res.status(201).json("Student created successfully");
    } catch (err) {
        res.status(400).json({ error: err.message });
        console.log(err);
    }
}


    