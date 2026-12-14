import exspress from "express";
import { createStudent } from "../controllers/studentContoller.js";
const StudentRouter =new exspress.Router();

StudentRouter.get("/", (req, res) => {
  res.send("Hello from Student Router!");
})

StudentRouter.post("/createstudent", createStudent)


export default StudentRouter;