// //@description Ger all contacts
// //@route Get /api/contacts
// //@acess public
// const asyncHandler = require("express-async-handler");
// const Contact = require("../models/contactModel.js");
// const getContacts = asyncHandler(
//     async (req, res) => {
//         const contacts = await Contact.find({user_id:req.user,id});
//         res.status(200).json(contacts);
//     });

// const createContact = asyncHandler(async (req, res) => {
//     console.log(req.body);
//     const { name, email, phone } = res.body;
//     if (!name || !email || !phone) {
//         res.status(400);
//         throw new error("All Fields are  Mandatory")
//     }
//     const contact = await Contact.create({
//         name,
//         email,
//         phone,
//         user_id:req.user.id
//     });
//     res.status(200).json(contact);
// });


// const getContact = asyncHandler(async (req, res) => {
//     const contact=await Contact.findById(req.params.id);
//     if(!contact){
//         res.status(404);
//         throw new Error("Contact Not Found")
//     }
//     res.status(200).json(contact);
// });


// const deleteContact = asyncHandler(async (req, res) => {
//     const contact=await Contact.findById(req.params.id);
//     if(!contact){
//         res.status(404);
//         throw new Error("Contact Not Found")
//     }
//      if(contact.user_id.toString()!=req.user.id){
//         res.status(403);
//         throw new Error("User dont have permission");
//     }
//     await Contact.remove();
//     res.status(200).json(contact);
// });

// const updateContact = asyncHandler(async (req, res) => {
//     const contact=await Contact.findById(req.params.id);
//     if(!contact){
//         res.status(404);
//         throw new Error("Contact Not Found")
//     }

//     if(contact.user_id.toString()!=req.user.id){
//         res.status(403);
//         throw new Error("User dont have permission");
//     }
//     const updateContact=await Contact.findByIdAndUpdate(
//         req.params.id,
//         req.body,
//         {new :true}
//     );
//     res.status(200).json(updateContact);
// });

// module.exports = { getContact, createContact, updateContact, deleteContact, getContacts };



const asyncHandler = require("express-async-handler");
const Contact = require("../models/contactModel");

// GET ALL
const getContacts = asyncHandler(async (req, res) => {

    const contacts = await Contact.find({
        user_id: req.user.id
    });

    res.status(200).json(contacts);
});


// CREATE
const createContact = asyncHandler(async (req, res) => {

    const { name, email, phone } = req.body;

    if (!name || !email || !phone) {
        res.status(400);
        throw new Error("All fields are mandatory");
    }

    const contact = await Contact.create({
        name,
        email,
        phone,
        user_id: req.user.id,
    });

    res.status(201).json(contact);
});


// GET SINGLE
const getContact = asyncHandler(async (req, res) => {

    const contact = await Contact.findById(req.params.id);

    if (!contact) {
        res.status(404);
        throw new Error("Contact not found");
    }

    res.status(200).json(contact);
});


// UPDATE
const updateContact = asyncHandler(async (req, res) => {

    const contact = await Contact.findById(req.params.id);

    if (!contact) {
        res.status(404);
        throw new Error("Contact not found");
    }

    if (contact.user_id.toString() !== req.user.id) {
        res.status(403);
        throw new Error("User doesn't have permission");
    }

    const updatedContact = await Contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.status(200).json(updatedContact);
});


// DELETE
const deleteContact = asyncHandler(async (req, res) => {

    const contact = await Contact.findById(req.params.id);

    if (!contact) {
        res.status(404);
        throw new Error("Contact not found");
    }

    if (contact.user_id.toString() !== req.user.id) {
        res.status(403);
        throw new Error("User doesn't have permission");
    }

    await contact.deleteOne();

    res.status(200).json(contact);
});

module.exports = {
    getContacts,
    createContact,
    getContact,
    updateContact,
    deleteContact,
};
