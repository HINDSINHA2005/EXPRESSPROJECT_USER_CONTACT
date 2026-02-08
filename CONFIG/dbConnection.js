// const mongoose=require("mongoose");


// const connectDb=async()=>{
//     try {
//         const connect=await mongoose.connect(process.env.CONNECTION);
//         console.log(
//             "DATABASE CONNECTED",
        
//         );
//     } catch (error) {
//     console.log("Mongo Error:", error.message);
//     process.exit(1);
// }

// };

// module.exports=connectDb;



const mongoose = require("mongoose");

const connectDb = async () => {
    try {

        if (!process.env.CONNECTION) {
            console.log("MongoDB connection string missing");
            process.exit(1);
        }

        const connect = await mongoose.connect(process.env.CONNECTION);

        console.log(`MongoDB Connected: ${connect.connection.host}`);

    } catch (error) {
        console.log("Mongo Error:", error.message);
        process.exit(1);
    }
};

module.exports = connectDb;
