import mongoose, { Schema } from "mongoose";
const teamSchema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,"Team name is required"],
        trim:true,
        minlength:3,
        maxlength:100
    },
    owenerId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Owner',
        required:[true,'Owner is required']
    }
},{timestamps:true});

export default mongoose.model("Team",teamSchema)