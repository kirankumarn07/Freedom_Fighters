// testAxios.js
const axios = require("axios");

axios.post("http://localhost:5000/api/auth/login", { 
  email: "test@test.com", 
  password: "1234" 
})
.then(res => console.log("Response:", res.data))
.catch(err => console.log("Error:", err.message));
