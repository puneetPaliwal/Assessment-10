const express = require("express");
const path = require("path");

const app = express();

app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");

app.set(
    "views",
    path.join(__dirname, "views")
);

let students = [
    {
        id: 1,
        name: "Ankit",
        course: "BCA",
        marks: 88
    },
    {
        id: 2,
        name: "Riya",
        course: "MCA",
        marks: 92
    }
];


app.get("/", (req, res) => {

    res.render("home");
});


app.get("/about", (req, res) => {

    res.render("about");
});


app.get("/contact", (req, res) => {

    res.render("contact");
});


app.get("/students", (req, res) => {

    res.render(
        "students",
        { students }
    );
});


app.get("/students/add", (req, res) => {

    res.render("add");
});


app.post("/students/save", (req, res) => {

    const newStudent = {

        id: students.length + 1,

        name: req.body.name,

        course: req.body.course,

        marks: req.body.marks
    };

    students.push(newStudent);

    res.redirect("/students");
});


app.get("/students/edit/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const student = students.find(
        s => s.id === id
    );

    res.render(
        "edit",
        { student }
    );
});


app.post("/students/update/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const student = students.find(
        s => s.id === id
    );

    student.name = req.body.name;
    student.course = req.body.course;
    student.marks = req.body.marks;

    res.redirect("/students");
});


app.get("/students/delete/:id", (req, res) => {

    const id = parseInt(req.params.id);

    students = students.filter(
        s => s.id !== id
    );

    res.redirect("/students");
});


app.listen(3000, () => {

    console.log(
        "Server Running on http://localhost:3000"
    );
});