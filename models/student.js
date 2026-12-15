import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    id: { type: String, required: true, unique: true },
    courses: [{ type: String }],
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    isStudent: { type: Boolean, default: true },
    profilePicture: { type: String, default: "default.png" }
});

const Student = mongoose.model('Student', studentSchema);
export default Student;