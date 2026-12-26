import mongoose from "mongoose";
const broadcasterSchema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,"BroadCaster name is required"],
        trim:true,
        minlength:2,
        maxlength:90
    },
},
{timestamps:true}
);

export default mongoose.model("Broadcaster",broadcasterSchema);