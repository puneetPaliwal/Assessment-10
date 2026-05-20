import express from "express";

import {
    homePage,
    aboutPage,
    contactPage,
    studentList,
    addStudentForm,
    saveStudent,
    editStudentForm,
    updateStudent,
    deleteStudent
} from "../controllers/studentController.js";

const router = express.Router();


router.get("/", homePage);

router.get("/about", aboutPage);

router.get("/contact", contactPage);


router.get("/students", studentList);

router.get("/students/add", addStudentForm);

router.post("/students/save", saveStudent);

router.get("/students/edit/:id", editStudentForm);

router.post("/students/update/:id", updateStudent);

router.get("/students/delete/:id", deleteStudent);

export default router;