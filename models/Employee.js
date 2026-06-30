const { type } = require("express/lib/response");
const mongoose = require("mongoose");
const EmployeeSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true
    },

    email : {
        type : String,
        required : true,
        unique : true
    },

    department : {
        type : String,
        required : true
    },

    createdAt : {
        type : Date,
        default : Date.now
    }

});

module.exports = mongoose.model("Employee",EmployeeSchema);