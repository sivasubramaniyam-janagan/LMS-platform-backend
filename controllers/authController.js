import Student from '../models/student.js';
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


export async function login(req, res) {
    const email = req.body.email.toLowerCase().trim();
    const { password } = req.body;
    console.log(email, password);
    const [/*admin, teacher,*/ student] = await Promise.all([
     /* Admin.findOne({ email }),
      Teacher.findOne({ email })*/
      Student.findOne({ email }),
    ]);

    if (student) {
        const isPasswordCorrect = bcrypt.compareSync(password, student.password);
        if(isPasswordCorrect) {
            const payload = {
                id: student.id,
                name: student.name,
                email: student.email,
                isStudent: true,
                profilePicture: student.profilePicture
            }
            const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '24h' });
            res.status(200).json({ message: "Login successful", token ,role:"student"});
        }
    }
    else {
        res.status(401).json({ message: "Invalid email or password" });
    }
}