import * as OwnerService from "../services/owner.service.js"
import ApiResponse from "../../../common/utils/api.response.js"
const createOwner=async (req,res)=>{
    const owner =await OwnerService.createOwner(req.body)
    ApiResponse.created(res,"Owner created successfully!",owner) 
}

const getallowners=async (req,res)=>{
    const owner=await OwnerService.getallowners()
    ApiResponse.ok(res,"Owners fetched successfully",owner)
}

const getownerById=async (req,res)=>{
    const owner=await OwnerService.getownerById(req.params.id)
    ApiResponse.ok(res,"Owner fetched successfully",owner)

}

const updateOwner=async (req,res)=>{
    const owner=await OwnerService.updateOwner(req.params.id,req.body)
    ApiResponse.ok(res,"Owner updated successfully",owner)
}

const deleteOwner=async (req,res)=>{
    await OwnerService.deleteOwner(req.params.id)
    ApiResponse.ok(res,"Owner deleted successfully")
}

export {createOwner,getallowners,getownerById,updateOwner,deleteOwner};