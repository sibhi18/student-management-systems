const mongoose = require("mongoose")


const studentShcema = mongoose.Schema({
    name:{
        type:String,
        required : true
    },

    department:{
        type: String,
        required : true
    },

    mobile: {
        type: String,
    },

    status : {
        type:String,
        required : true
    }

   
})

 const Student  = mongoose.model("Student",studentShcema)

 module.exports = Student