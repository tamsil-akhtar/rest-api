import ApiError from "../../../common/utils/api.error.js"
import Team from "../models/team.model.js"
const createTeam=async ({name,ownerId})=>{
    const team=await Team.create({
        name,
        ownerId
    })
    return team
}

const getTeam=async (id)=>{
    const team=await Team.findById(id)
    if(!team){
        throw ApiError.notFound("Team not found")
    }
     return team
}

const getTeams=async ()=>{
    const teams=await Team.find()
    return teams
}

const updateTeam=async (id,{teamName,ownerID})=>{
    const team=await Team.findByIdAndUpdate(id,{name:teamName,ownerId:ownerID},{new:true,runValidators:true})
    if(!team)
        throw new ApiError.notFound("No team exist");
    return team
}

const deleteTeam=async (id)=>{
    const team=await Team.findByIdAndDelete(id)
    if(!team)
        throw new ApiError.notFound("No teams found")

    return team
}

export {createTeam,updateTeam,getTeams,getTeam,deleteTeam}