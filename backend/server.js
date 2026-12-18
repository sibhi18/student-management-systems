const dns = require("node:dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();
const express = require("express");
const DBconnect = require("../backend/config/db.js");

const studentRouter = require("../backend/router/studentRouter.js");


const app = express();

const cors = require("cors");

app.use(cors({
  origin:[ "http://localhost:5173",
   "https://student-management-systems-mauve.vercel.app"
  ]

}));


app.use(express.json());

// router student import

app.use("/api/student", studentRouter);


const PORT = 5000;

const startsever = async () => {
  try {
    await DBconnect();
    app.listen(PORT, () => {
      console.log(`sever is connected on ${PORT}`);
    });
  } catch (err) {
    console.log("srever is not connected", err.message);
  }
};

startsever()

module.exports = app;
