const Student = require("../modal/student.js");

// create student

const CreateStudent = async (req, res) => {
  try {
    const data = req.body;
    if (!data) {
      res.status(404).json({
        success: false,
        message: " student is not found",
      });
    }
    const student = new Student(data);

    await student.save();

    return res.status(201).json({
      success: true,
      message: " student data created successfully",
      data: student,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: " internal error",
    });
  }
};

const getAllStudent = async (req, res) => {
  try {
    const data = await Student.find();

    if (!data) {
      res.status(404).json({
        success: false,
        message: "failed to fetch data",
      });
    }

    return res.status(200).json({
      success: true,
      message: "all students data",
      student: data,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: " internal error",
    });
  }
};

const getStudentId = async (req, res) => {
  try {
    const id = req.params.id;

    if (!id) {
        
      res.status(404).json({
        success: false,
        message: " failed to fetch id",
      });
    }

    const data = await Student.findById(id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: " failed to fetch data ",
      });
    }
       return res.status(200).json({
            success: true,
            message: "Student fetched successfully",
            student: data
        });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: " internal error",
    });
  }
};

const UpdateStudent = async(req,res) =>{
  try{
    const id = req.params.id;

    const data = await Student.findByIdAndUpdate(id, req.body);
    if(!data){
      res.status(404).json({
        success: false,
        message: " data is not fetch"
      });
    }

    await data.save()

    return res.status(200).json({
      success: true,
      message: " updated students data successfully",
      data : data
    })
  }catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: " internal error",
    });
  }
}

const DeleteStudent = async (req,res) =>{
  try{
    const id = req.params.id;

    const data = await Student.findByIdAndDelete(id);
    if(!data){
     return res.status(404).json({
        success: false,
        message: " data is not fetch"
      });
    }

    return res.status(200).json({
      success: true,
      message: " Delete students data successfully"
    })
  }catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: " internal error",
    });
  }
}

module.exports = { CreateStudent, getAllStudent , getStudentId, UpdateStudent, DeleteStudent };
