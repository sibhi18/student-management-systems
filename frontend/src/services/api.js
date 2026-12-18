import axios from "axios";

const API = axios.create({
 baseURL: "https://student-management-systems-2.onrender.com/api/student",
});

export default API;