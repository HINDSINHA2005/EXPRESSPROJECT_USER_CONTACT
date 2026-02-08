// const express=require("express");
// const errorHandller = require("./middleware/errorhandler.js");
// const connectDb =require("./CONFIG/dbConnection.js");
// require("dotenv").config();


// connectDb();
// const app=express();


// const port=process.env.PORT ||5000;

// app.use(express.json());
// app.use("/api/contacts",require("./routes/contactroutes.js"));
// app.use("/api/users",require("./routes/Userroutes.js"));


// app.use(errorHandller);
// app.listen(port,()=>{
      
//     console.log(`Server is running at ${port}`)
// }); 



const express = require("express");
const dotenv = require("dotenv").config();
const connectDb = require("./CONFIG/dbConnection");
const errorHandler = require("./middleware/errorhandler");

connectDb();

const app = express();

app.use(express.json());

app.use("/api/contacts", require("./routes/contactroutes"));
app.use("/api/users", require("./routes/Userroutes"));

app.use(errorHandler);

const port = process.env.PORT || 5000;

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
