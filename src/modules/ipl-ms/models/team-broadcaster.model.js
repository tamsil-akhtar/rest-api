import mongoose from "mongoose";
const teamSponsorSchema=new mongoose.Schema({
    teamId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Team",
            required:[true,"Team Is is required"]
        },
    broadcasterID:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Broadcaster",
        required:[true,"Broadcaster is required"]
    }
},{timestamps:true})

teamSponsorSchema.index({teamId:1,broadcasterID:1},{unique:true})

export default mongoose.model("TeamBroadCaster",teamSponsorSchema)