// const { default: mongoose } = require("mongoose");
// const model = require("mongoose");
// const contactSchema = mongoose.Schema(
//     {
//         user_id: {
//             type: mongoose.Schema.Types.ObjectId,
//             required: true,
//             ref: "User",
//         },
//         name: {
//             type: String,
//             required: [true, "Please Add the contact  name"],
//         },
//         email: {
//             type: String,
//             required: [true, "Please Add the contact  email"],
//         },
//         phone: {
//             type: String,
//             required: [true, "Please Add the contact Number"],
//         },
//     },
//     {
//         timestamps: true,
//     }
// );

// module.exports = mongoose.model("Conatct", contactSchema);



const mongoose = require("mongoose");

const contactSchema = mongoose.Schema(
    {
        user_id: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: "User",
        },
        name: {
            type: String,
            required: [true, "Please add contact name"],
        },
        email: {
            type: String,
            required: [true, "Please add contact email"],
        },
        phone: {
            type: String,
            required: [true, "Please add contact number"],
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Contact", contactSchema);
