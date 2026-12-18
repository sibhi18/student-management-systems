const mongoose = require("mongoose");

const DB = async ()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("DB is connected successfully")
    }catch(err){
        console.log(" DB is not connected",err.message)
          throw err;
    }

}

module.exports = DB