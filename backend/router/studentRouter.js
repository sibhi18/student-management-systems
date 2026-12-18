const express = require("express");

const router = express.Router();

const  { CreateStudent ,getAllStudent , getStudentId , UpdateStudent, DeleteStudent} = require("../Controller/studentController.js")


// Router student 

router.post("/", CreateStudent);
router.get("/", getAllStudent );
router.get("/:id",getStudentId);
router.put("/:id",UpdateStudent);
router.delete("/:id", DeleteStudent)




module.exports =  router