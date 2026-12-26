import ApiResponse from "../../../common/utils/api.response.js"
import * as TeamServices from "../services/team.services.js"
const createTeam=async (req,res)=>{
  
    const data=await TeamServices.createTeam(req.body)
    ApiResponse.created(res,"Team created successfully",data)
}
const getTeams=async (req,res)=>{
    const data=await TeamServices.getTeams()
    ApiResponse.ok(res,"Team data fetched Successfully",data)
}
const getTeam=async (req,res)=>{
    const data=await TeamServices.getTeam(req.params.id)
    ApiResponse.ok(res,"Team fetched successfully",data)
}

const updateTeam=async (req,res)=>{
    const data=await TeamServices.updateTeam(req.params.id,req.body)
    ApiResponse.ok(res,"Data updated successfully",data)
}
const deleteTeam=async (req,res)=>{
    const data=await TeamServices.deleteTeam(req.params.id)
    ApiResponse.ok(res,"Data deleted succesfully",data)
}
export {createTeam,getTeams,getTeam,updateTeam,deleteTeam}