const {constants}=require("../constants.js");
const errorHandller=(error,req,res,next)=>{
    const statusCode=res.statusCode ? res.statusCode:500;

    switch(statusCode){
        case constants.NOT_FOUND:
             res.json({title:"Not Found",message:error.message,stackTrace:error.stack});
             break;
    
        case constants.VALIDATION_ERROR:
         res.json({title:"Validation Failed",message:error.message,stackTrace:error.stack});
         case constants.UNAUTHORIZED:
         res.json({title:"UNAUTHORIZEDFailed",message:error.message,stackTrace:error.stack});

         case constants.SERVER_ERROR:
         res.json({title:"SERVER Failed",message:error.message,stackTrace:error.stack});

         case constants.FORBIDDEN:
         res.json({title:"FORBIDDEN Failed",message:error.message,stackTrace:error.stack});

    default:
        console.log("No error")
    break;
    }   
};

module.exports=errorHandller;