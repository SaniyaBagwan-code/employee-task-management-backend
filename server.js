const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Employee = require("./models/Employee"); //ye line employee.js file ko target krne banai gai hai 

const app = express();

app.use(cors());
app.use(express.json());

//Root Route(/)
app.get("/",(req,res) => {
    res.send("Employee Task Management System Running");
});

//add employee API(POST)
//ye  code employee.js file ke bad banaya gaya hai
app.post("/add-employee", async (req, res) => {
    try{
        const employee = new Employee({
            name : req.body.name,
            email : req.body.email,
            department : req.body.department
        });
        await employee.save();
        res.status(201).json({
            message : "Employee Added Successfully", employee
        });
    }
    catch(error){
        res.status(500).json({
            message : error.message
        });
    }

});

//view employee(GET)
//ab hum ek Api bana hai jo database ke saree employees dikhayegi
app.get("/employees", async (req,res) => {
    console.log("Employees API Called");
    try {
        const employees = await Employee.find();
        res.status(200).json(employees);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
        
    }
    
});

//Delete Employee(DELETE)
//Delete Employee Api banate hai 
app.delete("/delete-employee/:id", async (req,res) => {
    try {
        await Employee.findByIdAndDelete(req.params.id);
        res.status(200).json({
            message : "Employee Deleted Successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
        
    }
    
});

//Update Employee API banaya hai
app.put("/update-employee/:id", async (req, res) => {
    try {
        const employee = await Employee.findByIdAndUpdate(req.params.id,
            {
                name : req.body.name,
                email : req.body.email,
                department : req.body.department
            },
            {new : true}
        );
        res.status(200).json({
            message : "Employee Updated Successfully", employee
        });
    } catch (error) {
        res.status(500).json({
            message : error.message
        });
    }
});

mongoose
    .connect("mongodb://localhost:27017/employeeDB")
    .then(() => 
    console.log("mongoDB Connected"))
    .catch((err) => 
    console.log(err));
    
    const PORT = 5000;

    app.listen(PORT , () => {
        console.log(`server running on port ${PORT}`);
    });
    