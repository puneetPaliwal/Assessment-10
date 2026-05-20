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


export const homePage = (req, res) => {

    res.render("home");
};


export const aboutPage = (req, res) => {

    res.render("about");
};


export const contactPage = (req, res) => {

    res.render("contact");
};


export const studentList = (req, res) => {

    res.render("students", { students });
};


export const addStudentForm = (req, res) => {

    res.render("add");
};


export const saveStudent = (req, res) => {

    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        course: req.body.course,
        marks: req.body.marks
    };

    students.push(newStudent);

    res.redirect("/students");
};


export const editStudentForm = (req, res) => {

    const id = parseInt(req.params.id);

    const student = students.find(
        s => s.id === id
    );

    res.render("edit", { student });
};


export const updateStudent = (req, res) => {

    const id = parseInt(req.params.id);

    const student = students.find(
        s => s.id === id
    );

    student.name = req.body.name;
    student.course = req.body.course;
    student.marks = req.body.marks;

    res.redirect("/students");
};


export const deleteStudent = (req, res) => {

    const id = parseInt(req.params.id);

    students = students.filter(
        s => s.id !== id
    );

    res.redirect("/students");
};